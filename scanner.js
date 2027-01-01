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
          totalCorrect: Number(parsed.totalCorrect) || 0,
          history: (parsed.history && typeof parsed.history === 'object') ? parsed.history : {},
          byMod: (parsed.byMod && typeof parsed.byMod === 'object') ? parsed.byMod : {}
        };
      }
    } catch (e) {}
    return { wrongIds: [], streak: 0, bestStreak: 0, totalCorrect: 0, history: {}, byMod: {} };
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
    const ALL_SET_SIZE = 10;
    let roundLog = [];
    let roundCustomPool = null;
    let roundPoolSnapshot = [];
    let roundCursor = 0;
    let roundSetStart = 0;
    let roundTotalAvailable = 0;
    let stats = loadQuizStats();
    const SRS_DAYS = [0, 1, 3, 7];
    const SESSION_KEY = 'vernier-quiz-session-v1';

    function loadQuizSession() {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            return {
              lastFilter: typeof parsed.lastFilter === 'string' ? parsed.lastFilter : 'all',
              queues: (parsed.queues && typeof parsed.queues === 'object') ? parsed.queues : {}
            };
          }
        }
      } catch (e) {}
      return { lastFilter: 'all', queues: {} };
    }

    function saveQuizSession(sess) {
      try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      } catch (e) {}
    }

    let quizSession = loadQuizSession();
    if (quizSession.lastFilter && quizSession.lastFilter !== 'wrong') {
      quizFilter = quizSession.lastFilter;
    }

    function getCurrentModId() {
      if (global.VERNIER_API && typeof global.VERNIER_API.getCurrentModuleId === 'function') {
        return global.VERNIER_API.getCurrentModuleId();
      }
      return '';
    }

    function getSessionKeyFor(filter) {
      if (filter === 'current') return 'current:' + getCurrentModId();
      return filter;
    }

    function getDueCount() {
      const all = getAllQuizzes();
      const now = Date.now();
      let cnt = 0;
      all.forEach(function (q) {
        const h = stats.history && stats.history[q.qid];
        if (stats.wrongIds.indexOf(q.qid) !== -1 || (h && h.dueAt <= now)) cnt++;
      });
      return cnt;
    }

    function getCurrentModPool() {
      const cid = getCurrentModId();
      if (!cid) return [];
      return getAllQuizzes().filter(function (q) {
        return (q.payload && q.payload.moduleId === cid) || q.moduleId === cid;
      });
    }

    function getDailyReviewPool() {
      const all = getAllQuizzes();
      const now = Date.now();
      const scored = all.map(function (q, idx) {
        const h = (stats.history && stats.history[q.qid]) || null;
        const isWrong = stats.wrongIds.indexOf(q.qid) !== -1;
        let prio = 3;
        let tie = idx;
        if (isWrong || (h && h.box === 0)) {
          prio = 0;
          tie = h ? -(h.ng || 1) : -1;
        } else if (h && h.dueAt <= now) {
          prio = 1;
          tie = h.dueAt;
        } else if (!h) {
          prio = 2;
          tie = idx;
        } else {
          prio = 3;
          tie = (h.box || 0) * 1e12 + (h.dueAt || 0);
        }
        return { q: q, prio: prio, tie: tie };
      });
      scored.sort(function (a, b) {
        return a.prio !== b.prio ? a.prio - b.prio : a.tie - b.tie;
      });
      return scored.slice(0, 10).map(function (x) { return x.q; });
    }

    function shuffleArr(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
      }
      return a;
    }

    function buildSmartOrder(pool) {
      // Priority: 0 = unanswered, 1 = wrong / box 0, 2 = answered (oldest dueAt first)
      const t0 = [], t1 = [], t2 = [];
      pool.forEach(function (q) {
        const h = stats.history && stats.history[q.qid];
        const isWrong = stats.wrongIds.indexOf(q.qid) !== -1;
        if (!h && !isWrong) t0.push(q);
        else if (isWrong || (h && h.box === 0)) t1.push(q);
        else t2.push({ q: q, due: (h && h.dueAt) || 0 });
      });
      t2.sort(function (a, b) { return a.due - b.due; });
      return shuffleArr(t0).concat(shuffleArr(t1)).concat(t2.map(function (x) { return x.q; })).map(function (q) { return q.qid; });
    }


    function computeProgressSummary(stObj) {
      const st = stObj || loadQuizStats();
      const all = getAllQuizzes();
      const hist = st.history || {};
      const wrongSet = {};
      (st.wrongIds || []).forEach(function (id) { wrongSet[id] = true; });
      const byMod = {};
      let clearedQ = 0, wrongQ = 0, unsolvedQ = 0;
      all.forEach(function (q) {
        const mid = (q.payload && q.payload.moduleId) || '_other';
        if (!byMod[mid]) byMod[mid] = { total: 0, cleared: 0, wrong: 0, unsolved: 0 };
        byMod[mid].total += 1;
        const h = hist[q.qid];
        const isWrong = Boolean(wrongSet[q.qid]);
        const isCleared = Boolean(h && h.ok > 0) && !isWrong;
        if (isCleared) {
          clearedQ += 1;
          byMod[mid].cleared += 1;
        } else if (isWrong) {
          wrongQ += 1;
          byMod[mid].wrong += 1;
        } else {
          unsolvedQ += 1;
          byMod[mid].unsolved += 1;
        }
      });
      const totalQ = all.length;
      const pct = totalQ ? Math.round((clearedQ / totalQ) * 100) : 0;
      return { totalQ: totalQ, clearedQ: clearedQ, wrongQ: wrongQ, unsolvedQ: unsolvedQ, pct: pct, byMod: byMod };
    }

    function getBasePoolFor(filter) {
      const all = getAllQuizzes();
      if (filter === 'current') return getCurrentModPool();
      if (filter === 'review') return getDailyReviewPool();
      if (filter === 'wrong') return all.filter(function (q) { return stats.wrongIds.indexOf(q.qid) !== -1; });
      if (filter === 'unsolved') return all.filter(function (q) { const h = stats.history && stats.history[q.qid]; return !(h && h.ok > 0) || stats.wrongIds.indexOf(q.qid) !== -1; });
      return filter === 'all' ? all : all.filter(function (q) { return q.subject === filter; });
    }

    function getOrderedPool(forceReset) {
      const base = getBasePoolFor(quizFilter);
      if (!base.length) return [];
      const sk = getSessionKeyFor(quizFilter);
      const byId = {};
      base.forEach(function (q) { byId[q.qid] = q; });

      let entry = quizSession.queues[sk];
      if (forceReset || !entry || !Array.isArray(entry.ids) || !entry.ids.length) {
        const ids = (quizFilter === 'review') ? base.map(function (q) { return q.qid; }) : buildSmartOrder(base);
        entry = { ids: ids, idx: 0 };
        quizSession.queues[sk] = entry;
        saveQuizSession(quizSession);
      } else {
        // Sync any newly added questions or removed ones
        const valid = entry.ids.filter(function (id) { return Boolean(byId[id]); });
        const seen = {};
        valid.forEach(function (id) { seen[id] = true; });
        base.forEach(function (q) { if (!seen[q.qid]) valid.push(q.qid); });
        entry.ids = valid;
        if (entry.idx >= valid.length || entry.idx < 0) entry.idx = 0;
      }
      quizIdx = entry.idx;
      return entry.ids.map(function (id) { return byId[id]; }).filter(Boolean);
    }

    function persistCursor(newIdx) {
      const sk = getSessionKeyFor(quizFilter);
      if (!quizSession.queues[sk]) quizSession.queues[sk] = { ids: [], idx: 0 };
      quizSession.queues[sk].idx = newIdx;
      quizSession.lastFilter = quizFilter;
      saveQuizSession(quizSession);
    }

    function updateFilterTabs() {
      const dueN = getDueCount();
      const curN = getCurrentModPool().length;
      document.querySelectorAll('.quiz-filter-btn').forEach(function (btn) {
        const f = btn.getAttribute('data-qfilter');
        btn.classList.toggle('is-active', f === quizFilter);
        if (f === 'current') {
          btn.textContent = 'この単元 (' + curN + ')';
        } else if (f === 'wrong') {
          btn.textContent = '苦手 (' + stats.wrongIds.length + ')';
        } else if (f === 'review') {
          btn.textContent = '今日の復習 (' + (dueN > 0 ? dueN : 10) + ')';
        } else if (f === 'unsolved') {
          const sum = computeProgressSummary(stats);
          btn.textContent = '未挑戦 (' + (sum.unsolvedQ + sum.wrongQ) + ')';
        } else if (f === 'overview') {
          btn.textContent = '単元一覧';
        }
      });
    }

    function renderQuiz(forceReset) {
      updateFilterTabs();
      const shufBtn = $('btnQuizShuffle');
      if (shufBtn) shufBtn.style.display = (quizFilter === 'overview') ? 'none' : '';
      if (quizFilter === 'overview') {
        quizAnswered = false;
        $('quizFeedback').style.display = 'none';
        $('quizFeedback').innerHTML = '';
        const sum = computeProgressSummary(stats);
        const carts = (global.VERNIER_REGISTRY && global.VERNIER_REGISTRY.buildCartridges) ? global.VERNIER_REGISTRY.buildCartridges() : [];
        let mCleared = {};
        try { mCleared = JSON.parse(localStorage.getItem('vernier-mission-cleared') || '{}'); } catch (e) {}
        let mDoneCount = 0;
        carts.forEach(function (c) { if (mCleared[c.id]) mDoneCount++; });
        const mRemain = Math.max(0, carts.length - mDoneCount);
        const curModId = (global.VERNIER_API && global.VERNIER_API.getCurrentModuleId) ? global.VERNIER_API.getCurrentModuleId() : '';

        $('quizMeta').textContent = '完全制覇 ' + sum.pct + '%（' + sum.clearedQ + ' / ' + sum.totalQ + '問クリア）';
        const remainTotal = sum.unsolvedQ + sum.wrongQ;
        const barHtml =
          '<div class="qov-panel">' +
          '<div class="qov-bar-head"><span>100% まであと <b>' + remainTotal + '問</b></span><span>' + sum.pct + '%</span></div>' +
          '<div class="qov-bar-track"><div class="qov-bar-fill" style="width:' + sum.pct + '%"></div></div>' +
          '<div class="qov-chips">' +
          '<button type="button" class="qov-chip is-unsolved" data-qov-jump="unsolved">未挑戦 ' + sum.unsolvedQ + '問 →</button>' +
          '<button type="button" class="qov-chip is-wrong" data-qov-jump="wrong">苦手 ' + sum.wrongQ + '問 →</button>' +
          '<span class="qov-chip is-mission">実技残 ' + mRemain + '/' + carts.length + '単元</span>' +
          '</div>' +
          '</div>';
        $('quizQuestion').innerHTML = barHtml;

        const rowsHtml = carts.map(function (c) {
          const m = sum.byMod[c.id] || { total: 0, cleared: 0, wrong: 0, unsolved: 0 };
          const rem = m.total - m.cleared;
          const mDone = Boolean(mCleared[c.id]);
          let badgeCls = 'is-new', badgeTxt = '未挑戦 0/' + m.total;
          if (m.wrong > 0) { badgeCls = 'is-wrong'; badgeTxt = m.cleared + '/' + m.total + '・苦手' + m.wrong; }
          else if (m.total > 0 && rem === 0) { badgeCls = 'is-done'; badgeTxt = m.total + '/' + m.total + ' 完'; }
          else if (m.cleared > 0) { badgeCls = 'is-mid'; badgeTxt = m.cleared + '/' + m.total + '・残' + rem; }
          const mTag = mDone ? '<span class="qov-m is-ok">実技済</span>' : '<span class="qov-m">実技未</span>';
          return '<button type="button" class="qov-row' + (c.id === curModId ? ' is-cur' : '') + '" data-qov-mod="' + c.id + '">' +
            '<span class="qov-row-left"><span class="qov-tag">' + c.tag + '</span><span class="qov-name">' + c.title + '</span></span>' +
            '<span class="qov-row-right">' + mTag + '<span class="qov-badge ' + badgeCls + '">' + badgeTxt + '</span></span>' +
            '</button>';
        }).join('');
        $('quizChoices').innerHTML = '<div class="qov-list">' + rowsHtml + '</div>';
        return;
      }
      quizAnswered = false;
      $('quizFeedback').style.display = 'none';
      $('quizFeedback').innerHTML = '';

      if (Boolean(forceReset) || !roundPoolSnapshot.length) {
        roundLog = [];
        if (roundCustomPool && roundCustomPool.length) {
          roundPoolSnapshot = roundCustomPool.slice();
          roundTotalAvailable = roundPoolSnapshot.length;
          roundSetStart = 0;
          roundCursor = 0;
        } else {
          const fullPool = getOrderedPool(Boolean(forceReset));
          roundTotalAvailable = fullPool.length;
          if (!fullPool.length) {
            roundPoolSnapshot = [];
            roundCursor = 0;
          } else if (quizFilter === 'all') {
            if (Boolean(forceReset)) roundSetStart = 0;
            if (roundSetStart >= fullPool.length) roundSetStart = 0;
            roundPoolSnapshot = fullPool.slice(roundSetStart, roundSetStart + ALL_SET_SIZE);
            roundCursor = 0;
          } else {
            roundPoolSnapshot = fullPool.slice();
            roundSetStart = 0;
            roundCursor = (Boolean(forceReset) ? 0 : Math.min(quizIdx, Math.max(0, roundPoolSnapshot.length - 1)));
          }
        }
      }

      if (!roundPoolSnapshot.length) {
        $('quizMeta').textContent = '累計正解 ' + stats.totalCorrect + '　連続 ' + stats.streak + '（最高 ' + stats.bestStreak + '）';
        const emptyMsg =
          quizFilter === 'wrong' ? '苦手な問題はありません。すべて正解できています！' :
          quizFilter === 'unsolved' ? '未挑戦の問題はありません。全問に挑戦済みです！' :
          quizFilter === 'review' ? '今日復習する問題はありません。すばらしいペースです！' :
          'この条件の問題はありません。別の分野タブを選択してください。';
        $('quizQuestion').innerHTML = '<div class="cat-empty">' + emptyMsg + '</div>';
        $('quizChoices').innerHTML = '';
        return;
      }

      if (roundCursor >= roundPoolSnapshot.length) {
        renderRoundResult();
        return;
      }

      const q = roundPoolSnapshot[roundCursor];
      const setTag = (roundCustomPool && roundCustomPool.length)
        ? '・復習セット'
        : (quizFilter === 'all' && roundTotalAvailable > ALL_SET_SIZE)
          ? '（10問セット）'
          : '';
      $('quizMeta').textContent =
        'Q' + (roundCursor + 1) + ' / ' + roundPoolSnapshot.length + setTag +
        '　[' + q.cat + ']　連続 ' + stats.streak + '（累計 ' + stats.totalCorrect + '）';
      $('quizQuestion').innerHTML = M.render(q.q);
      const order = q.choices.map(function (_, i) { return i; });
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
      }
      $('quizChoices').innerHTML = order.map(function (origIdx) {
        return '<button type="button" class="quiz-choice-btn" data-qopt="' + origIdx + '">' + M.render(q.choices[origIdx]) + '</button>';
      }).join('');
    }

    function renderRoundResult() {
      quizAnswered = false;
      $('quizFeedback').style.display = 'none';
      $('quizFeedback').innerHTML = '';
      const total = roundLog.length || roundPoolSnapshot.length;
      const okCount = roundLog.filter(function (r) { return r.ok; }).length;
      const missed = roundLog.filter(function (r) { return !r.ok; });
      const pct = total > 0 ? Math.round((okCount / total) * 100) : 0;
      const isPerfect = total > 0 && okCount === total;
      const isCurrentMod = (quizFilter === 'current' && !roundCustomPool);
      const hasNextAllSet = (quizFilter === 'all' && !roundCustomPool && (roundSetStart + roundPoolSnapshot.length) < roundTotalAvailable);

      $('quizMeta').textContent = 'ラウンド完了　' + okCount + ' / ' + total + ' 問正解（' + pct + '%）';
      const titleText = isCurrentMod ? '単元クイズ 1周完了' : (roundCustomPool ? '間違い復習セット 完了' : 'ラウンド完了');
      const badgeHtml = isPerfect
        ? '<span class="quiz-res-badge">' + (isCurrentMod ? '★ 単元マスター!' : '★ 全問正解!') + '</span>'
        : '';
      const dotsHtml = roundLog.map(function (r, i) {
        return '<span class="quiz-res-dot ' + (r.ok ? 'is-ok' : 'is-ng') + '" title="Q' + (i + 1) + '">' + (r.ok ? '○' : '×') + '</span>';
      }).join('');
      const missedHtml = missed.length
        ? '<div class="quiz-res-missed"><div class="quiz-res-missed-label">間違えた問題（' + missed.length + '問）</div>' +
          missed.map(function (m) { return '<div>・' + M.render(m.q.q) + '</div>'; }).join('') +
          '</div>'
        : '';

      $('quizQuestion').innerHTML =
        '<div class="quiz-result-card">' +
        '<div class="quiz-res-head"><span class="quiz-res-title">' + titleText + '</span>' + badgeHtml + '</div>' +
        '<div class="quiz-res-score">' + okCount + ' / ' + total + '<small>問正解（' + pct + '%）</small></div>' +
        '<div class="qov-bar-track"><div class="qov-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="quiz-res-dots">' + dotsHtml + '</div>' +
        missedHtml +
        '</div>';

      const btns = [];
      if (missed.length > 0) {
        btns.push('<button type="button" class="apply-action" data-qres-act="retry-missed">間違えた ' + missed.length + ' 問だけ解き直す</button>');
      }
      if (hasNextAllSet) {
        btns.push('<button type="button" class="apply-action" data-qres-act="next-set">次の ' + ALL_SET_SIZE + ' 問へ進む →</button>');
      }
      if (isCurrentMod) {
        btns.push('<button type="button" class="open-lesson-btn" data-qres-act="next-mod">次の単元へ進む →</button>');
      }
      btns.push('<button type="button" class="open-lesson-btn" data-qres-act="restart">もう一度 1周する</button>');
      btns.push('<button type="button" class="open-lesson-btn" data-qres-act="close">単元ページへ戻る</button>');
      $('quizChoices').innerHTML = '<div class="quiz-res-actions">' + btns.join('') + '</div>';
    }

    function openQuiz(opts) {
      stats = loadQuizStats();
      quizSession = loadQuizSession();
      roundCustomPool = null;
      const forceFresh = Boolean(opts && opts.fresh);
      if (opts && opts.filter) {
        if (opts.filter !== quizFilter || forceFresh) {
          roundPoolSnapshot = [];
          roundLog = [];
          roundSetStart = 0;
        }
        quizFilter = opts.filter;
      } else if (quizSession.lastFilter) {
        quizFilter = quizSession.lastFilter;
        roundPoolSnapshot = [];
        roundLog = [];
      }
      renderQuiz(forceFresh);
      quizModal.classList.add('is-open');
    }
    function closeQuiz() { quizModal.classList.remove('is-open'); }

    if ($('btnOpenQuiz')) $('btnOpenQuiz').addEventListener('click', function () { openQuiz(); });
    if ($('btnQuizShuffle')) {
      $('btnQuizShuffle').addEventListener('click', function () {
        roundCustomPool = null;
        roundPoolSnapshot = [];
        roundLog = [];
        roundSetStart = 0;
        renderQuiz(true);
      });
    }
    if ($('btnCloseQuiz')) $('btnCloseQuiz').addEventListener('click', closeQuiz);
    quizModal.addEventListener('click', function (e) { if (e.target === quizModal) closeQuiz(); });

    document.querySelectorAll('.quiz-filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quizFilter = btn.getAttribute('data-qfilter') || 'all';
        quizSession.lastFilter = quizFilter;
        saveQuizSession(quizSession);
        roundCustomPool = null;
        roundPoolSnapshot = [];
        roundLog = [];
        roundSetStart = 0;
        renderQuiz(true);
      });
    });

    $('quizQuestion').addEventListener('click', function (e) {
      const chip = e.target.closest('[data-qov-jump]');
      if (!chip) return;
      quizFilter = chip.getAttribute('data-qov-jump') || 'unsolved';
      quizSession.lastFilter = quizFilter;
      saveQuizSession(quizSession);
      roundCustomPool = null;
      roundPoolSnapshot = [];
      roundLog = [];
      roundSetStart = 0;
      renderQuiz(true);
    });

    $('quizChoices').addEventListener('click', function (e) {
      const resBtn = e.target.closest('[data-qres-act]');
      if (resBtn) {
        const act = resBtn.getAttribute('data-qres-act');
        if (act === 'retry-missed') {
          roundCustomPool = roundLog.filter(function (r) { return !r.ok; }).map(function (r) { return r.q; });
          roundPoolSnapshot = [];
          roundLog = [];
          renderQuiz(true);
        } else if (act === 'next-set') {
          roundCustomPool = null;
          roundSetStart += ALL_SET_SIZE;
          roundPoolSnapshot = [];
          roundLog = [];
          renderQuiz(false);
        } else if (act === 'next-mod') {
          if (global.VERNIER_API && global.VERNIER_API.selectNextModule) {
            global.VERNIER_API.selectNextModule();
          }
          closeQuiz();
        } else if (act === 'restart') {
          roundCustomPool = null;
          roundPoolSnapshot = [];
          roundLog = [];
          roundSetStart = 0;
          renderQuiz(true);
        } else if (act === 'close') {
          closeQuiz();
        }
        return;
      }

      const modRow = e.target.closest('[data-qov-mod]');
      if (modRow) {
        const mid = modRow.getAttribute('data-qov-mod');
        if (global.VERNIER_API && mid) global.VERNIER_API.selectModule(mid);
        quizFilter = 'current';
        quizSession.lastFilter = 'current';
        saveQuizSession(quizSession);
        roundCustomPool = null;
        roundPoolSnapshot = [];
        roundLog = [];
        roundSetStart = 0;
        renderQuiz(true);
        return;
      }
      const btn = e.target.closest('.quiz-choice-btn');
      if (!btn || quizAnswered) return;
      if (!roundPoolSnapshot.length || roundCursor >= roundPoolSnapshot.length) return;
      quizAnswered = true;
      const picked = Number(btn.getAttribute('data-qopt'));
      const q = roundPoolSnapshot[roundCursor];
      const ok = picked === q.ans;
      roundLog.push({ qid: q.qid, ok: ok, q: q });

      const nowTs = Date.now();
      if (!stats.history) stats.history = {};
      if (!stats.byMod) stats.byMod = {};
      const prevH = stats.history[q.qid] || { ok: 0, ng: 0, box: 0, dueAt: 0 };
      const modKey = (q.payload && q.payload.moduleId) || '';
      if (modKey && !stats.byMod[modKey]) stats.byMod[modKey] = { ok: 0, ng: 0 };

      if (ok) {
        stats.streak += 1;
        stats.totalCorrect += 1;
        if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
        stats.wrongIds = stats.wrongIds.filter(function (id) { return id !== q.qid; });
        const nextBox = Math.min(3, (prevH.box || 0) + 1);
        stats.history[q.qid] = {
          ok: (prevH.ok || 0) + 1,
          ng: prevH.ng || 0,
          box: nextBox,
          dueAt: nowTs + SRS_DAYS[nextBox] * 86400000
        };
        if (modKey) stats.byMod[modKey].ok += 1;
      } else {
        stats.streak = 0;
        if (stats.wrongIds.indexOf(q.qid) === -1) stats.wrongIds.push(q.qid);
        stats.history[q.qid] = {
          ok: prevH.ok || 0,
          ng: (prevH.ng || 0) + 1,
          box: 0,
          dueAt: nowTs
        };
        if (modKey) stats.byMod[modKey].ng += 1;
      }
      saveQuizStats(stats);
      updateFilterTabs();
      if (global.VERNIER_API && global.VERNIER_API.refreshProgressUI) {
        global.VERNIER_API.refreshProgressUI();
      }

      $('quizChoices').querySelectorAll('.quiz-choice-btn').forEach(function (b) {
        const optIdx = Number(b.getAttribute('data-qopt'));
        if (optIdx === q.ans) b.classList.add('is-correct');
        else if (optIdx === picked && !ok) b.classList.add('is-wrong');
      });

      const isLastInRound = (roundCursor + 1) >= roundPoolSnapshot.length;
      const fb = $('quizFeedback');
      fb.style.display = 'flex';
      fb.innerHTML =
        '<div class="quiz-fb-head ' + (ok ? 'is-ok' : 'is-ng') + '">' + (ok ? '○ 正解（連続 ' + stats.streak + '）' : '× 不正解（苦手リストへ登録）') + '</div>' +
        '<div class="quiz-fb-exp">' + M.render(q.exp) + '</div>' +
        '<div class="quiz-fb-actions">' +
        '<button type="button" class="apply-action" id="btnQuizDemo">盤面で実演する</button>' +
        '<button type="button" class="open-lesson-btn" id="btnQuizNext">' + (isLastInRound ? '結果を見る' : '次の問題へ') + '</button>' +
        '</div>';

      $('btnQuizDemo').addEventListener('click', function () {
        if (global.VERNIER_API && q.payload) global.VERNIER_API.loadPayload(q.payload);
        closeQuiz();
      });
      $('btnQuizNext').addEventListener('click', function () {
        roundCursor += 1;
        if (roundCursor >= roundPoolSnapshot.length) {
          persistCursor(0);
          renderRoundResult();
        } else {
          persistCursor(roundCursor);
          renderQuiz(false);
        }
      });
    });

    global.VernierStepD.openQuiz = openQuiz;
    global.VernierStepD.getProgressSummary = function () { return computeProgressSummary(loadQuizStats()); };
  }

  global.VernierStepD = {
    init: initStepD,
    routeOfflineFormula: routeOfflineFormula,
    getQuizzes: getAllQuizzes,
    getStats: loadQuizStats,
    openQuiz: function () {}
  };
})(window);
