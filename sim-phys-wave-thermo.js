(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  R.registerSim({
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
  });

  R.registerSim({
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
  });

  R.registerSim({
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
  });

  R.registerSim({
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
  });
})(window);
