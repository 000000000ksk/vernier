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


  R.registerSim({
    id: 'collision_e',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・運動量',
    tag: '高物・力学',
    title: '2体衝突・運動量保存と反発係数 e',
    subtitle: '衝突前後の速度交換・運動エネルギー損失率を同時比較',
    hint: 'e = 1（弾性）と e = 0（完全非弾性）で力学的エネルギー損失の違いを確認できます',
    params: [
      { key: 'm1', label: '質量 m₁', min: 0.5, max: 5.0, step: 0.5, def: 2.0, unit: 'kg', color: 'vermilion' },
      { key: 'v1', label: '初速度 v₁', min: 1.0, max: 6.0, step: 0.2, def: 4.0, unit: 'm/s', color: 'cyan' },
      { key: 'e', label: '反発係数 e', min: 0.0, max: 1.0, step: 0.05, def: 0.8, unit: '', color: 'amber' }
    ],
    snaps: { m1: [1, 2, 4], v1: [2, 4, 6], e: [0, 0.5, 1.0] },
    critical: function (p) {
      const m2 = 2.0;
      const v1p = (p.m1 - p.e * m2) * p.v1 / (p.m1 + m2);
      const v2p = p.m1 * (1 + p.e) * p.v1 / (p.m1 + m2);
      const K0 = 0.5 * p.m1 * p.v1 * p.v1;
      const K1 = 0.5 * p.m1 * v1p * v1p + 0.5 * m2 * v2p * v2p;
      const loss = (1 - K1 / K0) * 100;
      if (Math.abs(p.e - 1.0) < 0.03) return { text: '弾性衝突（e = 1）：運動エネルギー完全保存（損失 0%）', tone: 'cyan' };
      if (p.e < 0.03) return { text: '完全非弾性衝突（e = 0）：合体して運動量のみ保存（損失 ' + fmtNum(loss, 1) + '%）', tone: 'vermilion' };
      return { text: 'エネルギー損失 ' + fmtNum(loss, 1) + '%（v₁′=' + fmtNum(v1p, 2) + ', v₂′=' + fmtNum(v2p, 2) + '）', tone: 'amber' };
    },
    equation: function (p, ak) {
      const m2 = 2.0;
      const v1p = (p.m1 - p.e * m2) * p.v1 / (p.m1 + m2);
      const v2p = p.m1 * (1 + p.e) * p.v1 / (p.m1 + m2);
      return 'm₁=' + hl('m1', fmtNum(p.m1, 1), ak, 'vermilion') + 'kg, m₂=2.0kg　→　v₁′=' + fmtNum(v1p, 2) + ', v₂′=' + fmtNum(v2p, 2) + ' (e=' + hl('e', fmtNum(p.e, 2), ak, 'amber') + ')';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.13;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.56);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-3, 3], [-2, 2], [-1, 1], ['x', 'v', 't'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const m2 = 2.0;
      const v1p = (p.m1 - p.e * m2) * p.v1 / (p.m1 + m2);
      const v2p = p.m1 * (1 + p.e) * p.v1 / (p.m1 + m2);
      const K0 = 0.5 * p.m1 * p.v1 * p.v1;
      const K1 = 0.5 * p.m1 * v1p * v1p + 0.5 * m2 * v2p * v2p;

      ctx.save();
      // Upper lane: Before collision
      const b1 = proj.project(-1.6, 1.1, 0), b2 = proj.project(0.2, 1.1, 0);
      const bv = proj.project(-1.6 + p.v1 * 0.35, 1.1, 0);
      ctx.fillStyle = pal.vermilionSoft; ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(b1.x, b1.y, 12 + p.m1 * 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      S.drawArrow(ctx, b1.x, b1.y, bv.x, bv.y, pal.cyan, 2.4, false);
      ctx.fillStyle = pal.cyanSoft; ctx.strokeStyle = pal.cyan;
      ctx.beginPath(); ctx.arc(b2.x, b2.y, 12 + m2 * 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Lower lane: After collision
      const a1 = proj.project(-0.4, -0.35, 0), a2 = proj.project(0.6, -0.35, 0);
      const av1 = proj.project(-0.4 + v1p * 0.35, -0.35, 0);
      const av2 = proj.project(0.6 + v2p * 0.35, -0.35, 0);
      ctx.fillStyle = pal.vermilionSoft; ctx.strokeStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(a1.x, a1.y, 12 + p.m1 * 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (Math.abs(v1p) > 0.05) S.drawArrow(ctx, a1.x, a1.y, av1.x, av1.y, pal.vermilion, 2.4, false);
      ctx.fillStyle = pal.cyanSoft; ctx.strokeStyle = pal.cyan;
      ctx.beginPath(); ctx.arc(a2.x, a2.y, 12 + m2 * 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      S.drawArrow(ctx, a2.x, a2.y, av2.x, av2.y, pal.cyan, 2.4, false);

      // Energy bar comparison at bottom
      const barY = H * 0.78, barW = Math.min(W * 0.65, 360), barX = (W - barW) / 2;
      ctx.fillStyle = pal.amberSoft; ctx.fillRect(barX, barY, barW, 14);
      ctx.fillStyle = pal.cyan; ctx.fillRect(barX, barY, barW * (K1 / K0), 14);
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1; ctx.strokeRect(barX, barY, barW, 14);

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.inkSoft;
      ctx.fillText('BEFORE', Math.max(12, b1.x - 110), b1.y - 20);
      ctx.fillText('AFTER', Math.max(12, a1.x - 165), a1.y - 20);
      ctx.fillStyle = pal.ink;
      ctx.fillText('K₁/K₀ = ' + fmtNum((K1 / K0) * 100, 1) + '%　(LOSS: ' + fmtNum((1 - K1 / K0) * 100, 1) + '%)', barX, barY - 6);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'rigid_torque',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・剛体のつり合い',
    tag: '高物・力学',
    title: '剛体のつり合い・力のモーメント',
    subtitle: '支点からの腕の長さ ℓ と荷重 F の回転トルク均衡・転倒判定',
    hint: '垂直抗力 N の作用位置が底面端を超えると剛体が転倒します',
    params: [
      { key: 'F', label: '水平力 F', min: 0, max: 12, step: 0.2, def: 4.0, unit: 'N', color: 'vermilion' },
      { key: 'h', label: '作用高さ h', min: 0.5, max: 3.5, step: 0.1, def: 2.0, unit: 'm', color: 'cyan' },
      { key: 'mu', label: '摩擦係数 μ', min: 0.1, max: 1.0, step: 0.05, def: 0.55, unit: '', color: 'amber' }
    ],
    snaps: { F: [4, 6, 8], h: [1, 2, 3], mu: [0.3, 0.5, 0.7] },
    critical: function (p) {
      const mg = 10, halfW = 1.0;
      const xN = (p.F * p.h) / mg;
      const fMax = p.mu * mg;
      const tipF = (mg * halfW) / p.h;
      if (p.F > tipF && p.F <= fMax) return { text: '転倒開始！（先倒れ：x_N = ' + fmtNum(xN, 2) + 'm > 底面半幅 1.0m）', tone: 'vermilion' };
      if (p.F > fMax && p.F <= tipF) return { text: '滑り開始！（先滑り：F = ' + fmtNum(p.F, 1) + 'N > μmg = ' + fmtNum(fMax, 1) + 'N）', tone: 'amber' };
      if (p.F > fMax && p.F > tipF) return { text: '臨界超過（μ と h/b の比較で先滑り／先倒れが分岐）', tone: 'vermilion' };
      return { text: '静止つり合い（垂直抗力作用点 x_N = ' + fmtNum(xN, 2) + 'm ≤ 1.0m）', tone: 'cyan' };
    },
    equation: function (p, ak) {
      const mg = 10;
      const xN = (p.F * p.h) / mg;
      return 'F·h = ' + hl('F', fmtNum(p.F, 1), ak, 'vermilion') + '·' + hl('h', fmtNum(p.h, 1), ak, 'cyan') + ' = mg·x_N　→　x_N = ' + fmtNum(xN, 2) + 'm (限界 1.00m)';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.72);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-2.5, 2.5], [0, 4], [-1.5, 1.5], ['x', 'y', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const mg = 10, halfW = 1.0, boxH = 3.5;
      const xN = (p.F * p.h) / mg;
      const tipAngle = xN > halfW ? Math.min(0.42, (xN - halfW) * 0.25) : 0;

      ctx.save();
      // Floor
      const fl1 = proj.project(-3, 0, 0), fl2 = proj.project(3, 0, 0);
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(fl1.x, fl1.y); ctx.lineTo(fl2.x, fl2.y); ctx.stroke();

      // Box corners (with optional tilt around right corner (halfW, 0))
      function rotPt(x, y) {
        const dx = x - halfW, dy = y;
        const c = Math.cos(-tipAngle), s = Math.sin(-tipAngle);
        return proj.project(halfW + dx * c - dy * s, dx * s + dy * c, 0);
      }
      const c1 = rotPt(-halfW, 0), c2 = rotPt(halfW, 0), c3 = rotPt(halfW, boxH), c4 = rotPt(-halfW, boxH);
      ctx.fillStyle = tipAngle > 0 ? pal.vermilionSoft : pal.cyanSoft;
      ctx.strokeStyle = tipAngle > 0 ? pal.vermilion : pal.ink;
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(c1.x, c1.y); ctx.lineTo(c2.x, c2.y); ctx.lineTo(c3.x, c3.y); ctx.lineTo(c4.x, c4.y); ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Applied force F at height h
      const fBase = rotPt(-halfW - 0.9, p.h), fTip = rotPt(-halfW, p.h);
      if (p.F > 0.1) S.drawArrow(ctx, fBase.x, fBase.y, fTip.x, fTip.y, pal.vermilion, 2.6, false);

      // Weight mg at center
      const gTop = rotPt(0, boxH / 2), gBot = rotPt(0, boxH / 2 - 1.3);
      S.drawArrow(ctx, gTop.x, gTop.y, gBot.x, gBot.y, pal.ink, 2.2, false);

      // Normal reaction N shifted to x_N
      const clampedXN = Math.min(halfW, xN);
      const nBot = proj.project(clampedXN, 0, 0), nTop = proj.project(clampedXN, 1.3, 0);
      S.drawArrow(ctx, nBot.x, nBot.y, nTop.x, nTop.y, pal.amber, 2.4, false);

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.vermilion; ctx.fillText('F=' + fmtNum(p.F, 1) + 'N', fBase.x - 10, fBase.y - 8);
      ctx.fillStyle = pal.amber; ctx.fillText('N (x=' + fmtNum(xN, 2) + ')', nTop.x - 20, nTop.y - 6);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'kepler_orbit',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・万有引力',
    tag: '高物・力学',
    title: '万有引力とケプラーの法則',
    subtitle: '楕円軌道の面積速度一定と近日点・遠日点の速さ比',
    hint: '離心率 e を上げると、近日点で急加速し遠日点で減速する様子が掃引面積で分かります',
    params: [
      { key: 'e', label: '離心率 e', min: 0.0, max: 0.75, step: 0.05, def: 0.5, unit: '', color: 'vermilion' },
      { key: 'deg', label: '軌道角 θ', min: 0, max: 360, step: 5, def: 40, unit: '°', color: 'cyan' },
      { key: 'a', label: '長半径 a', min: 1.5, max: 3.0, step: 0.1, def: 2.2, unit: 'AU', color: 'amber' }
    ],
    snaps: { e: [0, 0.3, 0.5, 0.7], deg: [0, 90, 180, 270] },
    critical: function (p) {
      const ratio = (1 + p.e) / (1 - p.e);
      if (p.e < 0.03) return { text: '円軌道（e = 0）：全周で速さ・半径が一定', tone: 'cyan' };
      return { text: '近日点/遠日点の速さ比 v_p / v_a = (1+e)/(1−e) = ' + fmtNum(ratio, 2) + '倍', tone: 'vermilion' };
    },
    equation: function (p, ak) {
      const r = (p.a * (1 - p.e * p.e)) / (1 + p.e * Math.cos(p.deg * Math.PI / 180));
      return 'r(θ) = ' + fmtNum(r, 2) + ' AU　[T²/a³ = 一定,　e = ' + hl('e', fmtNum(p.e, 2), ak, 'vermilion') + ']';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.13;
      const proj = S.makeProjector(W, H, baseScale, 0.58, 0.52);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-4, 2], [-3, 3], [-1, 1], ['x', 'y', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const slr = p.a * (1 - p.e * p.e);
      function orb(th) {
        const r = slr / (1 + p.e * Math.cos(th));
        return { x: r * Math.cos(th), y: r * Math.sin(th), r: r };
      }

      ctx.save();
      // Orbit ellipse
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const th = (i / 120) * Math.PI * 2;
        const pt = proj.project(orb(th).x, orb(th).y, 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath(); ctx.stroke();

      // Equal area swept sector around current theta
      const th0 = p.deg * Math.PI / 180;
      const rCur = orb(th0).r;
      const dTh = Math.min(0.6, 0.55 / (rCur * rCur));
      const sunPt = proj.project(0, 0, 0);
      ctx.fillStyle = pal.amberSoft; ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(sunPt.x, sunPt.y);
      for (let i = 0; i <= 12; i++) {
        const th = th0 + (dTh * i) / 12;
        const pt = proj.project(orb(th).x, orb(th).y, 0);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Sun & Planet
      ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(sunPt.x, sunPt.y, 7.5, 0, Math.PI * 2); ctx.fill();
      const pl = orb(th0);
      const plPt = proj.project(pl.x, pl.y, 0);
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(plPt.x, plPt.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });


  R.registerSim({
    id: 'inertial_force',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・慣性力',
    tag: '高物・力学',
    title: '慣性力と見かけの重力',
    subtitle: '加速度 a の台車内振り子：傾き tan θ = a/g と見かけの重力 g′',
    tags: ['#慣性力', '#見かけの重力', '#単振り子'],
    hint: '視点切替で「台車系（慣性力 −ma が働く静止系）」と「地上系（張力水平成分で加速）」の違いを比較できます',
    params: [
      { key: 'a', label: '台車加速度 a', min: -8.0, max: 8.0, step: 0.2, def: 4.9, unit: 'm/s²', color: 'vermilion' },
      { key: 'l', label: '糸の長さ l', min: 1.0, max: 3.0, step: 0.1, def: 2.0, unit: 'm', color: 'cyan' },
      { key: 'frame', label: '視点 (0台車/1地上)', min: 0, max: 1, step: 1, def: 0, unit: '', color: 'amber' }
    ],
    snaps: { a: [-9.8 * 0.5, 0, 4.9, 8.0], frame: [0, 1] },
    critical: function (p) {
      const g = 9.8;
      const gp = Math.sqrt(g * g + p.a * p.a);
      const deg = Math.atan2(p.a, g) * 180 / Math.PI;
      const T = 2 * Math.PI * Math.sqrt(p.l / gp);
      return { text: '傾き θ = ' + fmtNum(deg, 1) + '° / g′ = ' + fmtNum(gp, 2) + 'm/s² / 周期 T = ' + fmtNum(T, 2) + 's', tone: 'cyan' };
    },
    equation: function (p, ak) {
      return 'tan θ = ' + hl('a', fmtNum(p.a, 1), ak, 'vermilion') + '/g　,　g′ = √(g²+a²)　[' + (Math.round(p.frame) === 0 ? '台車系' : '地上系') + ']';
    },
    draw: function (ctx, W, H, p, pal) {
      const g = 9.8;
      const th = Math.atan2(p.a, g);
      const inCart = Math.round(p.frame) === 0;
      const cx = W * 0.5, topY = H * 0.22;
      const cartW = Math.min(250, W * 0.72), cartH = H * 0.52;
      const Lpx = Math.min(130, cartH * 0.52) * (0.65 + 0.2 * p.l);

      ctx.save();
      // Cart frame
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
      ctx.strokeRect(cx - cartW / 2, topY, cartW, cartH);
      // Wheels
      ctx.beginPath(); ctx.arc(cx - cartW * 0.3, topY + cartH + 14, 12, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + cartW * 0.3, topY + cartH + 14, 12, 0, Math.PI * 2); ctx.stroke();

      // Cart acceleration arrow
      if (Math.abs(p.a) > 0.1) {
        const dir = p.a > 0 ? 1 : -1;
        const ax0 = cx - dir * 34, ax1 = cx + dir * 34;
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(ax0, topY - 16); ctx.lineTo(ax1, topY - 16); ctx.stroke();
        ctx.fillStyle = pal.vermilion; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('a = ' + fmtNum(p.a, 1) + ' m/s²', cx, topY - 24);
      }

      // Vertical reference dashed line
      ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx, topY + Lpx + 20); ctx.stroke();
      ctx.setLineDash([]);

      // Pendulum bob (tilts opposite to acceleration a)
      const bx = cx - Math.sin(th) * Lpx;
      const by = topY + Math.cos(th) * Lpx;
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(bx, by); ctx.stroke();

      // Force vectors at bob
      const scaleF = 5.5;
      // mg (down)
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + g * scaleF); ctx.stroke();
      // Tension T (up along string)
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.sin(th) * Math.sqrt(g * g + p.a * p.a) * scaleF, by - Math.cos(th) * Math.sqrt(g * g + p.a * p.a) * scaleF); ctx.stroke();

      if (inCart) {
        // Inertial force -ma
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - p.a * scaleF, by); ctx.stroke();
        // Apparent gravity mg'
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2; ctx.setLineDash([4, 2]);
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - p.a * scaleF, by + g * scaleF); ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.fillStyle = pal.cyan;
      ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.5; ctx.stroke();

      ctx.font = '700 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillStyle = pal.ink; ctx.fillText('mg', bx + 6, by + g * scaleF);
      if (inCart) {
        ctx.fillStyle = pal.amber; ctx.fillText('−ma', Math.max(14, Math.min(W - 44, bx - p.a * scaleF - 10)), by - 8);
        ctx.fillStyle = pal.cyan; ctx.fillText('mg′', Math.max(14, Math.min(W - 44, bx - p.a * scaleF - 8)), by + g * scaleF + 14);
      } else {
        ctx.fillStyle = pal.vermilion; ctx.fillText('合力 = ma (右向き加速)', Math.max(14, cx - cartW * 0.45), topY + cartH - 12);
      }
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'moving_wedge',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・保存則複合',
    tag: '高物・力学',
    title: '動く台の上の小物体（運動量＋エネルギー）',
    subtitle: 'なめらかな曲面台での最高点 h_max と分離後の速度',
    tags: ['#動く台', '#運動量保存', '#エネルギー保存'],
    hint: '進行度 prog = 0.50 が最高点（台と小物体が同速度 V_c）です。台の質量 M を変えると h_max が変化します',
    params: [
      { key: 'M', label: '台の質量 M', min: 1.0, max: 6.0, step: 0.5, def: 3.0, unit: 'kg', color: 'cyan' },
      { key: 'v0', label: '初速度 v₀', min: 2.0, max: 8.0, step: 0.5, def: 5.0, unit: 'm/s', color: 'vermilion' },
      { key: 'prog', label: '進行度 (0→1)', min: 0, max: 1, step: 0.02, def: 0.5, unit: '', color: 'amber' }
    ],
    snaps: { M: [1, 3, 6], prog: [0, 0.5, 1.0] },
    critical: function (p) {
      const m = 1.0, g = 9.8;
      const Vc = (m / (m + p.M)) * p.v0;
      const hMax = (p.M / (m + p.M)) * (p.v0 * p.v0) / (2 * g);
      const vf = ((m - p.M) / (m + p.M)) * p.v0;
      const Vf = (2 * m / (m + p.M)) * p.v0;
      return { text: '最高点 V_c=' + fmtNum(Vc, 2) + ', h_max=' + fmtNum(hMax, 2) + 'm / 分離後 v=' + fmtNum(vf, 2) + ', V=' + fmtNum(Vf, 2), tone: Math.abs(p.prog - 0.5) < 0.04 ? 'amber' : 'cyan' };
    },
    equation: function (p, ak) {
      return 'm·' + hl('v0', fmtNum(p.v0, 1), ak, 'vermilion') + ' = (m+' + hl('M', fmtNum(p.M, 1), ak, 'cyan') + ')V_c　,　h_max = M/(m+M)·v₀²/2g';
    },
    draw: function (ctx, W, H, p, pal) {
      const m = 1.0, g = 9.8;
      const hMax = (p.M / (m + p.M)) * (p.v0 * p.v0) / (2 * g);
      const floorY = H * 0.72;
      const s = p.prog; // 0..0.5 climb, 0.5..1 descend
      const climbFrac = s <= 0.5 ? Math.sin(s * Math.PI) : Math.sin((1 - s) * Math.PI);
      const wedgeX = W * 0.36 + s * W * 0.28;
      const wedgeW = Math.min(130, W * 0.36), wedgeH = Math.min(110, H * 0.34);

      ctx.save();
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(16, floorY); ctx.lineTo(W - 16, floorY); ctx.stroke();

      // Smooth curved wedge
      ctx.fillStyle = pal.cyanSoft || 'rgba(11,122,158,0.16)';
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wedgeX, floorY);
      ctx.quadraticCurveTo(wedgeX + wedgeW * 0.65, floorY, wedgeX + wedgeW, floorY - wedgeH);
      ctx.lineTo(wedgeX + wedgeW, floorY);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Block position along wedge curve (or left of wedge at s=0 / s=1)
      const u = Math.min(1, climbFrac * Math.min(1, hMax / 2.6 + 0.25));
      const bx = wedgeX + u * wedgeW * 0.92;
      const by = floorY - u * u * wedgeH * 0.92 - 9;
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(bx, by, 9, 0, Math.PI * 2); ctx.fill();

      // Center of mass marker
      const gx = (m * bx + p.M * (wedgeX + wedgeW * 0.65)) / (m + p.M);
      ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(gx, H * 0.16); ctx.lineTo(gx, floorY + 12); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = pal.amber; ctx.font = '700 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('重心 G (等速 V_c)', gx, H * 0.14);

      // Energy allocation bar at bottom
      const E0 = 0.5 * m * p.v0 * p.v0;
      const U = m * g * (hMax * climbFrac);
      const Ktot = Math.max(0, E0 - U);
      const barX = 24, barY = H * 0.84, barW = W - 48;
      ctx.fillStyle = pal.vermilionSoft || 'rgba(214,69,39,0.22)';
      ctx.fillRect(barX, barY, barW * (Ktot / E0), 14);
      ctx.fillStyle = pal.amber;
      ctx.fillRect(barX + barW * (Ktot / E0), barY, barW * (U / E0), 14);
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1; ctx.strokeRect(barX, barY, barW, 14);
      ctx.textAlign = 'left'; ctx.fillStyle = pal.ink;
      ctx.fillText('K=' + fmtNum(Ktot, 1) + 'J  /  U=' + fmtNum(U, 1) + 'J  (全E=' + fmtNum(E0, 1) + 'J)', barX, barY - 6);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'two_body_spring',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・単振動',
    tag: '高物・力学',
    title: '2物体ばね単振動（重心系と相対運動）',
    subtitle: '換算質量 μ = m₁m₂/(m₁+m₂) と振幅比 A₁ : A₂ = m₂ : m₁',
    tags: ['#2物体単振動', '#換算質量', '#重心系'],
    hint: 'm₁ と m₂ を変えると、重心 G の位置と 2 球の振幅比（質量の逆比）が瞬時に切り替わります',
    params: [
      { key: 'm1', label: '球1の質量 m₁', min: 0.5, max: 4.0, step: 0.5, def: 1.0, unit: 'kg', color: 'vermilion' },
      { key: 'm2', label: '球2の質量 m₂', min: 0.5, max: 4.0, step: 0.5, def: 2.0, unit: 'kg', color: 'cyan' },
      { key: 't', label: '時刻 t', min: 0, max: 6.28, step: 0.08, def: 1.4, unit: 's', color: 'amber' }
    ],
    snaps: { m1: [1, 2, 4], m2: [1, 2, 4], t: [0, 1.57, 3.14] },
    critical: function (p) {
      const mu = (p.m1 * p.m2) / (p.m1 + p.m2);
      const k = 4.0;
      const T = 2 * Math.PI * Math.sqrt(mu / k);
      return { text: '換算質量 μ=' + fmtNum(mu, 2) + 'kg / 周期 T=' + fmtNum(T, 2) + 's / 振幅比 A₁:A₂ = ' + fmtNum(p.m2, 1) + ':' + fmtNum(p.m1, 1), tone: 'cyan' };
    },
    equation: function (p, ak) {
      return 'T = 2π√(μ/k)　,　μ = (' + hl('m1', fmtNum(p.m1, 1), ak, 'vermilion') + '·' + hl('m2', fmtNum(p.m2, 1), ak, 'cyan') + ')/(m₁+m₂)';
    },
    draw: function (ctx, W, H, p, pal) {
      const mu = (p.m1 * p.m2) / (p.m1 + p.m2);
      const w = Math.sqrt(4.0 / mu);
      const A = 0.7; // relative amplitude
      const A1 = A * (p.m2 / (p.m1 + p.m2));
      const A2 = A * (p.m1 / (p.m1 + p.m2));
      const gx = W * 0.5, yMid = H * 0.30;
      const sc = Math.min(W * 0.24, 90);
      const x1 = gx - (0.9 + A1 * Math.cos(w * p.t)) * sc;
      const x2 = gx + (0.9 + A2 * Math.cos(w * p.t)) * sc;

      ctx.save();
      // Center of mass line
      ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(gx, H * 0.14); ctx.lineTo(gx, H * 0.44); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = pal.amber; ctx.font = '700 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('重心 G (不動)', gx, H * 0.12);

      // Zig-zag spring
      ctx.strokeStyle = pal.inkSoft || pal.ink; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x1, yMid);
      const coils = 12;
      for (let i = 1; i < coils; i++) {
        const sx = x1 + ((x2 - x1) * i) / coils;
        const sy = yMid + (i % 2 === 0 ? -9 : 9);
        ctx.lineTo(sx, sy);
      }
      ctx.lineTo(x2, yMid); ctx.stroke();

      // Masses
      const r1 = 10 + p.m1 * 2.5, r2 = 10 + p.m2 * 2.5;
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(x1, yMid, r1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(x2, yMid, r2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('m₁', x1, yMid + 4); ctx.fillText('m₂', x2, yMid + 4);

      // Lower panel: x1(t) and x2(t) time graph
      const tx0 = 36, tx1 = W - 24, tyMid = H * 0.72, tyAmp = H * 0.16;
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(tx0, tyMid); ctx.lineTo(tx1, tyMid); ctx.stroke();

      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const ti = (i / 80) * 6.28;
        const px = tx0 + (i / 80) * (tx1 - tx0);
        const py = tyMid + (A1 / A) * tyAmp * Math.cos(w * ti);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const ti = (i / 80) * 6.28;
        const px = tx0 + (i / 80) * (tx1 - tx0);
        const py = tyMid - (A2 / A) * tyAmp * Math.cos(w * ti);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const curX = tx0 + (p.t / 6.28) * (tx1 - tx0);
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(curX, tyMid - tyAmp - 8); ctx.lineTo(curX, tyMid + tyAmp + 8); ctx.stroke();
      ctx.restore();
    }
  });


R.registerSim({
    id: 'vert_circle',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・円運動',
    tag: '高物・力学',
    title: '鉛直面内の円運動と糸がたるむ瞬間',
    subtitle: '最高点通過条件 v₀ ≥ √(5gl) と T = 0 からの放物軌道',
    hint: '初速 v₀ を √(2gl)〜√(5gl) の間へ動かすと、上半円で糸がたるみ斜方投射へ切替',
    tags: ['#鉛直円運動', '#最高点通過', '#張力ゼロ'],
    params: [
      { key: 'v0', label: '最下点初速 v₀', min: 2.0, max: 10.0, step: 0.2, def: 6.0, unit: 'm/s', color: 'vermilion' },
      { key: 'l', label: '糸の長さ l', min: 0.5, max: 2.5, step: 0.1, def: 1.0, unit: 'm', color: 'cyan' },
      { key: 'th', label: '観測角 θ', min: 0, max: 180, step: 5, def: 120, unit: '°', color: 'amber' }
    ],
    snaps: { v0: [4.0, 6.0, 7.0, 7.2], l: [1.0, 2.0], th: [90, 120, 180] },
    equation: function (p, ak) {
      const vTop = Math.sqrt(5 * 9.8 * p.l);
      return 'v₀=' + hl('v0', fmtNum(p.v0, 1), ak, 'vermilion') + ' m/s　[通過閾値 √(5gl)=' + fmtNum(vTop, 2) + ', l=' + hl('l', fmtNum(p.l, 1), ak, 'cyan') + 'm]';
    },
    critical: function (p) {
      const g = 9.8;
      const vTop = Math.sqrt(5 * g * p.l);
      const vMid = Math.sqrt(2 * g * p.l);
      if (p.v0 >= vTop - 0.05) {
        return { text: '1周通過成功！（v₀ ≥ √(5gl) = ' + fmtNum(vTop, 2) + ' m/s）', tone: 'cyan' };
      }
      if (p.v0 <= vMid + 0.05) {
        return { text: '下半円で往復単振り子（v₀ ≤ √(2gl) = ' + fmtNum(vMid, 2) + ' m/s）', tone: 'amber' };
      }
      const cosDet = (2 * g * p.l - p.v0 * p.v0) / (3 * g * p.l);
      const degDet = Math.acos(Math.max(-1, Math.min(1, cosDet))) * 180 / Math.PI;
      return { text: '糸がたるむ臨界角 θ* = ' + fmtNum(degDet, 1) + '°（ここで T = 0 → 放物運動）', tone: 'vermilion' };
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const proj = S.makeProjector(W, H, Math.min(W, H) / 6.2, 0.50, 0.52);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-2.8, 2.8], [-2.8, 2.8], [-1.5, 1.5], ['x', 'y', 'T'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const g = 9.8;
      const Rl = p.l;

      ctx.save();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.gridStrong; ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (2 * Math.PI * i) / 72;
        const pt = proj.project(Rl * Math.sin(a), -Rl * Math.cos(a), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const vTop = Math.sqrt(5 * g * Rl);
      const vMid = Math.sqrt(2 * g * Rl);
      let maxAng = Math.PI;
      let detAng = null;
      if (p.v0 < vTop && p.v0 > vMid) {
        const cosDet = (2 * g * Rl - p.v0 * p.v0) / (3 * g * Rl);
        detAng = Math.acos(Math.max(-1, Math.min(1, cosDet)));
        maxAng = detAng;
      } else if (p.v0 <= vMid) {
        const cosMax = 1 - (p.v0 * p.v0) / (2 * g * Rl);
        maxAng = Math.acos(Math.max(-1, Math.min(1, cosMax)));
      }

      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const a = (maxAng * i) / 60;
        const pt = proj.project(Rl * Math.sin(a), -Rl * Math.cos(a), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      if (detAng !== null) {
        const x0 = Rl * Math.sin(detAng), y0 = -Rl * Math.cos(detAng);
        const vDet = Math.sqrt(Math.max(0, -g * Rl * Math.cos(detAng)));
        const vx = vDet * Math.cos(detAng), vy = vDet * Math.sin(detAng);
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.4; ctx.setLineDash([5, 3]);
        ctx.beginPath();
        for (let i = 0; i <= 45; i++) {
          const t = i * 0.025;
          const x = x0 + vx * t;
          const y = y0 + vy * t - 0.5 * g * t * t;
          if (x * x + y * y > Rl * Rl * 1.05 && i > 4) break;
          const pt = proj.project(x, y, 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        const pDet = proj.project(x0, y0, 0);
        ctx.fillStyle = pal.vermilion;
        ctx.beginPath(); ctx.arc(pDet.x, pDet.y, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText('T=0 離脱', Math.min(W - 56, pDet.x + 7), pDet.y - 5);
      }

      const curA = Math.min(p.th * Math.PI / 180, maxAng);
      const bx = Rl * Math.sin(curA), by = -Rl * Math.cos(curA);
      const oPt = proj.project(0, 0, 0);
      const bPt = proj.project(bx, by, 0);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(oPt.x, oPt.y); ctx.lineTo(bPt.x, bPt.y); ctx.stroke();
      ctx.fillStyle = pal.ink; ctx.beginPath(); ctx.arc(oPt.x, oPt.y, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(bPt.x, bPt.y, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.paper; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();
    }
  });

  /* =========================================================
     12. 3種の単振動（水平ばね・鉛直ばね・単振り子）周期比較
     ========================================================= */
  R.registerSim({
    id: 'shm_three_types',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '物理・力学',
    tag: '高物・力学',
    title: '3種の単振動（水平・鉛直・単振り子）周期比較',
    subtitle: 'm・k・l・g を変えたとき「どの周期が変わり、どれが変わらないか」を一発比較',
    hint: '重力 g や質量 m を動かして、3つのうちどの周期バーだけが動くかを一発比較',
    tags: ['#単振動', '#周期比較', '#単振り子'],
    view3d: false,
    params: [
      { key: 'm', label: '質量 m', min: 0.5, max: 4.0, step: 0.5, def: 1.0, unit: 'kg', color: 'vermilion' },
      { key: 'k', label: 'ばね定数 k', min: 4, max: 36, step: 4, def: 16, unit: 'N/m', color: 'cyan' },
      { key: 'l', label: '糸の長さ l', min: 0.5, max: 4.0, step: 0.5, def: 1.0, unit: 'm', color: 'amber' },
      { key: 'g', label: '重力 g', min: 1.6, max: 20.0, step: 0.8, def: 9.8, unit: 'm/s²', color: 'vermilion' },
      { key: 't', label: '時刻 t', min: 0.0, max: 4.0, step: 0.1, def: 0.4, unit: 's', color: 'cyan' }
    ],
    snaps: { m: [1.0, 4.0], k: [16], l: [1.0, 4.0], g: [1.6, 9.8] },
    equation: function (p, ak) {
      const Ts = 2 * Math.PI * Math.sqrt(p.m / p.k), Tp = 2 * Math.PI * Math.sqrt(p.l / p.g);
      return 'm=' + hl('m', fmtNum(p.m, 1) + 'kg', ak, 'vermilion') + ' g=' + hl('g', fmtNum(p.g, 1), ak, 'vermilion') + ' ｜ ばねT=' + fmtNum(Ts, 2) + 's ・ 単振り子T=' + fmtNum(Tp, 2) + 's';
    },
    critical: function (p) {
      const Ts = 2 * Math.PI * Math.sqrt(p.m / p.k), Tp = 2 * Math.PI * Math.sqrt(p.l / p.g);
      if (Math.abs(Ts - Tp) < 0.12) return '3つの周期がほぼ完全一致！';
      if (p.g < 2.5) return '月面重力：ばね周期は不変、単振り子だけ約2.5倍に遅くなる！';
      return null;
    },
    draw: function (ctx, W, H, p, pal) {
      ctx.save();
      const Ts = 2 * Math.PI * Math.sqrt(p.m / p.k), Tp = 2 * Math.PI * Math.sqrt(p.l / p.g);
      const ws = (2 * Math.PI) / Ts, wp = (2 * Math.PI) / Tp;
      const colW = W / 3, topPad = 28, barAreaY = H - 56;

      ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(colW, 14); ctx.lineTo(colW, barAreaY - 8);
      ctx.moveTo(colW * 2, 14); ctx.lineTo(colW * 2, barAreaY - 8);
      ctx.stroke();

      function drawSpring(x1, y1, x2, y2, coils, col) {
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;
        ctx.strokeStyle = col; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(x1, y1);
        for (let i = 1; i < coils; i++) {
          const f = i / coils, s = (i % 2 === 0 ? 1 : -1) * 6;
          ctx.lineTo(x1 + dx * f + nx * s, y1 + dy * f + ny * s);
        }
        ctx.lineTo(x2, y2); ctx.stroke();
      }

      const massR = 8 + Math.sqrt(p.m) * 4;

      // 1) Horizontal spring
      const c1x = colW * 0.5, c1y = (topPad + barAreaY) * 0.48;
      const x1 = c1x + Math.min(colW * 0.28, 34) * Math.cos(ws * p.t);
      const wallX = colW * 0.12;
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(wallX, c1y - 22); ctx.lineTo(wallX, c1y + 22); ctx.stroke();
      drawSpring(wallX, c1y, x1 - massR, c1y, 10, pal.vermilion);
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(x1, c1y, massR, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10.5px "Noto Sans JP", sans-serif'; ctx.fillStyle = pal.vermilion; ctx.fillText('① 水平ばね', 10, 20);
      ctx.font = '600 9.5px "JetBrains Mono", monospace'; ctx.fillStyle = pal.inkMuted; ctx.fillText('gに無関係', 10, 34);

      // 2) Vertical spring
      const c2x = colW * 1.5, ceilY = 44;
      const eqShift = Math.min(46, (p.m * p.g / p.k) * 14);
      const eqY = ceilY + 46 + eqShift;
      const y2 = Math.max(ceilY + 26, Math.min(barAreaY - 18, eqY + Math.max(10, Math.min(26, barAreaY - eqY - 22)) * Math.cos(ws * p.t)));
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(c2x - 24, ceilY); ctx.lineTo(c2x + 24, ceilY); ctx.stroke();
      ctx.strokeStyle = 'rgba(11,122,158,0.45)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(colW + 14, eqY); ctx.lineTo(colW * 2 - 14, eqY); ctx.stroke();
      ctx.setLineDash([]);
      drawSpring(c2x, ceilY, c2x, y2 - massR, 10, pal.cyan);
      ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(c2x, y2, massR, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10.5px "Noto Sans JP", sans-serif'; ctx.fillStyle = pal.cyan; ctx.fillText('② 鉛直ばね', colW + 10, 20);
      ctx.font = '600 9.5px "JetBrains Mono", monospace'; ctx.fillStyle = pal.inkMuted; ctx.fillText('中心ズレてもT同じ!', colW + 10, 34);

      // 3) Simple pendulum
      const c3x = colW * 2.5, pivY = 44;
      const rodL = Math.min(barAreaY - pivY - 28, 36 + p.l * 24);
      const ang = 0.42 * Math.cos(wp * p.t);
      const bx = c3x + rodL * Math.sin(ang), by = pivY + rodL * Math.cos(ang);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(c3x - 20, pivY); ctx.lineTo(c3x + 20, pivY); ctx.stroke();
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(c3x, pivY); ctx.lineTo(bx, by); ctx.stroke();
      ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(bx, by, massR, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10.5px "Noto Sans JP", sans-serif'; ctx.fillStyle = pal.amber; ctx.fillText('③ 単振り子', colW * 2 + 10, 20);
      ctx.font = '600 9.5px "JetBrains Mono", monospace'; ctx.fillStyle = pal.inkMuted; ctx.fillText('質量mに無関係!', colW * 2 + 10, 34);

      const maxT = Math.max(Ts, Tp, 4.0);
      [
        { label: '水平 T=' + Ts.toFixed(2) + 's', val: Ts, col: pal.vermilion, x: 10 },
        { label: '鉛直 T=' + Ts.toFixed(2) + 's', val: Ts, col: pal.cyan, x: colW + 10 },
        { label: '振子 T=' + Tp.toFixed(2) + 's', val: Tp, col: pal.amber, x: colW * 2 + 10 }
      ].forEach(function (it) {
        const bw = Math.min(colW - 22, (it.val / maxT) * (colW - 24));
        ctx.fillStyle = it.col; ctx.fillRect(it.x, barAreaY + 12, Math.max(6, bw), 12);
        ctx.font = '700 9.5px "JetBrains Mono", monospace'; ctx.fillText(it.label, it.x, barAreaY + 7);
      });
      ctx.restore();
    }
  });

})(window);
