(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  R.registerSim({
    id: 'vector_dot',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数C・ベクトル',
    tag: '高数C',
    title: 'ベクトルの内積と正射影',
    subtitle: 'a·b = |a||b|cosθ と直交条件・影の長さ',
    hint: 'ベクトル b の先端をドラッグ可（θ = 90° で直交スナップ）',
    params: [
      { key: 'ax', label: 'a の長さ', min: 0.5, max: 3.5, step: 0.05, def: 2.5, unit: '', color: 'vermilion' },
      { key: 'blen', label: 'b の長さ', min: 0.5, max: 3.5, step: 0.05, def: 2.2, unit: '', color: 'cyan' },
      { key: 'deg', label: 'なす角 θ', min: 0, max: 180, step: 1, def: 45, unit: '°', color: 'amber' }
    ],
    snaps: { ax: [1, 2, 3], blen: [1, 2, 3], deg: [0, 30, 45, 60, 90, 120, 180] },
    critical: function (p) {
      if (Math.abs(p.deg - 90) <= 1.5) return { label: '直交臨界：θ = 90°（内積 a·b = 0）', type: 'crit' };
      if (p.deg > 90) return { label: '鈍角：θ > 90°（内積が負・逆向きの影）', type: 'warn' };
      return null;
    },
    equation: function (p, ak) {
      const dot = p.ax * p.blen * Math.cos((p.deg * Math.PI) / 180);
      return 'a·b = ' + hl('ax', fmtNum(p.ax, 2), ak) + '×' + hl('blen', fmtNum(p.blen, 2), ak, 'cyan') +
        'cos' + hl('deg', fmtNum(p.deg, 0) + '°', ak, 'amber') + ' = ' + fmtNum(dot, 2);
    },
    draw: function (ctx, W, H, p, pal, dragInfo) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.14;
      const proj = S.makeProjector(W, H, baseScale, 0.45, 0.58);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.5, 4], [-3, 3.5], [-2, 2], ['x', 'y', 'a×b'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const rad = (p.deg * Math.PI) / 180;
      const bx = p.blen * Math.cos(rad);
      const by = p.blen * Math.sin(rad);
      const oPt = proj.project(0, 0, 0);
      const aPt = proj.project(p.ax, 0, 0);
      const bPt = proj.project(bx, by, 0);
      const projPt = proj.project(bx, 0, 0);

      // Orthogonal projection shadow & drop line
      ctx.save();
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(oPt.x, oPt.y); ctx.lineTo(projPt.x, projPt.y); ctx.stroke();
      ctx.strokeStyle = pal.inkMuted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(bPt.x, bPt.y); ctx.lineTo(projPt.x, projPt.y); ctx.stroke();
      ctx.setLineDash([]);

      // In 3D mode, draw cross-product z-vector |a||b|sin(theta)
      if (is3D) {
        const crossZ = p.ax * p.blen * Math.sin(rad) * 0.4;
        const cPt = proj.project(0, 0, crossZ);
        S.drawArrow(ctx, oPt.x, oPt.y, cPt.x, cPt.y, pal.amber, 2.4, false);
      }

      ctx.fillStyle = pal.amber; ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('正射影 ' + fmtNum(bx, 2), (oPt.x + projPt.x) / 2, projPt.y + 18);
      ctx.restore();

      S.drawArrow(ctx, oPt.x, oPt.y, aPt.x, aPt.y, pal.vermilion, 3, false);
      S.drawArrow(ctx, oPt.x, oPt.y, bPt.x, bPt.y, pal.cyan, 3, false);
      S.drawHandle(ctx, bPt.x, bPt.y, pal.cyan, 'b', pal);
      if (dragInfo && dragInfo.active) {
        S.drawDragCrosshair(ctx, bPt.x, bPt.y, 'θ=' + fmtNum(p.deg, 0) + '° |b|=' + fmtNum(p.blen, 2), pal, W);
      }
    },
    drag: {
      hit: function (x, y, W, H, p) {
        if (S.cam.mode === '3d') return false;
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.14, 0.45, 0.58);
        const rad = (p.deg * Math.PI) / 180;
        const bPt = proj.project(p.blen * Math.cos(rad), p.blen * Math.sin(rad), 0);
        return Math.hypot(x - bPt.x, y - bPt.y) < 34;
      },
      move: function (x, y, W, H, p, setParam) {
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.14, 0.45, 0.58);
        const w = proj.unproject2D(x, y);
        const len = Math.max(0.5, Math.min(3.5, Math.hypot(w.x, w.y)));
        let deg = (Math.atan2(Math.max(0, w.y), w.x) * 180) / Math.PI;
        deg = Math.max(0, Math.min(180, deg));
        setParam('blen', len);
        setParam('deg', deg);
      }
    }
  });

  R.registerSim({
    id: 'complex_rot',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数C・複素数平面',
    tag: '高数C',
    title: '複素数平面の回転と拡大',
    subtitle: '極形式とド・モアブルの定理 zⁿ のらせん軌跡',
    hint: 'r = 1 で単位円上の純粋回転（3Dで乗数 n の立体らせん）',
    params: [
      { key: 'r', label: '絶対値 r', min: 0.65, max: 1.35, step: 0.02, def: 1, unit: '', color: 'vermilion' },
      { key: 'deg', label: '偏角 θ', min: -180, max: 180, step: 2, def: 45, unit: '°', color: 'cyan' },
      { key: 'n', label: '乗数 n', min: 1, max: 12, step: 1, def: 6, unit: '', color: 'amber' }
    ],
    snaps: { r: [0.8, 1, 1.2], deg: [30, 45, 60, 90, 120], n: [3, 4, 6, 8] },
    critical: function (p) {
      if (Math.abs(p.r - 1) < 0.025) return { label: '純粋回転：r = 1（単位円上を角度 θ ずつ回転）', type: 'crit' };
      if (p.r < 1) return { label: '縮小らせん：r < 1（原点へ収束）', type: 'info' };
      return { label: '拡大らせん：r > 1（外側へ発散）', type: 'warn' };
    },
    equation: function (p, ak) {
      return 'z<sup>' + hl('n', fmtNum(p.n, 0), ak, 'amber') + '</sup> = ' + hl('r', fmtNum(p.r, 2), ak) +
        '<sup>n</sup>(cos ' + hl('deg', fmtNum(p.deg, 0) + '°', ak, 'cyan') + 'n + i sin ' + fmtNum(p.deg, 0) + '°n)';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.16;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-2.5, 2.5], [-2.5, 2.5], [0, 3.5], ['Re', 'Im', 'n'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      // Unit circle reference
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const ang = (i / 60) * Math.PI * 2;
        const pt = proj.project(Math.cos(ang), Math.sin(ang), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.strokeStyle = pal.inkMuted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2; ctx.stroke();
      ctx.setLineDash([]);

      // Spiral curve z^t for t in [0, n]
      const rad = (p.deg * Math.PI) / 180;
      ctx.beginPath();
      for (let t = 0; t <= p.n; t += 0.08) {
        const rt = Math.pow(p.r, t);
        const pt = proj.project(rt * Math.cos(rad * t), rt * Math.sin(rad * t), is3D ? t * 0.25 : 0);
        if (t === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.8; ctx.stroke();

      // Discrete points z^0 .. z^n
      const oPt = proj.project(0, 0, 0);
      for (let k = 0; k <= p.n; k++) {
        const rk = Math.pow(p.r, k);
        const pt = proj.project(rk * Math.cos(rad * k), rk * Math.sin(rad * k), is3D ? k * 0.25 : 0);
        if (k === p.n) {
          S.drawArrow(ctx, oPt.x, oPt.y, pt.x, pt.y, pal.vermilion, 2.8, false);
        }
        ctx.fillStyle = k === p.n ? pal.vermilion : pal.amber;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, k === p.n ? 5.2 : 3.6, 0, Math.PI * 2); ctx.fill();
        if (k === 1 || k === p.n) {
          ctx.font = '700 10.5px "JetBrains Mono", monospace';
          ctx.fillText(k === 1 ? 'z' : 'z^' + k, pt.x + 8, pt.y - 6);
        }
      }
      ctx.restore();
    },
    drag: null
  });


  R.registerSim({
    id: 'limit_squeeze',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数III・極限',
    tag: '高数III',
    title: '極限とはさみうちの原理',
    subtitle: 'sin(x)/x → 1 と振動減衰 x·sin(ω/x) → 0 の上下包絡挟み込み',
    hint: '注目点 x を 0 へ近づけると、上下の境界関数が関数値を一点へ挟み込みます',
    params: [
      { key: 'x', label: '注目点 x', min: 0.05, max: 2.5, step: 0.05, def: 0.8, unit: '', color: 'vermilion' },
      { key: 'w', label: '振動数 ω', min: 1, max: 8, step: 0.5, def: 3.0, unit: '', color: 'cyan' },
      { key: 'mode', label: '関数切替', min: 0, max: 1, step: 1, def: 0, unit: '', color: 'amber' }
    ],
    snaps: { x: [0.05, 0.5, 1.0], w: [1, 3, 6], mode: [0, 1] },
    critical: function (p) {
      if (Math.round(p.mode) === 0) {
        const val = Math.sin(p.x) / p.x;
        if (p.x < 0.15) return { text: 'x → 0：cos x ≤ sin(x)/x ≤ 1 より極限値 1 へ収束（現在 ' + fmtNum(val, 4) + '）', tone: 'vermilion' };
        return { text: 'cos x = ' + fmtNum(Math.cos(p.x), 3) + ' ≤ sin(x)/x = ' + fmtNum(val, 3) + ' ≤ 1', tone: 'cyan' };
      }
      const val = p.x * Math.sin(p.w / p.x);
      if (p.x < 0.15) return { text: 'x → 0：−|x| ≤ x·sin(ω/x) ≤ |x| より極限値 0 へ収束', tone: 'vermilion' };
      return { text: '−x ≤ x·sin(ω/x) = ' + fmtNum(val, 3) + ' ≤ x', tone: 'amber' };
    },
    equation: function (p, ak) {
      if (Math.round(p.mode) === 0) {
        return 'lim(x→0) sin(x)/x = 1　[x = ' + hl('x', fmtNum(p.x, 2), ak, 'vermilion') + ', 値 = ' + fmtNum(Math.sin(p.x) / p.x, 4) + ']';
      }
      return 'y = x·sin(' + hl('w', fmtNum(p.w, 1), ak, 'cyan') + '/x)　[x = ' + hl('x', fmtNum(p.x, 2), ak, 'vermilion') + ', |y| ≤ ' + fmtNum(p.x, 2) + ']';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.16;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.58);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-3, 3], [-2, 2], [-1, 1], ['x', 'y', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const m = Math.round(p.mode);
      ctx.save();
      // Upper & lower bounding envelopes
      ctx.strokeStyle = pal.amber;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      for (let side = 0; side < 2; side++) {
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const x = -2.8 + (5.6 * i) / 120;
          const y = m === 0 ? (side === 0 ? 1 : Math.cos(x)) : (side === 0 ? Math.abs(x) : -Math.abs(x));
          const pt = proj.project(x, y, 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Main function curve
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= 260; i++) {
        const x = -2.8 + (5.6 * i) / 260;
        if (Math.abs(x) < 0.015) continue;
        const y = m === 0 ? (Math.sin(x) / x) : (x * Math.sin(p.w / x));
        const pt = proj.project(x, y, 0);
        if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Highlight active x vertical squeeze bar
      const yVal = m === 0 ? (Math.sin(p.x) / p.x) : (p.x * Math.sin(p.w / p.x));
      const yLo = m === 0 ? Math.cos(p.x) : -p.x;
      const yHi = m === 0 ? 1 : p.x;
      const pLo = proj.project(p.x, yLo, 0), pHi = proj.project(p.x, yHi, 0), pCur = proj.project(p.x, yVal, 0);
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(pLo.x, pLo.y); ctx.lineTo(pHi.x, pHi.y); ctx.stroke();
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(pCur.x, pCur.y, 5, 0, Math.PI * 2); ctx.fill();

      // Limit target open circle
      const pLim = proj.project(0, m === 0 ? 1 : 0, 0);
      ctx.fillStyle = pal.bgStage; ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(pLim.x, pLim.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'param_curve',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数III・媒介変数',
    tag: '高数III',
    title: '媒介変数曲線（サイクロイド・リサージュ）',
    subtitle: 'パラメータ t の進行と速度ベクトル (dx/dt, dy/dt) の可視化',
    hint: '3D へ切り替えると時間 t 軸へ展開され、平面曲線が空間らせん／リボンとして見えます',
    params: [
      { key: 't', label: '時刻 t', min: 0, max: 6.28, step: 0.08, def: 2.2, unit: 'rad', color: 'vermilion' },
      { key: 'r', label: '半径 r', min: 0.5, max: 2.0, step: 0.1, def: 1.0, unit: '', color: 'cyan' },
      { key: 'k', label: 'モード/比 k', min: 0, max: 3, step: 1, def: 0, unit: '', color: 'amber' }
    ],
    snaps: { t: [0, 1.57, 3.14, 4.71, 6.28], k: [0, 1, 2, 3] },
    critical: function (p) {
      const k = Math.round(p.k);
      if (k === 0) {
        if (Math.abs(p.t - Math.PI) < 0.15) return { text: 't = π：サイクロイド最高点（速度 2r、水平移動）', tone: 'vermilion' };
        return { text: 'サイクロイド：x = r(t − sin t), y = r(1 − cos t)', tone: 'cyan' };
      }
      return { text: 'リサージュ図形：x = 2r cos(t), y = 2r sin(' + k + 't)', tone: 'amber' };
    },
    equation: function (p, ak) {
      const k = Math.round(p.k);
      if (k === 0) return 'x = ' + hl('r', fmtNum(p.r, 1), ak, 'cyan') + '(t−sin t), y = r(1−cos t)　t = ' + hl('t', fmtNum(p.t, 2), ak, 'vermilion');
      return 'x = 2r cos(t), y = 2r sin(' + hl('k', k, ak, 'amber') + 't)　t = ' + hl('t', fmtNum(p.t, 2), ak, 'vermilion');
    },
    draw: function (ctx, W, H, p, pal) {
      const k = Math.round(p.k);
      const baseScale = Math.min(W, H) * (k === 0 ? 0.11 : 0.14);
      const proj = S.makeProjector(W, H, baseScale, k === 0 ? 0.22 : 0.5, k === 0 ? 0.65 : 0.52);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, k === 0 ? [-1, 7] : [-3, 3], [-3, 3], [-2, 4], ['x', 'y', 't'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      function pos(tv) {
        if (k === 0) return { x: p.r * (tv - Math.sin(tv)), y: p.r * (1 - Math.cos(tv)) };
        return { x: 2 * p.r * Math.cos(tv), y: 2 * p.r * Math.sin(k * tv) };
      }
      function vel(tv) {
        if (k === 0) return { x: p.r * (1 - Math.cos(tv)), y: p.r * Math.sin(tv) };
        return { x: -2 * p.r * Math.sin(tv), y: 2 * p.r * k * Math.cos(k * tv) };
      }

      ctx.save();
      // Full ghost curve
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const tv = (Math.PI * 2 * i) / 140;
        const pt3 = pos(tv);
        const pt = proj.project(pt3.x, pt3.y, is3D ? (tv - Math.PI) * 0.7 : 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke(); ctx.setLineDash([]);

      // Active traced curve up to t
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.6;
      ctx.beginPath();
      const steps = Math.max(2, Math.round((p.t / (Math.PI * 2)) * 140));
      for (let i = 0; i <= steps; i++) {
        const tv = (p.t * i) / steps;
        const pt3 = pos(tv);
        const pt = proj.project(pt3.x, pt3.y, is3D ? (tv - Math.PI) * 0.7 : 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Rolling circle for cycloid
      const curZ = is3D ? (p.t - Math.PI) * 0.7 : 0;
      if (k === 0) {
        const cx = p.r * p.t, cy = p.r;
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const ang = (i / 48) * Math.PI * 2;
          const pt = proj.project(cx + p.r * Math.cos(ang), cy + p.r * Math.sin(ang), curZ);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Active point + velocity vector
      const cp = pos(p.t), cv = vel(p.t);
      const p0 = proj.project(cp.x, cp.y, curZ);
      const p1 = proj.project(cp.x + cv.x * 0.45, cp.y + cv.y * 0.45, curZ);
      S.drawArrow(ctx, p0.x, p0.y, p1.x, p1.y, pal.vermilion, 2.2, false);
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(p0.x, p0.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'volume_rot',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数III・積分法（体積）',
    tag: '高数III',
    title: '回転体の体積（断面積スライス・3D）',
    subtitle: 'y = a√x を x 軸周りに回転した円盤積分 V = π∫y²dx',
    hint: '3D 視点で回転円盤の積み上げを全方位から観察できます（分割数 n でリーマン和→厳密値）',
    params: [
      { key: 'a', label: '高さ係数 a', min: 0.4, max: 2.0, step: 0.1, def: 1.1, unit: '', color: 'vermilion' },
      { key: 'b', label: '区間終端 b', min: 1.0, max: 4.5, step: 0.1, def: 3.0, unit: '', color: 'cyan' },
      { key: 'n', label: '円盤分割数 n', min: 4, max: 28, step: 2, def: 14, unit: '枚', color: 'amber' }
    ],
    snaps: { a: [1.0, 1.5], b: [2.0, 3.0, 4.0], n: [6, 14, 28] },
    critical: function (p) {
      const exactV = Math.PI * p.a * p.a * (p.b * p.b) / 2;
      return { text: '厳密体積 V = π∫₀ᵇ a²x dx = ' + fmtNum(exactV, 2) + '（= ' + fmtNum(p.a * p.a * p.b * p.b / 2, 2) + 'π）', tone: 'cyan' };
    },
    equation: function (p, ak) {
      const exactV = Math.PI * p.a * p.a * (p.b * p.b) / 2;
      return 'V = π∫₀^' + hl('b', fmtNum(p.b, 1), ak, 'cyan') + ' (' + hl('a', fmtNum(p.a, 1), ak, 'vermilion') + '√x)² dx = ' + fmtNum(exactV, 2) + '　[n=' + hl('n', Math.round(p.n), ak, 'amber') + ']';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.28, 0.54);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-1, 5], [-3, 3], [-3, 3], ['x', 'y', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const N = Math.max(2, Math.round(p.n));
      const dx = p.b / N;
      ctx.save();
      for (let i = 1; i <= N; i++) {
        const xm = (i - 0.5) * dx;
        const r = p.a * Math.sqrt(Math.max(0, xm));
        if (is3D) {
          ctx.strokeStyle = i === N ? pal.vermilion : pal.cyan;
          ctx.fillStyle = i === N ? pal.vermilionSoft : pal.cyanSoft;
          ctx.lineWidth = i === N ? 2.0 : 1.2;
          ctx.beginPath();
          for (let j = 0; j <= 28; j++) {
            const ang = (j / 28) * Math.PI * 2;
            const pt = proj.project(xm, r * Math.cos(ang), r * Math.sin(ang));
            if (j === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        } else {
          const xL = (i - 1) * dx, xR = i * dx;
          const p1 = proj.project(xL, r, 0), p2 = proj.project(xR, r, 0);
          const p3 = proj.project(xR, -r, 0), p4 = proj.project(xL, -r, 0);
          ctx.fillStyle = i === N ? pal.vermilionSoft : pal.cyanSoft;
          ctx.strokeStyle = i === N ? pal.vermilion : pal.cyan;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.closePath();
          ctx.fill(); ctx.stroke();
        }
      }

      // Profile curves y = ± a sqrt(x)
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.4;
      for (let sgn = -1; sgn <= 1; sgn += 2) {
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const x = (p.b * i) / 60;
          const pt = proj.project(x, sgn * p.a * Math.sqrt(x), 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'conic_sections',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数C・式と曲線',
    tag: '高数C',
    title: '2次曲線と離心率 e',
    subtitle: '焦点と準線の距離比 e で円・楕円・放物線・双曲線を連続変形',
    hint: '離心率 e = 1 を境に、閉じた楕円から放物線を経て2枝の双曲線へ劇的に相転移します',
    params: [
      { key: 'e', label: '離心率 e', min: 0.0, max: 2.0, step: 0.05, def: 0.65, unit: '', color: 'vermilion' },
      { key: 'p', label: '準線距離 p', min: 0.8, max: 3.0, step: 0.1, def: 1.8, unit: '', color: 'cyan' },
      { key: 'deg', label: '注目偏角 θ', min: 0, max: 360, step: 5, def: 45, unit: '°', color: 'amber' }
    ],
    snaps: { e: [0, 0.5, 1.0, 1.41], p: [1.5, 2.0], deg: [0, 45, 90, 180] },
    critical: function (p) {
      if (p.e < 0.03) return { text: 'e = 0：円（準線が無限遠へ退く極限）', tone: 'cyan' };
      if (Math.abs(p.e - 1.0) < 0.04) return { text: 'e = 1：放物線（焦点距離 PF = 準線距離 PH）', tone: 'vermilion' };
      if (p.e < 1.0) return { text: '0 < e < 1：楕円（閉曲線）', tone: 'cyan' };
      return { text: 'e > 1：双曲線（2本の漸近線をもつ開曲線）', tone: 'amber' };
    },
    equation: function (p, ak) {
      return 'r(θ) = ' + hl('p', fmtNum(p.e * p.p, 2), ak, 'cyan') + ' / (1 − ' + hl('e', fmtNum(p.e, 2), ak, 'vermilion') + ' cos θ)　[PF / PH = e]';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.54, 0.52);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-4, 4], [-3, 3], [-2, 2], ['x', 'y', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      ctx.save();
      // Directrix line x = -p (when e > 0.03)
      if (p.e >= 0.03) {
        const d1 = proj.project(-p.p, -3.5, 0), d2 = proj.project(-p.p, 3.5, 0);
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(d1.x, d1.y); ctx.lineTo(d2.x, d2.y); ctx.stroke();
        ctx.setLineDash([]);
      }

      // Focus at origin (0, 0)
      const fPt = proj.project(0, 0, 0);
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(fPt.x, fPt.y, 5, 0, Math.PI * 2); ctx.fill();

      // Polar conic r = (e * p) / (1 - e cos theta), with fallback radius p when e ~ 0
      const num = p.e < 0.03 ? p.p : (p.e * p.p);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.5;
      let pen = false;
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const th = (i / 360) * Math.PI * 2;
        const den = 1 - p.e * Math.cos(th);
        if (Math.abs(den) < 0.08) { pen = false; continue; }
        const r = num / den;
        if (Math.abs(r) > 6.5) { pen = false; continue; }
        const pt = proj.project(r * Math.cos(th), r * Math.sin(th), 0);
        if (!pen) { ctx.moveTo(pt.x, pt.y); pen = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Active point P(theta) showing PF and PH
      const th0 = p.deg * Math.PI / 180;
      const den0 = 1 - p.e * Math.cos(th0);
      if (Math.abs(den0) > 0.12) {
        const r0 = num / den0;
        if (Math.abs(r0) <= 6.0) {
          const px = r0 * Math.cos(th0), py = r0 * Math.sin(th0);
          const pP = proj.project(px, py, 0);
          ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(fPt.x, fPt.y); ctx.lineTo(pP.x, pP.y); ctx.stroke();
          if (p.e >= 0.03) {
            const pH = proj.project(-p.p, py, 0);
            ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(pP.x, pP.y); ctx.lineTo(pH.x, pH.y); ctx.stroke();
          }
          ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(pP.x, pP.y, 4.8, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'space_vector',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数C・空間ベクトル',
    tag: '高数C',
    title: '空間ベクトル・平面の方程式と距離（3D）',
    subtitle: '法線ベクトル n と点 P から平面への垂線の足 H・最短距離 h',
    hint: '3D 視点で空間平面を回転させ、法線ベクトル n と垂線 PH の平行関係を直視できます',
    params: [
      { key: 'nx', label: '法線 nx', min: -1.5, max: 1.5, step: 0.1, def: 0.5, unit: '', color: 'vermilion' },
      { key: 'ny', label: '法線 ny', min: -1.5, max: 1.5, step: 0.1, def: 0.4, unit: '', color: 'cyan' },
      { key: 'd', label: '平面切片 d', min: -2.0, max: 2.0, step: 0.1, def: 0.5, unit: '', color: 'amber' }
    ],
    snaps: { nx: [-1, 0, 1], ny: [-1, 0, 1], d: [-1, 0, 1] },
    critical: function (p) {
      const P = { x: 1.4, y: 1.2, z: 2.2 };
      const num = p.nx * P.x + p.ny * P.y + P.z - p.d;
      const nLen = Math.hypot(p.nx, p.ny, 1);
      const dist = Math.abs(num) / nLen;
      if (dist < 0.12) return { text: '点 P が平面上に一致！（距離 h ≈ 0）', tone: 'vermilion' };
      return { text: '点 P(1.4, 1.2, 2.2) と平面の最短距離 h = ' + fmtNum(dist, 2), tone: 'cyan' };
    },
    equation: function (p, ak) {
      const P = { x: 1.4, y: 1.2, z: 2.2 };
      const dist = Math.abs(p.nx * P.x + p.ny * P.y + P.z - p.d) / Math.hypot(p.nx, p.ny, 1);
      return hl('nx', fmtNum(p.nx, 1), ak, 'vermilion') + 'x + ' + hl('ny', fmtNum(p.ny, 1), ak, 'cyan') + 'y + z = ' + hl('d', fmtNum(p.d, 1), ak, 'amber') + '　[h = ' + fmtNum(dist, 2) + ']';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.54);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-3, 3], [-3, 3], [-3, 3], ['x', 'z', 'y'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      // Map math (x, y, z) -> projector (x, z, y) so z is vertical!
      function pr(x, y, z) { return proj.project(x, z, y); }

      const zPlane = function (x, y) { return p.d - p.nx * x - p.ny * y; };
      ctx.save();
      // Plane mesh grid
      const corners = [[-2.2, -2.2], [2.2, -2.2], [2.2, 2.2], [-2.2, 2.2]];
      ctx.fillStyle = pal.cyanSoft;
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      corners.forEach(function (c, idx) {
        const pt = pr(c[0], c[1], zPlane(c[0], c[1]));
        if (idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Normal vector from (0, 0, d)
      const oPt = pr(0, 0, p.d);
      const nLen = Math.hypot(p.nx, p.ny, 1);
      const nTip = pr(p.nx / nLen * 1.4, p.ny / nLen * 1.4, p.d + 1 / nLen * 1.4);
      S.drawArrow(ctx, oPt.x, oPt.y, nTip.x, nTip.y, pal.amber, 2.2, false);

      // Point P and perpendicular foot H
      const P = { x: 1.4, y: 1.2, z: 2.2 };
      const t = (p.nx * P.x + p.ny * P.y + P.z - p.d) / (p.nx * p.nx + p.ny * p.ny + 1);
      const Hpt = { x: P.x - t * p.nx, y: P.y - t * p.ny, z: P.z - t };
      const pP = pr(P.x, P.y, P.z), pH = pr(Hpt.x, Hpt.y, Hpt.z);

      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.4; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(pP.x, pP.y); ctx.lineTo(pH.x, pH.y); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(pP.x, pP.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(pH.x, pH.y, 4.5, 0, Math.PI * 2); ctx.fill();

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.vermilion; ctx.fillText('P', pP.x + 7, pP.y - 4);
      ctx.fillStyle = pal.cyan; ctx.fillText('H', pH.x + 7, pH.y + 10);
      ctx.fillStyle = pal.amber; ctx.fillText('n', nTip.x + 6, nTip.y - 4);
      ctx.restore();
    }
  });


  R.registerSim({
    id: 'complex_apollonius',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数C・複素数平面',
    tag: '高数C',
    title: '複素数平面の軌跡（アポロニウスの円）',
    subtitle: '距離比 |z − α| = k|z − β| が描く円と k = 1 の垂直二等分線',
    tags: ['#アポロニウス', '#複素数平面', '#軌跡'],
    hint: 'k = 1.0 に合わせると半径が無限大に発散し、線分 αβ の垂直二等分線へ相転移します',
    params: [
      { key: 'k', label: '距離比 k', min: 0.3, max: 3.0, step: 0.05, def: 1.8, unit: '', color: 'vermilion' },
      { key: 'ang', label: '点 z の角度 θ', min: 0, max: 360, step: 5, def: 50, unit: '°', color: 'cyan' },
      { key: 'd', label: '基準点半距離 d', min: 0.8, max: 2.2, step: 0.1, def: 1.4, unit: '', color: 'amber' }
    ],
    snaps: { k: [0.5, 1.0, 2.0], ang: [0, 90, 180, 270] },
    critical: function (p) {
      if (Math.abs(p.k - 1) < 0.04) return { text: 'k = 1：垂直二等分線 Re(z) = 0（半径 → ∞）', tone: 'amber' };
      const xc = p.d * (p.k * p.k + 1) / (p.k * p.k - 1);
      const R = p.d * 2 * p.k / Math.abs(p.k * p.k - 1);
      return { text: 'アポロニウスの円：中心 (' + fmtNum(xc, 2) + ', 0), 半径 R = ' + fmtNum(R, 2), tone: 'cyan' };
    },
    equation: function (p, ak) {
      return '|z + ' + hl('d', fmtNum(p.d, 1), ak, 'amber') + '| = ' + hl('k', fmtNum(p.k, 2), ak, 'vermilion') + ' |z − ' + fmtNum(p.d, 1) + '|';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.11;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-4, 4], [-3.5, 3.5], [-2, 2], ['Re', 'Im', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const pA = proj.project(-p.d, 0, 0);
      const pB = proj.project(p.d, 0, 0);
      const rad = p.ang * Math.PI / 180;

      ctx.save();
      let zx = 0, zy = 0;
      if (Math.abs(p.k - 1) < 0.04) {
        const l1 = proj.project(0, -3.5, 0), l2 = proj.project(0, 3.5, 0);
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke();
        zx = 0; zy = 2.2 * Math.sin(rad);
      } else {
        const xc = p.d * (p.k * p.k + 1) / (p.k * p.k - 1);
        const R = p.d * 2 * p.k / Math.abs(p.k * p.k - 1);
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const th = (i / 90) * Math.PI * 2;
          const pt = proj.project(xc + R * Math.cos(th), R * Math.sin(th), 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
        zx = xc + R * Math.cos(rad); zy = R * Math.sin(rad);
      }

      const pZ = proj.project(zx, zy, 0);
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pZ.x, pZ.y); ctx.stroke();
      ctx.strokeStyle = pal.amber;
      ctx.beginPath(); ctx.moveTo(pB.x, pB.y); ctx.lineTo(pZ.x, pZ.y); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = pal.ink;
      ctx.beginPath(); ctx.arc(pA.x, pA.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(pB.x, pB.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(pZ.x, pZ.y, 5.5, 0, Math.PI * 2); ctx.fill();

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.ink;
      ctx.fillText('α(−' + fmtNum(p.d, 1) + ')', pA.x - 16, pA.y + 16);
      ctx.fillText('β(+' + fmtNum(p.d, 1) + ')', pB.x - 14, pB.y + 16);
      ctx.fillStyle = pal.vermilion;
      ctx.fillText('z', pZ.x + 8, pZ.y - 6);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'riemann_sum',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数III・積分法',
    tag: '高数III',
    title: '区分求積法と積分不等式評価',
    subtitle: '和 1/n·Σf(k/n) と定積分 ∫₀¹ xᵖ dx の上下はさみうち収束',
    tags: ['#区分求積', '#積分不等式', '#極限'],
    hint: '分割数 n を増やすと上界和（琥珀）と下界和（シアン）の隙間 1/n が潰れて積分値 1/(p+1) へ収束します',
    params: [
      { key: 'n', label: '分割数 n', min: 4, max: 40, step: 1, def: 10, unit: '分割', color: 'vermilion' },
      { key: 'p', label: 'べき指数 p', min: 0.5, max: 3.0, step: 0.25, def: 2.0, unit: '', color: 'cyan' },
      { key: 'mode', label: '表示 (0上/1下/2両)', min: 0, max: 2, step: 1, def: 2, unit: '', color: 'amber' }
    ],
    snaps: { n: [4, 10, 20, 40], p: [1.0, 2.0, 3.0], mode: [0, 1, 2] },
    critical: function (p) {
      const n = Math.round(p.n);
      let sLo = 0, sHi = 0;
      for (let k = 0; k < n; k++) {
        sLo += Math.pow(k / n, p.p) / n;
        sHi += Math.pow((k + 1) / n, p.p) / n;
      }
      const exact = 1 / (p.p + 1);
      return { text: '下界 ' + fmtNum(sLo, 4) + ' < ∫=' + fmtNum(exact, 4) + ' < 上界 ' + fmtNum(sHi, 4) + '（差 1/n=' + fmtNum(1 / n, 3) + '）', tone: 'cyan' };
    },
    equation: function (p, ak) {
      return '1/' + hl('n', String(Math.round(p.n)), ak, 'vermilion') + ' Σ (k/n)^{' + hl('p', fmtNum(p.p, 2), ak, 'cyan') + '} → ∫₀¹ x^p dx = ' + fmtNum(1 / (p.p + 1), 4);
    },
    draw: function (ctx, W, H, p, pal) {
      const gx0 = Math.max(44, W * 0.14), gx1 = W - 26;
      const gy0 = H * 0.82, gy1 = H * 0.18;
      const gw = gx1 - gx0, gh = gy0 - gy1;
      const n = Math.round(p.n);
      const mode = Math.round(p.mode);

      ctx.save();
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(gx0, gy1); ctx.lineTo(gx0, gy0); ctx.lineTo(gx1, gy0); ctx.stroke();

      for (let k = 0; k < n; k++) {
        const xL = gx0 + (k / n) * gw;
        const bw = gw / n;
        if (mode === 0 || mode === 2) {
          const hHi = Math.pow((k + 1) / n, p.p) * gh;
          ctx.fillStyle = pal.amberSoft || 'rgba(184,123,24,0.18)';
          ctx.strokeStyle = pal.amber; ctx.lineWidth = 1;
          ctx.fillRect(xL, gy0 - hHi, bw, hHi);
          ctx.strokeRect(xL, gy0 - hHi, bw, hHi);
        }
        if (mode === 1 || mode === 2) {
          const hLo = Math.pow(k / n, p.p) * gh;
          ctx.fillStyle = pal.cyanSoft || 'rgba(11,122,158,0.22)';
          ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1;
          ctx.fillRect(xL, gy0 - hLo, bw, hLo);
          ctx.strokeRect(xL, gy0 - hLo, bw, hLo);
        }
      }

      // True curve y = x^p
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const t = i / 80;
        const px = gx0 + t * gw;
        const py = gy0 - Math.pow(t, p.p) * gh;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.ink;
      ctx.fillText('0', gx0 - 12, gy0 + 14);
      ctx.fillText('1', gx1 - 4, gy0 + 14);
      ctx.fillText('f(x)=x^' + fmtNum(p.p, 2), gx0 + 10, gy1 + 14);
      ctx.restore();
    }
  });


R.registerSim({
    id: 'convex_ineq',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数III・微分法の応用',
    tag: '高数III',
    title: '凹凸と接線・割線による不等式評価',
    subtitle: 'f″(x) の符号と eˣ ≥ 1+x / イェンゼン・ジョルダン不等式',
    hint: 'mode で下に凸 (eˣ) / 上に凸 (sin x) を切替え、接線と割線の上下関係を確認',
    tags: ['#凹凸と接線', '#不等式証明', '#イェンゼン'],
    params: [
      { key: 'mode', label: '関数 (0:eˣ / 1:sinx)', min: 0, max: 1, step: 1, def: 0, unit: '', color: 'vermilion' },
      { key: 't', label: '接点 x = t', min: -1.0, max: 1.5, step: 0.1, def: 0.0, unit: '', color: 'cyan' },
      { key: 'x', label: '評価点 x', min: -1.2, max: 1.5, step: 0.1, def: 0.8, unit: '', color: 'amber' }
    ],
    snaps: { mode: [0, 1], t: [0, 1], x: [0, 0.8, 1.0] },
    equation: function (p, ak) {
      if (p.mode < 0.5) return 'eˣ ≥ eᵗ(1 + x − t)　[接点 t=' + hl('t', fmtNum(p.t, 1), ak, 'cyan') + ', 評価 x=' + hl('x', fmtNum(p.x, 1), ak, 'amber') + ']';
      return '(2/π)x ≤ sin x ≤ x　[ジョルダン / x=' + hl('x', fmtNum(Math.max(0, Math.min(Math.PI / 2, p.x)), 2), ak, 'amber') + ']';
    },
    critical: function (p) {
      if (p.mode < 0.5) {
        const fx = Math.exp(p.x);
        const lx = Math.exp(p.t) * (1 + (p.x - p.t));
        const gap = fx - lx;
        if (Math.abs(p.x - p.t) < 0.06) return { text: '等号成立点（x = t）：eˣ = 接線値', tone: 'amber' };
        return { text: '下に凸 (f″>0)：eˣ − 接線 = +' + fmtNum(gap, 3) + ' ≥ 0', tone: 'cyan' };
      } else {
        const xc = Math.max(0, Math.min(Math.PI / 2, p.x));
        const fx = Math.sin(xc);
        const sec = (2 / Math.PI) * xc;
        return { text: '上に凸 (f″<0)：(2/π)x=' + fmtNum(sec, 2) + ' ≤ sin x=' + fmtNum(fx, 2) + ' ≤ x=' + fmtNum(xc, 2), tone: 'vermilion' };
      }
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const proj = S.makeProjector(W, H, Math.min(W, H) / 6.2, 0.44, 0.78);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-1.8, 2.2], [-1.0, 4.4], [-1.5, 1.5], ['x', 'y', '差'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      ctx.save();
      if (p.mode < 0.5) {
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6;
        ctx.beginPath();
        let st = false;
        for (let i = 0; i <= 100; i++) {
          const x = -1.6 + 3.2 * i / 100;
          const y = Math.exp(x);
          if (y > 4.5) { st = false; continue; }
          const pt = proj.project(x, y, 0);
          if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        const ft = Math.exp(p.t);
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.0;
        ctx.beginPath();
        let st2 = false;
        for (let i = 0; i <= 60; i++) {
          const x = -1.6 + 3.2 * i / 60;
          const y = ft * (1 + (x - p.t));
          if (y < -1.1 || y > 4.5) { st2 = false; continue; }
          const pt = proj.project(x, y, 0);
          if (!st2) { ctx.moveTo(pt.x, pt.y); st2 = true; } else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        const fx = Math.exp(p.x), lx = ft * (1 + (p.x - p.t));
        if (fx <= 4.5 && lx >= -1.1) {
          const p1 = proj.project(p.x, lx, 0), p2 = proj.project(p.x, fx, 0);
          ctx.strokeStyle = pal.amber; ctx.lineWidth = 3.0;
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
          ctx.fillStyle = pal.amber;
          ctx.beginPath(); ctx.arc(p2.x, p2.y, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        const ptT = proj.project(p.t, ft, 0);
        ctx.fillStyle = pal.cyan;
        ctx.beginPath(); ctx.arc(ptT.x, ptT.y, 5, 0, Math.PI * 2); ctx.fill();
      } else {
        const halfPi = Math.PI / 2;
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const x = halfPi * i / 80;
          const pt = proj.project(x, Math.sin(x), 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        const s0 = proj.project(0, 0, 0), s1 = proj.project(halfPi, 1, 0);
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(s0.x, s0.y); ctx.lineTo(s1.x, s1.y); ctx.stroke();

        const t1 = proj.project(halfPi, halfPi, 0);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(s0.x, s0.y); ctx.lineTo(t1.x, t1.y); ctx.stroke();
        ctx.setLineDash([]);

        const xc = Math.max(0, Math.min(halfPi, p.x));
        const pSec = proj.project(xc, (2 / Math.PI) * xc, 0);
        const pSin = proj.project(xc, Math.sin(xc), 0);
        const pTan = proj.project(xc, xc, 0);
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(pSec.x, pSec.y); ctx.lineTo(pTan.x, pTan.y); ctx.stroke();
        ctx.fillStyle = pal.vermilion;
        ctx.beginPath(); ctx.arc(pSin.x, pSin.y, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  });

})(window);
