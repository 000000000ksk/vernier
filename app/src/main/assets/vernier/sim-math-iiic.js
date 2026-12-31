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
})(window);
