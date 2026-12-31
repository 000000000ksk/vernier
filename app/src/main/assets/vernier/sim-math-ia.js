(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  R.registerSim({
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
  });

  R.registerSim({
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
  });


  R.registerSim({
    id: 'trig_triangle',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数I・図形と計量',
    tag: '高数I',
    title: '正弦・余弦定理と外接円／内接円',
    subtitle: '2辺挟角から対辺 c・外接円 R・内接円 r を連動解析',
    hint: '挟角 C を 90° 付近で動かすと鋭角・直角・鈍角の境界と外心位置が変化します',
    params: [
      { key: 'a', label: '辺 a', min: 1.5, max: 5, step: 0.1, def: 3.2, unit: '', color: 'vermilion' },
      { key: 'b', label: '辺 b', min: 1.5, max: 5, step: 0.1, def: 2.8, unit: '', color: 'cyan' },
      { key: 'Cdeg', label: '挟角 C', min: 20, max: 150, step: 1, def: 60, unit: '°', color: 'amber' }
    ],
    snaps: { a: [3, 4], b: [3, 4], Cdeg: [30, 45, 60, 90, 120] },
    critical: function (p) {
      if (Math.abs(p.Cdeg - 90) < 1.2) return { text: 'C = 90°：直角三角形（c² = a²+b²・外心は斜辺の中点）', tone: 'vermilion' };
      if (p.Cdeg > 90) return { text: 'C > 90°：鈍角三角形（cos C < 0・外心は三角形の外側）', tone: 'amber' };
      return { text: 'C < 90°：鋭角三角形（cos C > 0・外心は内部）', tone: 'cyan' };
    },
    equation: function (p, ak) {
      const C = p.Cdeg * Math.PI / 180;
      const c = Math.sqrt(Math.max(0.001, p.a * p.a + p.b * p.b - 2 * p.a * p.b * Math.cos(C)));
      const R = c / (2 * Math.sin(C));
      const Sarea = 0.5 * p.a * p.b * Math.sin(C);
      const r = (2 * Sarea) / (p.a + p.b + c);
      return 'c = ' + fmtNum(c, 2) + '　R = ' + hl('Cdeg', fmtNum(R, 2), ak, 'amber') + '　r = ' + fmtNum(r, 2) + '　S = ' + fmtNum(Sarea, 2);
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.11;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.56);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-4, 4], [-3, 4], [-3, 3], ['x', 'y', 'h'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const C = p.Cdeg * Math.PI / 180;
      const Cx = -p.b * 0.45, Cy = -0.9;
      const Ax = Cx + p.b, Ay = Cy;
      const Bx = Cx + p.a * Math.cos(C), By = Cy + p.a * Math.sin(C);
      const c = Math.hypot(Ax - Bx, Ay - By);
      const Sarea = 0.5 * p.a * p.b * Math.sin(C);
      const R = c / (2 * Math.sin(C));
      const r = (2 * Sarea) / (p.a + p.b + c);

      // Circumcenter
      const D = 2 * (Ax * (By - Cy) + Bx * (Cy - Ay) + Cx * (Ay - By));
      const ux = Math.abs(D) > 1e-6 ? ((Ax*Ax+Ay*Ay)*(By-Cy) + (Bx*Bx+By*By)*(Cy-Ay) + (Cx*Cx+Cy*Cy)*(Ay-By)) / D : 0;
      const uy = Math.abs(D) > 1e-6 ? ((Ax*Ax+Ay*Ay)*(Cx-Bx) + (Bx*Bx+By*By)*(Ax-Cx) + (Cx*Cx+Cy*Cy)*(Bx-Ax)) / D : 0;

      // Incenter
      const perim = p.a + p.b + c;
      const ix = (p.a * Ax + p.b * Bx + c * Cx) / perim;
      const iy = (p.a * Ay + p.b * By + c * Cy) / perim;

      // Draw Circumcircle
      ctx.save();
      ctx.strokeStyle = pal.amber;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const ang = (i / 72) * Math.PI * 2;
        const pt = proj.project(ux + R * Math.cos(ang), uy + R * Math.sin(ang), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Incircle
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const ang = (i / 60) * Math.PI * 2;
        const pt = proj.project(ix + r * Math.cos(ang), iy + r * Math.sin(ang), is3D ? 0.15 : 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Triangle fill & edges
      const pA = proj.project(Ax, Ay, 0);
      const pB = proj.project(Bx, By, 0);
      const pC = proj.project(Cx, Cy, 0);
      ctx.fillStyle = pal.vermilionSoft;
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.lineTo(pC.x, pC.y); ctx.closePath();
      ctx.fill();

      // 3D altitude prism hint
      if (is3D) {
        const zH = Math.min(2.5, Sarea * 0.25);
        const pAt = proj.project(Ax, Ay, zH), pBt = proj.project(Bx, By, zH), pCt = proj.project(Cx, Cy, zH);
        ctx.strokeStyle = pal.vermilion; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y); ctx.lineTo(pAt.x, pAt.y);
        ctx.moveTo(pB.x, pB.y); ctx.lineTo(pBt.x, pBt.y);
        ctx.moveTo(pC.x, pC.y); ctx.lineTo(pCt.x, pCt.y);
        ctx.moveTo(pAt.x, pAt.y); ctx.lineTo(pBt.x, pBt.y); ctx.lineTo(pCt.x, pCt.y); ctx.closePath();
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.lineWidth = 2.6;
      ctx.strokeStyle = pal.vermilion; ctx.beginPath(); ctx.moveTo(pC.x, pC.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();
      ctx.strokeStyle = pal.cyan; ctx.beginPath(); ctx.moveTo(pC.x, pC.y); ctx.lineTo(pA.x, pA.y); ctx.stroke();
      ctx.strokeStyle = pal.ink; ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();

      // Centers
      const pO = proj.project(ux, uy, 0);
      const pI = proj.project(ix, iy, 0);
      ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(pO.x, pO.y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(pI.x, pI.y, 4, 0, Math.PI * 2); ctx.fill();

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.ink;
      ctx.fillText('A', pA.x + 6, pA.y + 4);
      ctx.fillText('B', pB.x - 4, pB.y - 8);
      ctx.fillText('C(' + Math.round(p.Cdeg) + '°)', pC.x - 28, pC.y + 14);
      ctx.fillStyle = pal.amber; ctx.fillText('O (R=' + fmtNum(R, 2) + ')', pO.x + 6, pO.y - 4);
      ctx.fillStyle = pal.cyan; ctx.fillText('I (r=' + fmtNum(r, 2) + ')', pI.x + 6, pI.y + 12);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'prob_bayes',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数A・確率',
    tag: '高数A',
    title: '条件付き確率とベイズ更新',
    subtitle: '単位正方形の面積比で事前確率・偽陽性・事後確率を直視',
    hint: '事前確率 P(A) を小さくすると、感度が高くても偽陽性（黄）が多数を占める現象を体感できます',
    params: [
      { key: 'prior', label: '事前確率 P(A)', min: 0.02, max: 0.8, step: 0.02, def: 0.1, unit: '', color: 'vermilion' },
      { key: 'sens', label: '感度 P(B|A)', min: 0.5, max: 0.99, step: 0.01, def: 0.95, unit: '', color: 'cyan' },
      { key: 'fpr', label: '偽陽性 P(B|Ā)', min: 0.01, max: 0.5, step: 0.01, def: 0.1, unit: '', color: 'amber' }
    ],
    snaps: { prior: [0.05, 0.1, 0.5], sens: [0.9, 0.95], fpr: [0.05, 0.1] },
    critical: function (p) {
      const tp = p.prior * p.sens;
      const fp = (1 - p.prior) * p.fpr;
      const post = tp / (tp + fp);
      if (post < 0.5) return { text: '事後確率 ' + Math.round(post * 100) + '% < 50%：陽性でも偽陽性が多数（ベースレート効果）', tone: 'amber' };
      return { text: '事後確率 P(A|B) = ' + fmtNum(post * 100, 1) + '%（真陽性面積 / 陽性総面積）', tone: 'cyan' };
    },
    equation: function (p, ak) {
      const tp = p.prior * p.sens;
      const fp = (1 - p.prior) * p.fpr;
      const post = tp / (tp + fp);
      return 'P(A|B) = ' + hl('prior', fmtNum(tp, 3), ak, 'vermilion') + ' / (' + fmtNum(tp, 3) + ' + ' + hl('fpr', fmtNum(fp, 3), ak, 'amber') + ') = ' + hl('sens', fmtNum(post * 100, 1) + '%', ak, 'cyan');
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.42;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.54);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-0.8, 0.8], [-0.8, 0.8], [0, 1], ['A/Ā', 'B/B̄', 'P'], pal);

      const x0 = -0.65, y0 = -0.55, sz = 1.1;
      const splitX = x0 + sz * p.prior;
      const tpH = sz * p.sens;
      const fpH = sz * p.fpr;
      const tp = p.prior * p.sens;
      const fp = (1 - p.prior) * p.fpr;
      const post = tp / (tp + fp);

      function drawQuad(ax, ay, bx, by, fill, stroke, zLift) {
        const z = is3D ? (zLift || 0) : 0;
        const p1 = proj.project(ax, ay, z), p2 = proj.project(bx, ay, z);
        const p3 = proj.project(bx, by, z), p4 = proj.project(ax, by, z);
        ctx.fillStyle = fill;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.stroke();
      }

      ctx.save();
      // Background full square
      drawQuad(x0, y0, x0 + sz, y0 + sz, pal.bgStage, pal.axis, 0);
      // True Positive (A & B)
      drawQuad(x0, y0, splitX, y0 + tpH, pal.vermilionSoft, pal.vermilion, 0.25);
      // False Positive (~A & B)
      drawQuad(splitX, y0, x0 + sz, y0 + fpH, pal.amberSoft, pal.amber, 0.12);

      // Posterior gauge bar on the right
      const gx = x0 + sz + 0.18, gw = 0.18;
      drawQuad(gx, y0, gx + gw, y0 + sz, pal.amberSoft, pal.amber, 0);
      drawQuad(gx, y0, gx + gw, y0 + sz * post, pal.cyanSoft, pal.cyan, 0.18);

      const lblTP = proj.project((x0 + splitX) / 2, y0 + tpH / 2, is3D ? 0.25 : 0);
      const lblFP = proj.project((splitX + x0 + sz) / 2, y0 + fpH / 2, is3D ? 0.12 : 0);
      const lblPost = proj.project(gx + gw / 2, y0 + sz + 0.08, 0);
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.vermilion; ctx.fillText('TP ' + fmtNum(tp, 3), lblTP.x - 24, lblTP.y);
      ctx.fillStyle = pal.amber; ctx.fillText('FP ' + fmtNum(fp, 3), lblFP.x - 24, lblFP.y);
      ctx.fillStyle = pal.cyan; ctx.fillText('P(A|B)=' + fmtNum(post * 100, 1) + '%', lblPost.x - 42, lblPost.y);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'integer_euclid',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数A・整数の性質',
    tag: '高数A',
    title: 'ユークリッド互除法と不定方程式',
    subtitle: '長方形の正方形分割による gcd 導出と格子点整数解',
    hint: 'a, b を変えると長方形の切り取り回数と最大公約数（最小正方形の1辺）がリアルタイムに変わります',
    params: [
      { key: 'a', label: '整数 a', min: 4, max: 24, step: 1, def: 18, unit: '', color: 'vermilion' },
      { key: 'b', label: '整数 b', min: 3, max: 20, step: 1, def: 11, unit: '', color: 'cyan' },
      { key: 'c', label: '右辺 c', min: 1, max: 12, step: 1, def: 3, unit: '', color: 'amber' }
    ],
    snaps: { a: [12, 18, 21], b: [8, 11, 13], c: [1, 2, 3, 6] },
    critical: function (p) {
      let x = Math.round(p.a), y = Math.round(p.b);
      while (y > 0) { const t = x % y; x = y; y = t; }
      const g = x;
      const solvable = Math.round(p.c) % g === 0;
      if (g === 1) return { text: 'gcd(a, b) = 1（互いに素）：任意の c に対して整数解が存在', tone: 'cyan' };
      if (!solvable) return { text: 'gcd = ' + g + ' が c = ' + Math.round(p.c) + ' を割り切らないため整数解なし', tone: 'vermilion' };
      return { text: 'gcd(a, b) = ' + g + ' が c を割り切るため整数解が無限に存在', tone: 'amber' };
    },
    equation: function (p, ak) {
      let x = Math.round(p.a), y = Math.round(p.b);
      while (y > 0) { const t = x % y; x = y; y = t; }
      return hl('a', Math.round(p.a), ak, 'vermilion') + 'x + ' + hl('b', Math.round(p.b), ak, 'cyan') + 'y = ' + hl('c', Math.round(p.c), ak, 'amber') + '　(gcd = ' + x + ')';
    },
    draw: function (ctx, W, H, p, pal) {
      const A = Math.max(1, Math.round(p.a));
      const B = Math.max(1, Math.round(p.b));
      const maxDim = Math.max(A, B);
      const baseScale = Math.min(W, H) * 0.62 / maxDim;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.54);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-maxDim * 0.6, maxDim * 0.6], [-maxDim * 0.6, maxDim * 0.6], [0, 6], ['a', 'b', 'step'], pal);

      let rx = -A / 2, ry = -B / 2, rw = A, rh = B;
      const fills = [pal.vermilionSoft, pal.cyanSoft, pal.amberSoft];
      const strokes = [pal.vermilion, pal.cyan, pal.amber];
      let step = 0;

      ctx.save();
      while (rw > 0 && rh > 0 && step < 24) {
        const z = is3D ? step * 0.55 : 0;
        const fill = fills[step % 3], stroke = strokes[step % 3];
        let sq = 0, sx = rx, sy = ry;
        if (rw >= rh) {
          sq = rh;
          rx += sq; rw -= sq;
        } else {
          sq = rw;
          ry += sq; rh -= sq;
        }
        const p1 = proj.project(sx, sy, z), p2 = proj.project(sx + sq, sy, z);
        const p3 = proj.project(sx + sq, sy + sq, z), p4 = proj.project(sx, sy + sq, z);
        ctx.fillStyle = fill;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = stroke; ctx.lineWidth = 1.8; ctx.stroke();

        if (sq * proj.sc > 24) {
          const mid = proj.project(sx + sq / 2, sy + sq / 2, z);
          ctx.fillStyle = pal.ink;
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.fillText(sq + '×' + sq, mid.x - 14, mid.y + 4);
        }
        step++;
      }
      ctx.restore();
    }
  });


R.registerSim({
    id: 'quad_roots_loc',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数I・2次方程式',
    tag: '高数I',
    title: '2次方程式の解の配置',
    subtitle: '判別式 D・軸の位置・端点符号 f(p) の3条件判定',
    hint: '区間 (p, p+4) に2解が入る境界を D・軸・端点で同時監視',
    tags: ['#解の配置', '#判別式', '#2次関数'],
    params: [
      { key: 'm', label: '軸の位置 m', min: -1.5, max: 5.5, step: 0.1, def: 2.0, unit: '', color: 'vermilion' },
      { key: 'k', label: '頂点 y₀ (k)', min: -3.5, max: 2.5, step: 0.1, def: -1.5, unit: '', color: 'cyan' },
      { key: 'p', label: '左端点 p', min: -1.0, max: 2.5, step: 0.1, def: 0.0, unit: '', color: 'amber' }
    ],
    snaps: { m: [0, 2, 4], k: [-2, 0, 1], p: [0, 1] },
    equation: function (p, ak) {
      return 'f(x) = (x − ' + hl('m', fmtNum(p.m, 1), ak, 'vermilion') + ')² + (' + hl('k', fmtNum(p.k, 1), ak, 'cyan') + ')　区間 (' + hl('p', fmtNum(p.p, 1), ak, 'amber') + ', ' + fmtNum(p.p + 4, 1) + ')';
    },
    critical: function (p) {
      const q = p.p + 4.0;
      const f = function (x) { return (x - p.m) * (x - p.m) + p.k; };
      const D = -4 * p.k;
      const fp = f(p.p), fq = f(q);
      const okD = D > 0.01;
      const okAxis = p.m > p.p && p.m < q;
      const okEnd = fp > 0 && fq > 0;
      if (okD && okAxis && okEnd) {
        return { text: '区間 (' + fmtNum(p.p, 1) + ', ' + fmtNum(q, 1) + ') 内に異なる2解（D>0, 軸内, f(p)>0, f(q)>0）', tone: 'cyan' };
      }
      if (Math.abs(p.k) < 0.06 && okAxis) {
        return { text: '重解臨界：D = 0（x軸に接する）', tone: 'amber' };
      }
      const miss = [];
      if (!okD) miss.push('D≤0');
      if (!okAxis) miss.push('軸が外');
      if (fp <= 0) miss.push('f(p)≤0');
      if (fq <= 0) miss.push('f(q)≤0');
      return { text: '条件未達：' + miss.join(' / '), tone: 'vermilion' };
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const proj = S.makeProjector(W, H, Math.min(W, H) / 10.5, 0.34, 0.62);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-2, 6], [-4, 6], [-2, 2], ['x', 'y', 'k'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const q = p.p + 4.0;
      const f = function (x) { return (x - p.m) * (x - p.m) + p.k; };

      ctx.save();
      const b1 = proj.project(p.p, -4, 0), b2 = proj.project(q, -4, 0);
      const b3 = proj.project(q, 6, 0), b4 = proj.project(p.p, 6, 0);
      ctx.fillStyle = pal.cyanSoft;
      ctx.beginPath(); ctx.moveTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y); ctx.lineTo(b3.x, b3.y); ctx.lineTo(b4.x, b4.y); ctx.closePath();
      ctx.fill();

      const a1 = proj.project(p.m, -4, 0), a2 = proj.project(p.m, 6, 0);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
      ctx.setLineDash([]);

      if (is3D) {
        for (let dk = -1.5; dk <= 1.5; dk += 0.75) {
          if (Math.abs(dk) < 0.05) continue;
          ctx.strokeStyle = pal.gridStrong; ctx.lineWidth = 1;
          ctx.beginPath();
          let st = false;
          for (let i = 0; i <= 60; i++) {
            const x = -2 + (8 * i) / 60;
            const y = (x - p.m) * (x - p.m) + p.k + dk;
            if (y < -4.5 || y > 6.5) { st = false; continue; }
            const pt = proj.project(x, y, dk * 0.8);
            if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        }
      }

      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= 100; i++) {
        const x = -2 + (8 * i) / 100;
        const y = f(x);
        if (y < -4.6 || y > 6.6) { started = false; continue; }
        const pt = proj.project(x, y, 0);
        if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      [ { x: p.p, lbl: 'f(p)=' + fmtNum(f(p.p), 1) }, { x: q, lbl: 'f(q)=' + fmtNum(f(q), 1) } ].forEach(function (ep) {
        const yv = Math.max(-4.2, Math.min(6.2, f(ep.x)));
        const pt = proj.project(ep.x, yv, 0);
        const px0 = proj.project(ep.x, 0, 0);
        ctx.strokeStyle = f(ep.x) > 0 ? pal.cyan : pal.vermilion;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(px0.x, px0.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
        ctx.fillStyle = f(ep.x) > 0 ? pal.cyan : pal.vermilion;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText(ep.lbl, pt.x + 6, pt.y - 4);
      });

      if (p.k <= 0) {
        const r = Math.sqrt(Math.max(0, -p.k));
        [p.m - r, p.m + r].forEach(function (rx) {
          if (rx >= -2 && rx <= 6) {
            const pt = proj.project(rx, 0, 0);
            ctx.fillStyle = (rx > p.p && rx < q) ? pal.cyan : pal.vermilion;
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 5.5, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = pal.paper; ctx.lineWidth = 1.5; ctx.stroke();
          }
        });
      }
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'data_corr',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数I・データの分析',
    tag: '高数I',
    title: 'データの分析（相関係数 r と外れ値）',
    subtitle: '散布図・共分散 s_xy と1点の外れ値による r の急変',
    hint: '外れ値 (x₀, y₀) を動かすと相関係数 r と回帰直線が大きく振れる',
    tags: ['#相関係数', '#共分散', '#外れ値'],
    params: [
      { key: 'ox', label: '外れ値 x₀', min: 1.0, max: 9.0, step: 0.2, def: 5.0, unit: '', color: 'vermilion' },
      { key: 'oy', label: '外れ値 y₀', min: 1.0, max: 9.0, step: 0.2, def: 5.0, unit: '', color: 'cyan' },
      { key: 'noise', label: '基本散布幅', min: 0.2, max: 2.0, step: 0.1, def: 0.7, unit: '', color: 'amber' }
    ],
    snaps: { ox: [1.2, 5.0, 9.0], oy: [1.2, 5.0, 9.0], noise: [0.5, 1.0, 1.8] },
    equation: function (p, ak) {
      return '外れ値 (' + hl('ox', fmtNum(p.ox, 1), ak, 'vermilion') + ', ' + hl('oy', fmtNum(p.oy, 1), ak, 'cyan') + ')　散布幅=' + hl('noise', fmtNum(p.noise, 1), ak, 'amber');
    },
    critical: function (p) {
      const basePts = [[2,2.2],[3,2.8],[3.5,3.8],[4.5,4.2],[5.2,5.4],[6,5.8],[6.8,7.0],[7.5,7.3]];
      const pts = basePts.map(function (pt, idx) {
        const dy = ((idx % 2 === 0 ? 1 : -1) * 0.45 * p.noise);
        return [pt[0], Math.max(0.5, Math.min(9.5, pt[1] + dy))];
      });
      pts.push([p.ox, p.oy]);
      let mx = 0, my = 0;
      pts.forEach(function (q) { mx += q[0]; my += q[1]; });
      mx /= pts.length; my /= pts.length;
      let sxx = 0, syy = 0, sxy = 0;
      pts.forEach(function (q) { sxx += (q[0] - mx) * (q[0] - mx); syy += (q[1] - my) * (q[1] - my); sxy += (q[0] - mx) * (q[1] - my); });
      const r = sxy / Math.max(1e-6, Math.sqrt(sxx * syy));
      if (r >= 0.7) return { text: '強い正の相関：r = ' + fmtNum(r, 3) + '（共分散 s_xy = ' + fmtNum(sxy / pts.length, 2) + '）', tone: 'cyan' };
      if (r <= 0.3) return { text: '外れ値で相関崩壊：r = ' + fmtNum(r, 3) + '（共分散 s_xy = ' + fmtNum(sxy / pts.length, 2) + '）', tone: 'vermilion' };
      return { text: '中程度の相関：r = ' + fmtNum(r, 3) + '（共分散 s_xy = ' + fmtNum(sxy / pts.length, 2) + '）', tone: 'amber' };
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const proj = S.makeProjector(W, H, Math.min(W, H) / 11.2, 0.14, 0.86);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 10], [0, 10], [-2.5, 2.5], ['x', 'y', '偏差積'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const basePts = [[2,2.2],[3,2.8],[3.5,3.8],[4.5,4.2],[5.2,5.4],[6,5.8],[6.8,7.0],[7.5,7.3]];
      const pts = basePts.map(function (pt, idx) {
        const dy = ((idx % 2 === 0 ? 1 : -1) * 0.45 * p.noise);
        return [pt[0], Math.max(0.5, Math.min(9.5, pt[1] + dy))];
      });
      pts.push([p.ox, p.oy]);
      let mx = 0, my = 0;
      pts.forEach(function (q) { mx += q[0]; my += q[1]; });
      mx /= pts.length; my /= pts.length;
      let sxx = 0, sxy = 0;
      pts.forEach(function (q) { sxx += (q[0] - mx) * (q[0] - mx); sxy += (q[0] - mx) * (q[1] - my); });
      const slope = sxy / Math.max(1e-6, sxx);

      ctx.save();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.2;
      const mx1 = proj.project(mx, 0, 0), mx2 = proj.project(mx, 10, 0);
      const my1 = proj.project(0, my, 0), my2 = proj.project(10, my, 0);
      ctx.beginPath(); ctx.moveTo(mx1.x, mx1.y); ctx.lineTo(mx2.x, mx2.y); ctx.moveTo(my1.x, my1.y); ctx.lineTo(my2.x, my2.y); ctx.stroke();
      ctx.setLineDash([]);

      const yL = my + slope * (0.5 - mx), yR = my + slope * (9.5 - mx);
      const rl1 = proj.project(0.5, Math.max(0, Math.min(10, yL)), 0);
      const rl2 = proj.project(9.5, Math.max(0, Math.min(10, yR)), 0);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(rl1.x, rl1.y); ctx.lineTo(rl2.x, rl2.y); ctx.stroke();

      pts.forEach(function (q, idx) {
        const isOut = idx === pts.length - 1;
        const devProd = ((q[0] - mx) * (q[1] - my)) / 6;
        const z = is3D ? Math.max(-2.5, Math.min(2.5, devProd)) : 0;
        const pt = proj.project(q[0], q[1], z);
        if (is3D) {
          const p0 = proj.project(q[0], q[1], 0);
          ctx.strokeStyle = devProd >= 0 ? pal.cyan : pal.vermilion;
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
        }
        ctx.fillStyle = isOut ? pal.vermilion : pal.ink;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, isOut ? 6.5 : 4.2, 0, Math.PI * 2); ctx.fill();
        if (isOut) {
          ctx.strokeStyle = pal.paper; ctx.lineWidth = 1.8; ctx.stroke();
          ctx.fillStyle = pal.vermilion;
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.fillText('外れ値', Math.min(W - 46, pt.x + 8), pt.y - 6);
        }
      });

      const pc = proj.project(mx, my, 0);
      ctx.fillStyle = pal.amber;
      ctx.beginPath(); ctx.arc(pc.x, pc.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });

})(window);
