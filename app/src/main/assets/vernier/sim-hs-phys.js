(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  const LENS = {
    id: 'lens',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '波動・光学',
    tag: '高物・光学',
    title: '薄肉レンズ写像',
    subtitle: '写像公式と実像・虚像の臨界反転',
    hint: '物体先端ハンドルをドラッグ可（3Dで光軸空間を回転）',
    params: [
      { key: 'a', label: '物体距離 a', min: 20, max: 240, step: 2, def: 160, unit: 'mm', color: 'vermilion' },
      { key: 'f', label: '焦点距離 f', min: 30, max: 140, step: 2, def: 80, unit: 'mm', color: 'cyan' },
      { key: 'h', label: '物体高さ h', min: 15, max: 70, step: 1, def: 42, unit: 'mm', color: 'amber' }
    ],
    snaps: { a: [80, 160], f: [50, 80, 100], h: [40] },
    critical: function (p) {
      if (Math.abs(p.a - p.f) < 2.2) return { label: '臨界：a = f（平行光線・像消失 b → ∞）', type: 'crit' };
      if (Math.abs(p.a - 2 * p.f) < 3) return { label: '臨界：a = 2f（等倍倒立実像 m = 1.00）', type: 'crit' };
      if (p.a < p.f) return { label: '虚像領域：a < f（拡大正立虚像 b < 0）', type: 'info' };
      return null;
    },
    equation: function (p, ak) {
      const denom = p.a - p.f;
      const bStr = Math.abs(denom) < 0.8 ? '∞' : fmtNum((p.a * p.f) / denom, 0);
      return '<span class="m-frac"><span class="num">1</span><span class="den">' + hl('a', fmtNum(p.a, 0), ak) + '</span></span>' +
        ' + <span class="m-frac"><span class="num">1</span><span class="den">' + bStr + '</span></span>' +
        ' = <span class="m-frac"><span class="num">1</span><span class="den">' + hl('f', fmtNum(p.f, 0), ak, 'cyan') + '</span></span>';
    },
    draw: function (ctx, W, H, p, pal, dragInfo) {
      const baseScale = Math.min(W, H) * 0.0022;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const is3D = S.cam.mode === '3d';

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-260, 260], [-120, 120], [-90, 90], ['光軸 z', '高さ y', '幅 x'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale * 40, pal);
      }

      // Optical axis
      const axL = proj.project(-280, 0, 0);
      const axR = proj.project(280, 0, 0);
      ctx.save();
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(axL.x, axL.y); ctx.lineTo(axR.x, axR.y); ctx.stroke();
      ctx.restore();

      // Thin convex lens (2D cross-section or 3D circular optical disk)
      const lensH = 95;
      ctx.save();
      if (is3D) {
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const ang = (i / 36) * Math.PI * 2;
          const pt = proj.project(0, Math.cos(ang) * lensH, Math.sin(ang) * lensH * 0.72);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.fillStyle = pal.cyanSoft;
        ctx.fill();
        ctx.strokeStyle = pal.cyan;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        const lTop = proj.project(0, lensH, 0);
        const lBot = proj.project(0, -lensH, 0);
        const lMidL = proj.project(-10, 0, 0);
        const lMidR = proj.project(10, 0, 0);
        ctx.beginPath();
        ctx.moveTo(lTop.x, lTop.y);
        ctx.quadraticCurveTo(lMidR.x, lMidR.y, lBot.x, lBot.y);
        ctx.quadraticCurveTo(lMidL.x, lMidL.y, lTop.x, lTop.y);
        ctx.fillStyle = pal.cyanSoft;
        ctx.fill();
        ctx.strokeStyle = pal.cyan;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();

      // Focal points F, 2F, F', 2F'
      [
        { x: -p.f, lbl: 'F' }, { x: -2 * p.f, lbl: '2F' },
        { x: p.f, lbl: 'F′' }, { x: 2 * p.f, lbl: '2F′' }
      ].forEach(function (fp) {
        const pt = proj.project(fp.x, 0, 0);
        ctx.save();
        ctx.fillStyle = pal.amber;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(fp.lbl, pt.x, pt.y + 16);
        ctx.restore();
      });

      // Object arrow at x = -a
      const oBase = proj.project(-p.a, 0, 0);
      const oTip = proj.project(-p.a, p.h, 0);
      S.drawArrow(ctx, oBase.x, oBase.y, oTip.x, oTip.y, pal.vermilion, 2.8, false);

      // Rays
      const lensHit = proj.project(0, p.h, 0);
      const centerHit = proj.project(0, 0, 0);
      const denom = p.a - p.f;

      if (Math.abs(denom) < 1.2) {
        // Parallel rays at a = f
        const far1 = proj.project(260, p.h - (p.h / p.f) * 260, 0);
        const far2 = proj.project(260, -(p.h / p.a) * 260, 0);
        ctx.save();
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(oTip.x, oTip.y); ctx.lineTo(lensHit.x, lensHit.y); ctx.lineTo(far1.x, far1.y); ctx.stroke();
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(oTip.x, oTip.y); ctx.lineTo(centerHit.x, centerHit.y); ctx.lineTo(far2.x, far2.y); ctx.stroke();
        ctx.restore();
      } else {
        const b = (p.a * p.f) / denom;
        const hi = -(b / p.a) * p.h;
        const iBase = proj.project(b, 0, 0);
        const iTip = proj.project(b, hi, 0);

        // Ray 1: parallel -> F'
        ctx.save();
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(oTip.x, oTip.y);
        ctx.lineTo(lensHit.x, lensHit.y);
        if (b > 0) {
          const extX = Math.max(b + 60, 260);
          const extY = p.h - (p.h / p.f) * extX;
          const extPt = proj.project(extX, extY, 0);
          ctx.lineTo(extPt.x, extPt.y);
        } else {
          const extPt = proj.project(220, p.h - (p.h / p.f) * 220, 0);
          ctx.lineTo(extPt.x, extPt.y);
        }
        ctx.stroke();

        // Ray 2: through center
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(oTip.x, oTip.y);
        ctx.lineTo(centerHit.x, centerHit.y);
        const cExtX = b > 0 ? Math.max(b + 60, 260) : 220;
        const cExtPt = proj.project(cExtX, -(p.h / p.a) * cExtX, 0);
        ctx.lineTo(cExtPt.x, cExtPt.y);
        ctx.stroke();

        // Virtual back-extension dashed lines if b < 0
        if (b < 0) {
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = pal.amber;
          ctx.beginPath(); ctx.moveTo(lensHit.x, lensHit.y); ctx.lineTo(iTip.x, iTip.y); ctx.stroke();
          ctx.strokeStyle = pal.cyan;
          ctx.beginPath(); ctx.moveTo(centerHit.x, centerHit.y); ctx.lineTo(iTip.x, iTip.y); ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();

        // Image arrow
        S.drawArrow(ctx, iBase.x, iBase.y, iTip.x, iTip.y, b > 0 ? pal.ink : pal.cyan, 2.8, b < 0);
        ctx.save();
        ctx.fillStyle = b > 0 ? pal.ink : pal.cyan;
        ctx.font = '700 11px "Noto Sans JP", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(b > 0 ? '実像' : '虚像', iTip.x, iTip.y + (hi < 0 ? 16 : -10));
        ctx.restore();
      }

      S.drawHandle(ctx, oTip.x, oTip.y, pal.vermilion, '物体', pal);
      if (dragInfo && dragInfo.active) {
        S.drawDragCrosshair(ctx, oTip.x, oTip.y, 'a=' + fmtNum(p.a, 0) + ' h=' + fmtNum(p.h, 0), pal, W);
      }
    },
    drag: {
      hit: function (x, y, W, H, p) {
        if (S.cam.mode === '3d') return false;
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.0022, 0.5, 0.52);
        const oTip = proj.project(-p.a, p.h, 0);
        return Math.hypot(x - oTip.x, y - oTip.y) < 32;
      },
      move: function (x, y, W, H, p, setParam) {
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.0022, 0.5, 0.52);
        const w = proj.unproject2D(x, y);
        setParam('a', Math.max(20, Math.min(240, -w.x)));
        setParam('h', Math.max(15, Math.min(70, w.y)));
      }
    }
  };

  const DAMPING = {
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
  };

  global.VERNIER_REGISTRY.registerSim(LENS);
  global.VERNIER_REGISTRY.registerSim(DAMPING);
})(window);

(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  // 3. 斜方投射と放物軌道 (力学)
  const PROJECTILE = {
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
  };

  // 4. 斜面と静止・動摩擦力 (力学)
  const SLOPE_FRICTION = {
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
  };

  // 5. 等速円運動と向心力 (力学)
  const CIRCULAR_MOTION = {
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
  };

  // 6. 理想気体のP-V図と熱機関 (熱力学)
  const PV_GAS = {
    id: 'pv_gas',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '熱力学・状態変化',
    tag: '高物・熱',
    title: '理想気体のP-V図（等温・断熱）',
    subtitle: 'PV = nRT の等温曲線と PV^γ の断熱曲線の傾き比較',
    hint: '体積 V₂ を動かすと等温膨張の仕事 W（面積）がリアルタイム変化',
    params: [
      { key: 'T', label: '温度倍率 T', min: 1, max: 4, step: 0.1, def: 2.2, unit: '', color: 'vermilion' },
      { key: 'v2', label: '膨張体積 V₂', min: 1.2, max: 4.5, step: 0.1, def: 3, unit: '', color: 'cyan' },
      { key: 'gam', label: '比熱比 γ', min: 1.2, max: 2, step: 0.05, def: 1.67, unit: '', color: 'amber' }
    ],
    snaps: { T: [1, 2, 3], v2: [2, 3, 4], gam: [1.4, 1.67] },
    critical: function (p) {
      if (Math.abs(p.gam - 1.67) < 0.04) return { label: '単原子分子理想気体：γ = 5/3 ≈ 1.67', type: 'crit' };
      if (Math.abs(p.gam - 1.4) < 0.04) return { label: '二原子分子理想気体：γ = 7/5 = 1.40', type: 'crit' };
      return null;
    },
    equation: function (p, ak) {
      const work = p.T * Math.log(p.v2);
      return 'PV = ' + hl('T', fmtNum(p.T, 1), ak) + '　/　PV<sup>' + hl('gam', fmtNum(p.gam, 2), ak, 'amber') +
        '</sup> = const　W<sub>等温</sub> = ' + fmtNum(work, 2);
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.115;
      const proj = S.makeProjector(W, H, baseScale, is3D ? 0.36 : 0.16, 0.78);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [0, 5], [0, 5], [0, 4.2], ['体積 V', '圧力 P', '温度 T'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const zP = is3D ? p.T : 0;
      ctx.save();
      // Shaded isothermal work area from V=1 to V=v2
      ctx.beginPath();
      const b0 = proj.project(1, 0, zP);
      ctx.moveTo(b0.x, b0.y);
      for (let v = 1; v <= p.v2; v += 0.08) {
        const pt = proj.project(v, p.T / v, zP);
        ctx.lineTo(pt.x, pt.y);
      }
      const b1 = proj.project(p.v2, 0, zP);
      ctx.lineTo(b1.x, b1.y);
      ctx.closePath();
      ctx.fillStyle = pal.vermilionSoft; ctx.fill();

      // Isothermal curve P = T / V
      ctx.beginPath();
      let st = false;
      for (let v = 0.45; v <= 5; v += 0.06) {
        const pr = p.T / v;
        if (pr > 5.5) { st = false; continue; }
        const pt = proj.project(v, pr, zP);
        if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6; ctx.stroke();

      // Adiabatic curve through (1, T): P = T / V^gamma
      ctx.beginPath();
      let stA = false;
      for (let v = 0.55; v <= 5; v += 0.06) {
        const pr = p.T / Math.pow(v, p.gam);
        if (pr > 5.5) { stA = false; continue; }
        const pt = proj.project(v, pr, zP);
        if (!stA) { ctx.moveTo(pt.x, pt.y); stA = true; } else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.stroke();
      ctx.setLineDash([]);

      // Start point (1, T)
      const pStart = proj.project(1, p.T, zP);
      ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(pStart.x, pStart.y, 4.8, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.vermilion; ctx.fillText('等温', proj.project(4.2, p.T / 4.2, zP).x, proj.project(4.2, p.T / 4.2, zP).y - 8);
      ctx.fillStyle = pal.cyan; ctx.fillText('断熱', proj.project(3.6, p.T / Math.pow(3.6, p.gam), zP).x, proj.project(3.6, p.T / Math.pow(3.6, p.gam), zP).y + 14);
      ctx.restore();
    },
    drag: null
  };

  // 7. ドップラー効果と波面圧縮 (波動)
  const DOPPLER_WAVE = {
    id: 'doppler_wave',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '波動・音波',
    tag: '高物・波動',
    title: 'ドップラー効果と波面圧縮',
    subtitle: '音源速度 vₛ による前方波長圧縮と音速突破',
    hint: 'vₛ を音速 c = 340 m/s へ近づけると前方波面が重なり衝撃波になる',
    params: [
      { key: 'vs', label: '音源速度 vₛ', min: 0, max: 420, step: 10, def: 140, unit: 'm/s', color: 'vermilion' },
      { key: 'vo', label: '観測者速度 vₒ', min: -100, max: 100, step: 10, def: 0, unit: 'm/s', color: 'cyan' },
      { key: 'f0', label: '元振動数 f₀', min: 200, max: 800, step: 20, def: 440, unit: 'Hz', color: 'amber' }
    ],
    snaps: { vs: [0, 170, 340], vo: [0], f0: [440] },
    critical: function (p) {
      const c = 340;
      if (Math.abs(p.vs - c) <= 12) return { label: '音速臨界：vₛ = c（マッハ1・波面が1点に重なる）', type: 'crit' };
      if (p.vs > c) return { label: '超音速：vₛ > c（マッハコーン衝撃波）', type: 'warn' };
      const fFront = ((c - p.vo) / (c - p.vs)) * p.f0;
      return { label: '前方観測 f = ' + fmtNum(fFront, 0) + ' Hz（' + fmtNum(fFront / p.f0, 2) + ' 倍）', type: 'info' };
    },
    equation: function (p, ak) {
      const c = 340;
      const fStr = p.vs >= c ? '衝撃波' : fmtNum(((c - p.vo) / (c - p.vs)) * p.f0, 0) + 'Hz';
      return 'f = <span class="m-frac"><span class="num">340−' + hl('vo', fmtNum(p.vo, 0), ak, 'cyan') +
        '</span><span class="den">340−' + hl('vs', fmtNum(p.vs, 0), ak) + '</span></span>·' +
        hl('f0', fmtNum(p.f0, 0), ak, 'amber') + ' = ' + fStr;
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.12;
      const proj = S.makeProjector(W, H, baseScale, 0.52, 0.52);
      const mach = p.vs / 340;

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.8, 3.8], [-3.2, 3.2], [0, 3.2], ['x', 'y', '時刻 t'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      ctx.save();
      // Draw 7 concentric wavefronts emitted at past times k = 1..7
      const srcX = 0.9;
      for (let k = 1; k <= 7; k++) {
        const dt = k * 0.42;
        const cx = srcX - mach * dt;
        const rad = dt;
        const zVal = is3D ? (7 - k) * 0.35 : 0;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const pt = proj.project(cx + rad * Math.cos(a), rad * Math.sin(a), zVal);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.strokeStyle = k === 1 ? pal.vermilion : pal.cyan;
        ctx.globalAlpha = Math.max(0.22, 1 - k * 0.11);
        ctx.lineWidth = k === 1 ? 2.2 : 1.5;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Source dot & velocity arrow
      const sPt = proj.project(srcX, 0, is3D ? 2.45 : 0);
      const sArrow = proj.project(srcX + Math.max(0.35, mach * 1.1), 0, is3D ? 2.45 : 0);
      S.drawArrow(ctx, sPt.x, sPt.y, sArrow.x, sArrow.y, pal.vermilion, 2.6, false);
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(sPt.x, sPt.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10.5px "Noto Sans JP", sans-serif';
      ctx.fillText('音源', sPt.x - 10, sPt.y - 12);

      // Front observer
      const oPt = proj.project(3.0, 0, 0);
      ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(oPt.x, oPt.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillText('観測者', oPt.x - 16, oPt.y + 18);
      ctx.restore();
    },
    drag: null
  };

  // 8. ヤングの干渉実験 (波動・光)
  const YOUNG_SLIT = {
    id: 'young_slit',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '波動・光の干渉',
    tag: '高物・光学',
    title: 'ヤングの干渉実験（明線間隔）',
    subtitle: '光路差 d·x/L = mλ とスクリーン上の強度分布',
    hint: '波長 λ・スリット間隔 d・距離 L を動かして明線間隔 Δx を観察',
    params: [
      { key: 'lam', label: '波長 λ', min: 400, max: 700, step: 10, def: 580, unit: 'nm', color: 'vermilion' },
      { key: 'd', label: 'スリット間隔 d', min: 0.1, max: 0.6, step: 0.02, def: 0.25, unit: 'mm', color: 'cyan' },
      { key: 'L', label: 'スクリーン距離 L', min: 0.5, max: 2.5, step: 0.1, def: 1.2, unit: 'm', color: 'amber' }
    ],
    snaps: { lam: [450, 550, 650], d: [0.2, 0.4], L: [1, 2] },
    critical: function (p) {
      const dxMm = (p.L * p.lam * 1e-3) / p.d;
      return { label: '明線間隔 Δx = Lλ/d = ' + fmtNum(dxMm, 2) + ' mm', type: 'info' };
    },
    equation: function (p, ak) {
      const dxMm = (p.L * p.lam * 1e-3) / p.d;
      return 'Δx = <span class="m-frac"><span class="num">' + hl('L', fmtNum(p.L, 1), ak, 'amber') + '·' +
        hl('lam', fmtNum(p.lam, 0), ak) + 'nm</span><span class="den">' + hl('d', fmtNum(p.d, 2), ak, 'cyan') +
        'mm</span></span> = ' + fmtNum(dxMm, 2) + 'mm';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.48, 0.52);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.5, 3.5], [-3, 3], [-1.5, 1.5], ['光軸', '位置 x', '強度'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const dxMm = (p.L * p.lam * 1e-3) / p.d;
      const slitX = -2.4;
      const scrX = 1.6;
      const slitGap = Math.max(0.25, p.d * 2.2);

      ctx.save();
      // Slit barrier
      const sb1 = proj.project(slitX, -2.8, 0), sb2 = proj.project(slitX, 2.8, 0);
      ctx.strokeStyle = pal.inkSoft; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(sb1.x, sb1.y); ctx.lineTo(sb2.x, sb2.y); ctx.stroke();

      // Two slits S1, S2
      const s1 = proj.project(slitX, slitGap, 0);
      const s2 = proj.project(slitX, -slitGap, 0);
      ctx.fillStyle = pal.cyan;
      ctx.beginPath(); ctx.arc(s1.x, s1.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(s2.x, s2.y, 4.5, 0, Math.PI * 2); ctx.fill();

      // Screen vertical line
      const sc1 = proj.project(scrX, -2.8, 0), sc2 = proj.project(scrX, 2.8, 0);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(sc1.x, sc1.y); ctx.lineTo(sc2.x, sc2.y); ctx.stroke();

      // Rays to m=1 bright fringe
      const fringeStep = Math.max(0.35, Math.min(2.2, dxMm * 0.32));
      const p1st = proj.project(scrX, fringeStep, 0);
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(s1.x, s1.y); ctx.lineTo(p1st.x, p1st.y); ctx.stroke();
      ctx.strokeStyle = pal.cyan;
      ctx.beginPath(); ctx.moveTo(s2.x, s2.y); ctx.lineTo(p1st.x, p1st.y); ctx.stroke();

      // Intensity distribution curve cos^2(pi * y / fringeStep) to right of screen
      ctx.beginPath();
      for (let y = -2.6; y <= 2.6; y += 0.05) {
        const I = Math.pow(Math.cos((Math.PI * y) / fringeStep), 2);
        const pt = proj.project(scrX + I * 1.4, y, is3D ? I * 1.1 : 0);
        if (y === -2.6) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.restore();
    },
    drag: null
  };

  // 9. ローレンツ力とサイクロトロン運動 (電磁気)
  const LORENTZ_MAG = {
    id: 'lorentz_mag',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・磁場中の運動',
    tag: '高物・電磁',
    title: 'ローレンツ力と円・らせん軌道',
    subtitle: '半径 r = mv/qB と速さに依らない周期 T = 2πm/qB',
    hint: '3D切替で磁場方向速度 v∥ による荷電粒子のらせん軌道を立体表示',
    params: [
      { key: 'v', label: '垂直速度 v⊥', min: 0.5, max: 3, step: 0.1, def: 1.8, unit: '', color: 'vermilion' },
      { key: 'B', label: '磁束密度 B', min: 0.5, max: 2.5, step: 0.05, def: 1, unit: 'T', color: 'cyan' },
      { key: 'vz', label: '磁場方向 v∥', min: 0, max: 2, step: 0.1, def: 0.6, unit: '', color: 'amber' }
    ],
    snaps: { v: [1, 2], B: [1, 2], vz: [0, 1] },
    critical: function (p) {
      const r = p.v / p.B;
      const T = (2 * Math.PI) / p.B;
      return { label: '軌道半径 r = ' + fmtNum(r, 2) + '　周期 T = ' + fmtNum(T, 2) + '（vに無関係！）', type: 'crit' };
    },
    equation: function (p, ak) {
      const r = p.v / p.B;
      return 'r = <span class="m-frac"><span class="num">m·' + hl('v', fmtNum(p.v, 1), ak) + '</span><span class="den">q·' +
        hl('B', fmtNum(p.B, 2), ak, 'cyan') + '</span></span> = ' + fmtNum(r, 2);
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const r = Math.min(2.8, p.v / p.B);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3.2, 3.2], [-3.2, 3.2], [-2.5, 3.2], ['x', 'y', '磁場 B'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
        // Uniform B-field crosses (into page)
        ctx.save();
        ctx.strokeStyle = pal.cyanSoft; ctx.lineWidth = 1.4;
        for (let gx = -3; gx <= 3; gx += 1.5) {
          for (let gy = -2; gy <= 2; gy += 1.5) {
            const pt = proj.project(gx, gy, 0);
            ctx.beginPath();
            ctx.moveTo(pt.x - 4, pt.y - 4); ctx.lineTo(pt.x + 4, pt.y + 4);
            ctx.moveTo(pt.x + 4, pt.y - 4); ctx.lineTo(pt.x - 4, pt.y + 4);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      ctx.save();
      ctx.beginPath();
      const maxT = is3D ? Math.PI * 5 : Math.PI * 2;
      for (let t = 0; t <= maxT; t += 0.08) {
        const zVal = is3D ? -2.0 + (p.vz * t) * 0.35 : 0;
        const pt = proj.project(r * Math.cos(t), r * Math.sin(t), zVal);
        if (t === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6; ctx.stroke();

      // Particle at t = 0 with v and Lorentz F
      const p0 = proj.project(r, 0, is3D ? -2.0 : 0);
      const vEnd = proj.project(r, Math.min(1.6, p.v * 0.6), is3D ? -2.0 : 0);
      const fEnd = proj.project(r - Math.min(r * 0.85, p.B * 0.8), 0, is3D ? -2.0 : 0);
      S.drawArrow(ctx, p0.x, p0.y, vEnd.x, vEnd.y, pal.cyan, 2.4, false);
      S.drawArrow(ctx, p0.x, p0.y, fEnd.x, fEnd.y, pal.amber, 2.4, false);
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(p0.x, p0.y, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.cyan; ctx.fillText('v', vEnd.x + 6, vEnd.y);
      ctx.fillStyle = pal.amber; ctx.fillText('qvB', fEnd.x - 10, fEnd.y - 8);
      ctx.restore();
    },
    drag: null
  };

  // 10. RLC直列交流回路と共振 (電磁気)
  const RLC_AC = {
    id: 'rlc_ac',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・交流回路',
    tag: '高物・電磁',
    title: 'RLC直列交流回路と共振',
    subtitle: 'インピーダンス Z と共振周波数 f₀ = 1/(2π√LC)',
    hint: '周波数 f = f₀ にスナップするとリアクタンスが相殺され電流が最大になる',
    params: [
      { key: 'f', label: '電源周波数 f', min: 10, max: 120, step: 1, def: 50, unit: 'Hz', color: 'vermilion' },
      { key: 'R', label: '抵抗 R', min: 5, max: 50, step: 1, def: 15, unit: 'Ω', color: 'amber' },
      { key: 'f0', label: '共振周波数 f₀', min: 25, max: 95, step: 1, def: 50, unit: 'Hz', color: 'cyan' }
    ],
    snaps: { f: [50, 60], R: [10, 20], f0: [50, 60] },
    critical: function (p) {
      if (Math.abs(p.f - p.f0) <= 1.5) return { label: '共振臨界：f = f₀（X_L = X_C・電流ピーク最大）', type: 'crit' };
      if (p.f > p.f0) return { label: '誘導性：f > f₀（X_L > X_C・電流は電圧より遅れる）', type: 'info' };
      return { label: '容量性：f < f₀（X_C > X_L・電流は電圧より進む）', type: 'warn' };
    },
    equation: function (p, ak) {
      const kReact = 60;
      const X = kReact * (p.f / p.f0 - p.f0 / p.f);
      const Z = Math.hypot(p.R, X);
      return 'Z = <span class="m-sqrt"><span class="rad">√</span><span class="body">' + hl('R', fmtNum(p.R, 0), ak, 'amber') +
        '<sup>2</sup>+(X<sub>L</sub>−X<sub>C</sub>)<sup>2</sup></span></span> = ' + fmtNum(Z, 1) + 'Ω';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, is3D ? 0.45 : 0.14, 0.78);
      const kReact = 60;
      const currentAt = function (freq, rVal) {
        const X = kReact * (freq / p.f0 - p.f0 / freq);
        return 42 / Math.hypot(rVal || p.R, X);
      };

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [0, 6], [0, 4.5], [0, 3], ['周波数 f', '電流 I', '抵抗 R'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const zP = is3D ? p.R * 0.05 : 0;
      ctx.save();
      // Resonance curve I(f)
      ctx.beginPath();
      for (let freq = 10; freq <= 120; freq += 1.2) {
        const xCoord = (freq - 10) / 18;
        const yCoord = Math.min(4.2, currentAt(freq));
        const pt = proj.project(xCoord, yCoord, zP);
        if (freq === 10) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8; ctx.stroke();

      // Resonance vertical marker at f0
      const x0 = (p.f0 - 10) / 18;
      const p0B = proj.project(x0, 0, zP), p0T = proj.project(x0, Math.min(4.2, currentAt(p.f0)), zP);
      ctx.strokeStyle = pal.cyan; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(p0B.x, p0B.y); ctx.lineTo(p0T.x, p0T.y); ctx.stroke();
      ctx.setLineDash([]);

      // Operating point at current f
      const xf = (p.f - 10) / 18;
      const yf = Math.min(4.2, currentAt(p.f));
      const opPt = proj.project(xf, yf, zP);
      ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(opPt.x, opPt.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('f=' + fmtNum(p.f, 0) + 'Hz', opPt.x + 8, opPt.y - 6);
      ctx.fillStyle = pal.cyan;
      ctx.fillText('f₀=' + fmtNum(p.f0, 0) + 'Hz', p0T.x + 6, p0T.y - 10);
      ctx.restore();
    },
    drag: null
  };

  R.registerSim(PROJECTILE);
  R.registerSim(SLOPE_FRICTION);
  R.registerSim(CIRCULAR_MOTION);
  R.registerSim(PV_GAS);
  R.registerSim(DOPPLER_WAVE);
  R.registerSim(YOUNG_SLIT);
  R.registerSim(LORENTZ_MAG);
  R.registerSim(RLC_AC);
})(window);
