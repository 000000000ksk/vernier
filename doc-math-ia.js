(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

  R.registerDoc('quadratic', {
    guide: {
      pattern: '閉区間 0 ≤ x ≤ 2 における 2次関数 y = a(x − p)^{2} + q の最大値・最小値を、[[定義域]]と軸 x = p の位置関係で場合分けせよ。',
      triggers: [
        { label: '軸が左外 (p = −0.6)', params: { a: 1, p: -0.6, q: -1 } },
        { label: '軸が中央 (p = 1.0)', params: { a: 1, p: 1, q: -1 } },
        { label: '軸が右外 (p = 2.6)', params: { a: 1, p: 2.6, q: -1 } },
        { label: '上に凸 (a = −1)', params: { a: -1, p: 1, q: 1.5 } }
      ],
      steps: [
        '式を[[平方完成]]して y = a(x − p)^{2} + q の形にし、軸 x = p と頂点 (p, q) を確定する。',
        '下に凸 (a > 0) の最小値は「軸が[[定義域]] [0, 2] の左外 (p < 0)・内部 (0 ≤ p ≤ 2)・右外 (p > 2)」の3パターンで切り替わる。',
        '最大値は「軸が区間の中央 x = \\frac{0 + 2}{2} = 1 より左か右か」で決まる（p = 1 が両端等値の臨界点）。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'a の符号', text: 'a > 0 なら下に凸（谷型）、a < 0 なら上に凸（山型）。a = 0 で 2次関数ではなく直線になる。' },
        { sym: '軸 x = p', text: '放物線の左右対称の中心線。[[平方完成]]で標準形に直すと一発で読める。' },
        { sym: '[[定義域]] [0, 2]', text: 'x が動ける範囲。グラフ全体ではなく、この区間に切り取られた実線部分だけで最大・最小を読む。' }
      ],
      essence: '放物線は「軸 x = p からの距離 |x − p| が大きいほど、下に凸なら高く（上に凸なら低く）なる」という単純な距離のルールだけで動いています。だから最小値は「軸に一番近い点」、最大値は「軸から一番遠い端点」を探すだけで必ず解けます。',
      proof: {
        title: '図解証明：平方完成の幾何学と軸の公式',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="sq1">' +
          '<rect x="18" y="22" width="66" height="66" fill="rgba(11,122,158,0.16)" stroke="#0B7A9E" stroke-width="1.6"/>' +
          '<text x="51" y="59" text-anchor="middle" font-family="monospace" font-size="13" fill="#0B7A9E" font-weight="700">x²</text>' +
          '<text x="51" y="16" text-anchor="middle" font-family="monospace" font-size="10" fill="#5A6370">x</text>' +
          '<text x="11" y="58" text-anchor="middle" font-family="monospace" font-size="10" fill="#5A6370">x</text>' +
          '</g>' +
          '<g data-hl="sq2">' +
          '<rect x="84" y="22" width="28" height="66" fill="rgba(214,69,39,0.16)" stroke="#D64527" stroke-width="1.5"/>' +
          '<rect x="18" y="88" width="66" height="28" fill="rgba(214,69,39,0.16)" stroke="#D64527" stroke-width="1.5"/>' +
          '<text x="98" y="59" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">b/2a·x</text>' +
          '<text x="51" y="106" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">b/2a·x</text>' +
          '</g>' +
          '<g data-hl="sq3">' +
          '<rect x="84" y="88" width="28" height="28" fill="rgba(184,123,24,0.28)" stroke="#B87B18" stroke-width="1.6" stroke-dasharray="3 2"/>' +
          '<text x="98" y="106" text-anchor="middle" font-family="monospace" font-size="9" fill="#B87B18" font-weight="700">+(b/2a)²</text>' +
          '</g>' +
          '<g data-hl="axis">' +
          '<line x1="158" y1="112" x2="304" y2="112" stroke="#808B99" stroke-width="1"/>' +
          '<path d="M 176 34 Q 230 144 284 34" fill="none" stroke="#D64527" stroke-width="2"/>' +
          '<line x1="230" y1="22" x2="230" y2="122" stroke="#0B7A9E" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<circle cx="230" cy="89" r="4" fill="#B87B18"/>' +
          '<text x="230" y="16" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">軸 x = -b/2a</text>' +
          '<text x="230" y="132" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18">頂点 (p, q)</text>' +
          '</g>' +
          '</svg>',
        steps: [
          {
            label: '1. x² をくくる',
            hl: ['sq1'],
            math: 'y = a\\left(x^{2} + \\frac{b}{a}x\\right) + c',
            note: 'まず2次の係数 a で x の項だけをくくり、1辺が x の正方形を作る。'
          },
          {
            label: '2. 長方形を2分割',
            hl: ['sq1', 'sq2'],
            math: '\\frac{b}{a}x = \\frac{b}{2a}x + \\frac{b}{2a}x',
            note: '1次の項を半分ずつ縦・横に貼り付けると、大きな正方形の「右下だけ欠けた形」になる。'
          },
          {
            label: '3. 欠けた角を足して引く',
            hl: ['sq1', 'sq2', 'sq3'],
            math: 'y = a\\left(x + \\frac{b}{2a}\\right)^{2} - \\frac{b^{2} - 4ac}{4a}',
            note: '欠けた小正方形 (\\frac{b}{2a})^{2} を足して同じ分だけ引くことで、完全な2乗（[[平方完成]]）が完成する。'
          },
          {
            label: '4. 軸と頂点を読む',
            hl: ['axis'],
            math: 'p = -\\frac{b}{2a}, \\quad q = -\\frac{b^{2}-4ac}{4a}',
            note: '2乗の中身が 0 になる x = p が対称軸。ここから[[定義域]]との距離だけで最大・最小が決まる。'
          }
        ]
      },
      pitfalls: [
        {
          ng: '× 最小値と最大値で同じ 3パターンの場合分けをしてしまう',
          ok: '○ 下に凸では「最小値は軸と両端（0, 2）の3分割」「最大値は軸と中央（1）の2分割」と基準点が異なる。'
        },
        {
          ng: '× a < 0（上に凸）のときに最大・最小のルールを反転し忘れる',
          ok: '○ 上に凸は上下逆転するため、最大値が3分割、最小値が中央基準の2分割になる。'
        }
      ],
      apply: [
        {
          title: '応用①：最大値が両端で同時に現れる瞬間',
          desc: '軸を区間の中央 p = 1 に合わせると f(0) = f(2) となり、最大値が切り替わる分岐点を体感できる。',
          action: '盤面へ反映 (p=1.0)',
          params: { a: 1, p: 1, q: -1 }
        },
        {
          title: '応用②：上に凸での最大値・最小値の逆転',
          desc: 'a = −1 に切り替えると頂点が「最大値」に変わり、端点が「最小値」へ入れ替わる。',
          action: '盤面へ反映 (a=−1)',
          params: { a: -1, p: 0.7, q: 1.5 }
        }
      ]
    }
  });

  R.registerDoc('normal_dist', {
    guide: {
      pattern: '正規分布 N(μ, σ^{2}) に従う確率変数 X を[[標準化]]し、境界値 x 以下の確率 P(X ≤ x) を求めよ。',
      triggers: [
        { label: '標準正規 +1σ (84.1%)', params: { mu: 0, sig: 1, x: 1 } },
        { label: '標準正規 +2σ (97.7%)', params: { mu: 0, sig: 1, x: 2 } },
        { label: '中央 Z=0 (50.0%)', params: { mu: 0, sig: 1, x: 0 } },
        { label: 'ばらつき小 (σ=0.6)', params: { mu: 0.5, sig: 0.6, x: 1.1 } }
      ],
      steps: [
        '分布の中心が平均 μ、裾の広がりが[[標準偏差]] σ（変曲点が μ ± σ の位置）。',
        'Z = \\frac{X − μ}{σ} と[[標準化]]することで、どんな平均・ばらつきの問題も標準正規分布 N(0, 1) へ変換できる。',
        '±1σ に約 68.3%、±2σ に約 95.4%（片側 2.3%）、±3σ に約 99.7% が収まる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[標準化]] Z', text: 'Z = \\frac{X − μ}{σ}。「平均から標準偏差いくつ分離れているか」を表す共通ものさし。' },
        { sym: '[[標準偏差]] σ', text: 'σ が小さいほど山は鋭く高くなり、σ が大きいほど平たく横に広がる（全面積は常に 1）。' }
      ],
      essence: '正規分布の曲線の下の全面積は常に 1（100%）です。平均 μ を引いて中心を 0 に合わせ、σ で割って横幅を 1 に揃える操作が「標準化」です。',
      proof: {
        title: '図解証明：標準化 Z = (X − μ)/σ の平行移動と伸縮',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="16" y1="108" x2="304" y2="108" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="raw">' +
          '<path d="M 104 108 C 148 106, 166 46, 200 46 C 234 46, 252 106, 296 108" fill="rgba(11,122,158,0.14)" stroke="#0B7A9E" stroke-width="1.8"/>' +
          '<line x1="200" y1="46" x2="200" y2="108" stroke="#0B7A9E" stroke-dasharray="3 2"/>' +
          '<text x="200" y="122" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">μ</text>' +
          '</g>' +
          '<g data-hl="std">' +
          '<path d="M 48 108 C 82 106, 94 26, 118 26 C 142 26, 154 106, 188 108" fill="rgba(214,69,39,0.16)" stroke="#D64527" stroke-width="2.2"/>' +
          '<line x1="118" y1="26" x2="118" y2="108" stroke="#D64527" stroke-dasharray="3 2"/>' +
          '<text x="118" y="122" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">Z = 0</text>' +
          '</g>' +
          '<g data-hl="arrow">' +
          '<line x1="196" y1="36" x2="128" y2="36" stroke="#B87B18" stroke-width="1.8"/>' +
          '<text x="162" y="28" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">−μ, ÷σ</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 平均 μ を引く', hl: ['raw', 'arrow'], math: 'E(X - μ) = μ - μ = 0', note: '中心を 0 へ平行移動しても、データのばらつき σ は変わらない。' },
          { label: '2. 標準偏差 σ で割る', hl: ['arrow', 'std'], math: 'V\\left(\\frac{X-μ}{σ}\\right) = \\frac{σ^{2}}{σ^{2}} = 1', note: '横幅を 1/σ 倍に縮めると分散が 1 になり、標準正規分布 N(0, 1) に一致する。' },
          { label: '3. 面積は不変', hl: ['std'], math: 'P(X \\le x) = P\\left(Z \\le \\frac{x-μ}{σ}\\right)', note: '横を縮めたぶん縦が σ 倍に伸びるため、確率面積は完全に保存される。' }
        ]
      },
      pitfalls: [
        { ng: '× N(μ, σ²) の第2引数を「標準偏差 σ」だと思ってそのまま割ってしまう', ok: '○ N(μ, σ²) の第2引数は「分散 σ²」。標準化で割るのは必ずルートをとった σ。' }
      ],
      apply: [
        { title: '応用：偏差値 60 はちょうど +1σ（上位 15.9%）', desc: 'μ=0, σ=1, x=1 にすると累積 84.1%（上位 15.9%）が確認できる。', action: '盤面へ反映 (+1σ)', params: { mu: 0, sig: 1, x: 1 } }
      ]
    }
  });

  R.registerTags('quadratic', ['軸が動く', '定義域の端', '最大最小', '平方完成']);
  R.registerTags('normal_dist', ['標準化', '偏差値', '正規分布', '68-95-99.7']);

  R.registerQuiz('quadratic', [
    {
      cat: '高数I',
      q: '下に凸の2次関数 y = (x−p)^{2} + q が閉区間 [0, 2] で最大値を両端 x=0, 2 で同時にとる軸 p は？',
      choices: ['p = 0', 'p = 1', 'p = 2', 'p = −1'],
      ans: 1,
      exp: '軸が区間の中央 p = \frac{0+2}{2} = 1 にあるとき、両端からの距離が等しくなり f(0) = f(2) となる。',
      payload: { moduleId: 'quadratic', params: { a: 1, p: 1, q: -1 } }
    }
  ]);
  R.registerQuiz('normal_dist', [
    {
      cat: '高数B',
      q: '平均 μ、[[標準偏差]] σ の正規分布で、区間 [μ−σ, μ+σ] にデータが含まれる割合は約何％か？',
      choices: ['約 50%', '約 68%', '約 95%', '約 99.7%'],
      ans: 1,
      exp: '1σ 区間が約 68.3%、2σ 区間が約 95.4%、3σ 区間が約 99.7%（68-95-99.7 則）。',
      payload: { moduleId: 'normal_dist', params: { mu: 0, sig: 1, z: 1 } }
    }
  ]);

})(window);
