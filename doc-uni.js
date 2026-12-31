(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

  R.registerDoc('matrix', {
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
    }
  });


  R.registerTags('matrix', ['行列式', '線形変換', '固有値', '逆行列と面積比']);

  R.registerQuiz('matrix', [
    {
      cat: '大1線形',
      q: '2×2行列 A の[[行列式]] det A = 0 であるとき、線形変換の幾何学的な意味は？',
      choices: ['90°回転する', '面積が2倍になる', '空間が直線や点へ潰れ逆行列がない', '鏡映反転する'],
      ans: 2,
      exp: '単位正方形の写像先の面積 |det A| が 0 になるため、元の座標を一意に復元できない。',
      payload: { moduleId: 'matrix', params: { a: 1.2, b: 0.6, c: 0.8, d: 0.4 } }
    }
  ]);

})(window);
