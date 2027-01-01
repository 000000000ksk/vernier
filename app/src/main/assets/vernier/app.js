(function (global) {
  'use strict';

  const S = global.VernierSpace;
  const M = global.VernierMath;

  function bootApp() {
    const CARTRIDGES = (global.VERNIER_REGISTRY && global.VERNIER_REGISTRY.buildCartridges().length) ? global.VERNIER_REGISTRY.buildCartridges() : (global.VERNIER_CARTRIDGES || []);
    const GLOSSARY = global.VERNIER_GLOSSARY || {};
    if (!CARTRIDGES.length) return;

    const $ = function (id) { return document.getElementById(id); };
    const canvas = $('benchCanvas');
    const ctx = canvas.getContext('2d');

    const state = {
      modIdx: 0,
      params: {},
      selectedKey: '',
      order: 1,
      fineCenter: 0,
      soundOn: true,
      theme: 'light',
      mobileTab: 'dial',
      desktopDoc: 'guide',
      catalogSubj: 'all',
      catalogQuery: '',
      lastSnapKey: '',
      audioCtx: null,
      drag: { active: false, which: null },
      pointers: new Map(),
      lastPinchDist: 0,
      lastTapTime: 0,
      rafId: 0
    };

    function currentMod() {
      return CARTRIDGES[state.modIdx] || CARTRIDGES[0];
    }

    function currentParamMeta() {
      const mod = currentMod();
      return mod.params.find(function (p) { return p.key === state.selectedKey; }) || mod.params[0];
    }

    function getPalette() {
      const cs = getComputedStyle(document.documentElement);
      const get = function (k) { return cs.getPropertyValue(k).trim(); };
      return {
        bgStage: get('--bg-stage') || '#FAF9F5',
        ink: get('--ink') || '#1B1E23',
        inkSoft: get('--ink-soft') || '#434B56',
        inkMuted: get('--ink-muted') || '#6E7784',
        gridMinor: get('--grid-minor') || 'rgba(27,30,35,0.06)',
        gridMajor: get('--grid-major') || 'rgba(27,30,35,0.14)',
        axis: get('--axis') || 'rgba(27,30,35,0.45)',
        vermilion: get('--accent-vermilion') || '#D64527',
        vermilionSoft: get('--accent-vermilion-soft') || 'rgba(214,69,39,0.14)',
        cyan: get('--accent-cyan') || '#0B7A9E',
        cyanSoft: get('--accent-cyan-soft') || 'rgba(11,122,158,0.14)',
        amber: get('--accent-amber') || '#B87B18'
      };
    }

    function playTick(isSnap) {
      if (!state.soundOn) return;
      try {
        if (!state.audioCtx) {
          const AC = global.AudioContext || global.webkitAudioContext;
          if (!AC) return;
          state.audioCtx = new AC();
        }
        if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
        const t = state.audioCtx.currentTime;
        const osc = state.audioCtx.createOscillator();
        const gain = state.audioCtx.createGain();
        osc.type = isSnap ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(isSnap ? 980 : 620, t);
        osc.frequency.exponentialRampToValueAtTime(isSnap ? 440 : 280, t + 0.025);
        gain.gain.setValueAtTime(isSnap ? 0.09 : 0.035, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
        osc.connect(gain);
        gain.connect(state.audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.032);
      } catch (e) {}
    }

    let missionToastTimer = null;
    let missionFlashTimer = null;

    function playClearChime() {
      try {
        if (navigator && typeof navigator.vibrate === 'function') {
          navigator.vibrate([18, 30, 28]);
        }
      } catch (e) {}
      if (!state.soundOn) return;
      try {
        if (!state.audioCtx) {
          const AC = global.AudioContext || global.webkitAudioContext;
          if (!AC) return;
          state.audioCtx = new AC();
        }
        if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
        const ctx = state.audioCtx;
        const t0 = ctx.currentTime;
        const notes = [523.25, 659.25, 783.99];
        notes.forEach(function (freq, i) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const start = t0 + i * 0.075;
          osc.type = i === 2 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.24);
        });
      } catch (e) {}
    }

    function triggerMissionClearFx(goalText) {
      const toast = $('missionToast');
      if (toast) {
        toast.innerHTML =
          '<div class="mission-toast-title">✓ MISSION CLEAR</div>' +
          '<div class="mission-toast-sub">' + M.render(goalText || '') + '</div>';
        toast.classList.add('is-show');
        if (missionToastTimer) clearTimeout(missionToastTimer);
        missionToastTimer = setTimeout(function () {
          toast.classList.remove('is-show');
        }, 2600);
      }
      const stagePane = document.querySelector('.stage-pane');
      if (stagePane) {
        stagePane.classList.remove('is-mission-flash');
        void stagePane.offsetWidth;
        stagePane.classList.add('is-mission-flash');
        if (missionFlashTimer) clearTimeout(missionFlashTimer);
        missionFlashTimer = setTimeout(function () {
          stagePane.classList.remove('is-mission-flash');
        }, 1150);
      }
    }

    function getModQuizCounts(modId) {
      const sum = (global.VernierStepD && global.VernierStepD.getProgressSummary)
        ? global.VernierStepD.getProgressSummary()
        : null;
      const mp = (sum && sum.byMod && sum.byMod[modId]) || null;
      return mp ? { cleared: mp.cleared || 0, total: mp.total || 0 } : { cleared: 0, total: 3 };
    }

    function updateModQuizButtons() {
      const mod = currentMod();
      if (!mod) return;
      const qc = getModQuizCounts(mod.id);
      const isMaster = qc.total > 0 && qc.cleared >= qc.total;
      const labelRatio = qc.cleared + '/' + qc.total;
      const stageBtn = $('btnStageModQuiz');
      const stageBadge = $('stageQuizBadge');
      if (stageBadge) stageBadge.textContent = labelRatio;
      if (stageBtn) stageBtn.classList.toggle('is-master', isMaster);
      const guideBtn = $('btnGuideModQuiz');
      if (guideBtn) {
        guideBtn.textContent = (isMaster ? '✓ ' : '') + 'この単元のクイズを解く (' + labelRatio + ') →';
      }
      document.querySelectorAll('.mod-quiz-cta[data-lesson-quiz-cta]').forEach(function (b) {
        b.textContent = (isMaster ? '✓ ' : '') + 'この単元のクイズを解く (' + labelRatio + ') →';
      });
    }

    function getTrackBounds(meta) {
      if (state.order === 0.1) {
        const span = (meta.max - meta.min) * 0.15;
        let lo = state.fineCenter - span / 2;
        let hi = state.fineCenter + span / 2;
        if (lo < meta.min) { hi += (meta.min - lo); lo = meta.min; }
        if (hi > meta.max) { lo -= (hi - meta.max); hi = meta.max; }
        return { min: Math.max(meta.min, lo), max: Math.min(meta.max, hi) };
      }
      return { min: meta.min, max: meta.max };
    }

    function setParam(key, rawVal, silent) {
      const mod = currentMod();
      const meta = mod.params.find(function (p) { return p.key === key; });
      if (!meta) return;
      let val = Math.max(meta.min, Math.min(meta.max, rawVal));

      // Magnetic snap to critical points
      const snaps = (mod.snaps && mod.snaps[key]) || [];
      const snapTol = (meta.max - meta.min) * (state.order === 0.1 ? 0.006 : 0.02);
      let snapped = false;
      for (let i = 0; i < snaps.length; i++) {
        if (Math.abs(val - snaps[i]) <= snapTol) {
          val = snaps[i];
          snapped = true;
          break;
        }
      }

      if (!snapped) {
        const effStep = state.order === 0.1 ? meta.step * 0.2 : meta.step;
        val = Math.round(val / effStep) * effStep;
        val = Math.max(meta.min, Math.min(meta.max, val));
      }

      const prev = state.params[key];
      state.params[key] = val;

      if (!silent && prev !== undefined && Math.abs(prev - val) > 1e-7) {
        const snapSig = snapped ? (key + ':' + val) : '';
        if (snapped && state.lastSnapKey !== snapSig) {
          playTick(true);
          state.lastSnapKey = snapSig;
        } else if (!snapped) {
          state.lastSnapKey = '';
          if (Math.floor(prev / meta.step) !== Math.floor(val / meta.step)) playTick(false);
        }
      }

      updateHUD();
      updateParamChips();
      updateVernierUI();
      scheduleRender();
    }

    function applyPreset(presetParams) {
      Object.keys(presetParams).forEach(function (k) {
        setParam(k, presetParams[k], true);
      });
      const meta = currentParamMeta();
      state.fineCenter = state.params[meta.key];
      playTick(true);
      updateVernierUI();
      scheduleRender();
    }

    function updateHUD() {
      const mod = currentMod();
      $('formulaOverlay').innerHTML = '<span class="math-expr">' + mod.equation(state.params, state.selectedKey) + '</span>';
      const crit = mod.critical ? mod.critical(state.params) : null;
      const badge = $('criticalBadge');
      if (crit) {
        badge.textContent = crit.label || crit.text || '';
        const isHot = crit.type === 'crit' || crit.tone === 'amber' || crit.tone === 'vermilion';
        badge.className = 'critical-badge is-visible' + (isHot ? ' is-snapped' : '');
      } else {
        badge.textContent = '';
        badge.className = 'critical-badge';
      }
      $('dragHint').textContent = mod.hint || '';
      updateMissionUI();
    }

    const MISSION_KEY = 'vernier-mission-cleared';
    let missionCleared = {};
    try { missionCleared = JSON.parse(localStorage.getItem(MISSION_KEY) || '{}') || {}; } catch (e) { missionCleared = {}; }
    let missionHintOpen = false;
    let lastMissionModId = '';

    function saveMissionCleared() {
      try { localStorage.setItem(MISSION_KEY, JSON.stringify(missionCleared)); } catch (e) {}
    }

    function updateMissionUI() {
      const strip = $('missionStrip');
      if (!strip) return;
      const mod = currentMod();
      const pack = (global.VERNIER_MISSIONS || {})[mod.id];
      if (!pack || !pack.mission) {
        strip.innerHTML = '';
        strip.style.display = 'none';
        return;
      }
      strip.style.display = '';
      if (lastMissionModId !== mod.id) {
        lastMissionModId = mod.id;
        missionHintOpen = false;
      }
      const m = pack.mission;
      let hit = false;
      try { hit = Boolean(m.check(state.params)); } catch (e) { hit = false; }
      const wasCleared = Boolean(missionCleared[mod.id]);
      if (hit && !wasCleared) {
        missionCleared[mod.id] = true;
        saveMissionCleared();
        playClearChime();
        triggerMissionClearFx(m.goal);
      }
      const cleared = Boolean(missionCleared[mod.id]);
      const clearedCount = Object.keys(missionCleared).filter(function (k) { return missionCleared[k]; }).length;
      const qc = getModQuizCounts(mod.id);
      const qRatio = qc.cleared + '/' + qc.total;
      strip.className = 'mission-strip' + (hit ? ' is-hit' : '') + (cleared ? ' is-cleared' : '');
      strip.innerHTML =
        '<div class="mission-top">' +
        '<span class="mission-badge">' + (hit ? '✓ CLEAR!' : (cleared ? '✓ クリア済' : 'MISSION')) + '</span>' +
        '<span class="mission-prog">' + clearedCount + '/' + CARTRIDGES.length + '</span>' +
        '<button type="button" class="mission-hint-btn" data-toggle-mhint="1">' + (missionHintOpen ? 'ヒントを閉じる' : 'ヒント') + '</button>' +
        '<button type="button" class="mission-quiz-btn" data-open-mod-quiz="1">' + (cleared ? '単元クイズへ (' + qRatio + ') →' : 'クイズ (' + qRatio + ')') + '</button>' +
        '</div>' +
        '<div class="mission-goal">' + M.render(m.goal) + '</div>' +
        (missionHintOpen ? '<div class="mission-hint">' + M.render(m.hint) + '</div>' : '');
      updateModQuizButtons();
    }

    function updateParamChips() {
      const mod = currentMod();
      const wrap = $('paramChips');
      wrap.innerHTML = mod.params.map(function (pm) {
        const val = state.params[pm.key];
        const digits = pm.step >= 1 ? 0 : 2;
        const sel = pm.key === state.selectedKey ? ' is-selected' : '';
        return '<button type="button" class="param-chip' + sel + '" data-pkey="' + pm.key + '">' +
          '<span class="p-sym">' + pm.label + '</span>' +
          '<span class="p-val">' + S.fmtNum(val, digits) + (pm.unit ? ' ' + pm.unit : '') + '</span>' +
          '</button>';
      }).join('');
    }

    function drawVernierTicks() {
      const svg = $('vernierScaleSvg');
      let lines = '';
      for (let i = 0; i <= 40; i++) {
        const x = (i / 40) * 100;
        const major = i % 10 === 0;
        const mid = i % 5 === 0;
        const y2 = major ? 18 : (mid ? 12 : 7);
        const op = major ? 0.5 : (mid ? 0.32 : 0.18);
        lines += '<line x1="' + x + '%" y1="0" x2="' + x + '%" y2="' + y2 + '" stroke="currentColor" stroke-opacity="' + op + '" stroke-width="1"/>';
      }
      svg.innerHTML = lines;
    }

    function updateVernierUI() {
      const mod = currentMod();
      const meta = currentParamMeta();
      const val = state.params[meta.key];
      const bounds = getTrackBounds(meta);
      const pct = Math.max(0, Math.min(100, ((val - bounds.min) / (bounds.max - bounds.min)) * 100));
      const digits = meta.step >= 1 && state.order >= 1 ? 0 : 2;

      $('vernierName').textContent = meta.label;
      $('vernierReadout').textContent = S.fmtNum(val, digits) + (meta.unit ? ' ' + meta.unit : '');
      $('vernierFill').style.width = pct + '%';
      $('vernierCursor').style.left = pct + '%';
      $('limMin').textContent = S.fmtNum(bounds.min, digits);
      $('limMax').textContent = S.fmtNum(bounds.max, digits);
      $('limSnapHint').textContent = state.order === 0.1 ? '微調ズーム中（±15%拡大）' : '臨界点に磁気スナップ';

      const track = $('vernierTrack');
      const snaps = (mod.snaps && mod.snaps[meta.key]) || [];
      const isSnapped = snaps.some(function (sv) { return Math.abs(val - sv) < 1e-6; });
      track.classList.toggle('is-snapped', isSnapped);
      track.classList.toggle('is-fine', state.order === 0.1);

      const notchesEl = $('vernierNotches');
      notchesEl.innerHTML = snaps.filter(function (sv) {
        return sv >= bounds.min && sv <= bounds.max;
      }).map(function (sv) {
        const np = ((sv - bounds.min) / (bounds.max - bounds.min)) * 100;
        return '<div class="vernier-notch" style="left:' + np + '%"></div>';
      }).join('');
    }

    function renderTriggers(containerId) {
      const mod = currentMod();
      const el = $(containerId);
      if (!el) return;
      el.innerHTML = (mod.guide.triggers || []).map(function (tr, idx) {
        return '<button type="button" class="trigger-chip" data-trig="' + idx + '"><span class="dot"></span><span>' + tr.label + '</span></button>';
      }).join('');
    }

    function renderProofHtml(proof, uid) {
      if (!proof) return '';
      const first = proof.steps[0];
      const btns = proof.steps.map(function (st, i) {
        return '<button type="button" class="proof-step-btn' + (i === 0 ? ' is-active' : '') + '" data-pstep="' + i + '">' + (st.label || ('Step ' + (i + 1))) + '</button>';
      }).join('');
      return '<div class="proof-box" data-proof-uid="' + uid + '">' +
        '<div class="proof-svg-wrap">' + proof.svg + '</div>' +
        '<div class="proof-step-tabs">' + btns + '</div>' +
        '<div class="proof-step-detail">' +
        '<div class="proof-math">' + M.render(first.math) + '</div>' +
        '<div class="proof-note">' + M.render(first.note) + '</div>' +
        '</div>' +
        '</div>';
    }

    function bindProofHighlight(rootEl, proof) {
      if (!rootEl || !proof) return;
      const box = rootEl.querySelector('.proof-box');
      if (!box) return;
      const applyStep = function (idx) {
        const st = proof.steps[idx];
        if (!st) return;
        const wrap = box.querySelector('.proof-svg-wrap');
        wrap.classList.add('has-focus');
        wrap.querySelectorAll('[data-hl]').forEach(function (el) {
          var hid = el.getAttribute('data-hl'); el.classList.toggle('is-lit', Array.isArray(st.hl) ? st.hl.indexOf(hid) !== -1 : st.hl === hid);
        });
        box.querySelectorAll('.proof-step-btn').forEach(function (btn, bi) {
          btn.classList.toggle('is-active', bi === idx);
        });
        box.querySelector('.proof-math').innerHTML = M.render(st.math);
        box.querySelector('.proof-note').innerHTML = M.render(st.note);
      };
      applyStep(0);
      box.addEventListener('click', function (ev) {
        const btn = ev.target.closest('.proof-step-btn');
        if (!btn) return;
        applyStep(Number(btn.getAttribute('data-pstep')) || 0);
        playTick(false);
      });
    }

    function buildLessonInnerHtml(mod, isModal) {
      const L = mod.lesson;
      const basicsHtml = (L.basics || []).map(function (b) {
        return '<div class="basics-item"><span class="basics-term">' + M.render(b.sym || b.term || '') + '</span><span class="basics-desc">' + M.render(b.text || b.desc || '') + '</span></div>';
      }).join('');

      const pitfallsHtml = (L.pitfalls || []).map(function (pf) {
        return '<div class="pitfall-item"><div class="pitfall-ng">' + M.render(pf.ng) + '</div><div class="pitfall-ok">' + M.render(pf.ok) + '</div></div>';
      }).join('');

      const applyHtml = (L.apply || []).map(function (ap, idx) {
        return '<div class="apply-item">' +
          '<div class="apply-head">' + M.render(ap.title || ap.head || '') + '</div>' +
          '<div class="apply-desc">' + M.render(ap.desc || '') + '</div>' +
          '<button type="button" class="apply-action" data-apply="' + idx + '">' + (ap.action || '盤面で実験する') + '</button>' +
          '</div>';
      }).join('');

      const headRow = isModal ? '' :
        '<div class="lesson-head-row">' +
        '<div class="lesson-title">' + mod.tag + ' — ' + mod.title + '</div>' +
        '<button type="button" class="open-lesson-btn" data-open-lesson-modal="1">全画面で読む</button>' +
        '</div>';

      const fnd = (global.VERNIER_FOUNDATIONS || {})[mod.id];
      const fndHtml = fnd ? (
        '<div class="foundation-card">' +
          '<div class="lesson-block-title">00 / そもそも何？（超基礎・1行たとえ）</div>' +
          '<div class="foundation-oneliner">' + M.render(fnd.oneLiner) + '</div>' +
          '<div class="foundation-see"><span class="foundation-see-lbl">盤面で見る場所：</span>' + M.render(fnd.see) + '</div>' +
          (fnd.prereq && fnd.prereq.length ? '<div class="foundation-prereq"><span class="foundation-pre-lbl">前提ことば：</span>' + fnd.prereq.map(function (k) { return M.render('[[' + k + ']]'); }).join(' ') + '</div>' : '') +
        '</div>'
      ) : '';

      return headRow + fndHtml +
        '<div><div class="lesson-block-title">01 / 基礎チェック（記号と前提）</div><div class="basics-list">' + basicsHtml + '</div></div>' +
        (L.essence ? '<div><div class="lesson-block-title">02 / 概念の本質（なぜ成り立つか）</div><div class="guide-intuition">' + M.render(L.essence) + '</div></div>' : '') +
        (function () {
          const fg = (global.VERNIER_FORMULA_GUIDE || {})[mod.id];
          if (!fg) return '';
          const partsHtml = (fg.parts || []).map(function (pt) {
            return '<div class="formula-part-row">' +
              '<span class="formula-part-sym">' + M.render(pt.sym) + '</span>' +
              '<span class="formula-part-desc">' + M.render(pt.desc) + '</span>' +
              '</div>';
          }).join('');
          return '<div class="formula-card">' +
            '<div class="lesson-block-title">主公式の読み方（パーツ解剖＆1行検算）</div>' +
            '<div class="formula-main">' + M.render(fg.main) + '</div>' +
            '<div class="formula-parts">' + partsHtml + '</div>' +
            (fg.example ? '<div class="formula-example"><span class="formula-ex-lbl">1行検算</span><span class="formula-ex-body">' + M.render(fg.example) + '</span></div>' : '') +
            '</div>';
        })() +
        (L.proof ? '<div><div class="lesson-block-title">03 / ' + M.render(L.proof.title || '図解証明') + '</div>' + renderProofHtml(L.proof, isModal ? 'modal' : 'inline') + '</div>' : '') +
        '<div><div class="lesson-block-title">04 / よくある落とし穴</div><div class="pitfall-list">' + pitfallsHtml + '</div></div>' +
        '<div><div class="lesson-block-title">05 / 応用の仕方・盤面実験</div><div class="apply-list">' + applyHtml +
        (function () {
          const dr = (global.VERNIER_DRILLS || {})[mod.id];
          if (!dr) return '';
          return '<div class="drill-card">' +
            '<div class="drill-head"><span class="drill-badge">1分実戦ドリル</span><span class="drill-sub">きれいな数値で即演習</span></div>' +
            '<div class="drill-q">' + M.render(dr.q) + '</div>' +
            '<div class="drill-actions">' +
            '<button type="button" class="drill-toggle-btn" data-drill-toggle="1">答え・解説を見る</button>' +
            '<button type="button" class="apply-action drill-apply-btn" data-drill-apply="' + mod.id + '">盤面で再現</button>' +
            '</div>' +
            '<div class="drill-answer">' +
            '<div class="drill-ans-val">答：' + M.render(dr.ans) + '</div>' +
            '<div class="drill-ans-exp">' + M.render(dr.exp) + '</div>' +
            '</div>' +
            '</div>';
        })() +
        '</div></div>' +
        (function () {
          const pack = (global.VERNIER_MISSIONS || {})[mod.id];
          const tplHtml = (pack && pack.template && pack.template.length)
            ? '<div><div class="lesson-block-title">06 / 答案の型（入試記述3行テンプレート）</div><div class="template-list">' +
              pack.template.map(function (ln) { return '<div class="template-line">' + M.render(ln) + '</div>'; }).join('') +
              '</div></div>'
            : '';
          const qcBtn = getModQuizCounts(mod.id);
          const quizBtn = '<button type="button" class="mod-quiz-cta" data-open-mod-quiz="1" data-lesson-quiz-cta="1">' + (qcBtn.total > 0 && qcBtn.cleared >= qcBtn.total ? '✓ ' : '') + 'この単元のクイズを解く (' + qcBtn.cleared + '/' + qcBtn.total + ') →</button>';
          return tplHtml + quizBtn;
        })();
    }

    function updateGuideAndLesson() {
      const mod = currentMod();
      $('trigTag').textContent = mod.tag;
      $('trigTitle').textContent = mod.title;
      $('guidePattern').innerHTML = M.render(mod.guide.pattern);
      $('guideSteps').innerHTML = (mod.guide.steps || []).map(function (st) {
        return '<li>' + M.render(st) + '</li>';
      }).join('');
      renderTriggers('quickTriggers');
      renderTriggers('guideTriggers');

      const inlineCard = $('inlineLessonCard');
      inlineCard.innerHTML = buildLessonInnerHtml(mod, false);
      bindProofHighlight(inlineCard, mod.lesson.proof);
    }

    const LAST_STATE_KEY = 'vernier_last_state_v1';
    let bootReady = false;
    function loadLastState() {
      try {
        const raw = localStorage.getItem(LAST_STATE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    }
    function saveLastState() {
      if (!bootReady) return;
      try {
        const cur = CARTRIDGES[state.modIdx];
        localStorage.setItem(LAST_STATE_KEY, JSON.stringify({
          moduleId: cur ? cur.id : null,
          mobileTab: state.mobileTab || 'dial',
          desktopDoc: state.desktopDoc || 'guide',
          viewMode: (S && S.cam && S.cam.mode) || '2d'
        }));
      } catch (e) {}
    }

    function selectModule(idxOrId) {
      let idx = typeof idxOrId === 'number' ? idxOrId : CARTRIDGES.findIndex(function (c) { return c.id === idxOrId; });
      if (idx < 0 || idx >= CARTRIDGES.length) idx = 0;
      state.modIdx = idx;
      const mod = currentMod();
      state.params = {};
      mod.params.forEach(function (pm) { state.params[pm.key] = pm.def; });
      state.selectedKey = mod.params[0].key;
      state.order = 1;
      state.fineCenter = state.params[state.selectedKey];
      state.lastSnapKey = '';
      document.querySelectorAll('.order-btn').forEach(function (b) {
        b.classList.toggle('is-active', Number(b.getAttribute('data-order')) === 1);
      });
      S.cam.panX = 0; S.cam.panY = 0; S.cam.zoom = 1;
      updateHUD();
      updateParamChips();
      updateVernierUI();
      updateGuideAndLesson();
      scheduleRender();
      saveLastState();
    }

    function openCatalogModal(initialSubj) {
      if (initialSubj) state.catalogSubj = initialSubj;
      renderCatalogBody();
      $('catalogModal').classList.add('is-open');
    }

    function closeCatalogModal() {
      $('catalogModal').classList.remove('is-open');
    }

    function renderCatalogBody() {
      document.querySelectorAll('.subj-tab').forEach(function (t) {
        t.classList.toggle('is-active', t.getAttribute('data-subj') === state.catalogSubj);
      });
      const qRaw = String(state.catalogQuery || '').trim();
      const q = qRaw.toLowerCase();
      if ($('btnClearCatSearch')) $('btnClearCatSearch').style.display = qRaw ? 'inline-flex' : 'none';
      document.querySelectorAll('.cat-quick-tag').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-qtag') === qRaw);
      });
      const body = $('catalogBody');

      if (state.catalogSubj === 'glossary') {
        const keys = Object.keys(GLOSSARY).filter(function (k) {
          if (!q) return true;
          const g = GLOSSARY[k];
          const hay = (k + ' ' + (g.read || '') + ' ' + (g.cat || '') + ' ' + (g.def || '') + ' ' + (g.vs || '')).toLowerCase();
          return hay.indexOf(q) !== -1;
        });
        if (!keys.length) {
          body.innerHTML = '<div class="cat-empty">一致する用語が見つかりません。検索語を変えてお試しください。</div>';
          return;
        }
        body.innerHTML = keys.map(function (k) {
          const g = GLOSSARY[k];
          return '<div class="gloss-card">' +
            '<div class="gloss-head">' +
            '<span class="gloss-term">' + k + ' <span class="gloss-read">(' + g.read + ')</span></span>' +
            '<span class="tp-cat">' + g.cat + '</span>' +
            '</div>' +
            '<div class="gloss-def">' + M.render(g.def) + '</div>' +
            '<div class="gloss-vs">' + M.render(g.vs) + '</div>' +
            '</div>';
        }).join('');
        return;
      }

      const filtered = CARTRIDGES.filter(function (c) {
        if (state.catalogSubj !== 'all' && c.subject !== state.catalogSubj) return false;
        if (!q) return true;
        const hay = [
          c.title, c.subtitle, c.field, c.tag, c.subjectLabel,
          (c.guide && c.guide.pattern) || '',
          (c.tags || []).join(' ')
        ].join(' ').toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      if (!filtered.length) {
        body.innerHTML = '<div class="cat-empty">一致する単元・定石が見つかりません。タブを「すべて」にするか検索語を変更してください。</div>';
        return;
      }

      const qProg = (global.VernierStepD && global.VernierStepD.getProgressSummary)
        ? global.VernierStepD.getProgressSummary()
        : { totalQ: 0, clearedQ: 0, wrongQ: 0, unsolvedQ: 0, pct: 0, byMod: {} };
      const byModProg = qProg.byMod || {};
      function getModStatus(cid) {
        const mp = byModProg[cid] || { total: 0, cleared: 0, wrong: 0, unsolved: 0 };
        const mDone = Boolean(missionCleared[cid]);
        const rem = Math.max(0, mp.total - mp.cleared);
        if (mp.wrong > 0) {
          return { cls: 'is-weak', label: mp.cleared + '/' + mp.total + '・苦手' + mp.wrong, mDone: mDone };
        }
        if (mp.total > 0 && rem === 0) {
          return { cls: 'is-master', label: mDone ? '100% 完' : mp.total + '/' + mp.total + '・実技未', mDone: mDone };
        }
        if (mp.cleared > 0) {
          return { cls: 'is-mid', label: mp.cleared + '/' + mp.total + '・残' + rem, mDone: mDone };
        }
        if (mDone) return { cls: 'is-mid', label: '実技済・0/' + mp.total, mDone: true };
        return { cls: 'is-new', label: '', mDone: false };
      }

      let clearedMissions = 0;
      let subTotalQ = 0;
      let subClearedQ = 0;
      let subWrongQ = 0;
      let subUnsolvedQ = 0;
      const scopeMods = (state.catalogSubj === 'all') ? CARTRIDGES : filtered;
      const heatCells = scopeMods.map(function (c) {
        const st = getModStatus(c.id);
        if (st.mDone) clearedMissions++;
        const mp = byModProg[c.id] || { total: 0, cleared: 0, wrong: 0, unsolved: 0 };
        subTotalQ += mp.total || 0;
        subClearedQ += mp.cleared || 0;
        subWrongQ += mp.wrong || 0;
        subUnsolvedQ += mp.unsolved || 0;
        return '<button type="button" class="heat-cell ' + st.cls + '" data-mod-id="' + c.id + '" title="' + c.title + (st.label ? ' (' + st.label + ')' : ' (未挑戦)') + '"></button>';
      }).join('');
      const mRemain = Math.max(0, scopeMods.length - clearedMissions);
      const qRemain = subUnsolvedQ + subWrongQ;
      const subPct = subTotalQ > 0 ? Math.round((subClearedQ / subTotalQ) * 100) : 0;
      const scopeTitle = (state.catalogSubj === 'all')
        ? 'クイズ完全制覇'
        : ((scopeMods[0] && scopeMods[0].subjectLabel) ? scopeMods[0].subjectLabel + ' 達成率' : '教科達成率');

      const masteryBanner = (!q)
        ? '<div class="mastery-panel">' +
          '<div class="qov-bar-head"><span>' + scopeTitle + ' <b>' + subPct + '%</b>（' + subClearedQ + '/' + subTotalQ + '問）</span><span>残 ' + qRemain + '問</span></div>' +
          '<div class="qov-bar-track"><div class="qov-bar-fill" style="width:' + subPct + '%"></div></div>' +
          '<div class="qov-chips">' +
          '<button type="button" class="qov-chip is-unsolved" data-cat-quiz-jump="unsolved">未挑戦 ' + subUnsolvedQ + '問 →</button>' +
          '<button type="button" class="qov-chip is-wrong" data-cat-quiz-jump="wrong">苦手 ' + subWrongQ + '問 →</button>' +
          '<button type="button" class="qov-chip is-mission" data-cat-quiz-jump="overview">実技残 ' + mRemain + '/' + scopeMods.length + '・一覧 →</button>' +
          '</div>' +
          '<div class="heat-grid" aria-label="' + scopeTitle + ' ' + scopeMods.length + '単元 習熟ヒートマップ（タップで移動）">' + heatCells + '</div>' +
          '<div class="heat-legend"><span class="hl-dot is-weak"></span>苦手あり <span class="hl-dot is-mid"></span>途中 <span class="hl-dot is-master"></span>全問クリア <span class="hl-dot is-new"></span>未挑戦（マスをタップで移動）</div>' +
          '</div>'
        : '';

      const groups = {};
      filtered.forEach(function (c) {
        const gKey = c.subjectLabel + ' / ' + c.field;
        if (!groups[gKey]) groups[gKey] = [];
        groups[gKey].push(c);
      });
      const curId = currentMod().id;
      body.innerHTML = masteryBanner + Object.keys(groups).map(function (gKey) {
        const items = groups[gKey].map(function (c) {
          const isCur = c.id === curId ? ' is-current' : '';
          const st = getModStatus(c.id);
          const tagHtml = (c.tags && c.tags.length)
            ? '<span class="cat-tag-row">' + c.tags.map(function (tg) {
                return '<span class="cat-tag-pill">' + (tg.charAt(0) === '#' ? tg : '#' + tg) + '</span>';
              }).join('') + '</span>'
            : '';
          const statPill = st.label
            ? '<span class="cat-stat-pill ' + st.cls + '">' + st.label + '</span>'
            : '';
          return '<button type="button" class="cat-item-btn' + isCur + (st.cls === 'is-weak' ? ' is-weak-card' : '') + '" data-mod-id="' + c.id + '">' +
            '<span class="cat-item-main">' +
            '<span class="cat-item-name">' + c.title + '</span>' +
            '<span class="cat-item-sub">' + c.subtitle + '</span>' +
            tagHtml +
            '</span>' +
            '<span class="cat-item-right">' + statPill + '<span class="cat-item-badge">' + (isCur ? '使用中' : c.tag) + '</span></span>' +
            '</button>';
        }).join('');
        return '<div class="field-group"><div class="field-heading">' + gKey + '</div>' + items + '</div>';
      }).join('');
    }

    function openLessonModal() {
      const mod = currentMod();
      $('lessonModalTitle').textContent = mod.tag + ' — ' + mod.title;
      const body = $('lessonModalBody');
      body.innerHTML = buildLessonInnerHtml(mod, true);
      bindProofHighlight(body, mod.lesson.proof);
      $('lessonModal').classList.add('is-open');
    }

    function closeLessonModal() {
      $('lessonModal').classList.remove('is-open');
    }

    function openTermPopover(key) {
      const g = GLOSSARY[key];
      if (!g) return;
      $('tpName').textContent = key;
      $('tpRead').textContent = g.read ? '(' + g.read + ')' : '';
      $('tpCat').textContent = g.cat || '';
      $('tpDef').innerHTML = M.render(g.def);
      $('tpVs').innerHTML = M.render(g.vs || '');
      const jumpBtn = $('tpJumpBtn');
      if (g.modId && g.modId !== currentMod().id) {
        jumpBtn.style.display = 'inline-flex';
        jumpBtn.setAttribute('data-jump-mod', g.modId);
      } else {
        jumpBtn.style.display = 'none';
      }
      $('termPopover').classList.add('is-open');
      playTick(false);
    }

    function closeTermPopover() {
      $('termPopover').classList.remove('is-open');
    }

    function setMobileTab(tab) {
      state.mobileTab = tab;
      document.querySelectorAll('.pane-tab').forEach(function (b) {
        const on = b.getAttribute('data-tab') === tab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      $('secDial').classList.toggle('is-hidden-mobile', tab !== 'dial');
      $('secGuide').classList.toggle('is-hidden-mobile', tab !== 'guide');
      $('secLesson').classList.toggle('is-hidden-mobile', tab !== 'lesson');
      saveLastState();
    }

    function setDesktopDoc(doc) {
      state.desktopDoc = doc;
      document.querySelectorAll('.doc-seg-btn').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-doc') === doc);
      });
      $('secGuide').classList.toggle('is-shown-desktop', doc === 'guide');
      $('secGuide').classList.toggle('is-hidden-desktop', doc !== 'guide');
      $('secLesson').classList.toggle('is-shown-desktop', doc === 'lesson');
      $('secLesson').classList.toggle('is-hidden-desktop', doc !== 'lesson');
      saveLastState();
    }

    function setViewMode(mode) {
      S.cam.mode = mode;
      $('btnView2D').classList.toggle('is-active', mode === '2d');
      $('btnView3D').classList.toggle('is-active', mode === '3d');
      if (mode === '3d') {
        S.animateCamera({ yaw: -0.58, pitch: 0.38, panX: 0, panY: 0, zoom: 1 });
      } else {
        S.animateCamera({ yaw: 0, pitch: 0, panX: 0, panY: 0, zoom: 1 });
      }
      scheduleRender();
      saveLastState();
    }

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scheduleRender();
    }

    function render() {
      state.rafId = 0;
      const rect = canvas.parentElement.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      if (W < 2 || H < 2) return;
      const pal = getPalette();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = pal.bgStage;
      ctx.fillRect(0, 0, W, H);

      // Camera tween interpolation
      if (S.cam.tween) {
        const tw = S.cam.tween;
        const rawT = Math.min(1, (performance.now() - tw.start) / tw.duration);
        const e = 1 - Math.pow(1 - rawT, 3);
        S.cam.yaw = tw.from.yaw + (tw.to.yaw - tw.from.yaw) * e;
        S.cam.pitch = tw.from.pitch + (tw.to.pitch - tw.from.pitch) * e;
        S.cam.panX = tw.from.panX + (tw.to.panX - tw.from.panX) * e;
        S.cam.panY = tw.from.panY + (tw.to.panY - tw.from.panY) * e;
        S.cam.zoom = tw.from.zoom + (tw.to.zoom - tw.from.zoom) * e;
        if (rawT >= 1) {
          S.cam.tween = null;
        } else {
          scheduleRender();
        }
      }

      const mod = currentMod();
      mod.draw(ctx, W, H, state.params, pal, state.drag);
    }

    function scheduleRender() {
      if (!state.rafId) state.rafId = requestAnimationFrame(render);
    }

    // --- Vernier Track Pointer Control ---
    const track = $('vernierTrack');
    let trackDragging = false;
    function updateFromTrackClientX(clientX) {
      const rect = track.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const meta = currentParamMeta();
      const bounds = getTrackBounds(meta);
      setParam(meta.key, bounds.min + ratio * (bounds.max - bounds.min));
    }
    track.addEventListener('pointerdown', function (e) {
      trackDragging = true;
      track.setPointerCapture(e.pointerId);
      updateFromTrackClientX(e.clientX);
    });
    track.addEventListener('pointermove', function (e) {
      if (!trackDragging) return;
      updateFromTrackClientX(e.clientX);
    });
    track.addEventListener('pointerup', function () { trackDragging = false; });
    track.addEventListener('pointercancel', function () { trackDragging = false; });

    $('btnStepDec').addEventListener('click', function () {
      const meta = currentParamMeta();
      const delta = meta.step * (state.order === 0.1 ? 0.2 : (state.order === 10 ? 5 : 1));
      setParam(meta.key, state.params[meta.key] - delta);
    });
    $('btnStepInc').addEventListener('click', function () {
      const meta = currentParamMeta();
      const delta = meta.step * (state.order === 0.1 ? 0.2 : (state.order === 10 ? 5 : 1));
      setParam(meta.key, state.params[meta.key] + delta);
    });

    // --- Canvas Pointer (Drag handle / 2D Pan / 3D Orbit / Pinch Zoom / Double-tap FIT) ---
    canvas.addEventListener('pointerdown', function (e) {
      canvas.setPointerCapture(e.pointerId);
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      state.pointers.set(e.pointerId, { x: x, y: y });

      const now = Date.now();
      if (state.pointers.size === 1 && now - state.lastTapTime < 280) {
        S.animateCamera({ yaw: S.cam.mode === '3d' ? -0.58 : 0, pitch: S.cam.mode === '3d' ? 0.38 : 0, panX: 0, panY: 0, zoom: 1 });
        scheduleRender();
      }
      state.lastTapTime = now;

      if (state.pointers.size === 1) {
        const mod = currentMod();
        if (mod.drag && mod.drag.hit) {
          const hitRes = mod.drag.hit(x, y, rect.width, rect.height, state.params);
          if (hitRes) {
            state.drag.active = true;
            state.drag.which = hitRes;
            canvas.classList.add('is-dragging');
            scheduleRender();
            return;
          }
        }
        canvas.classList.add('is-dragging');
      } else if (state.pointers.size === 2) {
        state.drag.active = false;
        const pts = Array.from(state.pointers.values());
        state.lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!state.pointers.has(e.pointerId)) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const prev = state.pointers.get(e.pointerId);
      const dx = x - prev.x;
      const dy = y - prev.y;
      state.pointers.set(e.pointerId, { x: x, y: y });

      if (state.pointers.size === 2) {
        const pts = Array.from(state.pointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (state.lastPinchDist > 4) {
          S.cam.zoom = Math.max(0.45, Math.min(3.5, S.cam.zoom * (dist / state.lastPinchDist)));
          scheduleRender();
        }
        state.lastPinchDist = dist;
        return;
      }

      if (state.drag.active) {
        const mod = currentMod();
        const fingerOffset = e.pointerType === 'touch' ? -24 : 0;
        if (mod.drag && mod.drag.move) {
          mod.drag.move(x, y + fingerOffset, rect.width, rect.height, state.params, setParam, state.drag.which);
        }
        return;
      }

      if (S.cam.mode === '3d') {
        S.cam.tween = null;
        S.cam.yaw += dx * 0.008;
        S.cam.pitch = Math.max(-1.2, Math.min(1.2, S.cam.pitch + dy * 0.008));
      } else {
        S.cam.panX += dx;
        S.cam.panY += dy;
      }
      scheduleRender();
    });

    function endPointer(e) {
      state.pointers.delete(e.pointerId);
      if (state.pointers.size === 0) {
        state.drag.active = false;
        state.drag.which = null;
        canvas.classList.remove('is-dragging');
        scheduleRender();
      }
    }
    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);

    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.09 : 0.92;
      S.cam.zoom = Math.max(0.45, Math.min(3.5, S.cam.zoom * factor));
      scheduleRender();
    }, { passive: false });

    // --- UI Event Bindings ---
    $('paramChips').addEventListener('click', function (e) {
      const btn = e.target.closest('.param-chip');
      if (!btn) return;
      state.selectedKey = btn.getAttribute('data-pkey');
      state.fineCenter = state.params[state.selectedKey];
      updateHUD();
      updateParamChips();
      updateVernierUI();
      playTick(false);
    });

    document.querySelectorAll('.order-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.order = Number(btn.getAttribute('data-order')) || 1;
        state.fineCenter = state.params[state.selectedKey];
        document.querySelectorAll('.order-btn').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        updateVernierUI();
        playTick(false);
      });
    });

    document.querySelectorAll('.pane-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMobileTab(btn.getAttribute('data-tab'));
      });
    });

    document.querySelectorAll('.doc-seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setDesktopDoc(btn.getAttribute('data-doc'));
      });
    });

    $('btnView2D').addEventListener('click', function () { setViewMode('2d'); });
    $('btnView3D').addEventListener('click', function () { setViewMode('3d'); });
    $('btnViewFit').addEventListener('click', function () {
      S.animateCamera({ yaw: S.cam.mode === '3d' ? -0.58 : 0, pitch: S.cam.mode === '3d' ? 0.38 : 0, panX: 0, panY: 0, zoom: 1 });
      scheduleRender();
    });

    $('btnSound').addEventListener('click', function () {
      state.soundOn = !state.soundOn;
      $('btnSound').classList.toggle('is-active', state.soundOn);
      $('soundWave').style.display = state.soundOn ? '' : 'none';
      if (state.soundOn) playTick(true);
    });

    $('btnTheme').addEventListener('click', function () {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', state.theme);
      try { localStorage.setItem('vernier-theme', state.theme); } catch (e) {}
      scheduleRender();
    });

    $('btnReset').addEventListener('click', function () {
      selectModule(state.modIdx);
      playTick(true);
    });

    $('catalogTrigger').addEventListener('click', function () { openCatalogModal(); });
    $('btnCloseCatalog').addEventListener('click', closeCatalogModal);
    $('catalogModal').addEventListener('click', function (e) {
      if (e.target === $('catalogModal')) closeCatalogModal();
    });

    document.querySelectorAll('.subj-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.catalogSubj = tab.getAttribute('data-subj');
        renderCatalogBody();
      });
    });

    if ($('catalogSearchInput')) {
      $('catalogSearchInput').addEventListener('input', function (e) {
        state.catalogQuery = e.target.value || '';
        renderCatalogBody();
      });
    }
    if ($('btnClearCatSearch')) {
      $('btnClearCatSearch').addEventListener('click', function () {
        state.catalogQuery = '';
        if ($('catalogSearchInput')) $('catalogSearchInput').value = '';
        renderCatalogBody();
      });
    }
    document.querySelectorAll('.cat-quick-tag').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tg = btn.getAttribute('data-qtag') || '';
        state.catalogQuery = state.catalogQuery === tg ? '' : tg;
        if (state.catalogSubj === 'glossary') state.catalogSubj = 'all';
        if ($('catalogSearchInput')) $('catalogSearchInput').value = state.catalogQuery;
        renderCatalogBody();
      });
    });

    $('catalogBody').addEventListener('click', function (e) {
      const qJump = e.target.closest('[data-cat-quiz-jump]');
      if (qJump) {
        const flt = qJump.getAttribute('data-cat-quiz-jump') || 'overview';
        closeCatalogModal();
        if (global.VernierStepD && global.VernierStepD.openQuiz) {
          global.VernierStepD.openQuiz({ filter: flt });
        }
        playTick(true);
        return;
      }
      const btn = e.target.closest('.cat-item-btn, .heat-cell');
      if (!btn) return;
      selectModule(btn.getAttribute('data-mod-id'));
      closeCatalogModal();
      playTick(true);
    });

    $('btnGuideToLesson').addEventListener('click', openLessonModal);
    $('btnDesktopExpandLesson').addEventListener('click', openLessonModal);
    $('btnCloseLesson').addEventListener('click', closeLessonModal);
    $('lessonModal').addEventListener('click', function (e) {
      if (e.target === $('lessonModal')) closeLessonModal();
    });

    $('btnCloseTerm').addEventListener('click', closeTermPopover);
    $('termPopover').addEventListener('click', function (e) {
      if (e.target === $('termPopover')) closeTermPopover();
    });
    $('tpJumpBtn').addEventListener('click', function () {
      const modId = $('tpJumpBtn').getAttribute('data-jump-mod');
      if (modId) {
        selectModule(modId);
        closeTermPopover();
        closeLessonModal();
        closeCatalogModal();
        setMobileTab('dial');
      }
    });

    // Global delegated clicks: triggers, apply actions, inline lesson expand, glossary term links
    document.addEventListener('click', function (e) {
      const termBtn = e.target.closest('.term-link');
      if (termBtn) {
        e.stopPropagation();
        openTermPopover(termBtn.getAttribute('data-term'));
        return;
      }
      const trigBtn = e.target.closest('.trigger-chip');
      if (trigBtn) {
        const idx = Number(trigBtn.getAttribute('data-trig'));
        const tr = currentMod().guide.triggers[idx];
        if (tr) applyPreset(tr.params);
        return;
      }
      const applyBtn = e.target.closest('.apply-action[data-apply]');
      if (applyBtn) {
        const idx = Number(applyBtn.getAttribute('data-apply'));
        const ap = currentMod().lesson.apply[idx];
        if (ap && ap.params) {
          applyPreset(ap.params);
          closeLessonModal();
          setMobileTab('dial');
        }
        return;
      }
      const drillToggle = e.target.closest('[data-drill-toggle]');
      if (drillToggle) {
        const card = drillToggle.closest('.drill-card');
        if (card) {
          const open = card.classList.toggle('is-revealed');
          drillToggle.textContent = open ? '答えを隠す' : '答え・解説を見る';
        }
        return;
      }
      const drillApply = e.target.closest('[data-drill-apply]');
      if (drillApply) {
        const mid = drillApply.getAttribute('data-drill-apply');
        const dr = (global.VERNIER_DRILLS || {})[mid];
        if (dr && dr.params) {
          applyPreset(dr.params);
          closeLessonModal();
          setMobileTab('dial');
        }
        return;
      }
      const modQuizBtn = e.target.closest('[data-open-mod-quiz]');
      if (modQuizBtn) {
        closeLessonModal();
        if (global.VernierStepD && typeof global.VernierStepD.openQuiz === 'function') {
          global.VernierStepD.openQuiz({ filter: 'current', fresh: true });
        }
        return;
      }
      const expandBtn = e.target.closest('[data-open-lesson-modal]');
      if (expandBtn) {
        openLessonModal();
      }
    });

    // Restore saved theme
    try {
      const savedTheme = localStorage.getItem('vernier-theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        state.theme = savedTheme;
        document.documentElement.setAttribute('data-theme', savedTheme);
      }
    } catch (e) {}

    // Public API for future Camera/OCR payload injection
    // Resizable Pane Splitter (Stage vs Control Pane)
    (function initPaneSplitter() {
      const splitter = $('paneSplitter');
      const stagePane = document.querySelector('.stage-pane');
      const workspace = document.querySelector('.workspace');
      if (!splitter || !stagePane || !workspace) return;

      const KEY_M = 'vernier-split-m';
      const KEY_D = 'vernier-split-d';
      function isDesktop() { return window.innerWidth >= 900; }

      function applySplit(pct) {
        const clamped = Math.max(25, Math.min(75, pct));
        stagePane.style.flexBasis = clamped.toFixed(1) + '%';
        resizeCanvas();
        return clamped;
      }

      function restoreSplit() {
        try {
          const saved = parseFloat(localStorage.getItem(isDesktop() ? KEY_D : KEY_M));
          if (Number.isFinite(saved) && saved >= 25 && saved <= 75) {
            stagePane.style.flexBasis = saved.toFixed(1) + '%';
          } else {
            stagePane.style.flexBasis = '';
          }
        } catch (e) {}
      }
      restoreSplit();

      let dragging = false;
      let lastTap = 0;

      splitter.addEventListener('pointerdown', function (ev) {
        const now = Date.now();
        if (now - lastTap < 320) {
          // Double-tap resets to default proportion
          stagePane.style.flexBasis = '';
          try { localStorage.removeItem(isDesktop() ? KEY_D : KEY_M); } catch (e) {}
          resizeCanvas();
          lastTap = 0;
          return;
        }
        lastTap = now;
        dragging = true;
        splitter.classList.add('is-dragging');
        if (splitter.setPointerCapture) splitter.setPointerCapture(ev.pointerId);
        ev.preventDefault();
      });

      splitter.addEventListener('pointermove', function (ev) {
        if (!dragging) return;
        const rect = workspace.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const pct = isDesktop()
          ? ((ev.clientX - rect.left) / rect.width) * 100
          : ((ev.clientY - rect.top) / rect.height) * 100;
        const applied = applySplit(pct);
        try { localStorage.setItem(isDesktop() ? KEY_D : KEY_M, applied.toFixed(1)); } catch (e) {}
      });

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        splitter.classList.remove('is-dragging');
        resizeCanvas();
      }
      splitter.addEventListener('pointerup', endDrag);
      splitter.addEventListener('pointercancel', endDrag);
      window.addEventListener('resize', restoreSplit);
    })();

    global.VERNIER_API = {
      getCurrentModuleId: function () { return currentMod().id; },
      selectModule: selectModule,
      selectNextModule: function () {
        const nextIdx = (state.modIdx + 1) % CARTRIDGES.length;
        selectModule(nextIdx);
        return CARTRIDGES[nextIdx] ? CARTRIDGES[nextIdx].id : '';
      },
      refreshProgressUI: function () {
        updateMissionUI();
        updateModQuizButtons();
      },
      setParams: applyPreset,
      openGlossaryTerm: openTermPopover,
      loadPayload: function (payload) {
        if (!payload) return false;
        if (payload.expr && global.VernierExpr) global.VernierExpr.setCustomExpr(payload.expr);
        if (payload.moduleId) selectModule(payload.moduleId);
        if (payload.params) applyPreset(payload.params);
        if (payload.view === '3d' || payload.view === '2d') setViewMode(payload.view);
        return true;
      }
    };

    // Register Network-First SW only on real http/https origin
    if ((location.protocol === 'https:' || location.hostname === 'localhost') && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }

    drawVernierTicks();
    if ($('missionStrip')) {
      $('missionStrip').addEventListener('click', function (ev) {
        if (ev.target.closest('[data-toggle-mhint]')) {
          missionHintOpen = !missionHintOpen;
          updateMissionUI();
          playTick(false);
        }
      });
    }
    if (global.VernierStepD) global.VernierStepD.init();
    const savedView = loadLastState();
    const initMod = (savedView && savedView.moduleId && CARTRIDGES.some(function (c) { return c.id === savedView.moduleId; }))
      ? savedView.moduleId : 0;
    selectModule(initMod);
    if (savedView && (savedView.mobileTab === 'dial' || savedView.mobileTab === 'guide' || savedView.mobileTab === 'lesson')) {
      setMobileTab(savedView.mobileTab);
    }
    if (savedView && (savedView.desktopDoc === 'guide' || savedView.desktopDoc === 'lesson')) {
      setDesktopDoc(savedView.desktopDoc);
    }
    if (savedView && (savedView.viewMode === '2d' || savedView.viewMode === '3d')) {
      setViewMode(savedView.viewMode);
    }
    bootReady = true;
    saveLastState();
    resizeCanvas();
    global.addEventListener('resize', resizeCanvas);
  }

  bootApp();
})(window);
