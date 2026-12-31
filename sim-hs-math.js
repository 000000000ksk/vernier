(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  const QUADRATIC = {
    id: 'quadratic',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数I・2次関数',
    tag: '高数I',
    title: '2次関数の軸と定義域',
    subtitle: '平方完成と閉区間 [0, 2] の最大・最小',
    hint: '頂点ハンドルをドラッグ可（3Dで a 軸の放物面展開）',
    params: [
      { key: 'a', label: '係数 a', min: -2, max: 2, step: 0.05, def: 1, unit: '', color: 'vermilion' },
      { key: 'p', label: '軸 x = p', min: -2, max: 4, step: 0.05, def: 1, unit: '', color: 'cyan' },
      { key: 'q', label: '頂点 y = q', min: -3, max: 3, step: 0.05, def: -1, unit: '', color: 'amber' }
    ],
    snaps: { a: [-1, 0, 1], p: [0, 1, 2], q: [0] },
    critical: function (p) {
      if (Math.abs(p.a) < 0.04) return { label: '臨界：a = 0（直線へ退化）', type: 'warn' };
      if (Math.abs(p.p) < 0.04) return { label: '境界：軸が左端 x = 0 に一致', type: 'info' };
      if (Math.abs(p.p - 1) < 0.04) return { label: '対称境界：軸が中央 x = 1（両端で等値）', type: 'crit' };
      if (Math.abs(p.p - 2) < 0.04) return { label: '境界：軸が右端 x = 2 に一致', type: 'info' };
      return null;
    },
    equation: function (p, ak) {
      const pSign = p.p >= 0 ? ' − ' + hl('p', fmtNum(p.p, 2), ak, 'cyan') : ' + ' + hl('p', fmtNum(-p.p, 2), ak, 'cyan');
      const qSign = p.q >= 0 ? ' + ' + hl('q', fmtNum(p.q, 2), ak, 'amber') : ' − ' + hl('q', fmtNum(-p.q, 2), ak, 'amber');
      return 'y = ' + hl('a', fmtNum(p.a, 2), ak) + '(x' + pSign + ')<sup>2</sup>' + qSign;
    },
    draw: function (ctx, W, H, p, pal, dragInfo) {
      const baseScale = Math.min(W, H) * 0.135;
      const proj = S.makeProjector(W, H, baseScale, 0.42, 0.56);
      const is3D = S.cam.mode === '3d';
      const f = function (x, aVal) {
        const av = aVal !== undefined ? aVal : p.a;
        return av * (x - p.p) * (x - p.p) + p.q;
      };

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.5, 4.5], [-4, 4], [-2.2, 2.2], ['x', 'y', 'a'], pal);
        // Paraboloid family slices along z = a
        ctx.save();
        for (let az = -1.8; az <= 1.81; az += 0.45) {
          ctx.beginPath();
          let started = false;
          for (let x = -2.5; x <= 4.5; x += 0.18) {
            const y = f(x, az);
            if (y < -4.2 || y > 4.2) { started = false; continue; }
            const pt = proj.project(x, y, az);
            if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = pal.cyanSoft;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
        // Domain [0, 2] shaded band
        const d0 = proj.project(0, 0, 0);
        const d2 = proj.project(2, 0, 0);
        ctx.save();
        ctx.fillStyle = pal.cyanSoft;
        ctx.fillRect(Math.min(d0.x, d2.x), 0, Math.abs(d2.x - d0.x), H);
        ctx.strokeStyle = pal.cyan;
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(d0.x, 0); ctx.lineTo(d0.x, H);
        ctx.moveTo(d2.x, 0); ctx.lineTo(d2.x, H);
        ctx.stroke();
        ctx.restore();
      }

      const zPlane = is3D ? p.a : 0;

      // Axis of symmetry x = p
      const axTop = proj.project(p.p, 4, zPlane);
      const axBot = proj.project(p.p, -4, zPlane);
      ctx.save();
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 1.3;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(axTop.x, axTop.y); ctx.lineTo(axBot.x, axBot.y); ctx.stroke();
      ctx.restore();

      // Full parabola (faint)
      ctx.save();
      ctx.beginPath();
      let st = false;
      for (let x = -4; x <= 6; x += 0.08) {
        const y = f(x);
        if (Math.abs(y) > 9) { st = false; continue; }
        const pt = proj.project(x, y, zPlane);
        if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.inkMuted;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      // Domain [0, 2] solid active arc
      ctx.save();
      ctx.beginPath();
      let st2 = false;
      for (let x = 0; x <= 2.001; x += 0.04) {
        const y = f(x);
        const pt = proj.project(x, y, zPlane);
        if (!st2) { ctx.moveTo(pt.x, pt.y); st2 = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Domain endpoints & vertex
      const pts = [
        { x: 0, y: f(0), lbl: 'x=0' },
        { x: 2, y: f(2), lbl: 'x=2' }
      ];
      if (p.p >= 0 && p.p <= 2) pts.push({ x: p.p, y: p.q, lbl: '頂点' });
      let maxPt = pts[0], minPt = pts[0];
      pts.forEach(function (it) {
        if (it.y > maxPt.y) maxPt = it;
        if (it.y < minPt.y) minPt = it;
      });

      const pMax = proj.project(maxPt.x, maxPt.y, zPlane);
      const pMin = proj.project(minPt.x, minPt.y, zPlane);
      ctx.save();
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(pMax.x, pMax.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('MAX ' + fmtNum(maxPt.y, 2), pMax.x + 8, pMax.y - 6);

      ctx.fillStyle = pal.amber;
      ctx.beginPath(); ctx.arc(pMin.x, pMin.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillText('MIN ' + fmtNum(minPt.y, 2), pMin.x + 8, pMin.y + 14);
      ctx.restore();

      // Vertex drag handle
      const vPt = proj.project(p.p, p.q, zPlane);
      S.drawHandle(ctx, vPt.x, vPt.y, pal.cyan, '頂点(' + fmtNum(p.p, 1) + ', ' + fmtNum(p.q, 1) + ')', pal);

      if (dragInfo && dragInfo.active) {
        S.drawDragCrosshair(ctx, vPt.x, vPt.y, 'p=' + fmtNum(p.p, 2) + ' q=' + fmtNum(p.q, 2), pal, W);
      }
    },
    drag: {
      hit: function (x, y, W, H, p) {
        if (S.cam.mode === '3d') return false;
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.135, 0.42, 0.56);
        const vPt = proj.project(p.p, p.q, 0);
        return Math.hypot(x - vPt.x, y - vPt.y) < 30;
      },
      move: function (x, y, W, H, p, setParam) {
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.135, 0.42, 0.56);
        const w = proj.unproject2D(x, y);
        setParam('p', Math.max(-2, Math.min(4, w.x)));
        setParam('q', Math.max(-3, Math.min(3, w.y)));
      }
    }
  };

  const CUBIC = {
    id: 'cubic',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・微分法',
    tag: '高数II',
    title: '3次関数の極値条件',
    subtitle: '導関数の判別式 D と変曲点の対称性',
    hint: '2Dで f(x) と導関数 f′(x)（シアン破線）を同時監視',
    params: [
      { key: 'a', label: '係数 a', min: -1.5, max: 1.5, step: 0.05, def: 1, unit: '', color: 'vermilion' },
      { key: 'b', label: '係数 b', min: -3, max: 3, step: 0.05, def: -3, unit: '', color: 'cyan' },
      { key: 'c', label: '係数 c', min: -3, max: 3, step: 0.05, def: 0, unit: '', color: 'amber' }
    ],
    snaps: { a: [-1, 0, 1], b: [-3, 0, 3], c: [0] },
    critical: function (p) {
      if (Math.abs(p.a) < 0.04) return { label: '退化：a = 0（1次関数）', type: 'warn' };
      const ratio = -p.b / (3 * p.a);
      if (Math.abs(ratio) < 0.03) return { label: '臨界：D = 0（極値消失・水平変曲点）', type: 'crit' };
      if (ratio < 0) return { label: 'D < 0：極値なし（単調増減）', type: 'info' };
      return null;
    },
    equation: function (p, ak) {
      const bSign = p.b >= 0 ? ' + ' + hl('b', fmtNum(p.b, 2), ak, 'cyan') : ' − ' + hl('b', fmtNum(-p.b, 2), ak, 'cyan');
      const cSign = p.c >= 0 ? ' + ' + hl('c', fmtNum(p.c, 2), ak, 'amber') : ' − ' + hl('c', fmtNum(-p.c, 2), ak, 'amber');
      return 'f(x) = ' + hl('a', fmtNum(p.a, 2), ak) + 'x<sup>3</sup>' + bSign + 'x' + cSign;
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.135;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const is3D = S.cam.mode === '3d';
      const f = function (x, bVal) {
        const bv = bVal !== undefined ? bVal : p.b;
        return p.a * x * x * x + bv * x + p.c;
      };
      const df = function (x) { return 3 * p.a * x * x + p.b; };

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.5, 3.5], [-4, 4], [-3, 3], ['x', 'y', 'b'], pal);
        ctx.save();
        for (let bz = -2.4; bz <= 2.41; bz += 0.8) {
          ctx.beginPath();
          let st = false;
          for (let x = -2.6; x <= 2.6; x += 0.14) {
            const y = f(x, bz);
            if (Math.abs(y) > 4.2) { st = false; continue; }
            const pt = proj.project(x, y, bz);
            if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = pal.cyanSoft;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const zPlane = is3D ? p.b : 0;

      // Derivative f'(x) dashed cyan
      ctx.save();
      ctx.beginPath();
      let stD = false;
      for (let x = -3.8; x <= 3.8; x += 0.08) {
        const y = df(x);
        if (Math.abs(y) > 7) { stD = false; continue; }
        const pt = proj.project(x, y, zPlane);
        if (!stD) { ctx.moveTo(pt.x, pt.y); stD = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.restore();

      // Main curve f(x) vermilion
      ctx.save();
      ctx.beginPath();
      let st = false;
      for (let x = -3.8; x <= 3.8; x += 0.06) {
        const y = f(x);
        if (Math.abs(y) > 8) { st = false; continue; }
        const pt = proj.project(x, y, zPlane);
        if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion;
      ctx.lineWidth = 2.8;
      ctx.stroke();
      ctx.restore();

      // Extrema markers
      if (Math.abs(p.a) > 0.04) {
        const r = -p.b / (3 * p.a);
        if (r > 0.001) {
          const ex = Math.sqrt(r);
          [-ex, ex].forEach(function (xv) {
            const yv = f(xv);
            const pt = proj.project(xv, yv, zPlane);
            const px0 = proj.project(xv, 0, zPlane);
            ctx.save();
            ctx.strokeStyle = pal.amber;
            ctx.setLineDash([3, 3]);
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(px0.x, px0.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
            ctx.fillStyle = pal.amber;
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2); ctx.fill();
            ctx.font = '700 10px "JetBrains Mono", monospace';
            ctx.fillText('(' + fmtNum(xv, 1) + ', ' + fmtNum(yv, 1) + ')', pt.x + 7, pt.y - 6);
            ctx.restore();
          });
        }
      }

      // Inflection point (0, c)
      const infPt = proj.project(0, p.c, zPlane);
      ctx.save();
      ctx.fillStyle = pal.ink;
      ctx.beginPath(); ctx.arc(infPt.x, infPt.y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('変曲点', infPt.x + 8, infPt.y + 4);
      ctx.restore();
    },
    drag: null
  };

  global.VERNIER_REGISTRY.registerSim(QUADRATIC);
  global.VERNIER_REGISTRY.registerSim(CUBIC);
})(window);
