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

  R.registerDoc('cubic', {
    guide: {
      pattern: '3次関数 f(x) = ax^{3} + bx + c が[[極値]]をもつための条件を、[[導関数]] f′(x) の[[判別式]]から導け。',
      triggers: [
        { label: '極値あり (a=1, b=−3)', params: { a: 1, b: -3, c: 0 } },
        { label: '臨界 D=0 (b=0)', params: { a: 1, b: 0, c: 0 } },
        { label: '単調増加 (b=2)', params: { a: 1, b: 2, c: 0 } },
        { label: '反転 (a=−1, b=3)', params: { a: -1, b: 3, c: 0 } }
      ],
      steps: [
        'まず微分して[[導関数]] f′(x) = 3ax^{2} + b を求める。',
        'f′(x) = 0 が異なる2つの実数解をもつ条件は x^{2} = -\\frac{b}{3a} > 0、すなわち ab < 0（[[判別式]] D = -12ab > 0）。',
        '極値を与える x = ±\\sqrt{-\\frac{b}{3a}} の中点 x = 0 が[[変曲点]]となり、グラフは常に点対称になる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[導関数]] f′(x)', text: 'f′(x) = 3ax^{2} + b。グラフの各点での接線の傾きを表す 2次関数。' },
        { sym: '[[極値]]', text: 'f′(x) の符号が +→− または −→+ へ切り替わる点。単なる f′(x)=0（重解）では極値にならない。' },
        { sym: '[[変曲点]]', text: 'f″(x) = 6ax = 0 となる x = 0。すべての3次関数は変曲点に関して 180° 点対称。' }
      ],
      essence: '3次関数の形は「2次関数 f′(x) が x軸と2回交わるか」だけで決まります。シアン色の破線 f′(x) が x軸を突き抜ける点が、赤い本体グラフの山（極大）と谷（極小）の真上・真下に必ず一致します。',
      proof: {
        title: '図解証明：f′(x) の符号変化と極値の発生条件',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="16" y1="74" x2="304" y2="74" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="df">' +
          '<path d="M 46 20 Q 160 146 274 20" fill="none" stroke="#0B7A9E" stroke-width="1.8" stroke-dasharray="5 3"/>' +
          '<text x="278" y="26" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">f′(x)</text>' +
          '<text x="64" y="64" font-family="monospace" font-size="11" fill="#0B7A9E" font-weight="700">+</text>' +
          '<text x="160" y="96" text-anchor="middle" font-family="monospace" font-size="11" fill="#0B7A9E" font-weight="700">−</text>' +
          '<text x="256" y="64" font-family="monospace" font-size="11" fill="#0B7A9E" font-weight="700">+</text>' +
          '</g>' +
          '<g data-hl="roots">' +
          '<line x1="100" y1="22" x2="100" y2="124" stroke="#B87B18" stroke-width="1.2" stroke-dasharray="3 3"/>' +
          '<line x1="220" y1="22" x2="220" y2="124" stroke="#B87B18" stroke-width="1.2" stroke-dasharray="3 3"/>' +
          '<circle cx="100" cy="74" r="3.5" fill="#B87B18"/>' +
          '<circle cx="220" cy="74" r="3.5" fill="#B87B18"/>' +
          '<text x="100" y="135" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18">x=α</text>' +
          '<text x="220" y="135" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18">x=β</text>' +
          '</g>' +
          '<g data-hl="fx">' +
          '<path d="M 38 122 C 74 28, 124 28, 160 74 C 196 120, 246 120, 282 26" fill="none" stroke="#D64527" stroke-width="2.4"/>' +
          '<circle cx="100" cy="40" r="4" fill="#D64527"/>' +
          '<circle cx="220" cy="108" r="4" fill="#D64527"/>' +
          '<text x="100" y="28" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">極大</text>' +
          '<text x="220" y="122" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">極小</text>' +
          '</g>' +
          '<g data-hl="inf">' +
          '<circle cx="160" cy="74" r="4" fill="#1B1E23" stroke="#FFFFFF" stroke-width="1.2"/>' +
          '<text x="160" y="64" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#5A6370" font-weight="700">変曲点</text>' +
          '</g>' +
          '</svg>',
        steps: [
          {
            label: '1. 導関数をとる',
            hl: ['df'],
            math: 'f′(x) = 3ax^{2} + b',
            note: '元の3次関数を微分すると、傾きを表す2次関数（放物線）が得られる。'
          },
          {
            label: '2. 2実数解の条件',
            hl: ['df', 'roots'],
            math: 'D = 0^{2} - 4(3a)(b) = -12ab > 0 \\iff x = ±\\sqrt{-\\frac{b}{3a}}',
            note: 'f′(x) = 0 が異なる2解 α, β をもつとき、x軸を挟んで符号が + → − → + と反転する。'
          },
          {
            label: '3. 極大・極小が出現',
            hl: ['roots', 'fx'],
            math: 'f′(α)=0 (+\\to -) \\Rightarrow 極大, \\quad f′(β)=0 (-\\to +) \\Rightarrow 極小',
            note: '傾きが正から負へ変わる α が山（極大）、負から正へ変わる β が谷（極小）になる。'
          },
          {
            label: '4. 変曲点の対称性',
            hl: ['fx', 'inf'],
            math: 'f″(x) = 6ax = 0 \\iff x = \\frac{α+β}{2} = 0',
            note: '極大と極小のちょうど中点が[[変曲点]]となり、曲線全体が点対称に配置される。'
          }
        ]
      },
      pitfalls: [
        {
          ng: '× 「極値をもつ条件」を D ≥ 0 として重解を含めてしまう',
          ok: '○ D = 0（重解）では f′(x) の符号が変わらず、単調増加の途中に水平接線が1点あるだけなので必ず D > 0（厳密不等号）。'
        },
        {
          ng: '× a = 0 の退化ケースを確認せず 3次関数として扱う',
          ok: '○ 係数に文字がある問題では、a ≠ 0 の前提条件を必ず確認する。'
        }
      ],
      apply: [
        {
          title: '応用①：D = 0 の瞬間（極値が合体して消える）',
          desc: 'b を −3 から 0 へ動かすと、2つの極値が中央で衝突し、x=0 が水平変曲点へ変化する。',
          action: '盤面へ反映 (D=0)',
          params: { a: 1, b: 0, c: 0 }
        },
        {
          title: '応用②：定数項 c で実数解の個数を数える',
          desc: 'a=1, b=−3 で極大値 2・極小値 −2。c を上下に動かすと f(x)=0 の実数解が 3個→2個→1個へ変わる。',
          action: '盤面へ反映 (接する c=2)',
          params: { a: 1, b: -3, c: 2 }
        }
      ]
    }
  });

})(window);
