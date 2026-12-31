(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  R.registerSim({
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
  });

  R.registerSim({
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
  });

  R.registerSim({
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
  });

  R.registerSim({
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
  });

  R.registerSim({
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
  });

  R.registerSim({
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
  });


  R.registerSim({
    id: 'linear_prog',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・図形と方程式',
    tag: '高数II',
    title: '領域と最大最小（線形計画法）',
    subtitle: '凸多角形の制約領域と目的直線 x + my = k の頂点スナップ',
    hint: 'k を動かして領域に触れる最大値・最小値が必ず「頂点」で起きることを確認できます',
    params: [
      { key: 'k', label: '目的値 k', min: 0, max: 12, step: 0.1, def: 6.0, unit: '', color: 'vermilion' },
      { key: 'm', label: '傾き係数 m', min: 0.2, max: 3.0, step: 0.1, def: 1.0, unit: '', color: 'cyan' },
      { key: 'lim', label: '制約上限 L', min: 4, max: 10, step: 0.5, def: 6.0, unit: '', color: 'amber' }
    ],
    snaps: { m: [0.5, 1.0, 2.0], lim: [6, 9] },
    critical: function (p) {
      const L = p.lim;
      const verts = [
        { x: 0, y: 0, lbl: 'O(0,0)' },
        { x: L / 2, y: 0, lbl: 'A(' + fmtNum(L/2,1) + ',0)' },
        { x: L / 3, y: L / 3, lbl: 'B(' + fmtNum(L/3,1) + ',' + fmtNum(L/3,1) + ')' },
        { x: 0, y: L / 2, lbl: 'C(0,' + fmtNum(L/2,1) + ')' }
      ];
      let best = verts[0], bestVal = -1e9;
      verts.forEach(function (v) {
        const val = v.x + p.m * v.y;
        if (val > bestVal) { bestVal = val; best = v; }
      });
      if (Math.abs(p.k - bestVal) < 0.25) return { text: '最大値達成！頂点 ' + best.lbl + ' で k_max = ' + fmtNum(bestVal, 2), tone: 'vermilion' };
      if (p.k > bestVal) return { text: '領域外（k > ' + fmtNum(bestVal, 2) + '）：共有点なし', tone: 'amber' };
      return { text: '最適頂点 ' + best.lbl + '（最大値 k = ' + fmtNum(bestVal, 2) + '）', tone: 'cyan' };
    },
    equation: function (p, ak) {
      return 'x + ' + hl('m', fmtNum(p.m, 1), ak, 'cyan') + 'y = ' + hl('k', fmtNum(p.k, 2), ak, 'vermilion') + '　(制約 L = ' + hl('lim', fmtNum(p.lim, 1), ak, 'amber') + ')';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.11;
      const proj = S.makeProjector(W, H, baseScale, 0.28, 0.72);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-1, 6], [-1, 6], [0, 8], ['x', 'y', 'k'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const L = p.lim;
      const verts = [
        { x: 0, y: 0 }, { x: L / 2, y: 0 }, { x: L / 3, y: L / 3 }, { x: 0, y: L / 2 }
      ];
      ctx.save();
      ctx.fillStyle = pal.cyanSoft;
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      verts.forEach(function (v, idx) {
        const pt = proj.project(v.x, v.y, 0);
        if (idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // 3D objective plane surface above feasible region
      if (is3D) {
        ctx.fillStyle = pal.vermilionSoft;
        ctx.strokeStyle = pal.vermilion;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        verts.forEach(function (v, idx) {
          const z = (v.x + p.m * v.y) * 0.6;
          const pt = proj.project(v.x, v.y, z);
          if (idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        });
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Objective line x + m y = k
      const yAt0 = p.k / p.m;
      const xAt0 = p.k;
      const l1 = proj.project(-0.5, (p.k + 0.5) / p.m, 0);
      const l2 = proj.project(xAt0 + 0.5, -0.5 / p.m, 0);
      ctx.strokeStyle = pal.vermilion;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke();

      // Optimal vertex marker
      let best = verts[0], bestVal = -1e9;
      verts.forEach(function (v) {
        const val = v.x + p.m * v.y;
        if (val > bestVal) { bestVal = val; best = v; }
      });
      const bp = proj.project(best.x, best.y, is3D ? bestVal * 0.6 : 0);
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(bp.x, bp.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('MAX (' + fmtNum(best.x, 1) + ', ' + fmtNum(best.y, 1) + ')', bp.x + 8, bp.y - 6);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'locus_envelope',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・軌跡と領域',
    tag: '高数II',
    title: '軌跡と通過領域（包絡線）',
    subtitle: '直線群 y = 2atx − at² が織りなす放物線包絡線と逆像法',
    hint: '3D にすると直線群が t 軸方向へ持ち上がり、通過領域が線織面の「影」であることが見えます',
    params: [
      { key: 't', label: '注目時刻 t', min: -2.5, max: 2.5, step: 0.05, def: 1.0, unit: '', color: 'vermilion' },
      { key: 'a', label: '曲率係数 a', min: 0.2, max: 1.5, step: 0.05, def: 0.5, unit: '', color: 'cyan' },
      { key: 'n', label: '直線本数 n', min: 6, max: 32, step: 2, def: 18, unit: '本', color: 'amber' }
    ],
    snaps: { t: [-2, -1, 0, 1, 2], a: [0.5, 1.0] },
    critical: function (p) {
      return { text: '通過領域：y ≤ ' + fmtNum(p.a, 2) + 'x²（判別式 D/4 = a²x² − ay ≥ 0）', tone: 'cyan' };
    },
    equation: function (p, ak) {
      return 'y = 2(' + hl('a', fmtNum(p.a, 2), ak, 'cyan') + ')(' + hl('t', fmtNum(p.t, 2), ak, 'vermilion') + ')x − at²　[包絡線 y = ax²]';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.12;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.62);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-4, 4], [-2, 5], [-3, 3], ['x', 'y', 't'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      ctx.save();
      const count = Math.round(p.n);
      for (let i = 0; i <= count; i++) {
        const ti = -2.5 + (5.0 * i) / count;
        const z = is3D ? ti : 0;
        const p1 = proj.project(-3.8, 2 * p.a * ti * (-3.8) - p.a * ti * ti, z);
        const p2 = proj.project(3.8, 2 * p.a * ti * 3.8 - p.a * ti * ti, z);
        ctx.strokeStyle = pal.amber;
        ctx.globalAlpha = is3D ? 0.45 : 0.32;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Envelope parabola y = a x^2
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -3.6 + (7.2 * i) / 80;
        const y = p.a * x * x;
        if (y > 5.5) continue;
        const pt = proj.project(x, y, 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Active tangent line for current t
      const zAct = is3D ? p.t : 0;
      const a1 = proj.project(-3.8, 2 * p.a * p.t * (-3.8) - p.a * p.t * p.t, zAct);
      const a2 = proj.project(3.8, 2 * p.a * p.t * 3.8 - p.a * p.t * p.t, zAct);
      ctx.strokeStyle = pal.vermilion;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();

      const touch = proj.project(p.t, p.a * p.t * p.t, zAct);
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(touch.x, touch.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });


  R.registerSim({
    id: 'prob_markov',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数B・数列／確率漸化式',
    tag: '高数B',
    title: '確率漸化式（状態遷移と定常分布）',
    subtitle: '2状態の遷移確率 p, q と定常確率 q/(p+q) への指数収束',
    tags: ['#確率漸化式', '#漸化式', '#定常分布'],
    hint: 'p と q を動かすと、初期状態によらず定常確率 q/(p+q) へ収束する速さ (1−p−q) が変わります',
    params: [
      { key: 'p', label: 'A→B 遷移 p', min: 0.05, max: 0.95, step: 0.05, def: 0.30, unit: '', color: 'vermilion' },
      { key: 'q', label: 'B→A 遷移 q', min: 0.05, max: 0.95, step: 0.05, def: 0.40, unit: '', color: 'cyan' },
      { key: 'n', label: '試行回数 n', min: 1, max: 20, step: 1, def: 6, unit: '回', color: 'amber' }
    ],
    snaps: { p: [0.25, 0.5, 0.75], q: [0.25, 0.5, 0.75], n: [1, 5, 10, 20] },
    critical: function (p) {
      const r = 1 - p.p - p.q;
      const pInf = p.q / (p.p + p.q);
      const pn = pInf + (1 - pInf) * Math.pow(r, Math.round(p.n));
      return { text: 'P_' + Math.round(p.n) + '(A) = ' + fmtNum(pn, 4) + '　[定常値 ' + fmtNum(pInf, 3) + ' / 公比 r=' + fmtNum(r, 2) + ']', tone: r < 0 ? 'amber' : 'cyan' };
    },
    equation: function (p, ak) {
      return 'P_{n+1} = (1−' + hl('p', fmtNum(p.p, 2), ak, 'vermilion') + '−' + hl('q', fmtNum(p.q, 2), ak, 'cyan') + ')P_n + q　[n=' + hl('n', String(Math.round(p.n)), ak, 'amber') + ']';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const r = 1 - p.p - p.q;
      const pInf = p.q / (p.p + p.q);
      const N = 20;
      const nAct = Math.round(p.n);

      ctx.save();
      // Top half: 2-state transition diagram
      const cyTop = H * 0.23;
      const xA = W * 0.30, xB = W * 0.70, rad = Math.min(28, W * 0.08);
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xA + rad, cyTop - 10); ctx.quadraticCurveTo(W * 0.5, cyTop - 36, xB - rad, cyTop - 10); ctx.stroke();
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xB - rad, cyTop + 10); ctx.quadraticCurveTo(W * 0.5, cyTop + 36, xA + rad, cyTop + 10); ctx.stroke();

      ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillStyle = pal.vermilion; ctx.fillText('p = ' + fmtNum(p.p, 2), W * 0.5, cyTop - 26);
      ctx.fillStyle = pal.cyan; ctx.fillText('q = ' + fmtNum(p.q, 2), W * 0.5, cyTop + 36);

      ctx.fillStyle = pal.vermilionSoft || 'rgba(214,69,39,0.16)'; ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(xA, cyTop, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.cyanSoft || 'rgba(11,122,158,0.16)'; ctx.strokeStyle = pal.cyan;
      ctx.beginPath(); ctx.arc(xB, cyTop, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.ink; ctx.fillText('状態 A', xA, cyTop + 4); ctx.fillText('状態 B', xB, cyTop + 4);

      // Bottom half: Convergence plot of P_n(A)
      const gx0 = Math.max(42, W * 0.12), gx1 = W - 24;
      const gy0 = H * 0.88, gy1 = H * 0.48;
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(gx0, gy1); ctx.lineTo(gx0, gy0); ctx.lineTo(gx1, gy0); ctx.stroke();

      const yInf = gy0 - pInf * (gy0 - gy1);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(gx0, yInf); ctx.lineTo(gx1, yInf); ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'left'; ctx.fillStyle = pal.cyan;
      ctx.fillText('定常 ' + fmtNum(pInf, 3), gx0 + 6, yInf - 6);

      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= N; i++) {
        const pn = pInf + (1 - pInf) * Math.pow(r, i);
        const px = gx0 + (i / N) * (gx1 - gx0);
        const py = gy0 - pn * (gy0 - gy1) + (is3D ? Math.sin(i * 0.4) * 3 : 0);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      for (let i = 0; i <= N; i++) {
        const pn = pInf + (1 - pInf) * Math.pow(r, i);
        const px = gx0 + (i / N) * (gx1 - gx0);
        const py = gy0 - pn * (gy0 - gy1);
        ctx.fillStyle = (i === nAct) ? pal.amber : pal.vermilion;
        ctx.beginPath(); ctx.arc(px, py, i === nAct ? 6 : 2.8, 0, Math.PI * 2); ctx.fill();
      }
      const pAct = pInf + (1 - pInf) * Math.pow(r, nAct);
      const ax = gx0 + (nAct / N) * (gx1 - gx0), ay = gy0 - pAct * (gy0 - gy1);
      ctx.fillStyle = pal.amber; ctx.textAlign = 'center';
      ctx.fillText('n=' + nAct + ' (' + fmtNum(pAct, 3) + ')', Math.min(gx1 - 44, Math.max(gx0 + 44, ax)), Math.max(gy1 + 12, ay - 10));
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'cubic_tangents',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・微分法',
    tag: '高数II',
    title: '3次曲線への接線の本数と領域',
    subtitle: '点 (a, b) から y = k(x³ − 3x) に引ける接線の本数（1本 / 2本 / 3本）',
    tags: ['#接線の本数', '#変曲点', '#極値'],
    hint: '点 P(a, b) が曲線自身と変曲点接線 y = −3kx を跨ぐたびに接線の本数が 1→2→3 本と切り替わります',
    params: [
      { key: 'a', label: '点 P の x (a)', min: -2.5, max: 2.5, step: 0.05, def: 1.2, unit: '', color: 'vermilion' },
      { key: 'b', label: '点 P の y (b)', min: -4.0, max: 4.0, step: 0.1, def: 0.5, unit: '', color: 'cyan' },
      { key: 'k', label: '係数 k', min: 0.5, max: 1.5, step: 0.1, def: 1.0, unit: '', color: 'amber' }
    ],
    snaps: { a: [-1.5, 0, 1.0, 1.5], b: [-2, 0, 2], k: [1.0] },
    critical: function (p) {
      const h0 = 3 * p.a + p.b / p.k;
      const ha = -p.a * p.a * p.a + 3 * p.a + p.b / p.k;
      const prod = h0 * ha;
      if (Math.abs(p.a) < 0.03 && Math.abs(p.b) < 0.08) return { text: '変曲点 (0, 0) 上：接線は 1 本のみ', tone: 'amber' };
      if (Math.abs(prod) < 0.08) return { text: '境界線上（曲線または変曲点接線）：接線はちょうど 2 本', tone: 'amber' };
      if (prod < 0) return { text: '3本領域（h(0)·h(a) < 0）：接線は 3 本引ける', tone: 'vermilion' };
      return { text: '1本領域（h(0)·h(a) > 0）：接線は 1 本のみ', tone: 'cyan' };
    },
    equation: function (p, ak) {
      return '2t³ − 3(' + hl('a', fmtNum(p.a, 2), ak, 'vermilion') + ')t² + 3a + ' + hl('b', fmtNum(p.b, 1), ak, 'cyan') + '/' + hl('k', fmtNum(p.k, 1), ak, 'amber') + ' = 0';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.11;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-3.5, 3.5], [-4.5, 4.5], [-2, 2], ['x', 'y', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      // Solve h(t) = 2t^3 - 3a t^2 + (3a + b/k) = 0
      const c0 = 3 * p.a + p.b / p.k;
      const h = function (t) { return 2 * t * t * t - 3 * p.a * t * t + c0; };
      const bisect = function (lo, hi) {
        let flo = h(lo), fhi = h(hi);
        if (Math.abs(flo) < 1e-6) return lo;
        if (Math.abs(fhi) < 1e-6) return hi;
        if (flo * fhi > 0) return null;
        for (let i = 0; i < 40; i++) {
          const mid = 0.5 * (lo + hi);
          const fm = h(mid);
          if (flo * fm <= 0) { hi = mid; fhi = fm; } else { lo = mid; flo = fm; }
        }
        return 0.5 * (lo + hi);
      };
      const t1 = Math.min(0, p.a), t2 = Math.max(0, p.a);
      const cand = [bisect(-8, t1), (t2 - t1 > 1e-4 ? bisect(t1, t2) : null), bisect(t2, 8)];
      const roots = [];
      for (const r of cand) {
        if (r !== null && !roots.some(function (x) { return Math.abs(x - r) < 0.02; })) roots.push(r);
      }

      ctx.save();
      // Inflection tangent boundary y = -3kx
      ctx.setLineDash([5, 4]); ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.5;
      const it1 = proj.project(-2.2, 3 * p.k * 2.2, 0), it2 = proj.project(2.2, -3 * p.k * 2.2, 0);
      ctx.beginPath(); ctx.moveTo(it1.x, it1.y); ctx.lineTo(it2.x, it2.y); ctx.stroke();
      ctx.setLineDash([]);

      // Cubic curve y = k(x^3 - 3x)
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.4;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= 100; i++) {
        const x = -2.4 + 4.8 * (i / 100);
        const y = p.k * (x * x * x - 3 * x);
        if (Math.abs(y) > 5.2) { started = false; continue; }
        const pt = proj.project(x, y, 0);
        if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Draw all real tangent lines from P(a, b)
      roots.forEach(function (rt) {
        const slope = p.k * (3 * rt * rt - 3);
        const yt = p.k * (rt * rt * rt - 3 * rt);
        const xL = Math.max(-3.2, Math.min(p.a, rt) - 1.2);
        const xR = Math.min(3.2, Math.max(p.a, rt) + 1.2);
        const q1 = proj.project(xL, yt + slope * (xL - rt), 0);
        const q2 = proj.project(xR, yt + slope * (xR - rt), 0);
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.moveTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y); ctx.stroke();
        const tp = proj.project(rt, yt, 0);
        ctx.fillStyle = pal.vermilion;
        ctx.beginPath(); ctx.arc(tp.x, tp.y, 4, 0, Math.PI * 2); ctx.fill();
      });

      const Ppt = proj.project(p.a, p.b, 0);
      ctx.fillStyle = pal.ink;
      ctx.beginPath(); ctx.arc(Ppt.x, Ppt.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('P (' + roots.length + '本)', Math.min(W - 64, Math.max(12, Ppt.x + 8)), Math.max(18, Ppt.y - 8));
      ctx.restore();
    }
  });


R.registerSim({
    id: 'trig_synth',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・三角関数',
    tag: '高数II',
    title: '三角関数の合成（振幅と位相）',
    subtitle: 'a sinθ + b cosθ = √(a²+b²) sin(θ+α) と点 (a, b)',
    hint: '係数 a, b を動かすと合成振幅 r と位相ずれ α が波形へ即時反映',
    tags: ['#三角関数の合成', '#位相シフト', '#最大最小'],
    params: [
      { key: 'a', label: 'sin係数 a', min: -3.0, max: 3.0, step: 0.1, def: 1.0, unit: '', color: 'vermilion' },
      { key: 'b', label: 'cos係数 b', min: -3.0, max: 3.0, step: 0.1, def: 1.7, unit: '', color: 'cyan' },
      { key: 'th', label: '検証角 θ', min: 0, max: 360, step: 5, def: 30, unit: '°', color: 'amber' }
    ],
    snaps: { a: [-1, 1, 1.7, 2.4], b: [-1, 1, 1.7, 2.4], th: [30, 45, 90, 180] },
    equation: function (p, ak) {
      const r = Math.hypot(p.a, p.b);
      const deg = Math.atan2(p.b, p.a) * 180 / Math.PI;
      return hl('a', fmtNum(p.a, 1), ak, 'vermilion') + 'sinθ + ' + hl('b', fmtNum(p.b, 1), ak, 'cyan') + 'cosθ = ' + fmtNum(r, 2) + 'sin(θ + ' + fmtNum(deg, 0) + '°)　[θ=' + hl('th', String(Math.round(p.th)) + '°', ak, 'amber') + ']';
    },
    critical: function (p) {
      const r = Math.hypot(p.a, p.b);
      const deg = Math.atan2(p.b, p.a) * 180 / Math.PI;
      const rad = p.th * Math.PI / 180;
      const val = p.a * Math.sin(rad) + p.b * Math.cos(rad);
      if (r < 0.05) return { text: '恒等的に 0（a = b = 0）', tone: 'amber' };
      if (Math.abs(val - r) < 0.08) return { text: '最大値到達！ y = +r = ' + fmtNum(r, 2) + '（θ+α ≈ 90°）', tone: 'vermilion' };
      if (Math.abs(val + r) < 0.08) return { text: '最小値到達！ y = −r = ' + fmtNum(-r, 2) + '（θ+α ≈ 270°）', tone: 'cyan' };
      return { text: '合成振幅 r = ' + fmtNum(r, 2) + ' / 位相 α = ' + fmtNum(deg, 1) + '° / y(θ) = ' + fmtNum(val, 2), tone: 'cyan' };
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const proj = S.makeProjector(W, H, Math.min(W, H) / 8.8, 0.14, 0.52);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 6.4], [-4.2, 4.2], [-1.5, 1.5], ['θ', 'y', '成分'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const r = Math.hypot(p.a, p.b);
      const alpha = Math.atan2(p.b, p.a);

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = pal.vermilionSoft; ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const x = (2 * Math.PI * i) / 90;
        const pt = proj.project(x, p.a * Math.sin(x), is3D ? -1.0 : 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      ctx.strokeStyle = pal.cyanSoft; ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const x = (2 * Math.PI * i) / 90;
        const pt = proj.project(x, p.b * Math.cos(x), is3D ? 1.0 : 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (r > 0.05) {
        ctx.setLineDash([2, 4]); ctx.strokeStyle = pal.gridStrong; ctx.lineWidth = 1.1;
        [r, -r].forEach(function (yy) {
          const e1 = proj.project(0, yy, 0), e2 = proj.project(2 * Math.PI, yy, 0);
          ctx.beginPath(); ctx.moveTo(e1.x, e1.y); ctx.lineTo(e2.x, e2.y); ctx.stroke();
        });
        ctx.setLineDash([]);
      }

      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const x = (2 * Math.PI * i) / 120;
        const y = r * Math.sin(x + alpha);
        const pt = proj.project(x, y, 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      const rad = p.th * Math.PI / 180;
      const yNow = p.a * Math.sin(rad) + p.b * Math.cos(rad);
      const pm = proj.project(rad, yNow, 0);
      const pm0 = proj.project(rad, 0, 0);
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(pm0.x, pm0.y); ctx.lineTo(pm.x, pm.y); ctx.stroke();
      ctx.fillStyle = pal.amber;
      ctx.beginPath(); ctx.arc(pm.x, pm.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'stat_ci_test',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数B・統計的な推測',
    tag: '高数B',
    title: '母比率の信頼区間と仮説検定',
    subtitle: '標本サイズ n・95%信頼区間と有意水準 5% の棄却域',
    hint: '標本サイズ n を 4 倍にすると信頼区間の幅が半分になることを体感',
    tags: ['#信頼区間', '#仮説検定', '#統計的推測'],
    params: [
      { key: 'phat', label: '標本比率 p̂', min: 0.10, max: 0.90, step: 0.02, def: 0.60, unit: '', color: 'vermilion' },
      { key: 'n', label: '標本サイズ n', min: 40, max: 400, step: 20, def: 100, unit: '', color: 'cyan' },
      { key: 'p0', label: '帰無仮説 p₀', min: 0.10, max: 0.90, step: 0.02, def: 0.50, unit: '', color: 'amber' }
    ],
    snaps: { phat: [0.50, 0.60, 0.62], n: [100, 200, 400], p0: [0.50] },
    equation: function (p, ak) {
      const half = 1.96 * Math.sqrt(p.phat * (1 - p.phat) / p.n);
      return 'p̂=' + hl('phat', fmtNum(p.phat, 2), ak, 'vermilion') + ' ± ' + fmtNum(half, 3) + '　[n=' + hl('n', String(Math.round(p.n)), ak, 'cyan') + ', H₀:' + hl('p0', fmtNum(p.p0, 2), ak, 'amber') + ']';
    },
    critical: function (p) {
      const se0 = Math.sqrt(p.p0 * (1 - p.p0) / p.n);
      const z = (p.phat - p.p0) / Math.max(1e-6, se0);
      if (Math.abs(z) >= 1.96) {
        return { text: '有意差あり（|z| = ' + fmtNum(Math.abs(z), 2) + ' ≥ 1.96 → 帰無仮説 H₀ を棄却）', tone: 'vermilion' };
      }
      return { text: '棄却できず（|z| = ' + fmtNum(Math.abs(z), 2) + ' < 1.96 → 5%水準で有意差なし）', tone: 'cyan' };
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      // Coordinate system: x in [0, 10] represents p in [0, 1]; y in [-1, 4.5]
      const proj = S.makeProjector(W, H, Math.min(W, H) / 11.2, 0.12, 0.78);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 10], [-1, 4.5], [-1.5, 1.5], ['10p', '密度', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const se0 = Math.sqrt(p.p0 * (1 - p.p0) / p.n);
      const se = Math.sqrt(p.phat * (1 - p.phat) / p.n);
      const half = 1.96 * se;
      const gauss = function (pp) {
        const u = (pp - p.p0) / Math.max(1e-4, se0);
        return Math.min(4.2, 3.6 * Math.exp(-0.5 * u * u));
      };

      ctx.save();
      const critL = Math.max(0, p.p0 - 1.96 * se0);
      const critR = Math.min(1, p.p0 + 1.96 * se0);
      [ [0, critL], [critR, 1] ].forEach(function (seg) {
        if (seg[1] <= seg[0]) return;
        ctx.fillStyle = pal.vermilionSoft;
        ctx.beginPath();
        const b0 = proj.project(seg[0] * 10, 0, 0);
        ctx.moveTo(b0.x, b0.y);
        for (let i = 0; i <= 30; i++) {
          const pp = seg[0] + (seg[1] - seg[0]) * i / 30;
          const pt = proj.project(pp * 10, gauss(pp), 0);
          ctx.lineTo(pt.x, pt.y);
        }
        const b1 = proj.project(seg[1] * 10, 0, 0);
        ctx.lineTo(b1.x, b1.y); ctx.closePath(); ctx.fill();
      });

      ctx.strokeStyle = pal.amber; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const pp = i / 100;
        const pt = proj.project(pp * 10, gauss(pp), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // 95% CI bar below x-axis
      const ciL = proj.project(Math.max(0, p.phat - half) * 10, -0.65, is3D ? 0.5 : 0);
      const ciR = proj.project(Math.min(1, p.phat + half) * 10, -0.65, is3D ? 0.5 : 0);
      const ciM = proj.project(p.phat * 10, -0.65, is3D ? 0.5 : 0);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(ciL.x, ciL.y); ctx.lineTo(ciR.x, ciR.y); ctx.stroke();
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(ciM.x, ciM.y, 5.5, 0, Math.PI * 2); ctx.fill();

      const ph0 = proj.project(p.phat * 10, 0, 0);
      const ph1 = proj.project(p.phat * 10, Math.max(1.0, gauss(p.phat) + 0.6), 0);
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(ph0.x, ph0.y); ctx.lineTo(ph1.x, ph1.y); ctx.stroke();
      ctx.fillStyle = pal.vermilion; ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('p̂=' + fmtNum(p.phat, 2), Math.min(W - 56, ph1.x + 5), ph1.y + 4);
      ctx.restore();
    }
  });

})(window);
