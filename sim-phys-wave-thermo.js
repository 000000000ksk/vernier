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


  R.registerSim({
    id: 'heat_engine',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '熱力学・熱サイクル',
    tag: '高物・熱',
    title: '熱サイクルと熱効率 e',
    subtitle: 'P-V 図の矩形サイクルが囲む仕事 W と熱効率 e = W / Q_in',
    hint: '圧力比と体積比を広げると、正味の仕事 W（内部面積）と熱効率が連動して変化します',
    params: [
      { key: 'pr', label: '圧力比 P₂/P₁', min: 1.5, max: 4.0, step: 0.1, def: 2.5, unit: '倍', color: 'vermilion' },
      { key: 'vr', label: '体積比 V₂/V₁', min: 1.5, max: 4.0, step: 0.1, def: 2.5, unit: '倍', color: 'cyan' },
      { key: 'cv', label: 'CV/(R) 選択', min: 1.5, max: 2.5, step: 1.0, def: 1.5, unit: '', color: 'amber' }
    ],
    snaps: { pr: [2, 3], vr: [2, 3], cv: [1.5, 2.5] },
    critical: function (p) {
      const Wnet = (p.pr - 1) * (p.vr - 1);
      const Qin = p.cv * (p.pr - 1) + (p.cv + 1) * p.pr * (p.vr - 1);
      const eff = Wnet / Qin;
      return { text: '熱効率 e = W/Q_in = ' + fmtNum(eff * 100, 1) + '%（単原子/二原子で Q_in が変化）', tone: eff > 0.2 ? 'cyan' : 'amber' };
    },
    equation: function (p, ak) {
      const Wnet = (p.pr - 1) * (p.vr - 1);
      const Qin = p.cv * (p.pr - 1) + (p.cv + 1) * p.pr * (p.vr - 1);
      return 'W = ' + fmtNum(Wnet, 2) + ' P₁V₁　Q_in = ' + fmtNum(Qin, 2) + ' P₁V₁　e = ' + hl('pr', fmtNum(Wnet / Qin * 100, 1) + '%', ak, 'vermilion');
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.135;
      const proj = S.makeProjector(W, H, baseScale, 0.24, 0.78);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 4.5], [0, 4.5], [0, 3], ['V', 'P', 'T'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const pA = proj.project(1, 1, 0), pB = proj.project(1, p.pr, 0);
      const pC = proj.project(p.vr, p.pr, 0), pD = proj.project(p.vr, 1, 0);
      ctx.save();
      ctx.fillStyle = pal.vermilionSoft;
      ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.lineTo(pC.x, pC.y); ctx.lineTo(pD.x, pD.y); ctx.closePath();
      ctx.fill();

      S.drawArrow(ctx, pA.x, pA.y, pB.x, pB.y, pal.vermilion, 2.6, false);
      S.drawArrow(ctx, pB.x, pB.y, pC.x, pC.y, pal.vermilion, 2.6, false);
      S.drawArrow(ctx, pC.x, pC.y, pD.x, pD.y, pal.cyan, 2.6, false);
      S.drawArrow(ctx, pD.x, pD.y, pA.x, pA.y, pal.cyan, 2.6, false);

      const mid = proj.project((1 + p.vr) / 2, (1 + p.pr) / 2, 0);
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.ink;
      ctx.fillText('W = ' + fmtNum((p.pr - 1) * (p.vr - 1), 2), mid.x - 28, mid.y + 4);
      ctx.fillText('A', pA.x - 14, pA.y + 12);
      ctx.fillText('B', pB.x - 14, pB.y - 6);
      ctx.fillText('C', pC.x + 6, pC.y - 6);
      ctx.fillText('D', pD.x + 6, pD.y + 12);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'standing_wave',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '波動・固有振動',
    tag: '高物・波動',
    title: '定常波・弦／気柱の固有振動',
    subtitle: '逆向き進行波の合成と倍率 m による節・腹の並び',
    hint: '位相 ωt を動かすと節（動かず）と腹（最大振幅 2A）のコントラストが見えます',
    params: [
      { key: 'm', label: '倍振動 m', min: 1, max: 5, step: 1, def: 3, unit: '倍', color: 'vermilion' },
      { key: 'phase', label: '位相 ωt', min: 0, max: 6.28, step: 0.1, def: 0.6, unit: 'rad', color: 'cyan' },
      { key: 'open', label: '端条件(0両閉/1開)', min: 0, max: 1, step: 1, def: 0, unit: '', color: 'amber' }
    ],
    snaps: { m: [1, 2, 3, 4], phase: [0, 1.57, 3.14], open: [0, 1] },
    critical: function (p) {
      const m = Math.round(p.m);
      const isOpen = Math.round(p.open) === 1;
      if (!isOpen) return { text: '弦/開管 m=' + m + ' 倍振動：波長 λ = 2L/' + m + '（節 ' + (m + 1) + ' 個）', tone: 'cyan' };
      return { text: '閉管 (2m−1) 倍振動：波長 λ = 4L/' + (2 * m - 1) + '（奇数倍のみ共鳴）', tone: 'amber' };
    },
    equation: function (p, ak) {
      const m = Math.round(p.m);
      const isOpen = Math.round(p.open) === 1;
      return isOpen
        ? '閉管：L = ' + hl('m', 2 * m - 1, ak, 'amber') + '·(λ/4)　[ωt = ' + hl('phase', fmtNum(p.phase, 2), ak, 'cyan') + ']'
        : '弦/開管：L = ' + hl('m', m, ak, 'vermilion') + '·(λ/2)　[ωt = ' + hl('phase', fmtNum(p.phase, 2), ak, 'cyan') + ']';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.54);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-3.2, 3.2], [-2, 2], [-1, 1], ['x', 'y', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const m = Math.round(p.m);
      const isOpen = Math.round(p.open) === 1;
      const k = isOpen ? ((2 * m - 1) * Math.PI / 2) / 6 : (m * Math.PI) / 6;
      const L = 6;
      ctx.save();
      // Envelope ±cos(k(x+3)) or sin
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
      for (let sgn = -1; sgn <= 1; sgn += 2) {
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const x = -3 + (L * i) / 100;
          const amp = Math.sin(k * (x + 3));
          const pt = proj.project(x, sgn * 1.4 * amp, 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Instantaneous standing wave
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const x = -3 + (L * i) / 100;
        const y = 1.4 * Math.sin(k * (x + 3)) * Math.cos(p.phase);
        const pt = proj.project(x, y, 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Draw walls
      const wl = proj.project(-3, -1.6, 0), wlh = proj.project(-3, 1.6, 0);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(wl.x, wl.y); ctx.lineTo(wlh.x, wlh.y); ctx.stroke();
      if (!isOpen) {
        const wr = proj.project(3, -1.6, 0), wrh = proj.project(3, 1.6, 0);
        ctx.beginPath(); ctx.moveTo(wr.x, wr.y); ctx.lineTo(wrh.x, wrh.y); ctx.stroke();
      }
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'refraction_prism',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '波動・光学',
    tag: '高物・光学',
    title: '屈折の法則と全反射',
    subtitle: 'スネルの法則 n₁sinθ₁ = n₂sinθ₂ と臨界角での全反射遷移',
    hint: 'n₁ > n₂ にして入射角 θ₁ を大きくすると、臨界角 θ_c を超えた瞬間に全反射します',
    params: [
      { key: 'th1', label: '入射角 θ₁', min: 0, max: 85, step: 1, def: 38, unit: '°', color: 'vermilion' },
      { key: 'n1', label: '入射側 n₁', min: 1.0, max: 2.0, step: 0.05, def: 1.5, unit: '', color: 'cyan' },
      { key: 'n2', label: '透過側 n₂', min: 1.0, max: 2.0, step: 0.05, def: 1.0, unit: '', color: 'amber' }
    ],
    snaps: { th1: [0, 30, 42, 60], n1: [1.0, 1.33, 1.5], n2: [1.0, 1.33, 1.5] },
    critical: function (p) {
      const s2 = (p.n1 / p.n2) * Math.sin(p.th1 * Math.PI / 180);
      if (s2 >= 1.0) {
        const tc = Math.asin(p.n2 / p.n1) * 180 / Math.PI;
        return { text: '全反射発生！（臨界角 θ_c = ' + fmtNum(tc, 1) + '° を超過）', tone: 'vermilion' };
      }
      const th2 = Math.asin(s2) * 180 / Math.PI;
      return { text: '屈折透過：θ₂ = ' + fmtNum(th2, 1) + '°' + (p.n1 > p.n2 ? '（臨界角 ' + fmtNum(Math.asin(p.n2 / p.n1) * 180 / Math.PI, 1) + '°）' : ''), tone: 'cyan' };
    },
    equation: function (p, ak) {
      const s2 = (p.n1 / p.n2) * Math.sin(p.th1 * Math.PI / 180);
      const rhs = s2 >= 1 ? '全反射' : ('θ₂=' + fmtNum(Math.asin(s2) * 180 / Math.PI, 1) + '°');
      return hl('n1', fmtNum(p.n1, 2), ak, 'cyan') + 'sin(' + hl('th1', Math.round(p.th1) + '°', ak, 'vermilion') + ') = ' + hl('n2', fmtNum(p.n2, 2), ak, 'amber') + 'sinθ₂　→　' + rhs;
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.14;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-3, 3], [-2.5, 2.5], [-1, 1], ['x', 'y', 'z'], pal);

      ctx.save();
      // Lower medium fill (n1)
      const m1 = proj.project(-3, 0, 0), m2 = proj.project(3, 0, 0), m3 = proj.project(3, -2.5, 0), m4 = proj.project(-3, -2.5, 0);
      ctx.fillStyle = pal.cyanSoft;
      ctx.beginPath(); ctx.moveTo(m1.x, m1.y); ctx.lineTo(m2.x, m2.y); ctx.lineTo(m3.x, m3.y); ctx.lineTo(m4.x, m4.y); ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(m1.x, m1.y); ctx.lineTo(m2.x, m2.y); ctx.stroke();

      // Normal line
      const nTop = proj.project(0, 2.4, 0), nBot = proj.project(0, -2.4, 0);
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(nTop.x, nTop.y); ctx.lineTo(nBot.x, nBot.y); ctx.stroke();
      ctx.setLineDash([]);

      const rad1 = p.th1 * Math.PI / 180;
      const incStart = proj.project(-2.3 * Math.sin(rad1), -2.3 * Math.cos(rad1), 0);
      const hit = proj.project(0, 0, 0);
      S.drawArrow(ctx, incStart.x, incStart.y, hit.x, hit.y, pal.vermilion, 2.8, false);

      const s2 = (p.n1 / p.n2) * Math.sin(rad1);
      if (s2 >= 1.0) {
        const refEnd = proj.project(2.3 * Math.sin(rad1), -2.3 * Math.cos(rad1), 0);
        S.drawArrow(ctx, hit.x, hit.y, refEnd.x, refEnd.y, pal.vermilion, 2.8, false);
      } else {
        const rad2 = Math.asin(s2);
        const trEnd = proj.project(2.3 * Math.sin(rad2), 2.3 * Math.cos(rad2), 0);
        S.drawArrow(ctx, hit.x, hit.y, trEnd.x, trEnd.y, pal.amber, 2.8, false);
      }
      ctx.restore();
    }
  });


R.registerSim({
    id: 'thin_film',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '波動・光の干渉',
    tag: '高物・波動',
    title: '薄膜干渉とくさび形空気層',
    subtitle: '光路差 2nd cos r と固定端反射（位相 π ずれ）の明暗条件',
    hint: '膜厚 d・屈折率 n・波長 λ を動かし、反射光の強め合い／弱め合いを観察',
    tags: ['#薄膜干渉', '#光路差', '#固定端反射'],
    params: [
      { key: 'd', label: '膜厚 d', min: 100, max: 600, step: 10, def: 220, unit: 'nm', color: 'vermilion' },
      { key: 'n', label: '膜の屈折率 n', min: 1.10, max: 2.00, step: 0.05, def: 1.35, unit: '', color: 'cyan' },
      { key: 'lam', label: '波長 λ', min: 400, max: 700, step: 10, def: 560, unit: 'nm', color: 'amber' }
    ],
    snaps: { d: [210, 310, 520], n: [1.35, 1.50], lam: [520, 560] },
    equation: function (p, ak) {
      const opd = 2 * p.n * p.d;
      return '2nd = 2×' + hl('n', fmtNum(p.n, 2), ak, 'cyan') + '×' + hl('d', String(Math.round(p.d)), ak, 'vermilion') + ' = ' + fmtNum(opd, 0) + ' nm　[λ=' + hl('lam', String(Math.round(p.lam)), ak, 'amber') + ' nm]';
    },
    critical: function (p) {
      const opd = 2 * p.n * p.d;
      const ratio = opd / p.lam;
      const frac = ratio - Math.floor(ratio);
      const inten = Math.pow(Math.sin(Math.PI * ratio), 2);
      if (Math.abs(frac - 0.5) < 0.08) {
        return { text: '強め合い（明線）：2nd/λ = ' + fmtNum(ratio, 2) + ' ≈ m + 1/2（強度 ' + fmtNum(inten * 100, 0) + '%）', tone: 'vermilion' };
      }
      if (frac < 0.08 || frac > 0.92) {
        return { text: '弱め合い（暗線）：2nd/λ = ' + fmtNum(ratio, 2) + ' ≈ m（強度 ' + fmtNum(inten * 100, 0) + '%）', tone: 'cyan' };
      }
      return { text: '中間干渉：2nd/λ = ' + fmtNum(ratio, 2) + '（反射強度 ' + fmtNum(inten * 100, 0) + '%）', tone: 'amber' };
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const proj = S.makeProjector(W, H, Math.min(W, H) / 8.0, 0.14, 0.58);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 6.2], [-2, 2.8], [-1.5, 1.5], ['x', 'y', 'I'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const thick = 0.4 + (p.d / 600) * 1.1;
      const opd = 2 * p.n * p.d;
      const ratio = opd / p.lam;
      const inten = Math.pow(Math.sin(Math.PI * ratio), 2);

      ctx.save();
      const f1 = proj.project(0, 0, 0), f2 = proj.project(5.1, 0, 0);
      const f3 = proj.project(5.1, -thick, 0), f4 = proj.project(0, -thick, 0);
      ctx.fillStyle = pal.cyanSoft;
      ctx.beginPath(); ctx.moveTo(f1.x, f1.y); ctx.lineTo(f2.x, f2.y); ctx.lineTo(f3.x, f3.y); ctx.lineTo(f4.x, f4.y); ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.8; ctx.stroke();

      const pSrc = proj.project(0.7, 2.1, 0);
      const pTop = proj.project(2.0, 0, 0);
      const pRef1 = proj.project(3.3, 2.1, 0);
      const pBot = proj.project(2.65, -thick, 0);
      const pOut = proj.project(3.3, 0, 0);
      const pRef2 = proj.project(4.6, 2.1, 0);

      ctx.strokeStyle = pal.amber; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(pSrc.x, pSrc.y); ctx.lineTo(pTop.x, pTop.y); ctx.stroke();
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(pTop.x, pTop.y); ctx.lineTo(pRef1.x, pRef1.y); ctx.stroke();
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(pTop.x, pTop.y); ctx.lineTo(pBot.x, pBot.y); ctx.lineTo(pOut.x, pOut.y); ctx.lineTo(pRef2.x, pRef2.y); ctx.stroke();

      ctx.fillStyle = pal.vermilion; ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('固定端(位相π)', Math.max(12, pTop.x - 24), pTop.y - 8);
      ctx.fillStyle = pal.cyan;
      ctx.fillText('自由端(0)', Math.max(12, pBot.x - 20), pBot.y + 14);

      const barX = 5.3;
      for (let i = 0; i < 18; i++) {
        const dLocal = 100 + (500 * i) / 18;
        const itLocal = Math.pow(Math.sin(Math.PI * (2 * p.n * dLocal) / p.lam), 2);
        const y0 = -1.6 + i * 0.21;
        const q1 = proj.project(barX, y0, 0), q2 = proj.project(barX + 0.65, y0, 0);
        const q3 = proj.project(barX + 0.65, y0 + 0.21, 0), q4 = proj.project(barX, y0 + 0.21, 0);
        ctx.fillStyle = 'rgba(214,69,39,' + (0.12 + 0.85 * itLocal).toFixed(2) + ')';
        ctx.beginPath(); ctx.moveTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y); ctx.lineTo(q3.x, q3.y); ctx.lineTo(q4.x, q4.y); ctx.closePath();
        ctx.fill();
      }

      const piDot = proj.project(4.0, 1.4, is3D ? inten * 1.4 : 0);
      ctx.fillStyle = inten > 0.5 ? pal.vermilion : pal.cyan;
      ctx.beginPath(); ctx.arc(piDot.x, piDot.y, 4 + 5 * inten, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });

  /* =========================================================
     9. 縦波と横波の変換（密・疎の正体）
     ========================================================= */
  R.registerSim({
    id: 'wave_long_trans',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '物理基礎・波動',
    tag: '高物・波動',
    title: '縦波と横波の変換（密・疎の正体）',
    subtitle: '粒子列の左右変位を反時計回りに 90° 倒した横波表示で密・疎を一発可視化',
    hint: '上の粒子列の「密」が、下の横波グラフの「右下がりゼロ点」と真下に一致する',
    tags: ['#縦波', '#密と疎', '#横波表示'],
    view3d: false,
    params: [
      { key: 'phase', label: '時刻位相 t/T', min: 0.0, max: 1.0, step: 0.05, def: 0.0, unit: '', color: 'vermilion' },
      { key: 'amp', label: '振幅 A', min: 0.2, max: 0.9, step: 0.1, def: 0.6, unit: '', color: 'cyan' },
      { key: 'k', label: '波数(波長個数)', min: 1.0, max: 3.0, step: 0.5, def: 1.5, unit: '', color: 'amber' }
    ],
    snaps: { phase: [0.0, 0.25, 0.5], amp: [0.4, 0.6, 0.8], k: [1.0, 1.5, 2.0] },
    equation: function (p, ak) {
      return 't/T=' + hl('phase', fmtNum(p.phase, 2), ak, 'vermilion') + '　A=' + hl('amp', fmtNum(p.amp, 1), ak, 'cyan') + ' ｜ 密: 右下がりy=0 ・ 疎: 右上がりy=0';
    },
    critical: function (p) {
      return '右下がりゼロ点＝密（朱）｜ 右上がりゼロ点＝疎（シアン）';
    },
    draw: function (ctx, W, H, p, pal) {
      ctx.save();
      const padL = 34, padR = 24, plotW = W - padL - padR;
      const topY = H * 0.28, botY = H * 0.72, ampPx = Math.min(46, H * 0.18) * (p.amp / 0.9);
      const N = 36;

      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.inkMuted;
      ctx.fillText('① 縦波（実際の媒質粒子：左右に振動）', padL, 20);
      ctx.fillText('② 横波表示 y(x)（右向き変位 → 上向き +y へ90°変換）', padL, H * 0.50);

      ctx.strokeStyle = pal.grid; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, botY); ctx.lineTo(padL + plotW, botY); ctx.stroke();

      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const th = 2 * Math.PI * (p.k * u - p.phase);
        const disp = Math.sin(th);
        const slope = Math.cos(th);
        const x0 = padL + u * plotW;
        const x1 = x0 + disp * (plotW / (N * 1.15)) * p.amp * 1.45;

        if (Math.abs(disp) < 0.14) {
          const isDense = slope < 0;
          ctx.strokeStyle = isDense ? 'rgba(214,69,39,0.45)' : 'rgba(11,122,158,0.45)';
          ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(x0, topY - 22); ctx.lineTo(x0, botY + ampPx + 8); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = isDense ? pal.vermilion : pal.cyan;
          ctx.font = '700 11px "Noto Sans JP", sans-serif';
          ctx.fillText(isDense ? '密' : '疎', x0 - 6, topY - 26);
        }

        ctx.fillStyle = slope < -0.45 ? pal.vermilion : (slope > 0.45 ? pal.cyan : pal.ink);
        ctx.beginPath(); ctx.arc(x1, topY, 3.8, 0, Math.PI * 2); ctx.fill();
        if (Math.abs(x1 - x0) > 2) {
          ctx.strokeStyle = disp > 0 ? pal.amber : pal.inkMuted;
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(x0, topY + 12); ctx.lineTo(x1, topY + 12); ctx.stroke();
        }
      }

      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const th = 2 * Math.PI * (p.k * u - p.phase);
        const x = padL + u * plotW, y = botY - Math.sin(th) * ampPx;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.amber;
      ctx.fillText('山 = 右へ最大変位 (密ではない!)', padL, H - 10);
      ctx.restore();
    }
  });

  /* =========================================================
     10. 弦 vs 開管 vs 閉管の気柱共鳴（3種一発比較）
     ========================================================= */
  R.registerSim({
    id: 'pipe_string_res',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '物理基礎・波動',
    tag: '高物・波動',
    title: '弦 vs 開管 vs 閉管の気柱共鳴（3種一発比較）',
    subtitle: '同じ長さ L・モード m で3種の腹・節と倍音列（全整数倍 vs 奇数倍のみ）を並列比較',
    hint: 'モード m を 1→2→3 と上げると、閉管だけが奇数倍音（1, 3, 5…倍）で飛ぶことが一目瞭然',
    tags: ['#気柱共鳴', '#開管と閉管', '#倍音'],
    view3d: false,
    params: [
      { key: 'm', label: '振動モード m', min: 1, max: 5, step: 1, def: 1, unit: '', color: 'vermilion' },
      { key: 'L', label: '長さ L', min: 0.5, max: 2.0, step: 0.1, def: 1.0, unit: 'm', color: 'cyan' },
      { key: 'v', label: '波の速さ v', min: 100, max: 400, step: 20, def: 340, unit: 'm/s', color: 'amber' }
    ],
    snaps: { m: [1, 2, 3], L: [0.5, 1.0, 1.7], v: [340] },
    equation: function (p, ak) {
      const m = Math.round(p.m);
      const fStr = m * p.v / (2 * p.L), fCls = (2 * m - 1) * p.v / (4 * p.L);
      return 'm=' + hl('m', String(m), ak, 'vermilion') + '｜弦・開管 ' + fmtNum(fStr, 0) + 'Hz(×' + m + ') ｜ 閉管 ' + fmtNum(fCls, 0) + 'Hz(×' + (2 * m - 1) + ' 奇数倍)';
    },
    critical: function (p) {
      const m = Math.round(p.m);
      if (m === 1) return '基本振動：閉管は開管のちょうど半分（1オクターブ低い）';
      return '閉管は m=' + m + ' で ' + (2 * m - 1) + ' 倍音（偶数倍音は存在しない）';
    },
    draw: function (ctx, W, H, p, pal) {
      ctx.save();
      const m = Math.round(p.m);
      const padL = 82, padR = 24, lenPx = Math.max(100, W - padL - padR);
      const lanes = [
        { name: '弦 (両端節)', kind: 'string', col: pal.vermilion, cy: H * 0.22, f: m * p.v / (2 * p.L), lam: (2 * p.L / m), mult: m + '倍音' },
        { name: '開管 (両端腹)', kind: 'open', col: pal.cyan, cy: H * 0.52, f: m * p.v / (2 * p.L), lam: (2 * p.L / m), mult: m + '倍音' },
        { name: '閉管 (節-腹)', kind: 'closed', col: pal.amber, cy: H * 0.82, f: (2 * m - 1) * p.v / (4 * p.L), lam: (4 * p.L / (2 * m - 1)), mult: (2 * m - 1) + '倍音(奇)' }
      ];
      const amp = Math.min(26, H * 0.10);

      lanes.forEach(function (ln) {
        if (ln.kind === 'string') {
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(padL, ln.cy - amp - 4); ctx.lineTo(padL, ln.cy + amp + 4);
          ctx.moveTo(padL + lenPx, ln.cy - amp - 4); ctx.lineTo(padL + lenPx, ln.cy + amp + 4);
          ctx.stroke();
        } else {
          ctx.strokeStyle = pal.inkMuted; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(padL, ln.cy - amp - 4); ctx.lineTo(padL + lenPx, ln.cy - amp - 4);
          ctx.moveTo(padL, ln.cy + amp + 4); ctx.lineTo(padL + lenPx, ln.cy + amp + 4);
          if (ln.kind === 'closed') {
            ctx.moveTo(padL, ln.cy - amp - 4); ctx.lineTo(padL, ln.cy + amp + 4);
          }
          ctx.stroke();
        }

        for (let sgn = -1; sgn <= 1; sgn += 2) {
          ctx.strokeStyle = ln.col;
          ctx.lineWidth = sgn === 1 ? 2.2 : 1.4;
          if (sgn === -1) ctx.setLineDash([4, 3]);
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const u = i / 100;
            let val = 0;
            if (ln.kind === 'string') val = Math.sin(m * Math.PI * u);
            else if (ln.kind === 'open') val = Math.cos(m * Math.PI * u);
            else val = Math.sin((2 * m - 1) * 0.5 * Math.PI * u);
            const x = padL + u * lenPx, y = ln.cy - sgn * val * amp;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }

        ctx.font = '700 10px "Noto Sans JP", sans-serif'; ctx.fillStyle = ln.col;
        ctx.fillText(ln.name, 8, ln.cy - 2);
        ctx.font = '600 9.5px "JetBrains Mono", monospace'; ctx.fillStyle = pal.inkMuted;
        ctx.fillText(ln.f.toFixed(0) + 'Hz / ' + ln.mult, 8, ln.cy + 13);
        ctx.fillText('λ=' + ln.lam.toFixed(2) + 'm', padL + 4, ln.cy - amp - 8);
      });
      ctx.restore();
    }
  });

})(window);
