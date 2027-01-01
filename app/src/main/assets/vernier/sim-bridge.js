(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  function drawArrow(ctx, x1, y1, x2, y2, color, lw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(ang - 0.38), y2 - len * Math.sin(ang - 0.38));
    ctx.lineTo(x2 - len * Math.cos(ang + 0.38), y2 - len * Math.sin(ang + 0.38));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBadge(ctx, x, y, text, color, bg) {
    ctx.save();
    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    const tw = ctx.measureText(text).width;
    ctx.fillStyle = bg || 'rgba(244,242,236,0.88)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x - 6, y - 13, tw + 12, 19, 4) : ctx.rect(x - 6, y - 13, tw + 12, 19);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  // ===== 1. 集合と命題・必要十分条件（ベン図包含） =====
  R.registerSim({
    id: 'sets_logic',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数I・集合と命題',
    tag: '高数I・基礎',
    title: '集合と命題・必要十分条件（ベン図包含）',
    subtitle: '「小さい円 ⊂ 大きい円」で十分・必要・対偶を一発判定',
    hint: 'mode で包含関係を切替（3D で階層ディスク投影）',
    params: [
      { key: 'mode', label: '関係 mode', min: 0, max: 3, step: 1, def: 0, unit: '', color: 'vermilion' },
      { key: 'rP', label: '円 P 半径', min: 0.7, max: 2.0, step: 0.05, def: 1.0, unit: '', color: 'cyan' },
      { key: 'shift', label: '中心ずれ d', min: 0, max: 2.2, step: 0.05, def: 0.35, unit: '', color: 'amber' }
    ],
    snaps: { mode: [0, 1, 2, 3], rP: [1.0, 1.5], shift: [0, 0.5, 1.5] },
    critical: function (p) {
      const m = Math.round(p.mode);
      if (m === 0) return { label: 'P ⊂ Q：P は Q であるための「十分条件」', type: 'info' };
      if (m === 1) return { label: 'Q ⊂ P：P は Q であるための「必要条件」', type: 'warn' };
      if (m === 2) return { label: 'P = Q：完全一致「必要十分条件（同値）」', type: 'crit' };
      return { label: '交差のみ：必要でも十分でもない（反例あり）', type: 'warn' };
    },
    equation: function (p, ak) {
      const m = Math.round(p.mode);
      const lbl = ['P ⊂ Q（十分条件）', 'Q ⊂ P（必要条件）', 'P = Q（必要十分）', 'P ⊄ Q かつ Q ⊄ P'][m] || 'P ⊂ Q';
      return hl('mode', lbl, ak) + '　|　r<sub>P</sub> = ' + hl('rP', fmtNum(p.rP, 2), ak, 'cyan') + '　d = ' + hl('shift', fmtNum(p.shift, 2), ak, 'amber');
    },
    draw: function (ctx, W, H, p, pal) {
      const m = Math.round(p.mode);
      const is3d = S.cam.mode === '3d';
      const cx = W * 0.5, cy = H * 0.54;
      const unit = Math.min(W, H) * 0.14;
      let rP = p.rP * unit, rQ = 1.55 * unit, d = p.shift * unit;
      if (m === 0) { rP = Math.min(rP, rQ * 0.72); d = Math.min(d, rQ - rP - 6); }
      else if (m === 1) { rQ = Math.min(rQ * 0.68, rP * 0.72); d = Math.min(d, Math.max(4, rP - rQ - 6)); }
      else if (m === 2) { rQ = rP; d = 0; }
      else { d = Math.max(d, Math.abs(rP - rQ) + 26); d = Math.min(d, rP + rQ - 12); }

      // Universe box U
      ctx.save();
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(26, 26, W - 52, H - 52);
      ctx.fillStyle = pal.muted;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText('全体集合 U', 36, 44);

      const xP = cx - d * 0.5, xQ = cx + d * 0.5;
      const yP = is3d ? cy - 22 : cy;
      const yQ = is3d ? cy + 20 : cy;
      const ryScale = is3d ? 0.52 : 1.0;

      // Draw Q
      ctx.beginPath();
      ctx.ellipse(xQ, yQ, Math.max(10, rQ), Math.max(10, rQ * ryScale), 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(11,122,158,0.14)';
      ctx.fill();
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Draw P
      ctx.beginPath();
      ctx.ellipse(xP, yP, Math.max(10, rP), Math.max(10, rP * ryScale), 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(214,69,39,0.18)';
      ctx.fill();
      ctx.strokeStyle = pal.vermilion;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      if (is3d) {
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = pal.amber;
        ctx.beginPath();
        ctx.moveTo(xP - rP, yP); ctx.lineTo(xP - rP, yQ);
        ctx.moveTo(xP + rP, yP); ctx.lineTo(xP + rP, yQ);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.font = '700 14px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.vermilion;
      ctx.fillText('P', xP - rP * 0.4, yP + 5);
      ctx.fillStyle = pal.cyan;
      ctx.fillText('Q', xQ + rQ * 0.48, yQ + 5);

      // Truth readout strip
      const pImpQ = (m === 0 || m === 2) ? '真 ○' : '偽 ×（反例あり）';
      const qImpP = (m === 1 || m === 2) ? '真 ○' : '偽 ×（反例あり）';
      drawBadge(ctx, 36, H - 36, 'P ⇒ Q : ' + pImpQ, (m === 0 || m === 2) ? pal.cyan : pal.vermilion, pal.bg);
      drawBadge(ctx, W * 0.52, H - 36, 'Q ⇒ P : ' + qImpP, (m === 1 || m === 2) ? pal.cyan : pal.vermilion, pal.bg);
      ctx.restore();
    }
  });

  // ===== 2. 微分係数と導関数の成り立ち（割線→接線） =====
  R.registerSim({
    id: 'deriv_origin',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・微分法',
    tag: '高数II・基礎',
    title: '微分係数と導関数の成り立ち（割線→接線）',
    subtitle: '幅 h → 0 で 2 点を結ぶ割線が 1 点の接線へ収束する瞬間',
    hint: 'h を 0 に近づけると平均変化率が微分係数 f′(a) へ一致します',
    params: [
      { key: 'x0', label: '基準点 a', min: -1.8, max: 1.8, step: 0.05, def: 1.0, unit: '', color: 'cyan' },
      { key: 'h', label: '刻み幅 h', min: 0.02, max: 2.0, step: 0.02, def: 1.2, unit: '', color: 'vermilion' },
      { key: 'k', label: '係数 k (kx²)', min: 0.5, max: 2.0, step: 0.05, def: 1.0, unit: '', color: 'amber' }
    ],
    snaps: { x0: [-1, 0, 1], h: [0.02, 0.5, 1.0], k: [0.5, 1.0, 2.0] },
    critical: function (p) {
      if (p.h <= 0.06) return { label: '極限 h → 0：割線が接線 y′ = 2ka と一致！', type: 'crit' };
      return null;
    },
    equation: function (p, ak) {
      const avg = p.k * (2 * p.x0 + p.h);
      const deriv = 2 * p.k * p.x0;
      return '平均変化率 = ' + hl('h', fmtNum(avg, 2), ak) + '　→　f′(' + hl('x0', fmtNum(p.x0, 2), ak, 'cyan') + ') = ' + hl('k', fmtNum(deriv, 2), ak, 'amber');
    },
    draw: function (ctx, W, H, p, pal) {
      const projObj = S.makeProjector(W, H, Math.min(W, H) * 0.13, 0.5, 0.58);
      if (S.cam.mode === '3d') S.drawSpaceAxes3D(ctx, projObj, [-4, 4], [-3, 4], [-2, 2], ['x', 'y', 'z'], pal); else S.drawCartesianGrid(ctx, W, H, projObj.ox, projObj.oy, projObj.scale, pal);
      const proj = function (x, y, z) { return projObj.project(x, y, z); };
      const f = function (x) { return p.k * x * x - 1.5; };
      const x1 = p.x0, y1 = f(x1);
      const x2 = p.x0 + p.h, y2 = f(x2);
      const avg = (y2 - y1) / p.h;
      const deriv = 2 * p.k * x1;

      // Parabola
      ctx.save();
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = -36; i <= 36; i++) {
        const x = i * 0.12;
        const pt = proj(x, f(x), 0);
        if (i === -36) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // True tangent line (dashed cyan)
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 1.7;
      ctx.setLineDash([5, 4]);
      const tA = proj(x1 - 2.5, y1 - 2.5 * deriv, 0);
      const tB = proj(x1 + 2.5, y1 + 2.5 * deriv, 0);
      ctx.beginPath(); ctx.moveTo(tA.x, tA.y); ctx.lineTo(tB.x, tB.y); ctx.stroke();
      ctx.setLineDash([]);

      // Secant line (vermilion)
      ctx.strokeStyle = pal.vermilion;
      ctx.lineWidth = 2.3;
      const sA = proj(x1 - 2.0, y1 - 2.0 * avg, 0);
      const sB = proj(x2 + 1.5, y2 + 1.5 * avg, 0);
      ctx.beginPath(); ctx.moveTo(sA.x, sA.y); ctx.lineTo(sB.x, sB.y); ctx.stroke();

      // Right triangle Δx=h, Δy
      const p1 = proj(x1, y1, 0), p2 = proj(x2, y2, 0), pC = proj(x2, y1, 0);
      ctx.fillStyle = 'rgba(184,123,24,0.18)';
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(pC.x, pC.y); ctx.lineTo(p2.x, p2.y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.5; ctx.stroke();

      // Points A & B
      ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(p1.x, p1.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.vermilion; ctx.beginPath(); ctx.arc(p2.x, p2.y, 5, 0, Math.PI * 2); ctx.fill();

      drawBadge(ctx, 18, 28, '割線の傾き = ' + fmtNum(avg, 2) + ' (h=' + fmtNum(p.h, 2) + ')', pal.vermilion, pal.bg);
      drawBadge(ctx, 18, 52, '接線の傾き f′(a) = ' + fmtNum(deriv, 2), pal.cyan, pal.bg);
      ctx.restore();
    }
  });

  // ===== 3. 定積分と面積の成り立ち（微積分学の基本定理） =====
  R.registerSim({
    id: 'integ_origin',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数II・積分法',
    tag: '高数II・基礎',
    title: '定積分と面積の成り立ち（微積分学の基本定理）',
    subtitle: '面積 S(x) を少し増やす短冊 ΔS ≈ f(x)·Δx から S′(x) = f(x) を直感',
    hint: 'Δx を縮めると「増えた面積 ÷ 幅」がそのまま高さ f(x) へ一致します',
    params: [
      { key: 'x', label: '右端 x', min: 0.3, max: 3.0, step: 0.05, def: 2.0, unit: '', color: 'cyan' },
      { key: 'dx', label: '微小区間 Δx', min: 0.05, max: 0.6, step: 0.01, def: 0.25, unit: '', color: 'vermilion' },
      { key: 'p', label: '次数 p (0.4tᵖ)', min: 1, max: 2, step: 1, def: 2, unit: '', color: 'amber' }
    ],
    snaps: { x: [1, 2, 3], dx: [0.05, 0.25], p: [1, 2] },
    critical: function (p) {
      if (p.dx <= 0.08) return { label: 'Δx → 0：ΔS/Δx = f(x)（面積の微分＝元の関数）', type: 'crit' };
      return null;
    },
    equation: function (p, ak) {
      const pw = Math.round(p.p);
      const fx = 0.4 * Math.pow(p.x, pw);
      const Sx = 0.4 * Math.pow(p.x, pw + 1) / (pw + 1);
      const dS = 0.4 * (Math.pow(p.x + p.dx, pw + 1) - Math.pow(p.x, pw + 1)) / (pw + 1);
      return 'S(' + hl('x', fmtNum(p.x, 2), ak, 'cyan') + ') = ' + fmtNum(Sx, 2) + '　|　ΔS/Δx = ' + hl('dx', fmtNum(dS / p.dx, 2), ak) + ' ≈ f(x) = ' + hl('p', fmtNum(fx, 2), ak, 'amber');
    },
    draw: function (ctx, W, H, p, pal) {
      const projObj = S.makeProjector(W, H, Math.min(W, H) * 0.13, 0.5, 0.58);
      if (S.cam.mode === '3d') S.drawSpaceAxes3D(ctx, projObj, [-4, 4], [-3, 4], [-2, 2], ['x', 'y', 'z'], pal); else S.drawCartesianGrid(ctx, W, H, projObj.ox, projObj.oy, projObj.scale, pal);
      const proj = function (x, y, z) { return projObj.project(x, y, z); };
      const pw = Math.round(p.p);
      const f = function (t) { return 0.4 * Math.pow(Math.max(0, t), pw); };
      const x0 = p.x, dx = p.dx;

      // Shaded area S(x) from 0 to x
      ctx.save();
      ctx.fillStyle = 'rgba(11,122,158,0.20)';
      ctx.beginPath();
      const o = proj(0, 0, 0);
      ctx.moveTo(o.x, o.y);
      for (let i = 0; i <= 40; i++) {
        const t = x0 * (i / 40);
        const pt = proj(t, f(t), 0);
        ctx.lineTo(pt.x, pt.y);
      }
      const xEnd = proj(x0, 0, 0);
      ctx.lineTo(xEnd.x, xEnd.y);
      ctx.closePath();
      ctx.fill();

      // Strip ΔS from x to x + dx
      ctx.fillStyle = 'rgba(214,69,39,0.34)';
      ctx.beginPath();
      const s0 = proj(x0, 0, 0);
      ctx.moveTo(s0.x, s0.y);
      for (let i = 0; i <= 12; i++) {
        const t = x0 + dx * (i / 12);
        const pt = proj(t, f(t), 0);
        ctx.lineTo(pt.x, pt.y);
      }
      const s1 = proj(x0 + dx, 0, 0);
      ctx.lineTo(s1.x, s1.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.vermilion;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Curve
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const t = i * 0.08;
        const pt = proj(t, f(t), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      const fx = f(x0);
      const dS = 0.4 * (Math.pow(x0 + dx, pw + 1) - Math.pow(x0, pw + 1)) / (pw + 1);
      drawBadge(ctx, 18, 28, '短冊の高さ f(x) = ' + fmtNum(fx, 2), pal.cyan, pal.bg);
      drawBadge(ctx, 18, 52, 'ΔS / Δx = ' + fmtNum(dS / dx, 2) + '（Δx→0 で一致）', pal.vermilion, pal.bg);
      ctx.restore();
    }
  });

  // ===== 4. 場合の数（順列 P・組合せ C・重複順列 一発比較） =====
  R.registerSim({
    id: 'counting_pc',
    subject: 'hs-math',
    subjectLabel: '高校数学',
    field: '数A・場合の数',
    tag: '高数A・基礎',
    title: '場合の数（順列 P・組合せ C・重複順列 一発比較）',
    subtitle: '「順序あり／なし」と「重複あり／なし」の 3 公式を棒と枠で同時比較',
    hint: 'r を増やすと P が C の r! 倍へ急拡大する違いが一目で分かります',
    params: [
      { key: 'n', label: '候補数 n', min: 2, max: 6, step: 1, def: 4, unit: '個', color: 'cyan' },
      { key: 'r', label: '選ぶ数 r', min: 1, max: 4, step: 1, def: 2, unit: '個', color: 'vermilion' },
      { key: 'mode', label: '強調 mode', min: 0, max: 2, step: 1, def: 0, unit: '', color: 'amber' }
    ],
    snaps: { n: [3, 4, 5], r: [1, 2, 3], mode: [0, 1, 2] },
    critical: function (p) {
      const n = Math.round(p.n), r = Math.min(n, Math.round(p.r));
      if (r === 1) return { label: 'r = 1 のとき n^1 = nP1 = nC1 = n で全一致', type: 'info' };
      return null;
    },
    equation: function (p, ak) {
      const n = Math.round(p.n), r = Math.min(n, Math.round(p.r));
      let P = 1, fact = 1;
      for (let i = 0; i < r; i++) { P *= (n - i); fact *= (i + 1); }
      const C = Math.round(P / fact);
      const rep = Math.pow(n, r);
      return 'n<sup>r</sup> = ' + hl('mode', String(rep), ak, 'amber') + '　|　<sub>' + hl('n', String(n), ak, 'cyan') + '</sub>P<sub>' + hl('r', String(r), ak) + '</sub> = ' + P + '　|　<sub>' + n + '</sub>C<sub>' + r + '</sub> = ' + C;
    },
    draw: function (ctx, W, H, p, pal) {
      const n = Math.round(p.n), r = Math.min(n, Math.round(p.r));
      const mode = Math.round(p.mode);
      let P = 1, fact = 1;
      for (let i = 0; i < r; i++) { P *= (n - i); fact *= (i + 1); }
      const C = Math.round(P / fact);
      const rep = Math.pow(n, r);

      ctx.save();
      // Top: Slot visualization
      const slotY = 44, slotW = 54, gap = 14;
      const totalW = r * slotW + (r - 1) * gap;
      const sx = (W - totalW) * 0.5;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.muted;
      ctx.fillText('箱（スロット）ごとの選択肢数：', 24, 28);
      for (let i = 0; i < r; i++) {
        const bx = sx + i * (slotW + gap);
        const val = mode === 2 ? n : (n - i);
        ctx.fillStyle = mode === 1 ? 'rgba(11,122,158,0.14)' : 'rgba(214,69,39,0.14)';
        ctx.strokeStyle = mode === 1 ? pal.cyan : (mode === 2 ? pal.amber : pal.vermilion);
        ctx.lineWidth = 1.8;
        ctx.fillRect(bx, slotY, slotW, 38);
        ctx.strokeRect(bx, slotY, slotW, 38);
        ctx.fillStyle = pal.ink;
        ctx.font = '700 15px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(val + '通り', bx + slotW * 0.5, slotY + 24);
        if (i < r - 1) {
          ctx.fillStyle = pal.muted;
          ctx.fillText('×', bx + slotW + gap * 0.5, slotY + 24);
        }
      }
      ctx.textAlign = 'left';
      if (mode === 1) {
        drawBadge(ctx, sx, slotY + 60, 'さらに順序の重複 r! = ' + fact + ' で割る → C = ' + C, pal.cyan, pal.bg);
      }

      // Bottom: 3 Horizontal Bars Comparison
      const bars = [
        { label: '重複順列 n^r（重複OK・順あり）', val: rep, col: pal.amber, active: mode === 2 },
        { label: '順列 nPr（重複NG・順あり）', val: P, col: pal.vermilion, active: mode === 0 },
        { label: '組合せ nCr = nPr / r!（順なし）', val: C, col: pal.cyan, active: mode === 1 }
      ];
      const maxVal = Math.max(1, rep);
      const baseY = H * 0.50;
      const barMaxW = W - 150;
      bars.forEach(function (b, idx) {
        const y = baseY + idx * 46;
        ctx.font = (b.active ? '700' : '500') + ' 11.5px "Noto Sans JP", sans-serif';
        ctx.fillStyle = b.active ? b.col : pal.ink;
        ctx.fillText(b.label, 24, y);
        const bw = Math.max(8, (b.val / maxVal) * barMaxW);
        ctx.fillStyle = b.active ? b.col : 'rgba(128,128,128,0.28)';
        ctx.fillRect(24, y + 6, bw, 16);
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillStyle = pal.ink;
        ctx.fillText(b.val + ' 通り', 32 + bw, y + 18);
      });
      ctx.restore();
    }
  });

  // ===== 5. 等加速度運動と v-t グラフの成り立ち =====
  R.registerSim({
    id: 'kinematics_vt',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・運動の記述',
    tag: '高物・基礎',
    title: '等加速度運動と v-t グラフの成り立ち',
    subtitle: '傾き＝加速度 a、台形面積＝変位 x（長方形 v₀t ＋ 三角形 ½at²）',
    hint: 'a を負にすると折り返し運動（面積が負になる領域）が見えます',
    params: [
      { key: 'v0', label: '初速度 v₀', min: 0, max: 10, step: 0.5, def: 2, unit: 'm/s', color: 'cyan' },
      { key: 'a', label: '加速度 a', min: -3, max: 4, step: 0.2, def: 2, unit: 'm/s²', color: 'vermilion' },
      { key: 't', label: '時間 t', min: 0.5, max: 5, step: 0.1, def: 3, unit: 's', color: 'amber' }
    ],
    snaps: { v0: [0, 2, 5], a: [-2, 0, 2], t: [1, 2, 3, 4] },
    critical: function (p) {
      if (Math.abs(p.a) < 0.05) return { label: 'a = 0：等速直線運動（長方形の面積 v₀t のみ）', type: 'info' };
      if (p.v0 + p.a * p.t < 0) return { label: '折り返し発生：v < 0 の区間は負の変位（後退）', type: 'warn' };
      return null;
    },
    equation: function (p, ak) {
      const v = p.v0 + p.a * p.t;
      const x = p.v0 * p.t + 0.5 * p.a * p.t * p.t;
      return 'v = ' + fmtNum(v, 1) + ' m/s　|　x = ' + hl('v0', fmtNum(p.v0 * p.t, 1), ak, 'cyan') + ' + ' + hl('a', fmtNum(0.5 * p.a * p.t * p.t, 1), ak) + ' = ' + hl('t', fmtNum(x, 1), ak, 'amber') + ' m';
    },
    draw: function (ctx, W, H, p, pal) {
      const padL = 52, padR = 28, padT = 36, padB = 42;
      const gw = W - padL - padR, gh = H - padT - padB;
      const tMax = 5.5, vMin = -6, vMax = 22;
      const toX = function (tv) { return padL + (tv / tMax) * gw; };
      const toY = function (vv) { return padT + ((vMax - vv) / (vMax - vMin)) * gh; };

      ctx.save();
      // Axes
      ctx.strokeStyle = pal.line; ctx.lineWidth = 1;
      for (let tt = 1; tt <= 5; tt++) {
        ctx.beginPath(); ctx.moveTo(toX(tt), padT); ctx.lineTo(toX(tt), H - padB); ctx.stroke();
      }
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(padL, toY(0)); ctx.lineTo(W - padR, toY(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.stroke();

      const vt = p.v0 + p.a * p.t;
      // Rectangle area v0 * t (cyan)
      ctx.fillStyle = 'rgba(11,122,158,0.22)';
      ctx.fillRect(toX(0), toY(p.v0), toX(p.t) - toX(0), toY(0) - toY(p.v0));

      // Triangle area 0.5 * a * t^2 (vermilion)
      ctx.fillStyle = 'rgba(214,69,39,0.26)';
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(p.v0));
      ctx.lineTo(toX(p.t), toY(p.v0));
      ctx.lineTo(toX(p.t), toY(vt));
      ctx.closePath();
      ctx.fill();

      // v(t) line
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(p.v0));
      ctx.lineTo(toX(p.t), toY(vt));
      ctx.stroke();

      // End dot
      ctx.fillStyle = pal.amber;
      ctx.beginPath(); ctx.arc(toX(p.t), toY(vt), 5.5, 0, Math.PI * 2); ctx.fill();

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.muted;
      ctx.fillText('v [m/s]', padL - 40, padT - 10);
      ctx.fillText('t [s]', W - padR - 22, toY(0) + 16);

      drawBadge(ctx, padL + 8, padT + 14, '長方形 v₀t = ' + fmtNum(p.v0 * p.t, 1) + ' m', pal.cyan, pal.bg);
      drawBadge(ctx, padL + 8, padT + 38, '三角形 ½at² = ' + fmtNum(0.5 * p.a * p.t * p.t, 1) + ' m', pal.vermilion, pal.bg);
      ctx.restore();
    }
  });

  // ===== 6. 力の分解・つり合いと作用反作用 =====
  R.registerSim({
    id: 'force_balance',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・力のつり合い',
    tag: '高物・基礎',
    title: '力の分解・つり合いと作用反作用',
    subtitle: '斜めの力 F を水平 Fcosθ・鉛直 Fsinθ へ分解し垂直抗力 N の変化を確認',
    hint: '上向き成分 Fsinθ が重力 mg を超えると物体が床から浮き上がります',
    params: [
      { key: 'F', label: '引く力 F', min: 2, max: 25, step: 0.5, def: 12, unit: 'N', color: 'vermilion' },
      { key: 'deg', label: '角度 θ', min: 0, max: 85, step: 1, def: 35, unit: '°', color: 'cyan' },
      { key: 'm', label: '質量 m', min: 1, max: 4, step: 0.2, def: 2, unit: 'kg', color: 'amber' }
    ],
    snaps: { F: [10, 20], deg: [0, 30, 45, 60], m: [1, 2, 3] },
    critical: function (p) {
      const N = p.m * 9.8 - p.F * Math.sin(p.deg * Math.PI / 180);
      if (N <= 0.1) return { label: '臨界：Fsinθ ≥ mg（物体が床から浮き上がる！）', type: 'crit' };
      return null;
    },
    equation: function (p, ak) {
      const rad = p.deg * Math.PI / 180;
      const Fx = p.F * Math.cos(rad), Fy = p.F * Math.sin(rad);
      const N = Math.max(0, p.m * 9.8 - Fy);
      return 'F<sub>x</sub> = ' + hl('F', fmtNum(Fx, 1), ak) + ' N　|　F<sub>y</sub> = ' + hl('deg', fmtNum(Fy, 1), ak, 'cyan') + ' N　|　N = ' + hl('m', fmtNum(N, 1), ak, 'amber') + ' N';
    },
    draw: function (ctx, W, H, p, pal) {
      const rad = p.deg * Math.PI / 180;
      const Fx = p.F * Math.cos(rad), Fy = p.F * Math.sin(rad);
      const mg = p.m * 9.8;
      const N = Math.max(0, mg - Fy);
      const floorY = H * 0.68;
      const bx = W * 0.42, by = floorY - 34;
      const sc = 4.5;

      ctx.save();
      // Floor
      ctx.fillStyle = 'rgba(128,128,128,0.12)';
      ctx.fillRect(24, floorY, W - 48, 22);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(24, floorY); ctx.lineTo(W - 24, floorY); ctx.stroke();

      // Block
      ctx.fillStyle = pal.bg;
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
      ctx.fillRect(bx - 34, by - 26, 68, 60);
      ctx.strokeRect(bx - 34, by - 26, 68, 60);
      ctx.fillStyle = pal.ink; ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText(fmtNum(p.m, 1) + 'kg', bx - 18, by + 8);

      // Force F (vermilion)
      const ex = bx + Fx * sc, ey = by - Fy * sc;
      drawArrow(ctx, bx, by, ex, ey, pal.vermilion, 2.8);
      // Decomposition dashed box
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex, by); ctx.moveTo(ex, ey); ctx.lineTo(bx, ey); ctx.stroke();
      ctx.setLineDash([]);
      drawArrow(ctx, bx, by, ex, by, pal.cyan, 2.1);
      drawArrow(ctx, bx, by, bx, ey, pal.cyan, 2.1);

      // Gravity mg (down, ink)
      drawArrow(ctx, bx - 8, by + 6, bx - 8, by + 6 + mg * sc, pal.ink, 2.2);
      // Normal force N (up, amber)
      if (N > 0.2) {
        drawArrow(ctx, bx + 10, floorY, bx + 10, floorY - N * sc, pal.amber, 2.4);
        // Reaction on floor (dashed down)
        ctx.setLineDash([3, 3]);
        drawArrow(ctx, bx + 22, floorY, bx + 22, floorY + N * sc * 0.7, pal.amber, 1.8);
        ctx.setLineDash([]);
      }

      drawBadge(ctx, 18, 28, 'Fcosθ = ' + fmtNum(Fx, 1) + ' N,  Fsinθ = ' + fmtNum(Fy, 1) + ' N', pal.cyan, pal.bg);
      drawBadge(ctx, 18, 52, '垂直抗力 N = mg − Fsinθ = ' + fmtNum(N, 1) + ' N', pal.amber, pal.bg);
      ctx.restore();
    }
  });

  // ===== 7. 仕事・運動エネルギー・位置エネルギーの成り立ち =====
  R.registerSim({
    id: 'work_energy',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '力学・仕事とエネルギー',
    tag: '高物・基礎',
    title: '仕事・運動エネルギー・位置エネルギーの成り立ち',
    subtitle: 'F-x グラフの面積 W = Fx cosθ がそのまま運動エネルギー ΔK へ変わる',
    hint: '角度 θ を 90° にすると移動方向に力が効かず仕事 W = 0 になります',
    params: [
      { key: 'F', label: '外力 F', min: 1, max: 10, step: 0.5, def: 6, unit: 'N', color: 'vermilion' },
      { key: 'x', label: '移動距離 x', min: 0.5, max: 5, step: 0.1, def: 3, unit: 'm', color: 'cyan' },
      { key: 'deg', label: 'なす角 θ', min: 0, max: 90, step: 1, def: 30, unit: '°', color: 'amber' }
    ],
    snaps: { F: [5, 10], x: [2, 4], deg: [0, 60, 90] },
    critical: function (p) {
      if (p.deg >= 89) return { label: 'θ = 90°：垂直抗力や向心力と同じく仕事 W = 0 J', type: 'crit' };
      return null;
    },
    equation: function (p, ak) {
      const Wk = p.F * p.x * Math.cos(p.deg * Math.PI / 180);
      return 'W = ' + hl('F', fmtNum(p.F, 1), ak) + ' × ' + hl('x', fmtNum(p.x, 1), ak, 'cyan') + ' × cos' + hl('deg', String(Math.round(p.deg)) + '°', ak, 'amber') + ' = ' + fmtNum(Wk, 1) + ' J（= ΔK）';
    },
    draw: function (ctx, W, H, p, pal) {
      const Feff = p.F * Math.cos(p.deg * Math.PI / 180);
      const Wk = Feff * p.x;
      ctx.save();
      // Left: F-x Area Graph
      const gx = 48, gy = 48, gw = W * 0.52, gh = H - 96;
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();

      const bw = (p.x / 5.5) * gw;
      const bh = (Feff / 11) * gh;
      ctx.fillStyle = 'rgba(214,69,39,0.25)';
      ctx.fillRect(gx, gy + gh - bh, bw, bh);
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2;
      ctx.strokeRect(gx, gy + gh - bh, bw, bh);

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.ink;
      ctx.fillText('Fcosθ [N]', gx - 38, gy - 10);
      ctx.fillText('x [m]', gx + gw - 24, gy + gh + 18);
      if (bh > 18 && bw > 40) {
        ctx.fillStyle = pal.vermilion;
        ctx.fillText('W = ' + fmtNum(Wk, 1) + ' J', gx + 8, gy + gh - bh * 0.45);
      }

      // Right: Energy Tank Gauge ΔK = W
      const tx = gx + gw + 46, tw = Math.min(72, W - tx - 26);
      const fillH = Math.min(gh, (Wk / 50) * gh);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2;
      ctx.strokeRect(tx, gy, tw, gh);
      ctx.fillStyle = 'rgba(11,122,158,0.32)';
      ctx.fillRect(tx + 2, gy + gh - fillH, tw - 4, fillH);
      ctx.fillStyle = pal.cyan;
      ctx.fillText('ΔK', tx + tw * 0.3, gy - 10);
      ctx.fillText(fmtNum(Wk, 1) + 'J', tx + 4, gy + gh + 18);

      drawBadge(ctx, 18, 24, '有効力 Fcosθ = ' + fmtNum(Feff, 1) + ' N → 面積 W = ΔK = ' + fmtNum(Wk, 1) + ' J', pal.cyan, pal.bg);
      ctx.restore();
    }
  });

  // ===== 8. オームの法則・直列並列とキルヒホッフ（電位マップ） =====
  R.registerSim({
    id: 'ohm_kirchhoff',
    subject: 'hs-phys',
    subjectLabel: '高校物理',
    field: '電磁気・直流回路',
    tag: '高物・基礎',
    title: 'オームの法則・直列並列とキルヒホッフ（電位マップ）',
    subtitle: '電池で電位を E 持ち上げ抵抗で段階降下する「電位の高低マップ」',
    hint: 'mode = 0 で直列（電流共通・電圧分配）、mode = 1 で並列（電圧共通・電流分配）',
    params: [
      { key: 'E', label: '電源電圧 E', min: 3, max: 18, step: 1, def: 12, unit: 'V', color: 'vermilion' },
      { key: 'R1', label: '抵抗 R₁', min: 1, max: 10, step: 1, def: 2, unit: 'Ω', color: 'cyan' },
      { key: 'R2', label: '抵抗 R₂', min: 1, max: 10, step: 1, def: 4, unit: 'Ω', color: 'amber' },
      { key: 'mode', label: '接続(0直/1並)', min: 0, max: 1, step: 1, def: 0, unit: '', color: 'vermilion' }
    ],
    snaps: { E: [6, 12], R1: [2, 4], R2: [2, 4, 6], mode: [0, 1] },
    critical: function (p) {
      if (Math.round(p.mode) === 0) return { label: '直列：電流 I が共通、電圧は R₁ : R₂ に比例分配', type: 'info' };
      return { label: '並列：電圧 E が共通、電流は R₁ : R₂ の逆比に分配', type: 'crit' };
    },
    equation: function (p, ak) {
      const m = Math.round(p.mode);
      if (m === 0) {
        const I = p.E / (p.R1 + p.R2);
        return '直列 R = ' + (p.R1 + p.R2) + 'Ω　|　I = ' + hl('E', fmtNum(I, 2), ak) + 'A　|　V₁=' + hl('R1', fmtNum(I * p.R1, 1), ak, 'cyan') + 'V, V₂=' + hl('R2', fmtNum(I * p.R2, 1), ak, 'amber') + 'V';
      }
      const I1 = p.E / p.R1, I2 = p.E / p.R2;
      return '並列 I = ' + hl('E', fmtNum(I1 + I2, 2), ak) + 'A　|　I₁=' + hl('R1', fmtNum(I1, 2), ak, 'cyan') + 'A, I₂=' + hl('R2', fmtNum(I2, 2), ak, 'amber') + 'A（V=' + p.E + 'V共通）';
    },
    draw: function (ctx, W, H, p, pal) {
      const m = Math.round(p.mode);
      const padL = 52, padR = 26, padT = 46, padB = 42;
      const gw = W - padL - padR, gh = H - padT - padB;
      const toY = function (v) { return padT + ((20 - v) / 20) * gh; };

      ctx.save();
      // Baseline 0V
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(padL, toY(0)); ctx.lineTo(W - padR, toY(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, toY(0)); ctx.stroke();
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.muted;
      ctx.fillText('電位 V', 10, padT + 4);
      ctx.fillText('0V', 22, toY(0) + 4);

      if (m === 0) {
        // Series staircase potential map: 0 -> E -> E - V1 -> 0
        const I = p.E / (p.R1 + p.R2);
        const V1 = I * p.R1, Vmid = p.E - V1;
        const pts = [
          [padL, toY(0)], [padL + gw * 0.14, toY(0)],
          [padL + gw * 0.18, toY(p.E)], [padL + gw * 0.42, toY(p.E)],
          [padL + gw * 0.50, toY(Vmid)], [padL + gw * 0.72, toY(Vmid)],
          [padL + gw * 0.80, toY(0)], [padL + gw, toY(0)]
        ];
        ctx.fillStyle = 'rgba(214,69,39,0.12)';
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        pts.forEach(function (pt) { ctx.lineTo(pt[0], pt[1]); });
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8;
        ctx.beginPath();
        pts.forEach(function (pt, idx) { if (idx === 0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]); });
        ctx.stroke();

        drawBadge(ctx, padL + gw * 0.18, toY(p.E) - 10, '電池 +E=' + p.E + 'V', pal.vermilion, pal.bg);
        drawBadge(ctx, padL + gw * 0.46, toY(Vmid) - 10, 'R₁降下 −' + fmtNum(V1, 1) + 'V (残' + fmtNum(Vmid, 1) + 'V)', pal.cyan, pal.bg);
        drawBadge(ctx, padL + gw * 0.70, toY(0) - 14, 'R₂降下 → 0V', pal.amber, pal.bg);
      } else {
        // Parallel: two branches both dropping from E to 0 with widths proportional to I1, I2
        const I1 = p.E / p.R1, I2 = p.E / p.R2;
        const b1X = padL + gw * 0.22, b2X = padL + gw * 0.62;
        const w1 = Math.min(90, 22 + I1 * 6), w2 = Math.min(90, 22 + I2 * 6);
        const hE = toY(0) - toY(p.E);
        ctx.fillStyle = 'rgba(11,122,158,0.22)';
        ctx.fillRect(b1X, toY(p.E), w1, hE);
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2;
        ctx.strokeRect(b1X, toY(p.E), w1, hE);

        ctx.fillStyle = 'rgba(184,123,24,0.22)';
        ctx.fillRect(b2X, toY(p.E), w2, hE);
        ctx.strokeStyle = pal.amber; ctx.lineWidth = 2;
        ctx.strokeRect(b2X, toY(p.E), w2, hE);

        // Top rail E
        ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(padL, toY(p.E)); ctx.lineTo(W - padR, toY(p.E)); ctx.stroke();

        drawBadge(ctx, b1X, toY(p.E) - 10, 'R₁: I₁=' + fmtNum(I1, 2) + 'A', pal.cyan, pal.bg);
        drawBadge(ctx, b2X, toY(p.E) - 10, 'R₂: I₂=' + fmtNum(I2, 2) + 'A', pal.amber, pal.bg);
        drawBadge(ctx, padL + 8, H - 16, '並列はどちらも落差 E=' + p.E + 'V 共通・合計 I=' + fmtNum(I1 + I2, 2) + 'A', pal.vermilion, pal.bg);
      }
      ctx.restore();
    }
  });
})(window);
