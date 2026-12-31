(function (global) {
  'use strict';
  const S = global.VernierSpace;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  const MATRIX = {
    id: 'matrix',
    subject: 'uni',
    subjectLabel: '大学初年次',
    field: '線形代数・固有値',
    tag: '大1線形',
    title: '2×2行列と固有値',
    subtitle: '単位正方形の写像・面積倍率 det A・固有方向',
    hint: '基底ベクトル先端 (a,c) / (b,d) を直接ドラッグ可',
    params: [
      { key: 'a', label: '成分 a₁₁', min: -2.5, max: 2.5, step: 0.05, def: 1.4, unit: '', color: 'vermilion' },
      { key: 'b', label: '成分 a₁₂', min: -2.5, max: 2.5, step: 0.05, def: 0.6, unit: '', color: 'cyan' },
      { key: 'c', label: '成分 a₂₁', min: -2.5, max: 2.5, step: 0.05, def: 0.4, unit: '', color: 'amber' },
      { key: 'd', label: '成分 a₂₂', min: -2.5, max: 2.5, step: 0.05, def: 1.1, unit: '', color: 'vermilion' }
    ],
    snaps: { a: [-1, 0, 1], b: [-1, 0, 1], c: [-1, 0, 1], d: [-1, 0, 1] },
    critical: function (p) {
      const det = p.a * p.d - p.b * p.c;
      const tr = p.a + p.d;
      const disc = tr * tr - 4 * det;
      if (Math.abs(det) < 0.05) return { label: '特異行列：det A = 0（面積 0 へ潰れ逆行列なし）', type: 'crit' };
      if (disc < -0.05) return { label: '複素固有値：回転成分あり（実固有方向なし）', type: 'info' };
      if (det < 0) return { label: '向き反転：det A < 0（鏡映を含む変換）', type: 'warn' };
      return null;
    },
    equation: function (p, ak) {
      const det = p.a * p.d - p.b * p.c;
      return 'A = [[' + hl('a', fmtNum(p.a, 1), ak) + ', ' + hl('b', fmtNum(p.b, 1), ak, 'cyan') + '], [' +
        hl('c', fmtNum(p.c, 1), ak, 'amber') + ', ' + hl('d', fmtNum(p.d, 1), ak) + ']]　det = ' + fmtNum(det, 2);
    },
    guide: {
      pattern: '2×2行列 A による線形変換で単位正方形がどう変形されるか調べ、[[固有値]]・[[固有ベクトル]]を求めよ。',
      triggers: [
        { label: '対称・実固有値', params: { a: 1.4, b: 0.6, c: 0.6, d: 1.1 } },
        { label: '特異行列 (det=0)', params: { a: 1.2, b: 0.6, c: 0.8, d: 0.4 } },
        { label: '90°回転 (複素固有値)', params: { a: 0, b: -1, c: 1, d: 0 } },
        { label: 'せん断 (固有値重解)', params: { a: 1, b: 1, c: 0, d: 1 } }
      ],
      steps: [
        '単位基底 \\vec{e}_{1}=(1,0), \\vec{e}_{2}=(0,1) の行き先が、そのまま行列 A の第1列・第2列になる。',
        '[[行列式]] det A = ad − bc の絶対値が面積倍率、符号が向きの保存(+)/反転(−)を表す。',
        '特性方程式 λ^{2} − (a+d)λ + (ad−bc) = 0 を解き、λ = \\frac{(a+d) ± \\sqrt{(a+d)^{2} - 4(ad-bc)}}{2} から[[固有値]]を得る。'
      ]
    },
    lesson: {
      basics: [
        { sym: '列ベクトルの意味', text: '第1列 (a, c) は赤い単位矢印の行き先、第2列 (b, d) は青い単位矢印の行き先。' },
        { sym: '[[行列式]] det A', text: 'det A = ad − bc。面積が何倍になるか。det A = 0 なら1本の直線へ潰れて元に戻せない。' },
        { sym: '[[固有値]]・[[固有ベクトル]]', text: '変換しても向きが変わらず、λ 倍に伸び縮みするだけの特別な方向（黄金の破線）。' }
      ],
      essence: '行列は数字の表ではなく「空間のグリッドをどう引き伸ばし・回転させるか」の設計図です。赤い矢印と青い矢印が張る平行四辺形の面積が [[行列式|det A]]、変換の前後で直線上から外れない不動の軸が [[固有ベクトル]] です。',
      proof: {
        title: '図解証明：固有値方程式 A\\vec{v} = λ\\vec{v} から det(A − λI) = 0 へ',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="112" x2="300" y2="112" stroke="#808B99" stroke-width="1"/>' +
          '<line x1="64" y1="14" x2="64" y2="128" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="sq">' +
          '<rect x="64" y="64" width="48" height="48" fill="rgba(11,122,158,0.12)" stroke="#0B7A9E" stroke-width="1.3" stroke-dasharray="3 2"/>' +
          '<text x="88" y="92" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E">面積 1</text>' +
          '</g>' +
          '<g data-hl="para">' +
          '<polygon points="64,112 162,92 198,32 100,52" fill="rgba(214,69,39,0.14)" stroke="#D64527" stroke-width="1.6"/>' +
          '<text x="132" y="76" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">面積 |det A|</text>' +
          '</g>' +
          '<g data-hl="eig">' +
          '<line x1="40" y1="126" x2="262" y2="18" stroke="#B87B18" stroke-width="1.5" stroke-dasharray="5 3"/>' +
          '<line x1="64" y1="112" x2="128" y2="81" stroke="#B87B18" stroke-width="2.4"/>' +
          '<line x1="64" y1="112" x2="206" y2="43" stroke="#D64527" stroke-width="2.2"/>' +
          '<text x="134" y="94" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">v</text>' +
          '<text x="212" y="42" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">Av = λv</text>' +
          '</g>' +
          '</svg>',
        steps: [
          {
            label: '1. 単位正方形の写像',
            hl: ['sq', 'para'],
            math: 'A\\vec{e}_{1} = (a, c)^{T}, \\quad A\\vec{e}_{2} = (b, d)^{T}',
            note: '元の正方形（面積1）が、2つの列ベクトルが張る平行四辺形（面積 |ad−bc|）へ写る。'
          },
          {
            label: '2. 固有ベクトルの定義',
            hl: ['eig'],
            math: 'A\\vec{v} = λ\\vec{v} \\iff (A - λI)\\vec{v} = \\vec{0}',
            note: '変換しても同じ直線上に留まる非ゼロベクトル \\vec{v} を探す式を右辺ゼロにまとめる。'
          },
          {
            label: '3. 非自明解の条件',
            hl: ['para', 'eig'],
            math: '\\det(A - λI) = 0',
            note: 'もし det(A−λI) ≠ 0 なら逆行列が存在して \\vec{v} = \\vec{0} しか解がない。よって面積が 0 に潰れる必要がある。'
          },
          {
            label: '4. 特性方程式を解く',
            hl: ['eig'],
            math: 'λ^{2} - (a+d)λ + (ad-bc) = 0',
            note: 'トレース (a+d) と行列式 (ad−bc) だけで2次方程式が立ち、固有値 λ が求まる。'
          }
        ]
      },
      pitfalls: [
        {
          ng: '× det A = 0 なのに逆行列 A^{-1} を計算しようとする',
          ok: '○ det A = 0 は空間が1次元へ潰れる変換なので、元の座標を一意に復元できない（逆行列なし）。'
        },
        {
          ng: '× すべての2×2行列に実数の固有ベクトルがあると思う',
          ok: '○ 回転行列のようにすべての矢印の向きが変わる変換では、実数の固有方向は存在しない（複素固有値）。'
        }
      ],
      apply: [
        {
          title: '応用①：特異行列で空間が直線へ潰れる瞬間',
          desc: '第1列と第2列が平行になると平行四辺形の面積が 0 になり、平面全体が1本の直線へ圧縮される。',
          action: '盤面へ反映 (det=0)',
          params: { a: 1.2, b: 0.6, c: 0.8, d: 0.4 }
        },
        {
          title: '応用②：90°回転行列で固有方向が消える',
          desc: 'a=0, b=−1, c=1, d=0 にすると全ベクトルが90°回転するため、黄金の固有軸が消滅する。',
          action: '盤面へ反映 (90°回転)',
          params: { a: 0, b: -1, c: 1, d: 0 }
        }
      ]
    },
    draw: function (ctx, W, H, p, pal, dragInfo) {
      const baseScale = Math.min(W, H) * 0.16;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);
      const is3D = S.cam.mode === '3d';

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-3, 3], [-3, 3], [-1.5, 1.5], ['x', 'y', 'det'], pal);
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      // Transformed grid lines (faint)
      ctx.save();
      ctx.strokeStyle = pal.gridMinor;
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        const p1 = proj.project(p.a * i + p.b * -3, p.c * i + p.d * -3, 0);
        const p2 = proj.project(p.a * i + p.b * 3, p.c * i + p.d * 3, 0);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();

        const q1 = proj.project(p.a * -3 + p.b * i, p.c * -3 + p.d * i, 0);
        const q2 = proj.project(p.a * 3 + p.b * i, p.c * 3 + p.d * i, 0);
        ctx.beginPath(); ctx.moveTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y); ctx.stroke();
      }
      ctx.restore();

      // Unit square reference
      const o0 = proj.project(0, 0, 0);
      const u1 = proj.project(1, 0, 0);
      const u2 = proj.project(1, 1, 0);
      const u3 = proj.project(0, 1, 0);
      ctx.save();
      ctx.strokeStyle = pal.inkMuted;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(o0.x, o0.y); ctx.lineTo(u1.x, u1.y); ctx.lineTo(u2.x, u2.y); ctx.lineTo(u3.x, u3.y); ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Transformed parallelogram
      const e1 = proj.project(p.a, p.c, 0);
      const e2 = proj.project(p.b, p.d, 0);
      const e12 = proj.project(p.a + p.b, p.c + p.d, 0);
      const det = p.a * p.d - p.b * p.c;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(o0.x, o0.y); ctx.lineTo(e1.x, e1.y); ctx.lineTo(e12.x, e12.y); ctx.lineTo(e2.x, e2.y); ctx.closePath();
      ctx.fillStyle = det >= 0 ? pal.cyanSoft : pal.vermilionSoft;
      ctx.fill();
      ctx.strokeStyle = det >= 0 ? pal.cyan : pal.vermilion;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // Real eigendirections (amber dashed lines)
      const tr = p.a + p.d;
      const disc = tr * tr - 4 * det;
      if (disc >= 0) {
        const sq = Math.sqrt(disc);
        const lambdas = [(tr + sq) / 2, (tr - sq) / 2];
        lambdas.forEach(function (lam, idx) {
          let vx = p.b, vy = lam - p.a;
          if (Math.hypot(vx, vy) < 1e-4) { vx = lam - p.d; vy = p.c; }
          if (Math.hypot(vx, vy) < 1e-4) { vx = idx === 0 ? 1 : 0; vy = idx === 0 ? 0 : 1; }
          const len = Math.hypot(vx, vy);
          vx /= len; vy /= len;
          const a1 = proj.project(-vx * 3.5, -vy * 3.5, 0);
          const a2 = proj.project(vx * 3.5, vy * 3.5, 0);
          ctx.save();
          ctx.strokeStyle = pal.amber;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
          ctx.setLineDash([]);
          const lblP = proj.project(vx * 2.1, vy * 2.1, 0);
          ctx.fillStyle = pal.amber;
          ctx.font = '700 10.5px "JetBrains Mono", monospace';
          ctx.fillText('λ' + (idx + 1) + '=' + fmtNum(lam, 2), lblP.x + 6, lblP.y - 6);
          ctx.restore();
        });
      }

      // Basis arrows & handles
      S.drawArrow(ctx, o0.x, o0.y, e1.x, e1.y, pal.vermilion, 2.8, false);
      S.drawArrow(ctx, o0.x, o0.y, e2.x, e2.y, pal.cyan, 2.8, false);
      S.drawHandle(ctx, e1.x, e1.y, pal.vermilion, 'e₁′', pal);
      S.drawHandle(ctx, e2.x, e2.y, pal.cyan, 'e₂′', pal);

      if (dragInfo && dragInfo.active) {
        const tgt = dragInfo.which === 'e2' ? e2 : e1;
        const txt = dragInfo.which === 'e2'
          ? 'b=' + fmtNum(p.b, 2) + ' d=' + fmtNum(p.d, 2)
          : 'a=' + fmtNum(p.a, 2) + ' c=' + fmtNum(p.c, 2);
        S.drawDragCrosshair(ctx, tgt.x, tgt.y, txt, pal, W);
      }
    },
    drag: {
      hit: function (x, y, W, H, p) {
        if (S.cam.mode === '3d') return false;
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.16, 0.5, 0.52);
        const e1 = proj.project(p.a, p.c, 0);
        const e2 = proj.project(p.b, p.d, 0);
        if (Math.hypot(x - e1.x, y - e1.y) < 30) return 'e1';
        if (Math.hypot(x - e2.x, y - e2.y) < 30) return 'e2';
        return false;
      },
      move: function (x, y, W, H, p, setParam, which) {
        const proj = S.makeProjector(W, H, Math.min(W, H) * 0.16, 0.5, 0.52);
        const w = proj.unproject2D(x, y);
        const clamp = function (v) { return Math.max(-2.5, Math.min(2.5, v)); };
        if (which === 'e2') {
          setParam('b', clamp(w.x));
          setParam('d', clamp(w.y));
        } else {
          setParam('a', clamp(w.x));
          setParam('c', clamp(w.y));
        }
      }
    }
  };

  global.VERNIER_CARTRIDGES.push(MATRIX);
})(window);
