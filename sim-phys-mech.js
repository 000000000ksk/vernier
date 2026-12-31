(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  R.registerSim({
    id: 'projectile',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・放物運動',
    tag: '高物・力学',
    title: '斜方投射と放物軌道',
    subtitle: '初速度 v₀・仰角 θ と水平到達距離の最大条件',
    hint: 'θ = 45° で水平到達距離 R が最大（3Dで仰角ファミリー展開）',
    params: [
      { key: 'v0', label: '初速度 v₀', min: 5, max: 30, step: 0.5, def: 20, unit: 'm/s', color: 'vermilion' },
      { key: 'deg', label: '仰角 θ', min: 5, max: 85, step: 1, def: 45, unit: '°', color: 'cyan' },
      { key: 'g', label: '重力 g', min: 1.6, max: 15, step: 0.2, def: 9.8, unit: 'm/s²', color: 'amber' }
    ],
    snaps: { v0: [10, 20, 25], deg: [30, 45, 60], g: [1.6, 9.8] },
    critical: function (p) {
      const rad = (p.deg * Math.PI) / 180;
      const Rdist = (p.v0 * p.v0 * Math.sin(2 * rad)) / p.g;
      if (Math.abs(p.deg - 45) <= 1) return { label: '臨界：θ = 45°（最大到達距離 R = ' + fmtNum(Rdist, 1) + ' m）', type: 'crit' };
      if (Math.abs(p.g - 1.6) < 0.15) return { label: '月面重力：g = 1.6 m/s²（飛距離約6倍）', type: 'info' };
      return { label: '到達距離 R = ' + fmtNum(Rdist, 1) + ' m（対称角 ' + fmtNum(90 - p.deg, 0) + '° で同着弾）', type: 'info' };
    },
    equation: function (p, ak) {
      const rad = (p.deg * Math.PI) / 180;
      const Rdist = (p.v0 * p.v0 * Math.sin(2 * rad)) / p.g;
      return 'R = <span class="m-frac"><span class="num">' + hl('v0', fmtNum(p.v0, 1), ak) + '<sup>2</sup>sin(2·' +
        hl('deg', fmtNum(p.deg, 0) + '°', ak, 'cyan') + ')</span><span class="den">' + hl('g', fmtNum(p.g, 1), ak, 'amber') +
        '</span></span> = ' + fmtNum(Rdist, 1) + 'm';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.014;
      const proj = S.makeProjector(W, H, baseScale, is3D ? 0.35 : 0.12, 0.78);
      const rad = (p.deg * Math.PI) / 180;
      const vx = p.v0 * Math.cos(rad);
      const vy = p.v0 * Math.sin(rad);
      const tEnd = (2 * vy) / p.g;
      const Rdist = vx * tEnd;
      const Hmax = (vy * vy) / (2 * p.g);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [0, 60], [0, 35], [-25, 25], ['x [m]', 'y [m]', '仰角'], pal);
        ctx.save();
        [30, 45, 60].forEach(function (d) {
          const r2 = (d * Math.PI) / 180;
          const te = (2 * p.v0 * Math.sin(r2)) / p.g;
          const zVal = (d - 45) * 0.7;
          ctx.beginPath();
          for (let i = 0; i <= 32; i++) {
            const t = (i / 32) * te;
            const pt = proj.project(p.v0 * Math.cos(r2) * t, p.v0 * Math.sin(r2) * t - 0.5 * p.g * t * t, zVal);
            if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = pal.cyanSoft; ctx.lineWidth = 1.4; ctx.stroke();
        });
        ctx.restore();
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale * 10, pal);
      }

      const zP = is3D ? (p.deg - 45) * 0.7 : 0;
      ctx.save();
      // Complementary angle (90 - deg) ghost arc
      const compRad = ((90 - p.deg) * Math.PI) / 180;
      const teC = (2 * p.v0 * Math.sin(compRad)) / p.g;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * teC;
        const pt = proj.project(p.v0 * Math.cos(compRad) * t, p.v0 * Math.sin(compRad) * t - 0.5 * p.g * t * t, zP);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.cyan; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.4; ctx.stroke();
      ctx.setLineDash([]);

      // Main parabola
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const t = (i / 48) * tEnd;
        const pt = proj.project(vx * t, vy * t - 0.5 * p.g * t * t, zP);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8; ctx.stroke();

      // Velocity arrow at origin
      const oPt = proj.project(0, 0, zP);
      const vPt = proj.project(vx * 0.55, vy * 0.55, zP);
      S.drawArrow(ctx, oPt.x, oPt.y, vPt.x, vPt.y, pal.amber, 2.4, false);

      // Apex & Landing markers
      const apex = proj.project(Rdist / 2, Hmax, zP);
      const land = proj.project(Rdist, 0, zP);
      ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(apex.x, apex.y, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('H=' + fmtNum(Hmax, 1) + 'm', apex.x + 6, apex.y - 6);
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(land.x, land.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillText('R=' + fmtNum(Rdist, 1) + 'm', land.x - 18, land.y + 16);
      ctx.restore();
    },
    drag: null
  });

  R.registerSim({
    id: 'slope_friction',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・摩擦と斜面',
    tag: '高物・力学',
    title: '斜面と静止・動摩擦力',
    subtitle: '重力分解 mg sinθ / mg cosθ と滑り出し臨界 tanθ = μ',
    hint: 'tanθ = μ を超えた瞬間に静止摩擦が破れて滑り出す',
    params: [
      { key: 'deg', label: '斜面角 θ', min: 5, max: 65, step: 1, def: 30, unit: '°', color: 'vermilion' },
      { key: 'mu', label: '静止摩擦係数 μ', min: 0.1, max: 1.5, step: 0.05, def: 0.6, unit: '', color: 'cyan' },
      { key: 'm', label: '質量 m', min: 1, max: 10, step: 0.5, def: 2, unit: 'kg', color: 'amber' }
    ],
    snaps: { deg: [15, 30, 45, 60], mu: [0.5, 0.58, 1], m: [1, 2, 5] },
    critical: function (p) {
      const tanT = Math.tan((p.deg * Math.PI) / 180);
      if (Math.abs(tanT - p.mu) < 0.04) return { label: '臨界：tanθ = μ（滑り出す直前・最大静止摩擦）', type: 'crit' };
      if (tanT > p.mu) {
        const acc = 9.8 * (Math.sin((p.deg * Math.PI) / 180) - p.mu * Math.cos((p.deg * Math.PI) / 180));
        return { label: '滑落中：tanθ > μ（加速度 a ≈ ' + fmtNum(acc, 2) + ' m/s²）', type: 'warn' };
      }
      return { label: '静止中：tanθ < μ（摩擦力 f = mg sinθ でつり合い）', type: 'info' };
    },
    equation: function (p, ak) {
      const tanT = Math.tan((p.deg * Math.PI) / 180);
      return 'tan ' + hl('deg', fmtNum(p.deg, 0) + '°', ak) + ' = ' + fmtNum(tanT, 2) +
        (tanT > p.mu ? ' &gt; ' : ' ≤ ') + 'μ = ' + hl('mu', fmtNum(p.mu, 2), ak, 'cyan');
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.14;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.62);
      const rad = (p.deg * Math.PI) / 180;
      const c = Math.cos(rad), s = Math.sin(rad);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.5, 3.5], [-2, 3.5], [-2, 2], ['x', 'y', '奥行'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      // Inclined plane triangle
      const pL = proj.project(-2.8, 0, 0);
      const pR = proj.project(2.8, 0, 0);
      const topY = Math.min(3.4, 5.6 * Math.tan(rad) * 0.45);
      const pT = proj.project(-2.8, topY, 0);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y); ctx.lineTo(pR.x, pR.y); ctx.lineTo(pT.x, pT.y); ctx.closePath();
      ctx.fillStyle = pal.cyanSoft; ctx.fill();
      ctx.strokeStyle = pal.inkSoft; ctx.lineWidth = 2; ctx.stroke();

      // Block center on the slope
      const bx = 0, by = topY * 0.5;
      const bCtr = proj.project(bx, by, 0);
      ctx.fillStyle = pal.ink;
      ctx.beginPath(); ctx.arc(bCtr.x, bCtr.y, 7, 0, Math.PI * 2); ctx.fill();

      // Force vectors scaled nicely
      const fScale = 1.65;
      const mgEnd = proj.project(bx, by - fScale, 0);
      const nEnd = proj.project(bx + fScale * c * s, by + fScale * c * c, 0);
      const downEnd = proj.project(bx + fScale * s * c, by - fScale * s * s, 0);
      const fMag = Math.min(s, p.mu * c);
      const fricEnd = proj.project(bx - fScale * fMag * c, by + fScale * fMag * s, 0);

      S.drawArrow(ctx, bCtr.x, bCtr.y, mgEnd.x, mgEnd.y, pal.ink, 2.4, false);
      S.drawArrow(ctx, bCtr.x, bCtr.y, nEnd.x, nEnd.y, pal.cyan, 2.4, false);
      S.drawArrow(ctx, bCtr.x, bCtr.y, downEnd.x, downEnd.y, pal.vermilion, 2.6, false);
      S.drawArrow(ctx, bCtr.x, bCtr.y, fricEnd.x, fricEnd.y, pal.amber, 2.6, false);

      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.ink; ctx.fillText('mg', mgEnd.x + 6, mgEnd.y + 4);
      ctx.fillStyle = pal.cyan; ctx.fillText('N', nEnd.x + 6, nEnd.y - 4);
      ctx.fillStyle = pal.vermilion; ctx.fillText('mg sinθ', downEnd.x + 6, downEnd.y + 4);
      ctx.fillStyle = pal.amber; ctx.fillText('f', fricEnd.x - 14, fricEnd.y - 4);
      ctx.restore();
    },
    drag: null
  });

  R.registerSim({
    id: 'circular_motion',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・円運動',
    tag: '高物・力学',
    title: '等速円運動と向心力',
    subtitle: '角速度 ω・半径 r と接線速度 v・向心加速度 rω²',
    hint: '位相 θ を回すと速度 v と中心向き向心力 F が常に直交する',
    params: [
      { key: 'r', label: '半径 r', min: 0.6, max: 2.8, step: 0.1, def: 1.8, unit: 'm', color: 'cyan' },
      { key: 'w', label: '角速度 ω', min: 0.5, max: 3.5, step: 0.1, def: 1.5, unit: 'rad/s', color: 'vermilion' },
      { key: 'deg', label: '位置角 θ', min: 0, max: 360, step: 5, def: 45, unit: '°', color: 'amber' }
    ],
    snaps: { r: [1, 2], w: [1, 2, 3], deg: [0, 90, 180, 270] },
    critical: function (p) {
      const v = p.r * p.w;
      const a = p.r * p.w * p.w;
      return { label: 'v = ' + fmtNum(v, 2) + ' m/s　向心加速度 a = ' + fmtNum(a, 2) + ' m/s²', type: 'info' };
    },
    equation: function (p, ak) {
      const T = (2 * Math.PI) / p.w;
      return 'v=' + hl('r', fmtNum(p.r, 1), ak, 'cyan') + '·' + hl('w', fmtNum(p.w, 1), ak) +
        '　a=rω<sup>2</sup>=' + fmtNum(p.r * p.w * p.w, 2) + '　T=' + fmtNum(T, 2) + 's';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.14;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.2, 3.2], [-3.2, 3.2], [-2.5, 2.5], ['x', 'y', '軸 z'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const rad = (p.deg * Math.PI) / 180;
      const px = p.r * Math.cos(rad);
      const py = p.r * Math.sin(rad);

      ctx.save();
      // Orbit circle
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const pt = proj.project(p.r * Math.cos(a), p.r * Math.sin(a), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2; ctx.stroke();

      // Conical pendulum apex in 3D
      const oPt = proj.project(0, 0, 0);
      const mPt = proj.project(px, py, 0);
      if (is3D) {
        const topPt = proj.project(0, 0, 2.2);
        ctx.strokeStyle = pal.inkMuted; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(topPt.x, topPt.y); ctx.lineTo(mPt.x, mPt.y); ctx.stroke();
      } else {
        ctx.strokeStyle = pal.inkMuted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(oPt.x, oPt.y); ctx.lineTo(mPt.x, mPt.y); ctx.stroke();
        ctx.setLineDash([]);
      }

      // Tangential velocity v & Centripetal force F
      const vLen = Math.min(2.2, p.r * p.w * 0.45);
      const aLen = Math.min(p.r * 0.92, p.r * p.w * p.w * 0.25);
      const vEnd = proj.project(px - vLen * Math.sin(rad), py + vLen * Math.cos(rad), 0);
      const aEnd = proj.project(px - aLen * Math.cos(rad), py - aLen * Math.sin(rad), 0);

      S.drawArrow(ctx, mPt.x, mPt.y, vEnd.x, vEnd.y, pal.cyan, 2.6, false);
      S.drawArrow(ctx, mPt.x, mPt.y, aEnd.x, aEnd.y, pal.vermilion, 2.8, false);
      ctx.fillStyle = pal.ink; ctx.beginPath(); ctx.arc(mPt.x, mPt.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.cyan; ctx.fillText('v', vEnd.x + 6, vEnd.y - 4);
      ctx.fillStyle = pal.vermilion; ctx.fillText('F (向心力)', aEnd.x + 6, aEnd.y + 12);
      ctx.restore();
    },
    drag: null
  });

  R.registerSim({
    id: 'damping',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・振動',
    tag: '高物〜大1',
    title: '単振動・減衰振動',
    subtitle: '減衰比 ζ による不足・臨界・過減衰の相転移',
    hint: '3D切替で位相空間らせん (t, x, v) を直接立体観察',
    params: [
      { key: 'zeta', label: '減衰比 ζ', min: 0, max: 2, step: 0.02, def: 0.2, unit: '', color: 'vermilion' },
      { key: 'w0', label: '固有角振動数 ω₀', min: 0.5, max: 4, step: 0.05, def: 2, unit: 'rad/s', color: 'cyan' },
      { key: 'x0', label: '初期変位 x₀', min: 0.2, max: 2, step: 0.05, def: 1.5, unit: 'm', color: 'amber' }
    ],
    snaps: { zeta: [0, 0.2, 1, 1.5], w0: [1, 2, 3], x0: [1, 1.5] },
    critical: function (p) {
      if (p.zeta < 0.02) return { label: '単振動：ζ = 0（エネルギー保存・減衰なし）', type: 'info' };
      if (Math.abs(p.zeta - 1) < 0.03) return { label: '臨界減衰：ζ = 1.00（振動せず最速収束）', type: 'crit' };
      if (p.zeta > 1) return { label: '過減衰：ζ > 1（粘性が強くゆっくり収束）', type: 'warn' };
      return null;
    },
    equation: function (p, ak) {
      return 'x″ + 2' + hl('zeta', fmtNum(p.zeta, 2), ak) + hl('w0', fmtNum(p.w0, 2), ak, 'cyan') +
        'x′ + ' + hl('w0', fmtNum(p.w0 * p.w0, 2), ak, 'cyan') + 'x = 0';
    },
    draw: function (ctx, W, H, p, pal) {
      const evalXV = function (t) {
        const z = p.zeta, w = p.w0, x0 = p.x0;
        if (z < 0.999) {
          const wd = w * Math.sqrt(1 - z * z);
          const env = Math.exp(-z * w * t);
          const c = Math.cos(wd * t), s = Math.sin(wd * t);
          const x = x0 * env * (c + (z * w / wd) * s);
          const v = -x0 * env * (w * w / wd) * s;
          return { x: x, v: v, env: x0 * env };
        }
        if (Math.abs(z - 1) <= 0.001) {
          const env = Math.exp(-w * t);
          return { x: x0 * (1 + w * t) * env, v: -x0 * w * w * t * env, env: x0 * env };
        }
        const sq = Math.sqrt(z * z - 1);
        const l1 = w * (-z + sq), l2 = w * (-z - sq);
        const c1 = (x0 * -l2) / (l1 - l2), c2 = (x0 * l1) / (l1 - l2);
        const e1 = Math.exp(l1 * t), e2 = Math.exp(l2 * t);
        return { x: c1 * e1 + c2 * e2, v: c1 * l1 * e1 + c2 * l2 * e2, env: 0 };
      };

      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * (is3D ? 0.11 : 0.125);
      const proj = S.makeProjector(W, H, baseScale, is3D ? 0.5 : 0.14, 0.52);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-4, 4], [-2.5, 2.5], [-3, 3], ['時間 t', '変位 x', '速度 v'], pal);
        ctx.save();
        ctx.beginPath();
        for (let t = 0; t <= 8; t += 0.05) {
          const st = evalXV(t);
          const pt = proj.project(t - 4, st.x, st.v * 0.55);
          if (t === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = pal.vermilion;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.restore();
        return;
      }

      S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);

      // Envelope for underdamped
      if (p.zeta > 0.01 && p.zeta < 1) {
        ctx.save();
        ctx.strokeStyle = pal.cyan;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 4]);
        [1, -1].forEach(function (sgn) {
          ctx.beginPath();
          for (let t = 0; t <= 8.5; t += 0.08) {
            const pt = proj.project(t, sgn * p.x0 * Math.exp(-p.zeta * p.w0 * t), 0);
            if (t === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        });
        ctx.restore();
      }

      // Main waveform x(t)
      ctx.save();
      ctx.beginPath();
      for (let t = 0; t <= 8.5; t += 0.04) {
        const st = evalXV(t);
        const pt = proj.project(t, st.x, 0);
        if (t === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion;
      ctx.lineWidth = 2.8;
      ctx.stroke();
      ctx.restore();

      // Axis labels
      ctx.save();
      ctx.fillStyle = pal.inkMuted;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      const tLbl = proj.project(7.2, -0.25, 0);
      ctx.fillText('t [s]', tLbl.x, tLbl.y);
      const xLbl = proj.project(0.2, 2.2, 0);
      ctx.fillText('x(t)', xLbl.x, xLbl.y);
      ctx.restore();
    },
    drag: null
  });
})(window);
