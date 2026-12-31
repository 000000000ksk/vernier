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

(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  // 3. 単位円と三角関数 (数I/II)
  const TRIG_CIRCLE = {
    id: 'trig_circle',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・三角関数',
    tag: '高数II',
    title: '単位円と三角関数',
    subtitle: '振幅 A・角速度 ω・位相 φ と円運動の連動',
    hint: '3D切替で (x, sin, cos) の円柱らせんを立体観察',
    params: [
      { key: 'A', label: '振幅 A', min: 0.2, max: 2.5, step: 0.05, def: 1.5, unit: '', color: 'vermilion' },
      { key: 'w', label: '角速度 ω', min: 0.5, max: 3, step: 0.1, def: 1, unit: '', color: 'cyan' },
      { key: 'phi', label: '位相 φ', min: -3.14, max: 3.14, step: 0.05, def: 0, unit: 'rad', color: 'amber' }
    ],
    snaps: { A: [1, 2], w: [1, 2], phi: [-1.57, 0, 1.57] },
    critical: function (p) {
      if (Math.abs(p.phi - 1.57) < 0.06) return { label: '臨界：φ = π/2（sin が cos へ一致）', type: 'crit' };
      if (Math.abs(p.phi + 1.57) < 0.06) return { label: '臨界：φ = −π/2（−cos へ反転）', type: 'crit' };
      if (Math.abs(p.w - 2) < 0.05) return { label: '周期半減：ω = 2（周期 T = π）', type: 'info' };
      return null;
    },
    equation: function (p, ak) {
      const phiStr = p.phi >= 0 ? ' + ' + hl('phi', fmtNum(p.phi, 2), ak, 'amber') : ' − ' + hl('phi', fmtNum(-p.phi, 2), ak, 'amber');
      return 'y = ' + hl('A', fmtNum(p.A, 2), ak) + ' sin(' + hl('w', fmtNum(p.w, 1), ak, 'cyan') + 'x' + phiStr + ')';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * (is3D ? 0.115 : 0.125);
      const proj = S.makeProjector(W, H, baseScale, is3D ? 0.5 : 0.34, 0.52);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-4, 4], [-2.8, 2.8], [-2.8, 2.8], ['x', 'sin', 'cos'], pal);
        ctx.save();
        ctx.beginPath();
        for (let x = -3.8; x <= 3.8; x += 0.06) {
          const ang = p.w * x + p.phi;
          const pt = proj.project(x, p.A * Math.sin(ang), p.A * Math.cos(ang));
          if (x === -3.8) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6; ctx.stroke();

        // Projection onto xy-plane (sin wave)
        ctx.beginPath();
        for (let x = -3.8; x <= 3.8; x += 0.08) {
          const pt = proj.project(x, p.A * Math.sin(p.w * x + p.phi), 0);
          if (x === -3.8) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]); ctx.stroke();
        ctx.restore();
        return;
      }

      S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);

      // Left unit-circle dial at x = -2.1
      const cx = -1.9;
      const cCtr = proj.project(cx, 0, 0);
      const rPx = p.A * proj.scale;
      ctx.save();
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cCtr.x, cCtr.y, rPx, 0, Math.PI * 2); ctx.stroke();

      const px = cx + p.A * Math.cos(p.phi);
      const py = p.A * Math.sin(p.phi);
      const pPt = proj.project(px, py, 0);
      const y0Pt = proj.project(0, py, 0);
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cCtr.x, cCtr.y); ctx.lineTo(pPt.x, pPt.y); ctx.stroke();
      ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.vermilion;
      ctx.beginPath(); ctx.moveTo(pPt.x, pPt.y); ctx.lineTo(y0Pt.x, y0Pt.y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(pPt.x, pPt.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(y0Pt.x, y0Pt.y, 4.5, 0, Math.PI * 2); ctx.fill();

      // Sine wave for x >= 0
      ctx.beginPath();
      for (let x = 0; x <= 6.5; x += 0.05) {
        const pt = proj.project(x, p.A * Math.sin(p.w * x + p.phi), 0);
        if (x === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8; ctx.stroke();

      // Period bracket T = 2pi / w
      const T = (Math.PI * 2) / p.w;
      const t0 = proj.project(0, -p.A - 0.35, 0);
      const t1 = proj.project(T, -p.A - 0.35, 0);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(t0.x, t0.y); ctx.lineTo(t1.x, t1.y); ctx.stroke();
      ctx.fillStyle = pal.cyan; ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('周期 T = ' + fmtNum(T, 2), (t0.x + t1.x) / 2, t0.y + 14);
      ctx.restore();
    },
    drag: null
  };

  // 4. 円と直線の位置関係 (数II)
  const CIRCLE_LINE = {
    id: 'circle_line',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・図形と方程式',
    tag: '高数II',
    title: '円と直線の位置関係',
    subtitle: '中心距離 d と半径 r による共有点・接線判定',
    hint: '直線切片ハンドルをドラッグ可（d = r で接線に磁気スナップ）',
    params: [
      { key: 'r', label: '半径 r', min: 0.6, max: 3, step: 0.05, def: 2, unit: '', color: 'cyan' },
      { key: 'm', label: '傾き m', min: -2.5, max: 2.5, step: 0.05, def: 0.75, unit: '', color: 'amber' },
      { key: 'k', label: '切片 k', min: -4, max: 4, step: 0.05, def: 2.5, unit: '', color: 'vermilion' }
    ],
    snaps: { r: [1, 2], m: [-1, 0, 1], k: [-2.5, 0, 2.5] },
    critical: function (p) {
      const d = Math.abs(p.k) / Math.hypot(p.m, 1);
      if (Math.abs(d - p.r) < 0.06) return { label: '臨界：d = r（接線・共有点1個）', type: 'crit' };
      if (d < p.r) return { label: '交差：d < r（異なる2点で交わる）', type: 'info' };
      return { label: '離間：d > r（共有点なし）', type: 'warn' };
    },
    equation: function (p, ak) {
      const d = Math.abs(p.k) / Math.hypot(p.m, 1);
      return 'x<sup>2</sup>+y<sup>2</sup>=' + hl('r', fmtNum(p.r, 2), ak, 'cyan') + '<sup>2</sup>　y=' +
        hl('m', fmtNum(p.m, 2), ak, 'amber') + 'x+' + hl('k', fmtNum(p.k, 2), ak) + '　d=' + fmtNum(d, 2);
    },
    draw: function (ctx, W, H, p, pal, dragInfo) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-4, 4], [-4, 4], [-2, 2], ['x', 'y', 'r'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      // Circle x^2 + y^2 = r^2
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const ang = (i / 72) * Math.PI * 2;
        const pt = proj.project(p.r * Math.cos(ang), p.r * Math.sin(ang), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.fillStyle = pal.cyanSoft; ctx.fill();
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.4; ctx.stroke();

      // Line y = m x + k
      const l1 = proj.project(-5, p.m * -5 + p.k, 0);
      const l2 = proj.project(5, p.m * 5 + p.k, 0);
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke();

      // Perpendicular foot from origin (0,0) to mx - y + k = 0
      const denom = p.m * p.m + 1;
      const fx = (-p.m * p.k) / denom;
      const fy = p.k / denom;
      const oPt = proj.project(0, 0, 0);
      const fPt = proj.project(fx, fy, 0);
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(oPt.x, oPt.y); ctx.lineTo(fPt.x, fPt.y); ctx.stroke();
      ctx.setLineDash([]);

      const d = Math.hypot(fx, fy);
      ctx.fillStyle = pal.amber;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('d=' + fmtNum(d, 2), (oPt.x + fPt.x) / 2 + 8, (oPt.y + fPt.y) / 2);

      // Intersection points if d <= r
      if (d <= p.r + 0.02) {
        const halfChord = Math.sqrt(Math.max(0, p.r * p.r - d * d));
        const ux = 1 / Math.sqrt(denom), uy = p.m / Math.sqrt(denom);
        [-1, 1].forEach(function (sgn) {
          const ip = proj.project(fx + sgn * ux * halfChord, fy + sgn * uy * halfChord, 0);
          ctx.fillStyle = pal.vermilion;
          ctx.beginPath(); ctx.arc(ip.x, ip.y, 4.8, 0, Math.PI * 2); ctx.fill();
        });
      }
      ctx.restore();

      const kPt = proj.project(0, p.k, 0);
      S.drawHandle(ctx, kPt.x, kPt.y, pal.vermilion, '切片 k', pal);
      if (dragInfo && dragInfo.active) {
        S.drawDragCrosshair(ctx, kPt.x, kPt.y, 'k=' + fmtNum(p.k, 2) + ' d=' + fmtNum(d, 2), pal, W);
      }
    },
    drag: {
      hit: function (x, y, W, H, p) {
        if (S.cam.mode === '3d') return false;
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.125, 0.5, 0.52);
        const kPt = proj.project(0, p.k, 0);
        return Math.hypot(x - kPt.x, y - kPt.y) < 32;
      },
      move: function (x, y, W, H, p, setParam) {
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.125, 0.5, 0.52);
        const w = proj.unproject2D(x, y);
        const tangentK = p.r * Math.hypot(p.m, 1);
        let kval = Math.max(-4, Math.min(4, w.y));
        if (Math.abs(Math.abs(kval) - tangentK) < 0.14) kval = (kval >= 0 ? 1 : -1) * tangentK;
        setParam('k', kval);
      }
    }
  };

  // 5. 指数関数と対数関数 (数II)
  const EXP_LOG = {
    id: 'exp_log',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・指数対数関数',
    tag: '高数II',
    title: '指数関数と対数関数',
    subtitle: '底 a による増減反転と y = x 対称（逆関数）',
    hint: '底 a = 1 を跨ぐと増加・減少が一斉反転（3Dで底 a 曲面を展開）',
    params: [
      { key: 'a', label: '底 a', min: 0.25, max: 3.5, step: 0.05, def: 2, unit: '', color: 'vermilion' },
      { key: 'x0', label: '注目点 x₀', min: -2, max: 2.5, step: 0.05, def: 1, unit: '', color: 'cyan' }
    ],
    snaps: { a: [0.5, 1, 2, 2.72], x0: [0, 1] },
    critical: function (p) {
      if (Math.abs(p.a - 1) < 0.04) return { label: '禁止境界：底 a = 1（定数関数・対数未定義）', type: 'crit' };
      if (Math.abs(p.a - 2.72) < 0.04) return { label: '自然対数の底 e ≈ 2.72（x=0で接線の傾き1）', type: 'info' };
      if (p.a < 1) return { label: '0 < a < 1：単調減少（不等号の向き反転に注意）', type: 'warn' };
      return null;
    },
    equation: function (p, ak) {
      return 'y = ' + hl('a', fmtNum(p.a, 2), ak) + '<sup>x</sup>　/　y = log<sub>' + hl('a', fmtNum(p.a, 2), ak) + '</sub>x';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.48, 0.54);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.5, 4], [-3.5, 4], [0, 3.5], ['x', 'y', '底 a'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const zP = is3D ? p.a : 0;

      // Mirror line y = x
      const m1 = proj.project(-3.5, -3.5, zP);
      const m2 = proj.project(4, 4, zP);
      ctx.save();
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(m1.x, m1.y); ctx.lineTo(m2.x, m2.y); ctx.stroke();
      ctx.setLineDash([]);

      // Exponential y = a^x
      ctx.beginPath();
      let st = false;
      for (let x = -3.5; x <= 4; x += 0.06) {
        const y = Math.pow(p.a, x);
        if (y > 6 || y < -4) { st = false; continue; }
        const pt = proj.project(x, y, zP);
        if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8; ctx.stroke();

      // Logarithm y = log_a(x) (only if a != 1)
      if (Math.abs(p.a - 1) > 0.03) {
        const lnA = Math.log(p.a);
        ctx.beginPath();
        let stL = false;
        for (let x = 0.04; x <= 5; x += 0.05) {
          const y = Math.log(x) / lnA;
          if (Math.abs(y) > 6) { stL = false; continue; }
          const pt = proj.project(x, y, zP);
          if (!stL) { ctx.moveTo(pt.x, pt.y); stL = true; } else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.6; ctx.stroke();

        // Symmetric point pair (x0, a^x0) and (a^x0, x0)
        const y0 = Math.pow(p.a, p.x0);
        if (y0 < 5.5) {
          const pE = proj.project(p.x0, y0, zP);
          const pL = proj.project(y0, p.x0, zP);
          ctx.strokeStyle = pal.inkMuted; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(pE.x, pE.y); ctx.lineTo(pL.x, pL.y); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(pE.x, pE.y, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(pL.x, pL.y, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillStyle = pal.vermilion; ctx.fillText('(' + fmtNum(p.x0, 1) + ', ' + fmtNum(y0, 1) + ')', pE.x + 7, pE.y - 6);
          ctx.fillStyle = pal.cyan; ctx.fillText('(' + fmtNum(y0, 1) + ', ' + fmtNum(p.x0, 1) + ')', pL.x + 7, pL.y + 13);
        }
      }
      ctx.restore();
    },
    drag: null
  };

  // 6. 定積分と1/6公式 (数II)
  const INTEGRAL_AREA = {
    id: 'integral_area',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・積分法',
    tag: '高数II',
    title: '定積分と1/6公式（面積）',
    subtitle: '放物線と直線が囲む面積 S = (|a|/6)(β−α)³',
    hint: '直線の傾き m・切片 k を動かして囲まれた面積 S の変化を体感',
    params: [
      { key: 'a', label: '係数 a', min: 0.2, max: 2, step: 0.05, def: 1, unit: '', color: 'vermilion' },
      { key: 'm', label: '傾き m', min: -2, max: 2, step: 0.05, def: 0.5, unit: '', color: 'cyan' },
      { key: 'k', label: '切片 k', min: -1, max: 3, step: 0.05, def: 1.5, unit: '', color: 'amber' }
    ],
    snaps: { a: [0.5, 1, 2], m: [0, 1], k: [0, 1, 2] },
    critical: function (p) {
      const D = p.m * p.m + 4 * p.a * p.k;
      if (Math.abs(D) < 0.08) return { label: '臨界：D = 0（接線・面積 S = 0）', type: 'crit' };
      if (D < 0) return { label: 'D < 0：共有点なし（閉領域なし）', type: 'warn' };
      const diff = Math.sqrt(D) / p.a;
      const area = (p.a / 6) * diff * diff * diff;
      return { label: '面積 S = ' + fmtNum(area, 2) + '（交点幅 β−α = ' + fmtNum(diff, 2) + '）', type: 'info' };
    },
    equation: function (p, ak) {
      const D = p.m * p.m + 4 * p.a * p.k;
      const area = D > 0 ? (p.a / 6) * Math.pow(Math.sqrt(D) / p.a, 3) : 0;
      return 'y=' + hl('a', fmtNum(p.a, 2), ak) + 'x<sup>2</sup> &amp; y=' +
        hl('m', fmtNum(p.m, 2), ak, 'cyan') + 'x+' + hl('k', fmtNum(p.k, 2), ak, 'amber') + '　S=' + fmtNum(area, 2);
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.62);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.5, 3.5], [-1, 5], [-1.5, 1.5], ['x', 'y', '厚み'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const D = p.m * p.m + 4 * p.a * p.k;
      ctx.save();
      // Shaded enclosed area between alpha and beta
      if (D > 0) {
        const sq = Math.sqrt(D);
        const al = (p.m - sq) / (2 * p.a);
        const be = (p.m + sq) / (2 * p.a);
        ctx.beginPath();
        const steps = 40;
        for (let i = 0; i <= steps; i++) {
          const x = al + (be - al) * (i / steps);
          const pt = proj.project(x, p.a * x * x, 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        const pBe = proj.project(be, p.m * be + p.k, 0);
        const pAl = proj.project(al, p.m * al + p.k, 0);
        ctx.lineTo(pBe.x, pBe.y);
        ctx.lineTo(pAl.x, pAl.y);
        ctx.closePath();
        ctx.fillStyle = pal.vermilionSoft;
        ctx.fill();

        // Intersection markers
        [ { x: al, lbl: 'α=' + fmtNum(al, 1) }, { x: be, lbl: 'β=' + fmtNum(be, 1) } ].forEach(function (it) {
          const pt = proj.project(it.x, p.a * it.x * it.x, 0);
          ctx.fillStyle = pal.amber;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillText(it.lbl, pt.x + 6, pt.y - 6);
        });
      }

      // Parabola y = ax^2
      ctx.beginPath();
      let st = false;
      for (let x = -3.8; x <= 3.8; x += 0.06) {
        const y = p.a * x * x;
        if (y > 7) { st = false; continue; }
        const pt = proj.project(x, y, 0);
        if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6; ctx.stroke();

      // Line y = mx + k
      const l1 = proj.project(-4, p.m * -4 + p.k, 0);
      const l2 = proj.project(4, p.m * 4 + p.k, 0);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke();
      ctx.restore();
    },
    drag: null
  };

  // 7. 漸化式と特性方程式 (数B)
  const SEQUENCE_REC = {
    id: 'sequence_rec',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数B・数列',
    tag: '高数B',
    title: '漸化式と特性方程式',
    subtitle: 'クモの巣図で見る不動点 α と収束・発散の境界',
    hint: '|p| < 1 で不動点 α へ収束、|p| > 1 で発散（3Dでステップ n 展開）',
    params: [
      { key: 'p', label: '公比 p', min: -1.4, max: 1.4, step: 0.05, def: 0.6, unit: '', color: 'vermilion' },
      { key: 'q', label: '定数 q', min: -2, max: 2, step: 0.05, def: 1, unit: '', color: 'cyan' },
      { key: 'a1', label: '初項 a₁', min: -2.5, max: 4, step: 0.1, def: 0.2, unit: '', color: 'amber' }
    ],
    snaps: { p: [-1, 0, 0.5, 1], q: [0, 1], a1: [0, 1] },
    critical: function (p) {
      if (Math.abs(p.p - 1) < 0.04) return { label: '臨界：p = 1（等差数列・特性解なし）', type: 'crit' };
      if (Math.abs(p.p + 1) < 0.04) return { label: '臨界：p = −1（2点振動・収束しない）', type: 'crit' };
      const alpha = p.q / (1 - p.p);
      if (Math.abs(p.p) < 1) return { label: '収束：|p| < 1（不動点 α = ' + fmtNum(alpha, 2) + ' へ吸引）', type: 'info' };
      return { label: '発散：|p| > 1（不動点 α から離脱）', type: 'warn' };
    },
    equation: function (p, ak) {
      const qSign = p.q >= 0 ? ' + ' + hl('q', fmtNum(p.q, 2), ak, 'cyan') : ' − ' + hl('q', fmtNum(-p.q, 2), ak, 'cyan');
      return 'a<sub>n+1</sub> = ' + hl('p', fmtNum(p.p, 2), ak) + 'a<sub>n</sub>' + qSign + '　(a<sub>1</sub>=' + hl('a1', fmtNum(p.a1, 1), ak, 'amber') + ')';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.12;
      const proj = S.makeProjector(W, H, baseScale, 0.48, 0.56);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3, 4], [-3, 4], [0, 6], ['aₙ', 'aₙ₊₁', 'n'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      ctx.save();
      // y = x
      const d1 = proj.project(-3.5, -3.5, 0), d2 = proj.project(4.5, 4.5, 0);
      ctx.strokeStyle = pal.inkMuted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(d1.x, d1.y); ctx.lineTo(d2.x, d2.y); ctx.stroke();
      ctx.setLineDash([]);

      // y = px + q
      const l1 = proj.project(-3.5, p.p * -3.5 + p.q, 0);
      const l2 = proj.project(4.5, p.p * 4.5 + p.q, 0);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke();

      // Fixed point alpha
      if (Math.abs(1 - p.p) > 0.04) {
        const al = p.q / (1 - p.p);
        if (Math.abs(al) < 6) {
          const aPt = proj.project(al, al, 0);
          ctx.fillStyle = pal.amber;
          ctx.beginPath(); ctx.arc(aPt.x, aPt.y, 5, 0, Math.PI * 2); ctx.fill();
          ctx.font = '700 10.5px "JetBrains Mono", monospace';
          ctx.fillText('α=' + fmtNum(al, 2), aPt.x + 8, aPt.y - 6);
        }
      }

      // Cobweb trajectory
      let cur = p.a1;
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 1.9;
      ctx.beginPath();
      const startP = proj.project(cur, 0, 0);
      ctx.moveTo(startP.x, startP.y);
      for (let n = 0; n < 10; n++) {
        const nxt = p.p * cur + p.q;
        if (Math.abs(nxt) > 8) break;
        const zVal = is3D ? n * 0.5 : 0;
        const pVert = proj.project(cur, nxt, zVal);
        const pHorz = proj.project(nxt, nxt, zVal);
        ctx.lineTo(pVert.x, pVert.y);
        ctx.lineTo(pHorz.x, pHorz.y);
        cur = nxt;
      }
      ctx.stroke();
      ctx.restore();
    },
    drag: null
  };

  // 8. ベクトルの内積と正射影 (数C)
  const VECTOR_DOT = {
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
  };

  // 9. 複素数平面の回転と拡大 (数C)
  const COMPLEX_ROT = {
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
  };

  // 10. 正規分布と標準化 (数B)
  const NORMAL_DIST = {
    id: 'normal_dist',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数B・統計的な推測',
    tag: '高数B',
    title: '正規分布と標準化（Z値）',
    subtitle: '平均 μ・標準偏差 σ と 1σ/2σ/3σ 確率面積',
    hint: '上限 x を動かして Z = (x−μ)/σ と累積確率 P(X≤x) を確認',
    params: [
      { key: 'mu', label: '平均 μ', min: -2, max: 2, step: 0.1, def: 0, unit: '', color: 'cyan' },
      { key: 'sig', label: '標準偏差 σ', min: 0.5, max: 2, step: 0.05, def: 1, unit: '', color: 'amber' },
      { key: 'x', label: '境界値 x', min: -3.5, max: 3.5, step: 0.05, def: 1, unit: '', color: 'vermilion' }
    ],
    snaps: { mu: [-1, 0, 1], sig: [0.5, 1, 1.5], x: [-2, -1, 0, 1, 2] },
    critical: function (p) {
      const z = (p.x - p.mu) / p.sig;
      if (Math.abs(z) < 0.05) return { label: '中央：Z = 0.00（累積確率 50.0%）', type: 'crit' };
      if (Math.abs(Math.abs(z) - 1) < 0.06) return { label: '1σ 境界：|Z| = 1.00（±1σ 内に 68.3%）', type: 'crit' };
      if (Math.abs(Math.abs(z) - 2) < 0.06) return { label: '2σ 境界：|Z| = 2.00（±2σ 内に 95.4%）', type: 'crit' };
      return null;
    },
    equation: function (p, ak) {
      const z = (p.x - p.mu) / p.sig;
      // Abramowitz-Stegun erf approximation for cumulative probability
      const erf = function (v) {
        const sgn = v < 0 ? -1 : 1;
        const a = Math.abs(v);
        const t = 1 / (1 + 0.3275911 * a);
        const poly = (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
        return sgn * (1 - poly * Math.exp(-a * a));
      };
      const prob = 0.5 * (1 + erf(z / Math.SQRT2)) * 100;
      return 'Z = (' + hl('x', fmtNum(p.x, 2), ak) + '−' + hl('mu', fmtNum(p.mu, 1), ak, 'cyan') + ')/' +
        hl('sig', fmtNum(p.sig, 2), ak, 'amber') + ' = ' + fmtNum(z, 2) + '　P=' + fmtNum(prob, 1) + '%';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.72);
      const pdf = function (x, sigVal) {
        const sv = sigVal || p.sig;
        return (1 / (sv * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - p.mu) / sv, 2)) * 4.2;
      };

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-4, 4], [0, 3.5], [0.4, 2.2], ['x', '密度', 'σ'], pal);
        ctx.save();
        for (let sz = 0.6; sz <= 2.01; sz += 0.35) {
          ctx.beginPath();
          for (let xv = -3.8; xv <= 3.8; xv += 0.12) {
            const pt = proj.project(xv, pdf(xv, sz), sz);
            if (xv === -3.8) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = pal.cyanSoft; ctx.lineWidth = 1.2; ctx.stroke();
        }
        ctx.restore();
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const zP = is3D ? p.sig : 0;
      ctx.save();
      // Shaded cumulative area (-4 to x)
      ctx.beginPath();
      const baseL = proj.project(-4, 0, zP);
      ctx.moveTo(baseL.x, baseL.y);
      const clampedX = Math.max(-4, Math.min(4, p.x));
      for (let xv = -4; xv <= clampedX; xv += 0.08) {
        const pt = proj.project(xv, pdf(xv), zP);
        ctx.lineTo(pt.x, pt.y);
      }
      const pTop = proj.project(clampedX, pdf(clampedX), zP);
      const pBot = proj.project(clampedX, 0, zP);
      ctx.lineTo(pTop.x, pTop.y);
      ctx.lineTo(pBot.x, pBot.y);
      ctx.closePath();
      ctx.fillStyle = pal.vermilionSoft; ctx.fill();

      // Bell curve
      ctx.beginPath();
      for (let xv = -4; xv <= 4; xv += 0.06) {
        const pt = proj.project(xv, pdf(xv), zP);
        if (xv === -4) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8; ctx.stroke();

      // Mean line & sigma ticks
      const mBot = proj.project(p.mu, 0, zP), mTop = proj.project(p.mu, pdf(p.mu), zP);
      ctx.strokeStyle = pal.cyan; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(mBot.x, mBot.y); ctx.lineTo(mTop.x, mTop.y); ctx.stroke();
      ctx.setLineDash([]);

      [-1, 1].forEach(function (sgn) {
        const sx = p.mu + sgn * p.sig;
        const pt = proj.project(sx, pdf(sx), zP);
        ctx.fillStyle = pal.amber;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.fillText(sgn > 0 ? 'μ+σ' : 'μ−σ', pt.x + (sgn > 0 ? 6 : -30), pt.y - 4);
      });
      ctx.restore();
    },
    drag: null
  };

  R.registerSim(TRIG_CIRCLE);
  R.registerSim(CIRCLE_LINE);
  R.registerSim(EXP_LOG);
  R.registerSim(INTEGRAL_AREA);
  R.registerSim(SEQUENCE_REC);
  R.registerSim(VECTOR_DOT);
  R.registerSim(COMPLEX_ROT);
  R.registerSim(NORMAL_DIST);
})(window);
