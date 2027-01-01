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
        { sym: '[[標準偏差]] σ', text: 'σ が小さいほど山は鋭く高くなり、σ が大きいほど平たく横に広がる（全面積は常に 1）。' },
          { sym: '68-95-99.7 則', text: '平均から ±1σ に約 68.3%、±2σ に約 95.4%、±3σ に約 99.7% のデータが収まる。' }
      ],
      essence: '正規分布の曲線の下の全面積は常に 1（100%）です。平均 μ を引いて中心を 0 に合わせ、σ で割って横幅を 1 に揃える「[[標準化]]」を行うと、どんなテストや測定データもたった 1 枚の標準正規分布表で比較・確率計算できるようになります。',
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
        { ng: '× N(μ, σ²) の第2引数を「標準偏差 σ」だと思ってそのまま割ってしまう', ok: '○ N(μ, σ²) の第2引数は「分散 σ²」。標準化で割るのは必ずルートをとった σ。' },
          { ng: '× 標準正規分布表の読み値 P(0 ≤ Z ≤ z) をそのまま「上位確率」と取り違える', ok: '○ 表の値は中央 0 から z までの面積。上位確率（右裾）は必ず 0.5 − p(z) で求める。' }
      ],
      apply: [
        { title: '応用：偏差値 60 はちょうど +1σ（上位 15.9%）', desc: 'μ=0, σ=1, x=1 にすると累積 84.1%（上位 15.9%）が確認できる。', action: '盤面へ反映 (+1σ)', params: { mu: 0, sig: 1, x: 1 } },
          { title: '応用：ばらつき σ が小さいほど山のピークが高くなる', desc: 'σ = 0.6 に縮めると、全面積 1 を保つために中央の高さが急上昇する様子を確認できる。', action: '盤面へ反映 (σ=0.6)', params: { mu: 0, sig: 0.6, x: 0.6 } }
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
      exp: '軸が区間の中央 p = \\frac{0+2}{2} = 1 にあるとき、両端からの距離が等しくなり f(0) = f(2) となる。',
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
      payload: { moduleId: 'normal_dist', params: { mu: 0, sig: 1, x: 1 } }
    }
  ]);



  R.registerDoc('trig_triangle', {
    tags: ['正弦定理', '余弦定理', '外接円と内接円', '鋭角鈍角の判定'],
    guide: {
      pattern: '2辺 a, b と挟角 C から対辺 c・外接円半径 R・内接円半径 r を一貫して求める。',
      triggers: [
        { label: '直角 C=90°', params: { a: 3, b: 4, Cdeg: 90 } },
        { label: '正三角形型 60°', params: { a: 3.2, b: 3.2, Cdeg: 60 } },
        { label: '鈍角 C=120°', params: { a: 3, b: 2.5, Cdeg: 120 } }
      ],
      steps: [
        'まず[[余弦定理]] c^{2} = a^{2} + b^{2} - 2ab\\cos C で第3の辺 c を確定する。',
        '次に[[正弦定理]] \\frac{c}{\\sin C} = 2R から[[外接円]]の半径 R を得る。',
        '面積 S = \\frac{1}{2}ab\\sin C と S = \\frac{1}{2}r(a+b+c) を結び、内接円半径 r を求める。'
      ]
    },
    lesson: {
      basics: [
        { sym: '余弦定理', text: 'c^{2} = a^{2} + b^{2} - 2ab\\cos C（2辺挟角→対辺、または3辺→角）。' },
        { sym: '正弦定理', text: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R（外接円半径と対角ペア）。' },
        { sym: '内接円半径', text: '三角形を内心で3分割した面積和 S = \\frac{1}{2}r(a+b+c) から逆算する。' }
      ],
      essence: '三角形の3辺と3角は互いに独立ではなく、余弦定理（ピタゴラスの定理の一般化）と正弦定理（外接円の直径 2R との比例）という2本の幾何学法則で強く結びついています。面積 S を「2辺挟角」と「内接円による3分割」の2通りで表せば、外接円半径 R も内接円半径 r もすべて同じ図形から一気に決まります。',
      proof: {
        title: '図解証明：余弦定理・外接円 2R・内接円 r の連動',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><g data-hl="R"><circle cx="152" cy="74" r="54" fill="rgba(184,123,24,0.06)" stroke="#B87B18" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="152" cy="74" r="2.5" fill="#B87B18"/><line x1="152" y1="74" x2="202" y2="95" stroke="#B87B18" stroke-width="1.3" stroke-dasharray="3 2"/><text x="184" y="80" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">R</text><text x="216" y="34" font-family="monospace" font-size="9.5" fill="#B87B18">外接円 2R=c/sinC</text></g><g data-hl="tri"><polygon points="104,102 202,95 144,21" fill="rgba(214,69,39,0.10)" stroke="#1B1F24" stroke-width="1.8"/><path d="M 118 101 A 15 15 0 0 0 112 89" fill="none" stroke="#D64527" stroke-width="1.5"/><text x="94" y="114" font-family="monospace" font-size="11" fill="#D64527" font-weight="700">C</text><text x="208" y="106" font-family="monospace" font-size="11" fill="#1B1F24">A</text><text x="140" y="14" font-family="monospace" font-size="11" fill="#1B1F24">B</text><text x="114" y="58" font-family="monospace" font-size="10" fill="#5A6370">a</text><text x="150" y="112" font-family="monospace" font-size="10" fill="#5A6370">b</text><text x="179" y="56" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">c</text></g><g data-hl="r"><circle cx="147" cy="76" r="23" fill="rgba(11,122,158,0.16)" stroke="#0B7A9E" stroke-width="1.7"/><circle cx="147" cy="76" r="2.2" fill="#0B7A9E"/><line x1="147" y1="76" x2="148" y2="99" stroke="#0B7A9E" stroke-width="1.4"/><text x="153" y="92" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">r</text><text x="216" y="122" font-family="monospace" font-size="9.5" fill="#0B7A9E">S=½r(a+b+c)</text></g></svg>',
        steps: [
          { label: '1. 余弦定理で対辺c', hl: 'tri', math: 'c^{2} = a^{2} + b^{2} - 2ab\\cos C', note: '2辺とその間の角から対辺 c を確定する。' },
          { label: '2. 正弦定理で外接円R', hl: 'R', math: 'R = \\frac{c}{2\\sin C}', note: '円周角の定理より弦 c に対する直径 2R が定まる。' },
          { label: '3. 面積等置で内接円r', hl: 'r', math: 'r = \\frac{2S}{a+b+c} = \\frac{ab\\sin C}{a+b+c}', note: '面積の2通りの表現を等置して内接円半径 r を得る。' }
        ]
      },
      pitfalls: [
        { ng: '× sin C の値だけから角 C を 1 つに決め打ちしてしまう', ok: '○ sin C = \\frac{1}{2} は 30° と 150° の 2 候補がある。最大辺と他2辺の2乗和を比べて鈍角の有無を必ず確認する。' },
        { ng: '× 外接円半径 R と内接円半径 r の公式を取り違える', ok: '○ 外接円は正弦定理 2R = \\frac{c}{\\sin C}、内接円は面積分割 S = \\frac{1}{2}r(a+b+c) から逆算する。' }
      ],
      apply: [
        { title: '直角三角形で外心が斜辺の中点に乗る確認', desc: 'C = 90° のとき 2R = c となり外接円の直径が斜辺に一致する。', action: 'C = 90° で確認する', params: { a: 3, b: 4, Cdeg: 90 } },
        { title: '鈍角三角形で外心が外へ飛び出す挙動', desc: 'C = 120° にして cos C < 0 での c の伸びと外心移動を観察する。', action: 'C = 120° で鈍角を観察', params: { a: 3, b: 2.5, Cdeg: 120 } }
      ]
    },
    quizzes: [
      {
        cat: '高数I',
        q: '△ABC の辺 c と対角 C が分かっているとき、[[外接円]]の半径 R を求める[[正弦定理]]は？',
        choices: ['R = \\frac{c}{\\sin C}', 'R = \\frac{c}{2\\sin C}', 'R = 2c\\sin C', 'R = \\frac{c}{2\\cos C}'],
        ans: 1,
        exp: '\\frac{c}{\\sin C} = 2R より、半径 R は直径の半分の \\frac{c}{2\\sin C}。',
        payload: { moduleId: 'trig_triangle', params: { a: 3, b: 4, Cdeg: 90 } }
      }
    ]
  });

  R.registerDoc('prob_bayes', {
    tags: ['条件付き確率', 'ベイズの定理', '偽陽性', '面積図'],
    guide: {
      pattern: '「陽性が出たときに本当に罹患している確率」を面積比 P(A∩B) / P(B) で計算する。',
      triggers: [
        { label: '希少疾患 P(A)=0.04', params: { prior: 0.04, sens: 0.95, fpr: 0.08 } },
        { label: '半々 P(A)=0.50', params: { prior: 0.5, sens: 0.9, fpr: 0.1 } }
      ],
      steps: [
        '単位正方形を縦に事前確率 P(A) と 1−P(A) で分割する。',
        '各領域の中で陽性 B になる高さ（感度と偽陽性率）を掛け、面積 TP・FP を出す。',
        '[[条件付き確率]] P(A|B) = \\frac{TP}{TP + FP} で事後確率を求める。'
      ]
    },
    lesson: {
      basics: [
        { sym: '条件付き確率', text: '分母を全事象 1 から「条件 B が起きた領域」へ絞り込む操作。' },
        { sym: 'ベイズ更新', text: '観測データ B を得て事前確率 P(A) を事後確率 P(A|B) へ改訂する。' }
      ],
      essence: '条件付き確率 P(A|B) とは、全事象の面積 1 を見るのではなく「観測 B が起きた領域（真陽性＋偽陽性）」だけを新しい分母 100% とみなして、そのうち真陽性 A∩B が占める割合を読み直す操作です。事前確率 P(A) が極端に小さいと、偽陽性の母数が膨らむため直感と大きくズレます。',
      proof: {
        title: '図解証明：面積図で見る条件付き確率とベイズ更新',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><rect x="34" y="24" width="210" height="92" fill="rgba(90,99,112,0.05)" stroke="#1B1F24" stroke-width="1.5"/><line x1="88" y1="24" x2="88" y2="116" stroke="#808B99" stroke-width="1.1" stroke-dasharray="3 2"/><text x="61" y="16" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">P(A)</text><text x="166" y="16" text-anchor="middle" font-family="monospace" font-size="10" fill="#5A6370">P(Ā) = 1−P(A)</text><g data-hl="tp"><rect x="34" y="24" width="54" height="80" fill="rgba(214,69,39,0.22)" stroke="#D64527" stroke-width="1.8"/><text x="61" y="62" text-anchor="middle" font-family="monospace" font-size="11" fill="#D64527" font-weight="700">TP</text><text x="61" y="76" text-anchor="middle" font-family="monospace" font-size="9" fill="#D64527">A∩B</text></g><g data-hl="fp"><rect x="88" y="88" width="156" height="28" fill="rgba(184,123,24,0.22)" stroke="#B87B18" stroke-width="1.6"/><text x="166" y="106" text-anchor="middle" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">FP（偽陽性 Ā∩B）</text><text x="252" y="70" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">P(A|B)=</text><text x="252" y="84" font-family="monospace" font-size="9.5" fill="#0B7A9E">TP/(TP+FP)</text></g></svg>',
        steps: [
            { label: '1. 真陽性 A∩B の面積', hl: 'tp', math: 'P(A\\cap B) = P(A)\\cdot P(B|A)', note: '乗法定理より、本当に陽性（A）かつ検査も陽性（B）になる割合は「事前確率×感度」の積で求まる。' },
            { label: '2. 陽性全体 B を分母に集める', hl: 'fp', math: 'P(B) = P(A)\\cdot P(B|A) + P(\\bar{A})\\cdot P(B|\\bar{A})', note: '検査陽性 B は「真陽性」と「健常者からの偽陽性」の排反な 2 経路の和（全確率の公式）で計算する。' },
            { label: '3. 比率をとって事後確率へ更新', hl: ['tp', 'fp'], math: 'P(A|B) = \\frac{P(A\\cap B)}{P(B)} = \\frac{P(A)P(B|A)}{P(A)P(B|A) + P(\\bar{A})P(B|\\bar{A})}', note: '「陽性が出た世界 B」を新たな全体（分母）に絞り込み、その中で真陽性（分子）が占める割合へ更新する。' }
          ]
      },
      pitfalls: [
        { ng: '× P(B|A) = 95% を見て「陽性なら 95% 病気だ」と逆条件を混同する', ok: '○ 事前確率 P(A) が低いと母数の大きい健常者からの偽陽性 FP が TP を上回り、P(A|B) は大幅に下がる。' },
        { ng: '× 分母を全事象 1 のままにして P(A∩B) と P(A|B) を取り違える', ok: '○ 条件付き確率の分母は「条件 B が起きた全体（TP + FP）」へ絞り込む。' }
      ],
      apply: [
        { title: 'ベースレート錯誤の体感', desc: '感度95%でも事前確率4%・偽陽性8%なら事後確率は33%程度に留まる。', action: 'ベースレート錯誤を実験', params: { prior: 0.04, sens: 0.95, fpr: 0.08 } },
        { title: '事前確率が高い集団でのベイズ更新', desc: '有病率 P(A) = 0.50 まで上げると偽陽性母数が減り、事後確率 P(A|B) が 90% 超へ急上昇する。', action: '高事前確率 50% で比較', params: { prior: 0.5, sens: 0.95, fpr: 0.08 } }
      ]
    },
    quizzes: [
      {
        cat: '高数A',
        q: '事象 B が起きたもとで A が起きる[[条件付き確率]] P_{B}(A) の定義式は？',
        choices: ['P(A)P(B)', '\\frac{P(A\\cap B)}{P(B)}', '\\frac{P(A\\cap B)}{P(A)}', 'P(A) + P(B)'],
        ans: 1,
        exp: '条件 B が分母（新しい全事象）になるため \\frac{P(A\\cap B)}{P(B)}。',
        payload: { moduleId: 'prob_bayes', params: { prior: 0.1, sens: 0.95, fpr: 0.1 } }
      }
    ]
  });

  R.registerDoc('integer_euclid', {
    tags: ['ユークリッドの互除法', '不定方程式', '互いに素', '最大公約数'],
    guide: {
      pattern: '1次不定方程式 ax + by = c の解の存在判定と、互除法による特殊解の発見。',
      triggers: [
        { label: '互いに素 18, 11', params: { a: 18, b: 11, c: 3 } },
        { label: '解なし 12, 8, c=3', params: { a: 12, b: 8, c: 3 } }
      ],
      steps: [
        '[[ユークリッドの互除法]]で長方形 a×b から正方形を切り取り gcd(a, b) を求める。',
        'c が gcd(a, b) の倍数なら整数解が存在し、倍数でなければ解なし。',
        '割り算の式を逆代入して特殊解 (x_{0}, y_{0}) を1組見つけ、一般解へ広げる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '互除法の原理', text: 'a = bq + r のとき gcd(a, b) = gcd(b, r) が成り立つ。' },
        { sym: '解の存在条件', text: 'ax + by = c が整数解をもつ ⇔ c が gcd(a, b) の倍数。' }
      ],
      essence: '長方形 a×b から1辺 b の正方形を可能な限り切り取っても、残りの長方形 b×r をぴったり敷き詰められる最大正方形の1辺は変わりません。これが gcd(a, b) = gcd(b, r) の幾何学的な正体であり、割り算の式を逆に辿るだけで 1次不定方程式 ax + by = gcd(a, b) の特殊解が機械的に復元できます。',
      proof: {
        title: '図解証明：正方形の敷き詰めと互除法の原理',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><rect x="28" y="20" width="184" height="104" fill="none" stroke="#1B1F24" stroke-width="1.6"/><g data-hl="sq1"><rect x="28" y="20" width="104" height="104" fill="rgba(11,122,158,0.16)" stroke="#0B7A9E" stroke-width="1.7"/><text x="80" y="76" text-anchor="middle" font-family="monospace" font-size="12" fill="#0B7A9E" font-weight="700">b × b</text><text x="80" y="14" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E">b</text><text x="16" y="76" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#1B1F24">b</text></g><g data-hl="sq2"><rect x="132" y="20" width="80" height="80" fill="rgba(214,69,39,0.16)" stroke="#D64527" stroke-width="1.6"/><text x="172" y="64" text-anchor="middle" font-family="monospace" font-size="11" fill="#D64527" font-weight="700">r₁ × r₁</text><text x="172" y="14" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527">r₁ = a−bq</text></g><g data-hl="sq3"><rect x="132" y="100" width="24" height="24" fill="rgba(184,123,24,0.32)" stroke="#B87B18" stroke-width="1.6"/><rect x="156" y="100" width="24" height="24" fill="rgba(184,123,24,0.20)" stroke="#B87B18" stroke-width="1.2"/><rect x="180" y="100" width="24" height="24" fill="rgba(184,123,24,0.20)" stroke="#B87B18" stroke-width="1.2"/><text x="224" y="62" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">最小正方形</text><text x="224" y="78" font-family="monospace" font-size="10" fill="#B87B18">= gcd(a, b)</text><text x="224" y="108" font-family="monospace" font-size="9.5" fill="#5A6370">r = 0 で停止</text></g></svg>',
        steps: [
          { label: '1. 正方形 b×b を切り取る', hl: 'sq1', math: 'a = b\\cdot q + r', note: '大きい長方形から1辺 b の正方形を可能な限り切り取る。' },
          { label: '2. 残り b×r で繰り返す', hl: 'sq2', math: 'gcd(a, b) = gcd(b, r)', note: '残った長方形 b×r を敷き詰められる最大正方形が元の長方形も敷き詰める。' },
          { label: '3. 余り 0 で gcd 確定', hl: 'sq3', math: 'r = 0 \\Rightarrow 直前の辺が gcd', note: '余りが 0 になった瞬間の正方形の1辺が最大公約数。' }
        ]
      },
      pitfalls: [
        { ng: '× ax + by = c の特殊解を 1 つ見つけただけで一般解の k の係数を忘れる', ok: '○ 互いに素なら (x − x₀) = bk, (y − y₀) = −ak のように係数がクロスして符号が逆になる。' },
        { ng: '× c が gcd(a, b) の倍数か確認せず互除法を回し続ける', ok: '○ まず gcd(a, b) で c が割り切れるか確認し、割り切れなければ即「整数解なし」と判定する。' }
      ],
      apply: [
        { title: '解が存在しないケースの確認', desc: '12x + 8y = 3 は左辺が必ず4の倍数になるため整数解をもたない。', action: '解なしの条件を確認', params: { a: 12, b: 8, c: 3 } },
        { title: '互いに素なペアで特殊解を逆算する', desc: 'a = 17, b = 11, c = 1 は gcd = 1 なので必ず整数解が存在し、タイル分割が 1×1 まで細分化される。', action: '互いに素 (17, 11) で実験', params: { a: 17, b: 11, c: 1 } }
      ]
    },
    quizzes: [
      {
        cat: '高数A',
        q: '1次不定方程式 ax + by = c（a, b, c は整数）が整数解をもつ必要十分条件は？',
        choices: ['a と b が等しい', 'c が gcd(a, b) の倍数である', 'a + b = c である', 'c = 0 である'],
        ans: 1,
        exp: '左辺 ax + by は常に gcd(a, b) の倍数になるため、右辺 c もその倍数であることが必要十分。',
        payload: { moduleId: 'integer_euclid', params: { a: 12, b: 8, c: 3 } }
      }
    ]
  });


R.registerDoc('quad_roots_loc', {
    guide: {
      pattern: '2次方程式 f(x) = 0 が指定区間 (p, q) 内に異なる 2 つの実数解をもつための係数条件（[[解の配置]]）を求めよ。',
      triggers: [
        { label: '区間内に2解あり', params: { m: 2.0, k: -1.5, p: 0.0 } },
        { label: '端点 f(p)≤0 で1解外れ', params: { m: 1.0, k: -2.2, p: 0.0 } },
        { label: '重解臨界 D=0', params: { m: 2.0, k: 0.0, p: 0.0 } }
      ],
      steps: [
        '必ず「① [[判別式]] D > 0」「② 軸の位置 p < m < q」「③ 端点の符号 f(p) > 0 かつ f(q) > 0」の 3 条件をセットで並べる。',
        '3 つのうち 1 つでも欠けると「区間外に 2 解」や「1 解だけ区間内」のケースを排除できない。',
        '逆に「区間 (p, q) にちょうど 1 解」なら f(p)f(q) < 0（中間値の定理）だけで D > 0 と軸条件が自動成立する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[解の配置]]', text: '2次方程式の実数解が指定区間のどこに存在するか、放物線のグラフ形状から条件を書き下す定石。' },
        { sym: 'D > 0', text: 'x 軸と異なる 2 点で交わるための前提条件（下に凸なら頂点の y 座標 k < 0 と同値）。' },
        { sym: 'f(p), f(q)', text: '区間の両端でのグラフの高さ。下に凸で両端が正なら、解は区間の外へ逃げられない。' }
      ],
      essence: '解の配置は式を暗記する単元ではなく、「下に凸の放物線を区間 (p, q) の枠内に閉じ込めるには、どこを押さえれば逃げられないか」という幾何学的な囲い込みです。頂点が x 軸より下（D > 0）かつ枠の中（軸条件）にあり、さらに両端の壁（f(p) > 0, f(q) > 0）が x 軸より上にあれば、放物線は必ず枠内で 2 回 x 軸を横切ります。',
      proof: {
        title: '図解証明：3条件（判別式・軸・端点）の役割分担',
        svg: '<svg viewBox="0 0 320 140" class="proof-svg"><rect x="75" y="15" width="170" height="105" fill="#0B7A9E14" stroke="none"/><line x1="20" y1="88" x2="300" y2="88" stroke="#888" stroke-width="1.2"/><line x1="75" y1="15" x2="75" y2="120" stroke="#0B7A9E" stroke-dasharray="4 3" data-hl="end"/><line x1="245" y1="15" x2="245" y2="120" stroke="#0B7A9E" stroke-dasharray="4 3" data-hl="end"/><line x1="160" y1="18" x2="160" y2="125" stroke="#B87B18" stroke-dasharray="3 3" stroke-width="1.6" data-hl="axis"/><path d="M 55 25 Q 160 175 265 25" fill="none" stroke="#D64527" stroke-width="2.4"/><circle cx="160" cy="100" r="4.5" fill="#D64527" data-hl="disc"/><circle cx="75" cy="52" r="4" fill="#0B7A9E" data-hl="end"/><circle cx="245" cy="52" r="4" fill="#0B7A9E" data-hl="end"/><text x="64" y="132" font-size="11" fill="#0B7A9E">p</text><text x="242" y="132" font-size="11" fill="#0B7A9E">q</text><text x="150" y="14" font-size="10" fill="#B87B18">軸 m</text><text x="167" y="106" font-size="10" fill="#D64527">頂点&lt;0</text></svg>',
        steps: [
          { label: '1. 判別式 D > 0', hl: 'disc', math: 'D > 0 \\iff 頂点の y 座標 < 0', note: '放物線が x 軸より下へ潜り込み、異なる 2 交点をもつ保証。' },
          { label: '2. 軸の位置', hl: 'axis', math: 'p < 軸 m < q', note: '2 解の中心が区間外へ飛び出さないように中央を固定する。' },
          { label: '3. 端点の符号', hl: 'end', math: 'f(p) > 0 かつ f(q) > 0', note: '両端で x 軸より上にあれば、2 解は必ず (p, q) の内側に収まる。' }
        ]
      },
      pitfalls: [
        { ng: '× 「2解とも正」の条件で D > 0 と f(0) > 0 だけ書き、軸 > 0 を落とす', ok: '○ 軸 < 0 でも D > 0 かつ f(0) > 0 を満たす「2解とも負」の放物線が作れてしまう。必ず軸の不等式も書く。' },
        { ng: '× 「区間 (p, q) に少なくとも 1 解」をすべて f(p)f(q) < 0 だけで済ませる', ok: '○ f(p)f(q) < 0 は「1解だけ内部」の十分条件に過ぎず、2解とも内部にあるケースや端点解 f(p)=0 を別枠で検討する必要がある。' }
      ],
      apply: [
        { title: '端点符号の崩れを観察する', desc: '軸は区間内でも頂点が深すぎると f(p) ≤ 0 となり、左側の解が区間外へ流出する。', action: 'f(p) ≤ 0 の流出を確認', params: { m: 1.0, k: -2.2, p: 0.0 } },
        { title: '重解臨界 D = 0 を確認する', desc: '頂点の y 座標を 0 に合わせると 2 解が 1 点に合体し、x 軸に接する境界が見える。', action: 'D = 0 の接点へ移動', params: { m: 2.0, k: 0.0, p: 0.0 } }
      ]
    },
    quizzes: [
      {
        cat: '高数I',
        q: '下に凸の2次関数 f(x) = 0 が「異なる2つの正の解」をもつための3条件のうち、誤っているものは？',
        choices: ['判別式 D > 0', '軸の位置 > 0', 'f(0) > 0', 'f(0) < 0'],
        ans: 3,
        exp: 'f(0) < 0 だと x = 0 を挟んで正と負に 1 解ずつ（異符号の 2 解）になってしまう。',
        payload: { moduleId: 'quad_roots_loc', params: { m: 1.0, k: -2.2, p: 0.0 } }
      }
    ]
  });

  R.registerDoc('data_corr', {
    guide: {
      pattern: '2変量データ (x_{i}, y_{i}) の散布図から[[共分散]]と[[相関係数]] r を求め、[[外れ値]]が相関に与える影響を分析せよ。',
      triggers: [
        { label: '強い正の相関 (正常)', params: { ox: 5.0, oy: 5.0, noise: 0.6 } },
        { label: '右下外れ値で相関崩壊', params: { ox: 9.0, oy: 1.2, noise: 0.6 } },
        { label: '左上外れ値で符号逆転', params: { ox: 1.2, oy: 9.0, noise: 0.8 } }
      ],
      steps: [
        '[[相関係数]] r = \\frac{s_{xy}}{s_{x}s_{y}} は必ず −1 ≤ r ≤ 1 に収まり、単位の変換（cm → m など）に依存しない無次元量。',
        '散布図の重心 (\\bar{x}, \\bar{y}) を原点に見立て、第1・第3象限の点は共分散を正へ、第2・第4象限の点は負へ引っ張る。',
        '相関 r が高くても「因果関係」は証明されない（第3の交絡因子の存在に注意）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[共分散]] s_{xy}', text: '各点の偏差の積 (x_{i} − \\bar{x})(y_{i} − \\bar{y}) の平均。正なら右上がり傾向、負なら右下がり傾向。' },
        { sym: '[[相関係数]] r', text: '共分散を標準偏差の積 s_{x}s_{y} で割って −1〜1 に正規化した指標。' },
        { sym: '[[外れ値]]', text: '他のデータ群から大きく離れた点。偏差が二乗や積で効くため r を 1 点で劇的に歪める。' }
      ],
      essence: '相関係数 r は、2つのデータ列を平均で中心化した偏差ベクトル同士の「なす角の余弦 cosθ」そのものです。だから −1 ≤ r ≤ 1 がコーシー・シュワルツの不等式から必然的に成り立ち、たった 1 点でも第2・第4象限の遠方に外れ値が置かれると内積が一気に負へ傾き、見かけの相関が崩壊します。',
      proof: {
        title: '図解証明：重心周りの4象限と偏差積の符号',
        svg: '<svg viewBox="0 0 320 140" class="proof-svg"><line x1="150" y1="15" x2="150" y2="125" stroke="#B87B18" stroke-dasharray="4 3" data-hl="mean"/><line x1="30" y1="70" x2="290" y2="70" stroke="#B87B18" stroke-dasharray="4 3" data-hl="mean"/><rect x="150" y="15" width="130" height="55" fill="#0B7A9E16" data-hl="pos"/><rect x="35" y="70" width="115" height="55" fill="#0B7A9E16" data-hl="pos"/><rect x="150" y="70" width="130" height="55" fill="#D6452718" data-hl="out"/><circle cx="80" cy="105" r="3.5" fill="#222"/><circle cx="115" cy="90" r="3.5" fill="#222"/><circle cx="185" cy="50" r="3.5" fill="#222"/><circle cx="220" cy="34" r="3.5" fill="#222"/><circle cx="258" cy="112" r="5.5" fill="#D64527" data-hl="out"/><text x="156" y="29" font-size="10" fill="#0B7A9E">偏差積 (+)</text><text x="42" y="118" font-size="10" fill="#0B7A9E">偏差積 (+)</text><text x="200" y="116" font-size="10" fill="#D64527">外れ値 (−大)</text><text x="154" y="66" font-size="10" fill="#B87B18">重心</text></svg>',
        steps: [
          { label: '1. 重心で4分割', hl: 'mean', math: '(\\bar{x}, \\bar{y}) を基準に偏差を測る', note: '平均の十字線で散布図を 4 象限に区切る。' },
          { label: '2. 正の偏差積', hl: 'pos', math: '(x_{i}−\\bar{x})(y_{i}−\\bar{y}) > 0', note: '右上・左下の点が多いほど共分散と r は +1 に近づく。' },
          { label: '3. 外れ値の破壊力', hl: 'out', math: 'r = \\frac{s_{xy}}{s_{x}s_{y}}', note: '右下・左上の遠方に 1 点あるだけで巨大な負の積が入り r が急落する。' }
        ]
      },
      pitfalls: [
        { ng: '× 相関係数 r = 0 を「x と y は完全に無関係」と解釈してしまう', ok: '○ r は「直線的な関係」しか測らない。放物線 y = x² のように強い曲線関係があっても r ≈ 0 になる。' },
        { ng: '× データを 2 倍すると相関係数 r も 2 倍になると思い込む', ok: '○ 分子 s_{xy} と分母 s_{x}s_{y} の両方が同じ倍率で掛かるため約分され、正の定数倍で r は不変（負倍なら符号反転）。' }
      ],
      apply: [
        { title: '1点の外れ値で相関を壊す実験', desc: '外れ値を右下 (9.0, 1.2) へ動かすと、残り8点が一直線でも r が急激に低下する。', action: '右下外れ値で実験', params: { ox: 9.0, oy: 1.2, noise: 0.6 } },
        { title: '散布幅を広げて r の鈍化を見る', desc: '外れ値を中央へ戻しつつ基本散布幅を 1.8 に広げ、回帰直線からの散らばりと r の関係を測る。', action: '散布幅 1.8 で確認', params: { ox: 5.0, oy: 5.0, noise: 1.8 } }
      ]
    },
    quizzes: [
      {
        cat: '高数I',
        q: '全データの x の値を 3 倍し、y の値に +10 を加えたとき、相関係数 r はどう変化するか？',
        choices: ['3倍になる', '変化しない', '符号が反転する', '10増える'],
        ans: 1,
        exp: '正の定数倍と平行移動では標準化後の値が不変なので、相関係数 r は一切変化しない。',
        payload: { moduleId: 'data_corr', params: { ox: 5.0, oy: 5.0, noise: 0.7 } }
      }
    ]
  });

  /* 8. 三角形の五心とオイラー線 */
  R.registerDoc('tri_five_centers', {
    guide: {
      pattern: '三角形の[[重心]] G・[[外心]] O・[[内心]] I・[[垂心]] H・[[傍心]] I_A の定義と位置関係（[[オイラー線]] OG:GH=1:2）を一発比較せよ。',
      triggers: [
        { label: '鋭角（O・H が内部）', params: { ax: 0.8, ay: 2.8, ex: 1 } },
        { label: '鈍角（O・H が外部）', params: { ax: 2.8, ay: 1.5, ex: 1 } },
        { label: '二等辺（I もオイラー線上）', params: { ax: 0.0, ay: 2.8, ex: 0 } }
      ],
      steps: [
        '「3頂点から等距離＝外心 O」「3辺から等距離＝内心 I」「中線を 2:1＝重心 G」「対辺へ垂線＝垂心 H」と定義を一対一で紐づける。',
        '鋭角・直角・鈍角で O と H の位置が「内部 → 辺上/頂点 → 外部」へ移る一方、G と I は常に内部にある。',
        'ベクトル問題では外心 O を始点にすると \\vec{OH} = \\vec{OA}+\\vec{OB}+\\vec{OC} = 3\\vec{OG} からオイラー線と OG:GH=1:2 が即座に導ける。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[重心]] G / [[外心]] O', text: 'G は 3 中線の交点（2:1 内分）、O は 3 辺の[[垂直二等分線]]の交点（外接円中心）。' },
        { sym: '[[内心]] I / [[垂心]] H', text: 'I は 3 内角の二等分線の交点（内接円中心）、H は 3 頂点からの垂線の交点。' },
        { sym: '[[傍心]] I_A / [[オイラー線]]', text: '傍心は 1 内角と 2 外角の二等分線の交点。O・G・H は常に一直線（オイラー線）に並ぶ。' }
      ],
      essence: '外心 O を始点に \\vec{OH} = \\vec{OA}+\\vec{OB}+\\vec{OC} と置くと、内積 (\\vec{OH}-\\vec{OA})\\cdot(\\vec{OC}-\\vec{OB}) = |\\vec{OC}|^2 - |\\vec{OB}|^2 = R^2 - R^2 = 0 となり H が垂心と確定します。同時に \\vec{OG} = \\frac{1}{3}\\vec{OH} なので O・G・H が常に 1:2 の一直線上に並びます。',
      proof: {
        title: '図解証明：外心始点ベクトルによるオイラー線 OG:GH = 1:2',
        svg: '<svg viewBox="0 0 320 130" class="proof-svg"><polygon points="150,18 55,108 255,108" fill="none" stroke="#181A1F" stroke-width="1.6"/><line x1="95" y1="68" x2="235" y2="68" stroke="#D64527" stroke-width="2" stroke-dasharray="5 3" data-hl="euler"/><circle cx="110" cy="68" r="5" fill="#0B7A9E" data-hl="oh"/><circle cx="150" cy="68" r="5" fill="#D64527" data-hl="euler"/><circle cx="230" cy="68" r="5" fill="#2E7D32" data-hl="oh"/><text x="102" y="56" font-size="11" fill="#0B7A9E">O</text><text x="144" y="56" font-size="11" fill="#D64527">G</text><text x="224" y="56" font-size="11" fill="#2E7D32">H</text><text x="124" y="86" font-size="10" fill="#181A1F">1</text><text x="186" y="86" font-size="10" fill="#181A1F">2</text></svg>',
        steps: [
          { label: '1. 外心 O を始点に H′ を定義', hl: 'oh', math: '\\vec{OH′} = \\vec{OA} + \\vec{OB} + \\vec{OC}', note: '外接円半径 R より |OA| = |OB| = |OC| = R。' },
          { label: '2. 内積 0 で垂心一致を示す', hl: 'oh', math: '\\vec{AH′} \\cdot \\vec{BC} = |\\vec{OC}|^2 - |\\vec{OB}|^2 = 0', note: '3辺すべてに垂直なため H′ = 垂心 H。' },
          { label: '3. オイラー線 1:2 を確定', hl: 'euler', math: '\\vec{OH} = 3\\vec{OG} \\Rightarrow OG : GH = 1 : 2', note: '正三角形では O=G=H=I が1点に重なる。' }
        ]
      },
      pitfalls: [
        { ng: '× 内心 I もすべての三角形でオイラー線上に乗ると思い込む', ok: '○ 一般の三角形では I はオイラー線上に乗らない（二等辺・正三角形のときだけ一致）。' },
        { ng: '× 外心 O と内心 I の性質を取り違える', ok: '○ 外心＝3頂点から等距離 R、内心＝3辺から等距離 r。' }
      ],
      apply: [
        { title: '鈍角三角形で O・H が飛び出す瞬間', desc: '頂点 A を右へ寄せると鈍角になり、外心 O と垂心 H が一気に三角形の外へ出る。', action: '鈍角三角形で実験', params: { ax: 2.8, ay: 1.5, ex: 1 } },
        { title: '正三角形近くで 4 心一致', desc: '頂点 A を中央上 (0, 2.8) へ戻すと O・G・I・H がほぼ 1 点へ重なる。', action: '正三角形付近で実験', params: { ax: 0.0, ay: 2.8, ex: 0 } }
      ]
    },
    quizzes: [
      {
        cat: '高数A・図形',
        q: 'すべての三角形で外心 O・重心 G・垂心 H が一直線上に並ぶとき、線分比 OG : GH はいくらか？',
        choices: ['1 : 1', '1 : 2', '2 : 1', '1 : 3'],
        ans: 1,
        exp: '外心 O 始点で OH = 3OG が成り立つため、OG : GH = 1 : 2。',
        payload: { moduleId: 'tri_five_centers', params: { ax: 1.2, ay: 2.6, ex: 0 } }
      },
      {
        cat: '高数A・図形',
        q: '鈍角三角形のとき、必ず三角形の「外部」に出る心の組み合わせはどれか？',
        choices: ['重心 G と内心 I', '外心 O と垂心 H', '重心 G と外心 O', '内心 I と垂心 H'],
        ans: 1,
        exp: '重心 G と内心 I は常に内部。外心 O と垂心 H は鈍角三角形で外部へ出る。',
        payload: { moduleId: 'tri_five_centers', params: { ax: 2.9, ay: 1.4, ex: 0 } }
      }
    ]
  });

  /* 9. 円の定理 一発統合 */
  R.registerDoc('circle_theorems', {
    guide: {
      pattern: '円の図形問題で「角度」が出たら[[円周角の定理]]・[[接弦定理]]、「線分の積」が出たら[[方べきの定理]]へ一発変換せよ。',
      triggers: [
        { label: '円周角と中心角 (2θ : θ)', params: { mode: 0, arc: 45, pos: 15 } },
        { label: '接弦定理 (接線と弦＝内対角)', params: { mode: 1, arc: 55, pos: 10 } },
        { label: '方べきの定理 (PA·PB = PT²)', params: { mode: 2, arc: 45, pos: 20 } }
      ],
      steps: [
        '円に接する直線があれば、まず接点 T で「接弦定理（角）」か「PT² = PA·PB（長さ）」を疑う。',
        '同じ弧に対する円周角に同じ印をつけ、隠れた相似三角形を見つける。',
        '方べきの定理を使うときは、必ず「定点 P から円周上の2点までの距離 PA と PB」の積になっているか確認する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[円周角の定理]]', text: '同じ弧に対する円周角はすべて等しく、中心角のちょうど半分（直径なら 90°）。' },
        { sym: '[[接弦定理]]', text: '接線と接点を通る弦がつくる角は、その内部にある弧に対する円周角に等しい。' },
        { sym: '[[方べきの定理]]', text: '定点 P を通る 2 直線が円と交わるとき PA·PB = PC·PD。一方が接線なら PA·PB = PT²。' }
      ],
      essence: '方べきの定理は暗記公式ではなく、円周角の定理や接弦定理から生まれる相似三角形 △ PAT ∽ △ PTB の辺の比 PA : PT = PT : PB を掛け算に直しただけの統一法則です。',
      proof: {
        title: '図解証明：接弦定理 → 相似 → 方べきの定理',
        svg: '<svg viewBox="0 0 320 130" class="proof-svg"><circle cx="205" cy="65" r="44" fill="none" stroke="#181A1F" stroke-width="1.6"/><line x1="35" y1="65" x2="188" y2="24" stroke="#D64527" stroke-width="2" data-hl="tan"/><line x1="35" y1="65" x2="246" y2="79" stroke="#0B7A9E" stroke-width="2" data-hl="sec"/><text x="22" y="70" font-size="11">P</text><text x="188" y="18" font-size="11" fill="#D64527">T</text><text x="155" y="88" font-size="11" fill="#0B7A9E">A</text><text x="252" y="84" font-size="11" fill="#0B7A9E">B</text><text x="46" y="114" font-size="11" fill="#B87B18" data-hl="pow">PA · PB = PT² = d² − R²</text></svg>',
        steps: [
          { label: '1. 接弦定理で角が等しい', hl: 'tan', math: '∠ PTA = ∠ PBT', note: '接線 PT と弦 TA のなす角は弧 TA の円周角に等しい。' },
          { label: '2. 2角相等で相似確定', hl: 'sec', math: '△ PAT ∽ △ PTB', note: '∠P 共通＋接弦定理の角で相似。' },
          { label: '3. 辺の比から方べきの定理', hl: 'pow', math: 'PA : PT = PT : PB \\iff PA \\cdot PB = PT^2', note: '三平方より PT² = d² − R² とも一致。' }
        ]
      },
      pitfalls: [
        { ng: '× PA · AB = PT² と弦の長さ AB を掛けてしまう', ok: '○ 必ず定点 P からの距離 PA × PB（= PA(PA+AB)）を使う。' },
        { ng: '× 接弦定理で角の「外側」の弧の円周角と取り違える', ok: '○ 接線と弦が挟み込む「内側」の弧を見込む円周角と等しい。' }
      ],
      apply: [
        { title: '接弦定理を動点で体感', desc: '動点 φ を動かしても内対角が常に接弦角 θ と一致し続けることを確認。', action: '接弦モードで実験', params: { mode: 1, arc: 55, pos: 10 } },
        { title: '方べきの定理 PA·PB = PT²', desc: '割線の角度 θ を変えても PA×PB が常に PT² とピタッと一致することを数値で確認。', action: '方べきモードで実験', params: { mode: 2, arc: 45, pos: 20 } }
      ]
    },
    quizzes: [
      {
        cat: '高数A・図形',
        q: '円の外部の点 P から接線 PT と割線 PAB を引き、PA = 4, AB = 5 のとき、接線の長さ PT はいくらか？',
        choices: ['2√5', '6', '9', '3'],
        ans: 1,
        exp: 'PB = PA + AB = 9。方べきの定理 PT² = PA·PB = 4×9 = 36 より PT = 6。',
        payload: { moduleId: 'circle_theorems', params: { mode: 2, arc: 45, pos: 0 } }
      },
      {
        cat: '高数A・図形',
        q: '中心角が 110° の弧 AB に対する円周角 θ と、A における接線と弦 AB のなす角の組は？',
        choices: ['55° と 55°', '110° と 55°', '55° と 110°', '70° と 70°'],
        ans: 0,
        exp: '円周角は中心角の半分で 55°、接弦定理より接線と弦のなす角も同じく 55°。',
        payload: { moduleId: 'circle_theorems', params: { mode: 1, arc: 55, pos: 0 } }
      }
    ]
  });

  /* 10. 代表値と箱ひげ図 */
  R.registerDoc('boxplot_stats', {
    guide: {
      pattern: 'ヒストグラムと[[箱ひげ図]]の対応や、[[外れ値]]が[[中央値と平均値]]・[[四分位範囲（IQR）]]に与える影響を一発比較せよ。',
      triggers: [
        { label: '右端に極端な外れ値（平均だけ動く）', params: { out: 100, spread: 8, skew: 0 } },
        { label: '外れ値なし（平均≒中央値）', params: { out: 45, spread: 8, skew: 0 } },
        { label: '散らばり大（箱が長くなる）', params: { out: 50, spread: 16, skew: 0 } }
      ],
      steps: [
        '箱ひげ図の 5 数要約（最小・Q₁・中央値 Q₂・Q₃・最大）がデータを 25% ずつ 4 区間に分けていることを確認する。',
        '箱の長さ（IQR = Q₃ − Q₁）はデータ数ではなく「中央 50% の散らばり」を表す。',
        '右側に長い裾や外れ値がある分布では「中央値 ＜ 平均値」となる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[中央値と平均値]]', text: '平均値は全データの総和÷個数で外れ値に弱く、中央値は順位の真ん中なので外れ値に強い。' },
        { sym: '[[四分位数]] Q₁, Q₂, Q₃', text: 'データを小さい順に 4 等分する 25%・50%・75% の区切り値。' },
        { sym: '[[四分位範囲（IQR）]]', text: 'IQR = Q₃ − Q₁（箱の長さ）。範囲（最大−最小）と違い外れ値に影響されにくい。' }
      ],
      essence: '箱ひげ図はヒストグラムの「面積 25% ごとの区切り」を上から押しつぶした設計図です。箱が短い場所ほどデータがギュッと密集（ヒストグラムの山が高い）しており、外れ値 1 個を動かすと赤い平均線だけが引っ張られ、シアンの箱と中央値はびくともしません。',
      proof: {
        title: '図解証明：五数要約の 25% 分割と外れ値への頑健性',
        svg: '<svg viewBox="0 0 320 120" class="proof-svg"><line x1="30" y1="62" x2="290" y2="62" stroke="#181A1F" stroke-width="2"/><rect x="85" y="44" width="110" height="36" fill="#B87B1822" stroke="#B87B18" stroke-width="2" data-hl="iqr"/><line x1="130" y1="44" x2="130" y2="80" stroke="#0B7A9E" stroke-width="2.6" data-hl="med"/><line x1="168" y1="26" x2="168" y2="94" stroke="#D64527" stroke-width="2" stroke-dasharray="4 2" data-hl="mean"/><circle cx="290" cy="62" r="5" fill="#D64527" data-hl="mean"/><text x="112" y="34" font-size="10" fill="#0B7A9E">中央値</text><text x="172" y="34" font-size="10" fill="#D64527">平均値→</text><text x="108" y="98" font-size="10" fill="#B87B18">IQR (中央50%)</text></svg>',
        steps: [
          { label: '1. 箱の中に中央 50%', hl: 'iqr', math: 'IQR = Q_3 - Q_1', note: '4区間すべてにデータの約 25% ずつが入る。' },
          { label: '2. 中央値は順位で決まる', hl: 'med', math: 'Q_2 = 順位の中央', note: '最大値が 90 から 1000 になっても中央値は動かない。' },
          { label: '3. 平均値だけ外れ値に反応', hl: 'mean', math: '\\bar{x} = \\frac{1}{n}\\sum x_i', note: '外れ値が 1 点ある側へ平均値が大きく引っ張られる。' }
        ]
      },
      pitfalls: [
        { ng: '× 箱が長いクラスほど人数が多いと読み違える', ok: '○ どの箱も中央 50% のデータを含む。箱が長いのは散らばりが大きいだけ。' },
        { ng: '× 箱ひげ図だけで正確な平均値を読み取れると思う', ok: '○ 標準の箱ひげ図に表示されるのは中央値 Q₂ であり、平均値は別途 × 印がない限り確定しない。' }
      ],
      apply: [
        { title: '外れ値 100 で平均値を引っ張る', desc: '外れ値を 100 へ動かすと赤い平均線だけが右へズレ、箱と中央値は動かない。', action: '外れ値 100 で実験', params: { out: 100, spread: 8, skew: 0 } },
        { title: '外れ値なしで平均≒中央値を確認', desc: '外れ値を 45 へ戻すと平均線と中央値線がほぼ重なる。', action: '外れ値なしで実験', params: { out: 45, spread: 8, skew: 0 } }
      ]
    },
    quizzes: [
      {
        cat: '高数I・データ',
        q: '箱ひげ図で「箱（Q₁〜Q₃）」が極端に長いクラスと短いクラスを比較したとき、正しい解釈はどれか？',
        choices: ['箱が長い方が人数が多い', '箱が長い方が中央50%の散らばり（IQR）が大きい', '箱が長い方が平均点が必ず高い', '箱が短い方が最大値が必ず小さい'],
        ans: 1,
        exp: '箱の中には常に全体の約 50% のデータが入るため、箱の長さは中央 50% の散らばり（IQR）を表す。',
        payload: { moduleId: 'boxplot_stats', params: { out: 50, spread: 16, skew: 0 } }
      },
      {
        cat: '高数I・データ',
        q: '右端（大きい側）に極端な外れ値が 1 個混ざったとき、最も大きく値が変化する指標はどれか？',
        choices: ['中央値 Q₂', '四分位範囲 IQR', '平均値', '第1四分位数 Q₁'],
        ans: 2,
        exp: '中央値や四分位数は順位で決まるため外れ値に強いが、平均値は全データの総和を割るため外れ値に大きく引っ張られる。',
        payload: { moduleId: 'boxplot_stats', params: { out: 100, spread: 6, skew: 0 } }
      }
    ]
  });

})(window);
