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
})(window);
