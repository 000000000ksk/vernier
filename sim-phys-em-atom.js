(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  R.registerSim({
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
  });

  R.registerSim({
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
  });


  R.registerSim({
    id: 'coulomb_field',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・静電場',
    tag: '高物・電磁',
    title: '電場・電気力線と等電位面（3D）',
    subtitle: '2点電荷の合成電位 V(x,y) の等高線と 3D ポテンシャル地形',
    hint: '3D 視点へ切り替えると正電荷が「山」、負電荷が「谷」の電位地形として直感的に見えます',
    params: [
      { key: 'q2', label: '右電荷 q₂', min: -2.0, max: 2.0, step: 0.2, def: -1.0, unit: 'μC', color: 'cyan' },
      { key: 'd', label: '電荷間隔 2d', min: 1.2, max: 4.0, step: 0.2, def: 2.4, unit: 'm', color: 'amber' },
      { key: 'q1', label: '左電荷 q₁', min: 0.4, max: 2.0, step: 0.2, def: 1.0, unit: 'μC', color: 'vermilion' }
    ],
    snaps: { q2: [-1.0, 0.0, 1.0], q1: [1.0, 2.0] },
    critical: function (p) {
      if (Math.abs(p.q1 + p.q2) < 0.05) return { text: '電気双極子（q₁ = −q₂）：中点 x = 0 が V = 0 の等電位面', tone: 'cyan' };
      if (p.q2 > 0) return { text: '同符号電荷：中央に電場 E = 0 の鞍点（山と山の間の谷）が出現', tone: 'amber' };
      return { text: '異符号電荷：電気力線が正電荷から負電荷へ直交貫通', tone: 'vermilion' };
    },
    equation: function (p, ak) {
      return 'V = k(' + hl('q1', fmtNum(p.q1, 1), ak, 'vermilion') + '/r₁ + ' + hl('q2', fmtNum(p.q2, 1), ak, 'cyan') + '/r₂)　[間隔 ' + hl('d', fmtNum(p.d, 1), ak, 'amber') + 'm]';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.13;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.54);
      const is3D = S.cam.mode === '3d';
      const x1 = -p.d / 2, x2 = p.d / 2;

      function pot(x, y) {
        const r1 = Math.max(0.28, Math.hypot(x - x1, y));
        const r2 = Math.max(0.28, Math.hypot(x - x2, y));
        return Math.max(-2.6, Math.min(2.6, p.q1 / r1 + p.q2 / r2));
      }

      ctx.save();
      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3, 3], [-2.5, 2.5], [-2, 2], ['x', 'V', 'y'], pal);
        // 3D wireframe potential surface
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.0; ctx.globalAlpha = 0.72;
        for (let yi = -2.2; yi <= 2.21; yi += 0.44) {
          ctx.beginPath();
          for (let xi = -2.8; xi <= 2.81; xi += 0.28) {
            const pt = proj.project(xi, pot(xi, yi) * 0.85, yi);
            if (xi <= -2.79) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);
        // 2D E-field vector grid
        for (let xi = -2.6; xi <= 2.61; xi += 0.65) {
          for (let yi = -1.95; yi <= 1.96; yi += 0.65) {
            const r1s = Math.pow(xi - x1, 2) + yi * yi + 0.08;
            const r2s = Math.pow(xi - x2, 2) + yi * yi + 0.08;
            const ex = p.q1 * (xi - x1) / Math.pow(r1s, 1.5) + p.q2 * (xi - x2) / Math.pow(r2s, 1.5);
            const ey = p.q1 * yi / Math.pow(r1s, 1.5) + p.q2 * yi / Math.pow(r2s, 1.5);
            const em = Math.hypot(ex, ey);
            if (em < 0.05) continue;
            const len = Math.min(0.42, 0.14 + Math.log(1 + em) * 0.14);
            const pA = proj.project(xi, yi, 0);
            const pB = proj.project(xi + (ex / em) * len, yi + (ey / em) * len, 0);
            S.drawArrow(ctx, pA.x, pA.y, pB.x, pB.y, pal.cyan, 1.3, false);
          }
        }
      }

      // Charges
      const c1 = proj.project(x1, is3D ? pot(x1, 0) * 0.85 : 0, 0);
      const c2 = proj.project(x2, is3D ? pot(x2, 0) * 0.85 : 0, 0);
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(c1.x, c1.y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = p.q2 >= 0 ? pal.vermilion : pal.cyan; ctx.beginPath(); ctx.arc(c2.x, c2.y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText('+', c1.x - 4, c1.y + 4);
      ctx.fillText(p.q2 >= 0 ? '+' : '−', c2.x - 4, c2.y + 4);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'capacitor_dc',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・コンデンサー',
    tag: '高物・電磁',
    title: 'コンデンサーと RC 過渡現象',
    subtitle: '時定数 τ = RC による充電曲線 V_C(t) と電流 I(t) の指数減衰',
    hint: 't = τ で充電電圧が最終値の 63.2% に達します（R や C を変えると応答速度が伸縮）',
    params: [
      { key: 'R', label: '抵抗 R', min: 1, max: 10, step: 0.5, def: 4.0, unit: 'kΩ', color: 'vermilion' },
      { key: 'C', label: '静電容量 C', min: 1, max: 10, step: 0.5, def: 3.0, unit: 'μF', color: 'cyan' },
      { key: 't', label: '注目時刻 t', min: 0, max: 40, step: 1, def: 12, unit: 'ms', color: 'amber' }
    ],
    snaps: { R: [2, 4, 8], C: [2, 5, 10] },
    critical: function (p) {
      const tau = p.R * p.C; // ms
      const ratio = 1 - Math.exp(-p.t / tau);
      if (Math.abs(p.t - tau) < 1.0) return { text: 't ≈ τ = ' + fmtNum(tau, 1) + 'ms：充電率 63.2%（1 − e⁻¹）', tone: 'vermilion' };
      return { text: '時定数 τ = RC = ' + fmtNum(tau, 1) + 'ms　現在充電率 ' + fmtNum(ratio * 100, 1) + '%', tone: 'cyan' };
    },
    equation: function (p, ak) {
      const tau = p.R * p.C;
      const ratio = 1 - Math.exp(-p.t / tau);
      return 'V_C(t) = E(1 − e^(−t/' + hl('R', fmtNum(tau, 1), ak, 'vermilion') + ')) = ' + fmtNum(ratio * 100, 1) + '% E　[τ=' + hl('C', fmtNum(tau, 1), ak, 'cyan') + 'ms]';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.14;
      const proj = S.makeProjector(W, H, baseScale, 0.18, 0.72);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 4.5], [0, 2.5], [0, 1], ['t', 'V/I', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const tau = p.R * p.C;
      const tScale = 40 / 4.2;
      ctx.save();
      // Asymptote V = E
      const a1 = proj.project(0, 2.2, 0), a2 = proj.project(4.2, 2.2, 0);
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
      ctx.setLineDash([]);

      // Charge voltage V_C(t)
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const tm = (40 * i) / 100;
        const y = 2.2 * (1 - Math.exp(-tm / tau));
        const pt = proj.project(tm / tScale, y, 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Current I(t) decaying
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.0;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const tm = (40 * i) / 100;
        const y = 2.2 * Math.exp(-tm / tau);
        const pt = proj.project(tm / tScale, y, 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Tau marker (63.2%)
      if (tau <= 40) {
        const tx = tau / tScale;
        const tp = proj.project(tx, 2.2 * 0.632, 0);
        const tb = proj.project(tx, 0, 0);
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(tb.x, tb.y); ctx.lineTo(tp.x, tp.y); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(tp.x, tp.y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('τ (' + fmtNum(tau, 1) + 'ms, 63%)', tp.x + 6, tp.y + 12);
      }

      // Active time t dot
      const curY = 2.2 * (1 - Math.exp(-p.t / tau));
      const cp = proj.project(p.t / tScale, curY, 0);
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(cp.x, cp.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'faraday_emi',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・電磁誘導',
    tag: '高物・電磁',
    title: '電磁誘導・導体棒レールと終端速度',
    subtitle: '誘導起電力 V = vBl・電磁力 F = B²l²v/R と終端速度のつり合い',
    hint: '磁束密度 B を強くすると制動力が急増し、終端速度が 1/B² で劇的に下がります',
    params: [
      { key: 'B', label: '磁束密度 B', min: 0.4, max: 2.5, step: 0.1, def: 1.2, unit: 'T', color: 'cyan' },
      { key: 'v', label: '導体棒速度 v', min: 0.0, max: 8.0, step: 0.2, def: 3.0, unit: 'm/s', color: 'vermilion' },
      { key: 'R', label: '回路抵抗 R', min: 0.5, max: 4.0, step: 0.1, def: 1.5, unit: 'Ω', color: 'amber' }
    ],
    snaps: { B: [1.0, 2.0], R: [1.0, 2.0] },
    critical: function (p) {
      const Fext = 4.0, l = 1.0;
      const emf = p.v * p.B * l;
      const I = emf / p.R;
      const Fmag = I * p.B * l;
      const vt = (Fext * p.R) / (p.B * p.B * l * l);
      if (Math.abs(Fmag - Fext) < 0.25) return { text: '終端速度到達！v_t = FR/(B²l²) = ' + fmtNum(vt, 2) + ' m/s（F = IBl つり合い）', tone: 'vermilion' };
      return { text: '起電力 V = ' + fmtNum(emf, 2) + 'V, I = ' + fmtNum(I, 2) + 'A（終端速度 ' + fmtNum(vt, 2) + ' m/s）', tone: 'cyan' };
    },
    equation: function (p, ak) {
      const emf = p.v * p.B;
      const I = emf / p.R;
      return 'V = vBl = ' + hl('v', fmtNum(p.v, 1), ak, 'vermilion') + '·' + hl('B', fmtNum(p.B, 1), ak, 'cyan') + ' = ' + fmtNum(emf, 2) + 'V　I = ' + fmtNum(I, 2) + 'A';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.135;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [-3, 3], [-2, 2], [-1, 1], ['x', 'y', 'B'], pal);

      const Fext = 4.0;
      const I = (p.v * p.B) / p.R;
      const Fmag = I * p.B;
      ctx.save();
      // U-shaped rails
      const r1 = proj.project(-2.6, 1.0, 0), r2 = proj.project(2.6, 1.0, 0);
      const r3 = proj.project(-2.6, -1.0, 0), r4 = proj.project(2.6, -1.0, 0);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(r2.x, r2.y); ctx.lineTo(r1.x, r1.y); ctx.lineTo(r3.x, r3.y); ctx.lineTo(r4.x, r4.y);
      ctx.stroke();

      // Uniform B field crosses
      ctx.strokeStyle = pal.cyan; ctx.globalAlpha = Math.min(0.85, 0.25 + p.B * 0.25); ctx.lineWidth = 1.4;
      for (let xi = -2.0; xi <= 2.2; xi += 0.8) {
        for (let yi = -0.6; yi <= 0.7; yi += 0.6) {
          const pt = proj.project(xi, yi, 0);
          ctx.beginPath(); ctx.moveTo(pt.x - 4, pt.y - 4); ctx.lineTo(pt.x + 4, pt.y + 4); ctx.moveTo(pt.x + 4, pt.y - 4); ctx.lineTo(pt.x - 4, pt.y + 4); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // Moving rod
      const rodX = -1.2 + Math.min(2.8, p.v * 0.35);
      const bTop = proj.project(rodX, 1.2, 0), bBot = proj.project(rodX, -1.2, 0);
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.moveTo(bTop.x, bTop.y); ctx.lineTo(bBot.x, bBot.y); ctx.stroke();

      // Forces on rod
      const mid = proj.project(rodX, 0, 0);
      const fExtEnd = proj.project(rodX + Fext * 0.28, 0, 0);
      const fMagEnd = proj.project(rodX - Math.min(2.2, Fmag * 0.28), 0, 0);
      S.drawArrow(ctx, mid.x, mid.y, fExtEnd.x, fExtEnd.y, pal.vermilion, 2.6, false);
      if (Fmag > 0.1) S.drawArrow(ctx, mid.x, mid.y, fMagEnd.x, fMagEnd.y, pal.cyan, 2.6, false);

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.vermilion; ctx.fillText('F_ext', fExtEnd.x + 5, fExtEnd.y - 6);
      ctx.fillStyle = pal.cyan; ctx.fillText('F_mag=' + fmtNum(Fmag, 2) + 'N', fMagEnd.x - 68, fMagEnd.y - 6);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'photoelectric_bohr',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '原子・光電効果',
    tag: '高物・原子',
    title: '光電効果と限界振動数 ν₀',
    subtitle: '最大運動エネルギー K_max = hν − W の直線関係と仕事関数',
    hint: '振動数 ν が限界振動数 ν₀ を超えない限り、どれだけ強い光を当てても電子は飛び出しません',
    params: [
      { key: 'nu', label: '光の振動数 ν', min: 2.0, max: 12.0, step: 0.2, def: 7.5, unit: '×10¹⁴Hz', color: 'vermilion' },
      { key: 'W', label: '仕事関数 W', min: 1.5, max: 4.5, step: 0.1, def: 2.3, unit: 'eV', color: 'cyan' },
      { key: 'I', label: '光の強さ I', min: 0.5, max: 3.0, step: 0.25, def: 1.5, unit: '', color: 'amber' }
    ],
    snaps: { W: [2.1, 2.3, 4.3], nu: [5.5, 8.0, 10.0] },
    critical: function (p) {
      // h = 4.136 eV * 10^-15 s -> h * (nu * 1e14) = 0.4136 * nu eV
      const E = 0.4136 * p.nu;
      const nu0 = p.W / 0.4136;
      const K = E - p.W;
      if (K <= 0) return { text: '放出なし！ν = ' + fmtNum(p.nu, 1) + ' ≤ 限界振動数 ν₀ = ' + fmtNum(nu0, 2) + ' (×10¹⁴Hz)', tone: 'amber' };
      return { text: '光電子放出！K_max = ' + fmtNum(K, 2) + ' eV（阻止電圧 V₀ = ' + fmtNum(K, 2) + ' V）', tone: 'vermilion' };
    },
    equation: function (p, ak) {
      const K = Math.max(0, 0.4136 * p.nu - p.W);
      return 'K_max = h' + hl('nu', fmtNum(p.nu, 1), ak, 'vermilion') + ' − ' + hl('W', fmtNum(p.W, 1), ak, 'cyan') + ' = ' + fmtNum(K, 2) + ' eV';
    },
    draw: function (ctx, W, H, p, pal) {
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.22, 0.68);
      const is3D = S.cam.mode === '3d';
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 5], [-2, 3], [0, 2], ['ν', 'K_max', 'I'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const xScale = 12 / 4.2;
      const nu0 = p.W / 0.4136;
      ctx.save();
      // K_max = h*nu - W linear line (dashed below 0, solid above 0)
      const pStart = proj.project(0, -p.W * 0.55, 0);
      const pZero = proj.project(nu0 / xScale, 0, 0);
      const pEnd = proj.project(12 / xScale, (0.4136 * 12 - p.W) * 0.55, 0);

      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(pStart.x, pStart.y); ctx.lineTo(pZero.x, pZero.y); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(pZero.x, pZero.y); ctx.lineTo(pEnd.x, pEnd.y); ctx.stroke();

      // Active photon point
      const Kraw = 0.4136 * p.nu - p.W;
      const Kp = Math.max(0, Kraw);
      const curPt = proj.project(p.nu / xScale, Kp * 0.55, 0);
      ctx.fillStyle = Kraw > 0 ? pal.vermilion : pal.amber;
      ctx.beginPath(); ctx.arc(curPt.x, curPt.y, 5.5 + p.I * 1.4, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(pZero.x, pZero.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.inkSoft;
      ctx.fillText('ν₀=' + fmtNum(nu0, 2), pZero.x - 18, pZero.y + 18);
      ctx.fillText('−W', pStart.x - 24, pStart.y + 4);
      ctx.restore();
    }
  });


  R.registerSim({
    id: 'cap_switch',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・コンデンサー',
    tag: '高物・電磁気',
    title: 'コンデンサーのスイッチ切替（電荷保存と熱）',
    subtitle: '孤立導体の電荷保存 Q₁+Q₂=Q₀ と必ず発生するジュール熱',
    tags: ['#スイッチ切替', '#電荷保存', '#ジュール熱'],
    hint: 'sw を 0（充電）→ 1（切替接続）へ動かすと、電荷は保存するのに静電エネルギーが減って熱へ変わる収支が見えます',
    params: [
      { key: 'c1', label: '容量 C₁', min: 1, max: 6, step: 0.5, def: 2, unit: 'μF', color: 'vermilion' },
      { key: 'c2', label: '容量 C₂', min: 1, max: 6, step: 0.5, def: 4, unit: 'μF', color: 'cyan' },
      { key: 'sw', label: 'スイッチ (0充電/1切替)', min: 0, max: 1, step: 1, def: 1, unit: '', color: 'amber' }
    ],
    snaps: { c1: [1, 2, 4], c2: [1, 2, 4], sw: [0, 1] },
    critical: function (p) {
      const V0 = 10, Q0 = p.c1 * V0, U0 = 0.5 * p.c1 * V0 * V0;
      if (Math.round(p.sw) === 0) return { text: '充電状態：Q₀=' + fmtNum(Q0, 1) + 'μC, U₀=' + fmtNum(U0, 1) + 'μJ (V=' + V0 + 'V)', tone: 'vermilion' };
      const Vf = (p.c1 / (p.c1 + p.c2)) * V0;
      const Uf = 0.5 * (p.c1 + p.c2) * Vf * Vf;
      const Qj = U0 - Uf;
      return { text: '切替後 V_f=' + fmtNum(Vf, 2) + 'V / 残存 U_f=' + fmtNum(Uf, 1) + 'μJ / 発熱 Q_J=' + fmtNum(Qj, 1) + 'μJ', tone: 'amber' };
    },
    equation: function (p, ak) {
      return 'V_f = ' + hl('c1', fmtNum(p.c1, 1), ak, 'vermilion') + '/(C₁+' + hl('c2', fmtNum(p.c2, 1), ak, 'cyan') + ')·V₀　,　Q_J = U₀ − U_f';
    },
    draw: function (ctx, W, H, p, pal) {
      const V0 = 10, Q0 = p.c1 * V0, U0 = 0.5 * p.c1 * V0 * V0;
      const switched = Math.round(p.sw) === 1;
      const Vf = switched ? (p.c1 / (p.c1 + p.c2)) * V0 : V0;
      const Q1 = p.c1 * Vf, Q2 = switched ? p.c2 * Vf : 0;
      const Uf = switched ? 0.5 * (p.c1 + p.c2) * Vf * Vf : U0;
      const Qj = U0 - Uf;

      ctx.save();
      const topY = H * 0.22, botY = H * 0.58;
      const xBat = W * 0.16, xC1 = W * 0.50, xC2 = W * 0.80;

      // Wires
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xBat, botY); ctx.lineTo(xC2, botY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xBat, topY); ctx.lineTo(xBat, botY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xC1, topY); ctx.lineTo(xC1, botY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xC2, topY); ctx.lineTo(xC2, botY); ctx.stroke();

      // Switch line at top
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 3;
      if (!switched) {
        ctx.beginPath(); ctx.moveTo(xBat, topY); ctx.lineTo(xC1, topY); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(xC1, topY); ctx.lineTo(xC2, topY); ctx.stroke();
      }

      // Draw C1 and C2 plates
      const drawCap = function (x, label, Q, col) {
        const cy = (topY + botY) * 0.5;
        ctx.fillStyle = pal.bg; ctx.fillRect(x - 18, cy - 10, 36, 20);
        ctx.strokeStyle = col; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x - 18, cy - 8); ctx.lineTo(x + 18, cy - 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - 18, cy + 8); ctx.lineTo(x + 18, cy + 8); ctx.stroke();
        ctx.fillStyle = col; ctx.font = '700 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(label, x, cy - 16);
        ctx.fillText('Q=' + fmtNum(Q, 1) + 'μC', x, cy + 24);
      };
      drawCap(xC1, 'C₁=' + fmtNum(p.c1, 1), Q1, pal.vermilion);
      drawCap(xC2, 'C₂=' + fmtNum(p.c2, 1), Q2, pal.cyan);

      // Battery label
      ctx.fillStyle = pal.ink; ctx.font = '700 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('V₀=10V', xBat, topY - 10);
      ctx.fillStyle = pal.amber;
      ctx.fillText(switched ? 'S2 接続（孤立系）' : 'S1 接続（充電）', W * 0.5, topY - 14);

      // Energy conservation & Joule heat bar
      const barX = 24, barY = H * 0.78, barW = W - 48;
      ctx.fillStyle = pal.cyan;
      ctx.fillRect(barX, barY, barW * (Uf / U0), 18);
      ctx.fillStyle = pal.vermilion;
      ctx.fillRect(barX + barW * (Uf / U0), barY, barW * (Qj / U0), 18);
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1; ctx.strokeRect(barX, barY, barW, 18);

      ctx.textAlign = 'left'; ctx.fillStyle = pal.ink;
      ctx.fillText('残存 U_f = ' + fmtNum((Uf / U0) * 100, 1) + '%　/　ジュール熱 Q_J = ' + fmtNum((Qj / U0) * 100, 1) + '%', barX, barY - 8);
      ctx.restore();
    }
  });


R.registerSim({
    id: 'nonlinear_iv',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・直流回路',
    tag: '高物・電磁',
    title: '非線形抵抗（電球）と負荷直線',
    subtitle: 'I-V 特性曲線と I = (E − V)/R の交点（動作点）',
    hint: '電源電圧 E と直列抵抗 R を動かし、負荷直線との交点と消費電力 P = IV を測定',
    tags: ['#非線形抵抗', '#負荷直線', '#I-V曲線'],
    params: [
      { key: 'E', label: '電源電圧 E', min: 2.0, max: 12.0, step: 0.5, def: 8.0, unit: 'V', color: 'vermilion' },
      { key: 'R', label: '直列抵抗 R', min: 5, max: 40, step: 1, def: 15, unit: 'Ω', color: 'cyan' },
      { key: 'nBulb', label: '並列電球数', min: 1, max: 2, step: 1, def: 1, unit: '個', color: 'amber' }
    ],
    snaps: { E: [6, 8, 11], R: [10, 15, 25], nBulb: [1, 2] },
    equation: function (p, ak) {
      return 'I = (' + hl('E', fmtNum(p.E, 1), ak, 'vermilion') + ' − V) / ' + hl('R', String(Math.round(p.R)), ak, 'cyan') + '　[並列 ' + hl('nBulb', String(Math.round(p.nBulb)), ak, 'amber') + '個]';
    },
    critical: function (p) {
      const bulbI = function (v) { return p.nBulb * (0.22 * Math.sqrt(Math.max(0, v)) + 0.012 * v); };
      let lo = 0, hi = p.E;
      for (let k = 0; k < 30; k++) {
        const mid = 0.5 * (lo + hi);
        if (bulbI(mid) < (p.E - mid) / p.R) lo = mid; else hi = mid;
      }
      const Vop = 0.5 * (lo + hi), Iop = bulbI(Vop);
      return { text: '動作点：V = ' + fmtNum(Vop, 2) + ' V, I = ' + fmtNum(Iop, 2) + ' A（消費電力 P = ' + fmtNum(Vop * Iop, 2) + ' W）', tone: 'cyan' };
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      // Scale: x = V (0..12), y = 10*I (0..8.5)
      const proj = S.makeProjector(W, H, Math.min(W, H) / 13.5, 0.14, 0.84);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 12], [0, 8.5], [0, 3], ['V(V)', '10I(A)', 'P'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const bulbI = function (v) { return p.nBulb * (0.22 * Math.sqrt(Math.max(0, v)) + 0.012 * v); };
      let lo = 0, hi = p.E;
      for (let k = 0; k < 30; k++) {
        const mid = 0.5 * (lo + hi);
        if (bulbI(mid) < (p.E - mid) / p.R) lo = mid; else hi = mid;
      }
      const Vop = 0.5 * (lo + hi), Iop = bulbI(Vop);

      ctx.save();
      const r1 = proj.project(0, 0, 0), r2 = proj.project(Vop, 0, 0);
      const r3 = proj.project(Vop, Iop * 10, 0), r4 = proj.project(0, Iop * 10, 0);
      ctx.fillStyle = pal.amberSoft;
      ctx.beginPath(); ctx.moveTo(r1.x, r1.y); ctx.lineTo(r2.x, r2.y); ctx.lineTo(r3.x, r3.y); ctx.lineTo(r4.x, r4.y); ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const v = (12 * i) / 80;
        const iv = Math.min(8.5, bulbI(v) * 10);
        const pt = proj.project(v, iv, 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      const vStart = Math.max(0, p.E - 0.85 * p.R);
      const l1 = proj.project(vStart, ((p.E - vStart) / p.R) * 10, 0);
      const l2 = proj.project(p.E, 0, 0);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke();

      const pOp = proj.project(Vop, Iop * 10, is3D ? Math.min(2.5, Vop * Iop * 0.4) : 0);
      ctx.fillStyle = pal.amber;
      ctx.beginPath(); ctx.arc(pOp.x, pOp.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.paper; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = pal.ink; ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('(' + fmtNum(Vop, 1) + 'V, ' + fmtNum(Iop, 2) + 'A)', Math.min(W - 86, pOp.x + 8), pOp.y - 6);
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'rl_transient',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・電磁誘導',
    tag: '高物・電磁',
    title: '自己誘導と RL 回路の過渡現象',
    subtitle: 'I(t) = (E/R)(1 − e^{−t/τ}) と時定数 τ = L/R・磁気エネルギー',
    hint: '時刻 t・インダクタンス L・抵抗 R を動かし、コイル電流と逆起電力の過渡応答を観察',
    tags: ['#RL回路', '#自己誘導', '#時定数'],
    params: [
      { key: 'L', label: '自己インダクタンス L', min: 0.2, max: 3.0, step: 0.1, def: 1.0, unit: 'H', color: 'vermilion' },
      { key: 'R', label: '抵抗 R', min: 0.5, max: 5.0, step: 0.25, def: 2.0, unit: 'Ω', color: 'cyan' },
      { key: 't', label: '経過時刻 t', min: 0.0, max: 4.0, step: 0.1, def: 0.5, unit: 's', color: 'amber' }
    ],
    snaps: { L: [1.0, 2.0, 3.0], R: [1.0, 2.0, 4.0], t: [0.0, 0.5, 2.5] },
    equation: function (p, ak) {
      const tau = p.L / p.R;
      return 'τ = L/R = ' + hl('L', fmtNum(p.L, 1), ak, 'vermilion') + '/' + hl('R', fmtNum(p.R, 2), ak, 'cyan') + ' = ' + fmtNum(tau, 2) + ' s　[t=' + hl('t', fmtNum(p.t, 1), ak, 'amber') + ' s]';
    },
    critical: function (p) {
      const E = 6.0;
      const tau = p.L / p.R;
      const Imax = E / p.R;
      const It = Imax * (1 - Math.exp(-p.t / tau));
      const ratio = It / Imax;
      if (p.t < 0.05) return { text: 't = 0 直後：コイルが電流を遮断（I = 0, V_L = E = 6.0 V）', tone: 'vermilion' };
      if (Math.abs(p.t - tau) < 0.08) return { text: '時定数 t ≈ τ = ' + fmtNum(tau, 2) + ' s（定常電流の 63.2% 到達）', tone: 'amber' };
      if (ratio > 0.95) return { text: '定常状態（t ≫ τ）：V_L ≈ 0, I ≈ ' + fmtNum(Imax, 2) + ' A（U = ' + fmtNum(0.5 * p.L * It * It, 2) + ' J）', tone: 'cyan' };
      return { text: '過渡応答中：I(t) = ' + fmtNum(It, 2) + ' A（' + fmtNum(ratio * 100, 1) + '% / V_L = ' + fmtNum(E * Math.exp(-p.t / tau), 2) + ' V）', tone: 'cyan' };
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const proj = S.makeProjector(W, H, Math.min(W, H) / 6.5, 0.14, 0.84);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 4.2], [0, 5.4], [0, 2], ['t(s)', 'I / V_L', 'U'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      const E = 6.0;
      const tau = p.L / p.R;
      const Imax = Math.min(5.2, E / p.R);

      ctx.save();
      const a1 = proj.project(0, Imax, 0), a2 = proj.project(4.0, Imax, 0);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.gridStrong; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const tt = (4.0 * i) / 90;
        const val = (E / p.R) * (1 - Math.exp(-tt / tau));
        const pt = proj.project(tt, Math.min(5.3, val), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.0; ctx.setLineDash([5, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const tt = (4.0 * i) / 90;
        const vl = (E * Math.exp(-tt / tau)) * 0.8;
        const pt = proj.project(tt, vl, is3D ? 0.6 : 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (tau <= 4.0) {
        const t0 = proj.project(tau, 0, 0), t1 = proj.project(tau, Math.min(5.3, (E / p.R) * 0.632), 0);
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(t0.x, t0.y); ctx.lineTo(t1.x, t1.y); ctx.stroke();
        ctx.fillStyle = pal.amber; ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText('τ', t0.x + 3, t0.y - 6);
      }

      const It = Math.min(5.3, (E / p.R) * (1 - Math.exp(-p.t / tau)));
      const pm = proj.project(p.t, It, 0);
      ctx.fillStyle = pal.vermilion;
      ctx.beginPath(); ctx.arc(pm.x, pm.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.paper; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();
    }
  });

  R.registerSim({
    id: 'bohr_decay',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '原子・量子／原子核',
    tag: '高物・原子',
    title: 'ボーアの水素原子モデルと半減期',
    subtitle: 'エネルギー準位遷移 E_n = −13.6/n² eV と放射性崩壊 (1/2)^{t/T}',
    hint: 'mode=0 で量子遷移スペクトル（ライマン/バルマー）、mode=1 で半減期崩壊曲線を観測',
    tags: ['#ボーアモデル', '#エネルギー準位', '#半減期'],
    params: [
      { key: 'mode', label: '切替 (0:準位 / 1:半減期)', min: 0, max: 1, step: 1, def: 0, unit: '', color: 'vermilion' },
      { key: 'ni', label: '遷移前 n_i / 経過 t', min: 2, max: 6, step: 1, def: 3, unit: '', color: 'cyan' },
      { key: 'nf', label: '遷移後 n_f / 半減期 T', min: 1, max: 3, step: 1, def: 2, unit: '', color: 'amber' }
    ],
    snaps: { mode: [0, 1], ni: [2, 3, 6], nf: [1, 2, 3] },
    equation: function (p, ak) {
      if (p.mode < 0.5) {
        const nf = Math.min(p.nf, p.ni - 1);
        const dE = 13.6 * (1 / (nf * nf) - 1 / (p.ni * p.ni));
        return 'n=' + hl('ni', String(Math.round(p.ni)), ak, 'cyan') + ' → ' + hl('nf', String(Math.round(nf)), ak, 'amber') + '　ΔE = ' + fmtNum(dE, 2) + ' eV';
      }
      const rem = Math.pow(0.5, p.ni / p.nf);
      return 'N/N₀ = (1/2)^{' + hl('ni', String(Math.round(p.ni)), ak, 'cyan') + '/' + hl('nf', String(Math.round(p.nf)), ak, 'amber') + '} = ' + fmtNum(rem * 100, 1) + '%';
    },
    critical: function (p) {
      if (p.mode < 0.5) {
        const nf = Math.min(p.nf, p.ni - 1);
        const dE = 13.6 * (1 / (nf * nf) - 1 / (p.ni * p.ni));
        const lamNm = 1240 / Math.max(0.01, dE);
        const series = nf === 1 ? 'ライマン系列(紫外)' : (nf === 2 ? 'バルマー系列(可視)' : 'パッシェン系列(赤外)');
        return { text: '遷移 n=' + p.ni + ' → ' + nf + '：' + series + ' / λ ≈ ' + fmtNum(lamNm, 0) + ' nm', tone: nf === 2 ? 'vermilion' : 'cyan' };
      } else {
        const rem = Math.pow(0.5, p.ni / p.nf);
        return { text: '半減期 T=' + p.nf + ' で t=' + p.ni + ' 経過：残存率 N/N₀ = ' + fmtNum(rem * 100, 1) + '%', tone: 'amber' };
      }
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const proj = S.makeProjector(W, H, Math.min(W, H) / 7.2, 0.14, 0.80);
      if (is3D) S.drawSpaceAxes3D(ctx, proj, [0, 6], [-0.5, 5.2], [-1, 1], [p.mode < 0.5 ? '準位' : 't', p.mode < 0.5 ? 'E' : 'N/N₀', 'z'], pal);
      else S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.sc, pal);

      ctx.save();
      if (p.mode < 0.5) {
        const nf = Math.min(p.nf, p.ni - 1);
        const yOfN = function (n) { return 4.8 - (13.6 / (n * n)) * 0.36; };
        for (let n = 1; n <= 6; n++) {
          const yy = yOfN(n);
          const l1 = proj.project(0.4, yy, 0), l2 = proj.project(5.4, yy, 0);
          ctx.strokeStyle = (n === p.ni || n === nf) ? pal.cyan : pal.gridStrong;
          ctx.lineWidth = (n === p.ni || n === nf) ? 2.4 : 1.3;
          ctx.beginPath(); ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke();
          ctx.fillStyle = pal.ink; ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillText('n=' + n + ' (' + fmtNum(-13.6 / (n * n), 2) + 'eV)', Math.max(12, l2.x - 104), l2.y - 3);
        }
        const yi = yOfN(p.ni), yf = yOfN(nf);
        const a1 = proj.project(2.0, yi, 0), a2 = proj.project(2.0, yf, 0);
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
        ctx.fillStyle = pal.vermilion;
        ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(a2.x - 5, a2.y - 9); ctx.lineTo(a2.x + 5, a2.y - 9); ctx.closePath(); ctx.fill();
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('hν 放出', a1.x + 10, (a1.y + a2.y) / 2);
      } else {
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const tt = (6.0 * i) / 90;
          const yy = 4.5 * Math.pow(0.5, tt / p.nf);
          const pt = proj.project(tt, yy, 0);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        for (let k = 1; k <= 3; k++) {
          const tk = k * p.nf;
          if (tk > 6.0) break;
          const yk = 4.5 * Math.pow(0.5, k);
          const q0 = proj.project(tk, 0, 0), q1 = proj.project(tk, yk, 0);
          ctx.setLineDash([3, 3]); ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(q0.x, q0.y); ctx.lineTo(q1.x, q1.y); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(q1.x, q1.y, 4, 0, Math.PI * 2); ctx.fill();
        }

        const yNow = 4.5 * Math.pow(0.5, p.ni / p.nf);
        const pm = proj.project(p.ni, yNow, 0);
        ctx.fillStyle = pal.amber;
        ctx.beginPath(); ctx.arc(pm.x, pm.y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.paper; ctx.lineWidth = 1.6; ctx.stroke();
      }
      ctx.restore();
    }
  });

})(window);
