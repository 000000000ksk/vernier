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
