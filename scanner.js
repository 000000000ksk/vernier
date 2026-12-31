(function (global) {
  'use strict';

  const M = global.VernierMath;

  function getAllQuizzes() {
    if (global.VERNIER_REGISTRY && typeof global.VERNIER_REGISTRY.getQuizzes === 'function') {
      return global.VERNIER_REGISTRY.getQuizzes();
    }
    return [];
  }

  function loadQuizStats() {
    try {
      const raw = localStorage.getItem('vernier-quiz-stats');
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
          streak: Number(parsed.streak) || 0,
          bestStreak: Number(parsed.bestStreak) || 0,
          totalCorrect: Number(parsed.totalCorrect) || 0
        };
      }
    } catch (e) {}
    return { wrongIds: [], streak: 0, bestStreak: 0, totalCorrect: 0 };
  }

  function saveQuizStats(stats) {
    try {
      localStorage.setItem('vernier-quiz-stats', JSON.stringify(stats));
    } catch (e) {}
  }

  // Offline smart router for typed/pasted equations
  function routeOfflineFormula(rawText) {
    const s = String(rawText || '').trim();
    if (!s) return null;
    const norm = s.replace(/\s+/g, '').replace(/−/g, '-');

    const mLens = norm.match(/^1\/(\d+(?:\.\d+)?)\+1\/[a-z]=1\/(\d+(?:\.\d+)?)$/i);
    if (mLens) {
      return {
        moduleId: 'lens',
        params: { a: parseFloat(mLens[1]), f: parseFloat(mLens[2]), h: 42 },
        msg: '薄肉レンズ写像へ自動セットしました（a=' + mLens[1] + ', f=' + mLens[2] + '）'
      };
    }

    const mQuad = norm.match(/^(?:y=)?([+-]?\d*(?:\.\d+)?)?\(x([+-]\d+(?:\.\d+)?)\)\^2([+-]\d+(?:\.\d+)?)?$/i);
    if (mQuad) {
      const a = mQuad[1] === '' || mQuad[1] === '+' || !mQuad[1] ? 1 : (mQuad[1] === '-' ? -1 : parseFloat(mQuad[1]));
      const p = -parseFloat(mQuad[2]);
      const q = mQuad[3] ? parseFloat(mQuad[3]) : 0;
      return {
        moduleId: 'quadratic',
        params: { a: a, p: p, q: q },
        msg: '2次関数モジュールへ自動セットしました（a=' + a + ', p=' + p + ', q=' + q + '）'
      };
    }

    if (global.VernierExpr) {
      const expr = global.VernierExpr.setCustomExpr(s);
      return {
        moduleId: 'custom_plot',
        params: { a: 1.5, b: 1.2, c: 0 },
        expr: expr,
        msg: '汎用数式プロッターへ展開しました：y = ' + expr
      };
    }
    return null;
  }

  function fileToResizedBase64(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error('画像の読み込みに失敗しました')); };
      reader.onload = function () {
        const img = new Image();
        img.onerror = function () { reject(new Error('画像の解析に失敗しました')); };
        img.onload = function () {
          const maxSide = 1024;
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * scale));
          c.height = Math.max(1, Math.round(img.height * scale));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          const dataUrl = c.toDataURL('image/jpeg', 0.84);
          resolve({ dataUrl: dataUrl, base64: dataUrl.split(',')[1] });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function scanImageWithGemini(base64Jpeg, apiKey) {
    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(apiKey);
    const prompt = [
      '写真に写っている数式または物理問題を解析し、JSON のみ返してください（マークダウン装飾不要）。',
      '形式: {"moduleId":"quadratic|cubic|trig_circle|circle_line|exp_log|integral_area|sequence_rec|vector_dot|complex_rot|normal_dist|lens|damping|projectile|slope_friction|circular_motion|pv_gas|doppler_wave|young_slit|lorentz_mag|rlc_ac|matrix|custom_plot","expr":"y=f(x;a,b,c)形式の式(custom_plot時)","params":{},"summary":"読み取った数式の日本語要約"}',
      '既存単元に一致しない関数は moduleId="custom_plot" にし、expr に a,b,c と x を使った式（例: a*sin(b*x)+c）を入れてください。'
    ].join('\n');

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inline_data: { mime_type: 'image/jpeg', data: base64Jpeg } }
          ]
        }]
      })
    });
    if (!res.ok) throw new Error('Gemini API エラー (' + res.status + ')');
    const json = await res.json();
    const raw = (json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts && json.candidates[0].content.parts[0] && json.candidates[0].content.parts[0].text) || '';
    const cleaned = raw.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
  }

  function initStepD() {
    const $ = function (id) { return document.getElementById(id); };
    const scanModal = $('scanModal');
    const quizModal = $('quizModal');
    if (!scanModal || !quizModal) return;

    let currentImgBase64 = '';
    let quizFilter = 'all';
    let quizIdx = 0;
    let quizAnswered = false;
    let stats = loadQuizStats();

    function openScan() {
      try {
        const k = localStorage.getItem('vernier-gemini-key') || '';
        if ($('scanApiKey')) $('scanApiKey').value = k;
      } catch (e) {}
      if ($('scanExprInput') && global.VernierExpr) {
        $('scanExprInput').value = global.VernierExpr.getCustomExpr();
      }
      scanModal.classList.add('is-open');
    }
    function closeScan() { scanModal.classList.remove('is-open'); }

    if ($('btnOpenScan')) $('btnOpenScan').addEventListener('click', openScan);
    if ($('btnCloseScan')) $('btnCloseScan').addEventListener('click', closeScan);
    scanModal.addEventListener('click', function (e) { if (e.target === scanModal) closeScan(); });

    document.querySelectorAll('.expr-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const expr = btn.getAttribute('data-expr');
        if ($('scanExprInput')) $('scanExprInput').value = expr;
      });
    });

    if ($('btnApplyExpr')) {
      $('btnApplyExpr').addEventListener('click', function () {
        const raw = $('scanExprInput') ? $('scanExprInput').value : '';
        const routed = routeOfflineFormula(raw);
        if (!routed) {
          if ($('scanStatus')) $('scanStatus').textContent = '数式を入力してください（例：a*sin(b*x)+c）';
          return;
        }
        if (global.VERNIER_API) global.VERNIER_API.loadPayload(routed);
        if ($('scanStatus')) $('scanStatus').textContent = routed.msg;
        closeScan();
      });
    }

    if ($('scanFileInput')) {
      $('scanFileInput').addEventListener('change', function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        fileToResizedBase64(file).then(function (out) {
          currentImgBase64 = out.base64;
          const prev = $('scanImgPreview');
          if (prev) { prev.src = out.dataUrl; prev.style.display = 'block'; }
          if ($('scanStatus')) $('scanStatus').textContent = '画像を読み込みました。「AIで数式解析」を押してください。';
        }).catch(function (err) {
          if ($('scanStatus')) $('scanStatus').textContent = err.message;
        });
      });
    }

    if ($('btnSaveApiKey')) {
      $('btnSaveApiKey').addEventListener('click', function () {
        const k = $('scanApiKey') ? $('scanApiKey').value.trim() : '';
        try { localStorage.setItem('vernier-gemini-key', k); } catch (e) {}
        if ($('scanStatus')) $('scanStatus').textContent = k ? 'APIキーを端末内へ保存しました。' : 'APIキーを削除しました。';
      });
    }

    if ($('btnRunOcr')) {
      $('btnRunOcr').addEventListener('click', function () {
        const key = $('scanApiKey') ? $('scanApiKey').value.trim() : '';
        if (!currentImgBase64) {
          if ($('scanStatus')) $('scanStatus').textContent = '先にカメラ撮影または写真を選択してください。';
          return;
        }
        if (!key) {
          if ($('scanStatus')) $('scanStatus').textContent = '写真OCRには Gemini API キー（端末内保存）が必要です。上の式入力欄はキー不要で使えます。';
          return;
        }
        if ($('scanStatus')) $('scanStatus').textContent = '数式を解析中...';
        scanImageWithGemini(currentImgBase64, key).then(function (res) {
          if (res.expr && global.VernierExpr) global.VernierExpr.setCustomExpr(res.expr);
          if (global.VERNIER_API) global.VERNIER_API.loadPayload({ moduleId: res.moduleId || 'custom_plot', params: res.params || {} });
          if ($('scanStatus')) $('scanStatus').textContent = res.summary || '盤面へ反映しました。';
          closeScan();
        }).catch(function (err) {
          if ($('scanStatus')) $('scanStatus').textContent = '解析に失敗しました：' + err.message;
        });
      });
    }

    // --- Distributed Reverse Quiz Controller ---
    let shuffledOrder = null;
    function getFilteredPool() {
      const all = getAllQuizzes();
      if (quizFilter === 'wrong') {
        return all.filter(function (q) { return stats.wrongIds.indexOf(q.qid) !== -1; });
      }
      const base = quizFilter === 'all' ? all : all.filter(function (q) { return q.subject === quizFilter; });
      if (!shuffledOrder) return base;
      const rank = {};
      shuffledOrder.forEach(function (id, idx) { rank[id] = idx; });
      return base.slice().sort(function (a, b) {
        return (rank[a.qid] !== undefined ? rank[a.qid] : 9999) - (rank[b.qid] !== undefined ? rank[b.qid] : 9999);
      });
    }

    function updateFilterTabs() {
      document.querySelectorAll('.quiz-filter-btn').forEach(function (btn) {
        const f = btn.getAttribute('data-qfilter');
        btn.classList.toggle('is-active', f === quizFilter);
        if (f === 'wrong') {
          btn.textContent = '苦手 (' + stats.wrongIds.length + ')';
        }
      });
    }

    function renderQuiz() {
      updateFilterTabs();
      const pool = getFilteredPool();
      quizAnswered = false;
      $('quizFeedback').style.display = 'none';
      $('quizFeedback').innerHTML = '';

      if (!pool.length) {
        $('quizMeta').textContent = '累計正解 ' + stats.totalCorrect + '　連続 ' + stats.streak + '（最高 ' + stats.bestStreak + '）';
        $('quizQuestion').innerHTML = '<div class="cat-empty">この条件の問題はありません。別の分野タブを選択してください。</div>';
        $('quizChoices').innerHTML = '';
        return;
      }

      if (quizIdx >= pool.length) quizIdx = 0;
      const q = pool[quizIdx];
      $('quizMeta').textContent =
        'Q' + (quizIdx + 1) + ' / ' + pool.length +
        '　[' + q.cat + ']　連続 ' + stats.streak + '（累計 ' + stats.totalCorrect + '）';
      $('quizQuestion').innerHTML = M.render(q.q);
      $('quizChoices').innerHTML = q.choices.map(function (c, i) {
        return '<button type="button" class="quiz-choice-btn" data-qopt="' + i + '">' + M.render(c) + '</button>';
      }).join('');
    }

    function openQuiz() {
      stats = loadQuizStats();
      renderQuiz();
      quizModal.classList.add('is-open');
    }
    function closeQuiz() { quizModal.classList.remove('is-open'); }

    if ($('btnOpenQuiz')) $('btnOpenQuiz').addEventListener('click', openQuiz);
    if ($('btnQuizShuffle')) {
      $('btnQuizShuffle').addEventListener('click', function () {
        const ids = getAllQuizzes().map(function (q) { return q.qid; });
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp;
        }
        shuffledOrder = ids;
        quizIdx = 0;
        renderQuiz();
      });
    }
    if ($('btnCloseQuiz')) $('btnCloseQuiz').addEventListener('click', closeQuiz);
    quizModal.addEventListener('click', function (e) { if (e.target === quizModal) closeQuiz(); });

    document.querySelectorAll('.quiz-filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quizFilter = btn.getAttribute('data-qfilter') || 'all';
        quizIdx = 0;
        renderQuiz();
      });
    });

    $('quizChoices').addEventListener('click', function (e) {
      const btn = e.target.closest('.quiz-choice-btn');
      if (!btn || quizAnswered) return;
      const pool = getFilteredPool();
      if (!pool.length) return;
      quizAnswered = true;
      const picked = Number(btn.getAttribute('data-qopt'));
      const q = pool[quizIdx % pool.length];
      const ok = picked === q.ans;

      if (ok) {
        stats.streak += 1;
        stats.totalCorrect += 1;
        if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
        stats.wrongIds = stats.wrongIds.filter(function (id) { return id !== q.qid; });
      } else {
        stats.streak = 0;
        if (stats.wrongIds.indexOf(q.qid) === -1) stats.wrongIds.push(q.qid);
      }
      saveQuizStats(stats);
      updateFilterTabs();

      $('quizChoices').querySelectorAll('.quiz-choice-btn').forEach(function (b, idx) {
        if (idx === q.ans) b.classList.add('is-correct');
        else if (idx === picked && !ok) b.classList.add('is-wrong');
      });

      const fb = $('quizFeedback');
      fb.style.display = 'flex';
      fb.innerHTML =
        '<div class="quiz-fb-head ' + (ok ? 'is-ok' : 'is-ng') + '">' + (ok ? '○ 正解（連続 ' + stats.streak + '）' : '× 不正解（苦手リストへ登録）') + '</div>' +
        '<div class="quiz-fb-exp">' + M.render(q.exp) + '</div>' +
        '<div class="quiz-fb-actions">' +
        '<button type="button" class="apply-action" id="btnQuizDemo">盤面で実演する</button>' +
        '<button type="button" class="open-lesson-btn" id="btnQuizNext">次の問題へ</button>' +
        '</div>';

      $('btnQuizDemo').addEventListener('click', function () {
        if (global.VERNIER_API && q.payload) global.VERNIER_API.loadPayload(q.payload);
        closeQuiz();
      });
      $('btnQuizNext').addEventListener('click', function () {
        const nextPool = getFilteredPool();
        if (nextPool.length > 0) quizIdx = (quizIdx + 1) % nextPool.length;
        renderQuiz();
      });
    });
  }

  global.VernierStepD = {
    init: initStepD,
    routeOfflineFormula: routeOfflineFormula,
    getQuizzes: getAllQuizzes
  };
})(window);
