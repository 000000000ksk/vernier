(function (global) {
  'use strict';

  const M = global.VernierMath;

  const QUIZ_BANK = [
    {
      cat: '高物・光学',
      q: '[[焦点距離]] f の凸レンズで、スクリーンには映らない「正立[[虚像]]」が見える物体距離 a の条件は？',
      choices: ['a < f', 'a = f', 'f < a < 2f', 'a > 2f'],
      ans: 0,
      exp: 'a < f のとき b = \\frac{af}{a-f} < 0 となり、レンズ前方に拡大された正立虚像（虫眼鏡の原理）ができる。',
      payload: { moduleId: 'lens', params: { a: 48, f: 80, h: 42 } }
    },
    {
      cat: '高数I',
      q: '下に凸の2次関数 y = (x−p)^{2} + q が閉区間 [0, 2] で最大値を両端 x=0, 2 で同時にとる軸 p は？',
      choices: ['p = 0', 'p = 1', 'p = 2', 'p = −1'],
      ans: 1,
      exp: '軸が区間の中央 p = \\frac{0+2}{2} = 1 にあるとき、両端からの距離が等しくなり f(0) = f(2) となる。',
      payload: { moduleId: 'quadratic', params: { a: 1, p: 1, q: -1 } }
    },
    {
      cat: '高数II',
      q: '3次関数 f(x) = ax^{3} + bx + c が[[極値]]をもつための、[[導関数]] f′(x) の[[判別式]] D の条件は？',
      choices: ['D ≥ 0', 'D > 0', 'D = 0', 'D < 0'],
      ans: 1,
      exp: 'D = 0（重解）では f′(x) の符号が変わらず極値にならないため、必ず厳密な D > 0 が必要。',
      payload: { moduleId: 'cubic', params: { a: 1, b: -3, c: 0 } }
    },
    {
      cat: '高物・力学',
      q: '初速度 v_{0} の斜方投射で、[[水平到達距離]] R = \\frac{v_{0}^{2}sin 2θ}{g} が最大になる仰角 θ は？',
      choices: ['30°', '45°', '60°', '90°'],
      ans: 1,
      exp: 'sin 2θ が最大値 1 となる 2θ = 90° すなわち θ = 45° で水平到達距離が最大になる。',
      payload: { moduleId: 'projectile', params: { v0: 20, deg: 45, g: 9.8 } }
    },
    {
      cat: '高物・力学',
      q: '静止摩擦係数 μ の粗い斜面に物体を置いたとき、滑り出す直前の臨界角 θ の条件は？',
      choices: ['sin θ = μ', 'cos θ = μ', 'tan θ = μ', 'mg = μ'],
      ans: 2,
      exp: 'mg sin θ = μ mg cos θ の両辺を mg cos θ で割ると質量 m が消えて tan θ = μ になる。',
      payload: { moduleId: 'slope_friction', params: { deg: 31, mu: 0.6, m: 2 } }
    },
    {
      cat: '高数II',
      q: '放物線 y = ax^{2} と直線が2点 α, β で交わるとき、囲まれる面積 S の[[1/6公式]]は？',
      choices: ['\\frac{|a|}{6}(β-α)^{2}', '\\frac{|a|}{6}(β-α)^{3}', '\\frac{|a|}{3}(β-α)^{3}', '\\frac{|a|}{2}(β-α)^{2}'],
      ans: 1,
      exp: '交点差の3乗に比例し S = \\frac{|a|}{6}(β-α)^{3} となる。',
      payload: { moduleId: 'integral_area', params: { a: 1, m: 0.5, k: 1.5 } }
    },
    {
      cat: '高数C',
      q: '零でない2つのベクトル \\vec{a}, \\vec{b} が直交する（θ = 90°）ことと同値な[[内積]]の条件は？',
      choices: ['\\vec{a}·\\vec{b} = 1', '\\vec{a}·\\vec{b} = 0', '\\vec{a}·\\vec{b} = −1', '|\\vec{a}| = |\\vec{b}|'],
      ans: 1,
      exp: 'cos 90° = 0 により[[正射影]]の長さが 0 になるため、直交と \\vec{a}·\\vec{b} = 0 は同値。',
      payload: { moduleId: 'vector_dot', params: { ax: 2.5, blen: 2.2, deg: 90 } }
    },
    {
      cat: '高物・熱',
      q: 'P-V 図上の同じ点から膨張させたとき、[[等温変化]]と[[断熱変化]]でより急に圧力が下がるのは？',
      choices: ['等温変化', '断熱変化', 'どちらも同じ', '単原子分子のみ等温'],
      ans: 1,
      exp: '断熱変化（PV^{γ} = 一定）は膨張時に温度も低下するため、傾きが等温曲線の γ 倍（γ > 1）急になる。',
      payload: { moduleId: 'pv_gas', params: { T: 2.2, v2: 3, gam: 1.67 } }
    },
    {
      cat: '高物・電磁',
      q: '一様磁場 B 中を円運動する荷電粒子 (m, q) の周期 T = \\frac{2πm}{qB} について正しいものは？',
      choices: ['速さ v に比例する', '速さ v に反比例する', '速さ v に依らず一定', '磁場 B に比例する'],
      ans: 2,
      exp: '速さ v が2倍になると半径 r = \\frac{mv}{qB} も2倍になるため、1周の周期 T は速さに依らず一定。',
      payload: { moduleId: 'lorentz_mag', params: { v: 1.8, B: 1, vz: 0.6 } }
    },
    {
      cat: '高物・電磁',
      q: 'RLC直列交流回路で電流が最大となる[[共振周波数]] f_{0} の公式は？',
      choices: ['\\frac{1}{2π\\sqrt{LC}}', '2π\\sqrt{LC}', '\\frac{R}{2πL}', '\\frac{1}{RC}'],
      ans: 0,
      exp: 'X_{L} = ωL と X_{C} = \\frac{1}{ωC} が等しくなる ω = \\frac{1}{\\sqrt{LC}} より f_{0} = \\frac{1}{2π\\sqrt{LC}}。',
      payload: { moduleId: 'rlc_ac', params: { f: 50, R: 15, f0: 50 } }
    },
    {
      cat: '高物・振動',
      q: '減衰振動で振動せずに最も速く平衡点へ収束する[[臨界減衰]]の[[減衰比]] ζ は？',
      choices: ['ζ = 0', 'ζ = 0.5', 'ζ = 1', 'ζ = 2'],
      ans: 2,
      exp: '特性方程式が重根をもつ ζ = 1 が不足減衰と過減衰の境界（臨界減衰）。',
      payload: { moduleId: 'damping', params: { zeta: 1, w0: 2, x0: 1.5 } }
    },
    {
      cat: '大1線形',
      q: '2×2行列 A の[[行列式]] det A = 0 であるとき、線形変換の幾何学的な意味は？',
      choices: ['90°回転する', '面積が2倍になる', '空間が直線や点へ潰れ逆行列がない', '鏡映反転する'],
      ans: 2,
      exp: '単位正方形の写像先の面積 |det A| が 0 になるため、元の座標を一意に復元できない。',
      payload: { moduleId: 'matrix', params: { a: 1.2, b: 0.6, c: 0.8, d: 0.4 } }
    }
  ];

  // Offline smart router for typed/pasted equations
  function routeOfflineFormula(rawText) {
    const s = String(rawText || '').trim();
    if (!s) return null;
    const norm = s.replace(/\s+/g, '').replace(/−/g, '-');

    // Lens: 1/a + 1/b = 1/f with numeric values
    const mLens = norm.match(/^1\/(\d+(?:\.\d+)?)\+1\/[a-z]=1\/(\d+(?:\.\d+)?)$/i);
    if (mLens) {
      return {
        moduleId: 'lens',
        params: { a: parseFloat(mLens[1]), f: parseFloat(mLens[2]), h: 42 },
        msg: '薄肉レンズ写像へ自動セットしました（a=' + mLens[1] + ', f=' + mLens[2] + '）'
      };
    }

    // Quadratic vertex form: y = a(x-p)^2 + q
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

    // Fallback: compile & load into custom_plot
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
    let quizIdx = 0;
    let quizScore = 0;
    let quizAnswered = false;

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

    // Preset formula chips
    document.querySelectorAll('.expr-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const expr = btn.getAttribute('data-expr');
        if ($('scanExprInput')) $('scanExprInput').value = expr;
      });
    });

    // Apply typed formula immediately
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

    // Photo / Camera picker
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
          if ($('scanStatus')) $('scanStatus').textContent = '写真OCRには Gemini API キー（端末内保存）が必要です。下の式入力欄はキー不要で使えます。';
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

    // --- Reverse Quiz Controller ---
    function renderQuiz() {
      const q = QUIZ_BANK[quizIdx % QUIZ_BANK.length];
      quizAnswered = false;
      $('quizMeta').textContent = 'Q' + (quizIdx + 1) + ' / ' + QUIZ_BANK.length + '　[' + q.cat + ']　正解 ' + quizScore;
      $('quizQuestion').innerHTML = M.render(q.q);
      $('quizFeedback').style.display = 'none';
      $('quizFeedback').innerHTML = '';
      $('quizChoices').innerHTML = q.choices.map(function (c, i) {
        return '<button type="button" class="quiz-choice-btn" data-qopt="' + i + '">' + M.render(c) + '</button>';
      }).join('');
    }

    function openQuiz() {
      renderQuiz();
      quizModal.classList.add('is-open');
    }
    function closeQuiz() { quizModal.classList.remove('is-open'); }

    if ($('btnOpenQuiz')) $('btnOpenQuiz').addEventListener('click', openQuiz);
    if ($('btnCloseQuiz')) $('btnCloseQuiz').addEventListener('click', closeQuiz);
    quizModal.addEventListener('click', function (e) { if (e.target === quizModal) closeQuiz(); });

    $('quizChoices').addEventListener('click', function (e) {
      const btn = e.target.closest('.quiz-choice-btn');
      if (!btn || quizAnswered) return;
      quizAnswered = true;
      const picked = Number(btn.getAttribute('data-qopt'));
      const q = QUIZ_BANK[quizIdx % QUIZ_BANK.length];
      const ok = picked === q.ans;
      if (ok) quizScore++;

      $('quizChoices').querySelectorAll('.quiz-choice-btn').forEach(function (b, idx) {
        if (idx === q.ans) b.classList.add('is-correct');
        else if (idx === picked && !ok) b.classList.add('is-wrong');
      });

      const fb = $('quizFeedback');
      fb.style.display = 'flex';
      fb.innerHTML =
        '<div class="quiz-fb-head ' + (ok ? 'is-ok' : 'is-ng') + '">' + (ok ? '○ 正解' : '× 不正解') + '</div>' +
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
        quizIdx = (quizIdx + 1) % QUIZ_BANK.length;
        renderQuiz();
      });
    });
  }

  global.VernierStepD = {
    init: initStepD,
    routeOfflineFormula: routeOfflineFormula,
    QUIZ_BANK: QUIZ_BANK
  };
})(window);
