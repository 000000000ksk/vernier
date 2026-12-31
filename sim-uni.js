(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  const MATRIX = {
    id: 'matrix',
    subject: 'uni',
    subjectLabel: '大学初年次',
    field: '線形代数・固有値',
    tag: '大1線形',
    title: '2×2行列と固有値',
    subtitle: '単位正方形の写像・面積倍率 det A・固有方向',
    hint: '基底ベクトル先端 (a,c) / (b,d) を直接ドラッグ可',
    params: [
      { key: 'a', label: '成分 a₁₁', min: -2.5, max: 2.5, step: 0.05, def: 1.4, unit: '', color: 'vermilion' },
      { key: 'b', label: '成分 a₁₂', min: -2.5, max: 2.5, step: 0.05, def: 0.6, unit: '', color: 'cyan' },
      { key: 'c', label: '成分 a₂₁', min: -2.5, max: 2.5, step: 0.05, def: 0.4, unit: '', color: 'amber' },
      { key: 'd', label: '成分 a₂₂', min: -2.5, max: 2.5, step: 0.05, def: 1.1, unit: '', color: 'vermilion' }
    ],
    snaps: { a: [-1, 0, 1], b: [-1, 0, 1], c: [-1, 0, 1], d: [-1, 0, 1] },
    critical: function (p) {
      const det = p.a * p.d - p.b * p.c;
      const tr = p.a + p.d;
      const disc = tr * tr - 4 * det;
      if (Math.abs(det) < 0.05) return { label: '特異行列：det A = 0（面積 0 へ潰れ逆行列なし）', type: 'crit' };
      if (disc < -0.05) return { label: '複素固有値：回転成分あり（実固有方向なし）', type: 'info' };
      if (det < 0) return { label: '向き反転：det A < 0（鏡映を含む変換）', type: 'warn' };
      return null;
    },
    equation: function (p, ak) {
      const det = p.a * p.d - p.b * p.c;
      return 'A = [[' + hl('a', fmtNum(p.a, 1), ak) + ', ' + hl('b', fmtNum(p.b, 1), ak, 'cyan') + '], [' +
        hl('c', fmtNum(p.c, 1), ak, 'amber') + ', ' + hl('d', fmtNum(p.d, 1), ak) + ']]　det = ' + fmtNum(det, 2);
    },
    draw: function (ctx, W, H, p, pal, dragInfo) {
      const baseScale = Math.min(W, H) * 0.16;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const is3D = S.cam.mode === '3d';

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3, 3], [-3, 3], [-1.5, 1.5], ['x', 'y', 'det'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      // Transformed grid lines (faint)
      ctx.save();
      ctx.strokeStyle = pal.gridMinor;
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        const p1 = proj.project(p.a * i + p.b * -3, p.c * i + p.d * -3, 0);
        const p2 = proj.project(p.a * i + p.b * 3, p.c * i + p.d * 3, 0);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();

        const q1 = proj.project(p.a * -3 + p.b * i, p.c * -3 + p.d * i, 0);
        const q2 = proj.project(p.a * 3 + p.b * i, p.c * 3 + p.d * i, 0);
        ctx.beginPath(); ctx.moveTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y); ctx.stroke();
      }
      ctx.restore();

      // Unit square reference
      const o0 = proj.project(0, 0, 0);
      const u1 = proj.project(1, 0, 0);
      const u2 = proj.project(1, 1, 0);
      const u3 = proj.project(0, 1, 0);
      ctx.save();
      ctx.strokeStyle = pal.inkMuted;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(o0.x, o0.y); ctx.lineTo(u1.x, u1.y); ctx.lineTo(u2.x, u2.y); ctx.lineTo(u3.x, u3.y); ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Transformed parallelogram
      const e1 = proj.project(p.a, p.c, 0);
      const e2 = proj.project(p.b, p.d, 0);
      const e12 = proj.project(p.a + p.b, p.c + p.d, 0);
      const det = p.a * p.d - p.b * p.c;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(o0.x, o0.y); ctx.lineTo(e1.x, e1.y); ctx.lineTo(e12.x, e12.y); ctx.lineTo(e2.x, e2.y); ctx.closePath();
      ctx.fillStyle = det >= 0 ? pal.cyanSoft : pal.vermilionSoft;
      ctx.fill();
      ctx.strokeStyle = det >= 0 ? pal.cyan : pal.vermilion;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // Real eigendirections (amber dashed lines)
      const tr = p.a + p.d;
      const disc = tr * tr - 4 * det;
      if (disc >= 0) {
        const sq = Math.sqrt(disc);
        const lambdas = [(tr + sq) / 2, (tr - sq) / 2];
        lambdas.forEach(function (lam, idx) {
          let vx = p.b, vy = lam - p.a;
          if (Math.hypot(vx, vy) < 1e-4) { vx = lam - p.d; vy = p.c; }
          if (Math.hypot(vx, vy) < 1e-4) { vx = idx === 0 ? 1 : 0; vy = idx === 0 ? 0 : 1; }
          const len = Math.hypot(vx, vy);
          vx /= len; vy /= len;
          const a1 = proj.project(-vx * 3.5, -vy * 3.5, 0);
          const a2 = proj.project(vx * 3.5, vy * 3.5, 0);
          ctx.save();
          ctx.strokeStyle = pal.amber;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
          ctx.setLineDash([]);
          const lblP = proj.project(vx * 2.1, vy * 2.1, 0);
          ctx.fillStyle = pal.amber;
          ctx.font = '700 10.5px "JetBrains Mono", monospace';
          ctx.fillText('λ' + (idx + 1) + '=' + fmtNum(lam, 2), lblP.x + 6, lblP.y - 6);
          ctx.restore();
        });
      }

      // Basis arrows & handles
      S.drawArrow(ctx, o0.x, o0.y, e1.x, e1.y, pal.vermilion, 2.8, false);
      S.drawArrow(ctx, o0.x, o0.y, e2.x, e2.y, pal.cyan, 2.8, false);
      S.drawHandle(ctx, e1.x, e1.y, pal.vermilion, 'e₁′', pal);
      S.drawHandle(ctx, e2.x, e2.y, pal.cyan, 'e₂′', pal);

      if (dragInfo && dragInfo.active) {
        const tgt = dragInfo.which === 'e2' ? e2 : e1;
        const txt = dragInfo.which === 'e2'
          ? 'b=' + fmtNum(p.b, 2) + ' d=' + fmtNum(p.d, 2)
          : 'a=' + fmtNum(p.a, 2) + ' c=' + fmtNum(p.c, 2);
        S.drawDragCrosshair(ctx, tgt.x, tgt.y, txt, pal, W);
      }
    },
    drag: {
      hit: function (x, y, W, H, p) {
        if (S.cam.mode === '3d') return false;
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.16, 0.5, 0.52);
        const e1 = proj.project(p.a, p.c, 0);
        const e2 = proj.project(p.b, p.d, 0);
        if (Math.hypot(x - e1.x, y - e1.y) < 30) return 'e1';
        if (Math.hypot(x - e2.x, y - e2.y) < 30) return 'e2';
        return false;
      },
      move: function (x, y, W, H, p, setParam, which) {
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.16, 0.5, 0.52);
        const w = proj.unproject2D(x, y);
        const clamp = function (v) { return Math.max(-2.5, Math.min(2.5, v)); };
        if (which === 'e2') {
          setParam('b', clamp(w.x));
          setParam('d', clamp(w.y));
        } else {
          setParam('a', clamp(w.x));
          setParam('c', clamp(w.y));
        }
      }
    }
  };

  global.VERNIER_REGISTRY.registerSim(MATRIX);
})(window);
