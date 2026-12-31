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

(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

  R.registerDoc('trig_circle', {
    guide: {
      pattern: '三角関数 y = A sin(ωx + φ) の振幅・周期・平行移動量を求め、単位円上の点と対応づけよ。',
      triggers: [
        { label: '基本波 (A=1, ω=1)', params: { A: 1, w: 1, phi: 0 } },
        { label: 'cosへ変換 (φ=π/2)', params: { A: 1.5, w: 1, phi: 1.57 } },
        { label: '周期半減 (ω=2)', params: { A: 1.5, w: 2, phi: 0 } },
        { label: '位相反転 (φ=−π/2)', params: { A: 1.5, w: 1, phi: -1.57 } }
      ],
      steps: [
        'まず ω でくくって y = A sin\\left(ω(x + \\frac{φ}{ω})\\right) と変形し、平行移動量 −\\frac{φ}{ω} を読む。',
        '周期は T = \\frac{2π}{ω}（[[弧度法]]）。ω が 2 倍になると波の詰め込みが 2 倍になり周期は半分になる。',
        '左の単位円上の点 (A cos φ, A sin φ) の高さ（y座標）がそのまま x = 0 の波の高さに一致する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '振幅 A', text: '波の最大高さ。y は −A から +A の間を往復する。' },
        { sym: '周期 T = \\frac{2π}{ω}', text: '1サイクル進むのに必要な x の幅。角速度 ω に反比例する。' },
        { sym: '[[位相]] φ', text: 'x = 0 時点のスタート角度。φ = \\frac{π}{2} で sin が cos と完全に一致する。' }
      ],
      essence: '三角関数の正体は「円周上を一定の速さで回る点の影（高さ）」です。3D表示に切り替えると、円柱の上を走るらせんを横から見た影が sin 波であることが一目でわかります。',
      proof: {
        title: '図解証明：単位円の回転角と sin 波の対応',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="14" y1="68" x2="306" y2="68" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="circle">' +
          '<circle cx="62" cy="68" r="40" fill="rgba(11,122,158,0.12)" stroke="#0B7A9E" stroke-width="1.6"/>' +
          '<line x1="62" y1="68" x2="90" y2="40" stroke="#B87B18" stroke-width="2"/>' +
          '<circle cx="90" cy="40" r="4" fill="#D64527"/>' +
          '<text x="72" y="62" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">θ</text>' +
          '</g>' +
          '<g data-hl="proj">' +
          '<line x1="90" y1="40" x2="156" y2="40" stroke="#D64527" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<line x1="90" y1="68" x2="90" y2="40" stroke="#D64527" stroke-width="2"/>' +
          '<text x="122" y="34" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">高さ sin θ</text>' +
          '</g>' +
          '<g data-hl="wave">' +
          '<path d="M 130 68 C 155 12, 185 12, 210 68 C 235 124, 265 124, 290 68" fill="none" stroke="#D64527" stroke-width="2.2"/>' +
          '<circle cx="156" cy="40" r="4" fill="#D64527"/>' +
          '<text x="210" y="128" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">1周期 T = 2π/ω</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 円周上の点', hl: ['circle'], math: 'P = (A\\cos θ, \\ A\\sin θ)', note: '半径 A の円上を角度 θ = ωx + φ で回る点を考える。' },
          { label: '2. 高さを横に写す', hl: ['circle', 'proj'], math: 'y = A\\sin(ωx + φ)', note: '点の y 座標を右側のグラフへ水平に写すと、そのまま正弦波の高さになる。' },
          { label: '3. 1周で1周期', hl: ['wave'], math: 'ωT = 2π \\iff T = \\frac{2π}{ω}', note: '角度が 2π（1周）進んだとき x が進む幅が周期 T になる。' }
        ]
      },
      pitfalls: [
        { ng: '× y = sin(2x + π/2) を x 軸方向へ −π/2 平行移動したと思う', ok: '○ 2 でくくって y = sin(2(x + \\frac{π}{4})) にするため、平行移動は −\\frac{π}{4}。' }
      ],
      apply: [
        { title: '応用：sin と cos の位相関係', desc: 'φ = \\frac{π}{2} に合わせると sin(x + \\frac{π}{2}) = cos x を盤面でそのまま確認できる。', action: '盤面へ反映 (φ=π/2)', params: { A: 1.5, w: 1, phi: 1.57 } }
      ]
    }
  });

  R.registerDoc('circle_line', {
    guide: {
      pattern: '円 x^{2} + y^{2} = r^{2} と直線 y = mx + k の共有点の個数を、[[点と直線の距離]] d と半径 r で判定せよ。',
      triggers: [
        { label: '接線 (d = r)', params: { r: 2, m: 0.75, k: 2.5 } },
        { label: '2点交差 (d < r)', params: { r: 2, m: 0.75, k: 1.2 } },
        { label: '離間 (d > r)', params: { r: 2, m: 0.75, k: 3.2 } },
        { label: '水平接線 (m=0, k=r)', params: { r: 2, m: 0, k: 2 } }
      ],
      steps: [
        '直線を一般形 mx − y + k = 0 へ直し、円の中心 (0, 0) との[[点と直線の距離]] d = \\frac{|k|}{\\sqrt{m^{2} + 1}} を計算する。',
        'd < r なら2点で交わり、d = r なら接線（共有点1個）、d > r なら共有点なし。',
        '弦の長さ L が必要なときは三平方の定理 L = 2\\sqrt{r^{2} - d^{2}} で一発で出る。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[点と直線の距離]] d', text: 'd = \\frac{|k|}{\\sqrt{m^{2}+1}}。中心から直線へ下ろした垂線の長さ。' },
        { sym: '接線条件', text: 'd = r すなわち |k| = r\\sqrt{m^{2}+1}。判別式 D=0 より計算量が大幅に減る。' }
      ],
      essence: '円は「中心からの距離が r の点の集合」なので、直線とぶつかるかどうかは「一番近い点までの距離 d が r 以下か」を見るだけで完結します。',
      proof: {
        title: '図解証明：中心距離 d・半径 r・弦の長さの三平方関係',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="circ">' +
          '<circle cx="160" cy="70" r="48" fill="rgba(11,122,158,0.12)" stroke="#0B7A9E" stroke-width="1.8"/>' +
          '<circle cx="160" cy="70" r="3" fill="#1B1E23"/>' +
          '</g>' +
          '<g data-hl="line">' +
          '<line x1="64" y1="42" x2="256" y2="42" stroke="#D64527" stroke-width="2"/>' +
          '<circle cx="121" cy="42" r="3.5" fill="#D64527"/>' +
          '<circle cx="199" cy="42" r="3.5" fill="#D64527"/>' +
          '</g>' +
          '<g data-hl="tri">' +
          '<polygon points="160,70 160,42 199,42" fill="rgba(184,123,24,0.22)" stroke="#B87B18" stroke-width="1.6"/>' +
          '<text x="150" y="60" text-anchor="end" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">d</text>' +
          '<text x="184" y="64" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">r</text>' +
          '<text x="180" y="34" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">L/2</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 中心から垂線を下ろす', hl: ['circ', 'line'], math: 'd = \\frac{|k|}{\\sqrt{m^{2}+1}}', note: '中心 O から直線へ垂線 OH を下ろすと、長さ d が最短距離になる。' },
          { label: '2. 直角三角形を作る', hl: ['tri'], math: 'd^{2} + \\left(\\frac{L}{2}\\right)^{2} = r^{2}', note: '交点と中心を結ぶ斜辺 r により直角三角形ができ、三平方の定理が成り立つ。' },
          { label: '3. d = r で接線', hl: ['circ', 'line', 'tri'], math: 'L = 2\\sqrt{r^{2}-d^{2}} = 0 \\iff d = r', note: '弦の長さ L が 0 に縮んだ瞬間が接線（共有点1個）である。' }
        ]
      },
      pitfalls: [
        { ng: '× y = mx + k を代入して判別式 D を毎回展開してしまう', ok: '○ d と r の比較なら分数1つで終わり、計算ミスが激減する。' }
      ],
      apply: [
        { title: '応用：傾き m = 0.75 の接線切片 k = 2.5', desc: 'r = 2, m = 0.75 のとき r\\sqrt{m^{2}+1} = 2×1.25 = 2.5 でピタリと接する。', action: '盤面へ反映 (接線)', params: { r: 2, m: 0.75, k: 2.5 } }
      ]
    }
  });

  R.registerDoc('exp_log', {
    guide: {
      pattern: '指数関数 y = a^{x} と対数関数 y = log_{a} x の増減・[[逆関数]]の対称性・底の条件を確認せよ。',
      triggers: [
        { label: '底 a = 2 (増加)', params: { a: 2, x0: 1 } },
        { label: '底 a = 0.5 (減少)', params: { a: 0.5, x0: 1 } },
        { label: '自然対数の底 e', params: { a: 2.72, x0: 0 } },
        { label: '禁止境界 a = 1', params: { a: 1, x0: 1 } }
      ],
      steps: [
        '底の条件は常に a > 0 かつ a ≠ 1。a > 1 で単調増加、0 < a < 1 で単調減少へ反転する。',
        '指数関数は定点 (0, 1) を通り漸近線は y = 0。対数関数は定点 (1, 0) を通り漸近線は x = 0。',
        '2つのグラフは直線 y = x に関して完全に対称（[[逆関数]]の関係）になる。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'a > 1 vs 0 < a < 1', text: '不等式を解くとき、0 < a < 1 なら底を外すと不等号の向きが逆転する。' },
        { sym: '[[逆関数]]', text: 'y = a^{x} の (x, y) を入れ替えたのが y = log_{a} x。グラフは y = x で折り返した鏡像。' }
      ],
      essence: '対数 log_{a} X は「a を何乗したら X になるか」という指数の逆質問です。だから点 (x_{0}, a^{x_{0}}) と点 (a^{x_{0}}, x_{0}) は常に y = x の向かい側にペアで並びます。',
      proof: {
        title: '図解証明：y = x 折り返しによる逆関数の対応',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="108" x2="300" y2="108" stroke="#808B99" stroke-width="1"/>' +
          '<line x1="68" y1="14" x2="68" y2="124" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="mirror">' +
          '<line x1="44" y1="132" x2="180" y2="12" stroke="#B87B18" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<text x="184" y="22" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">y = x</text>' +
          '</g>' +
          '<g data-hl="exp">' +
          '<path d="M 32 104 Q 90 100 132 22" fill="none" stroke="#D64527" stroke-width="2.2"/>' +
          '<circle cx="102" cy="64" r="4" fill="#D64527"/>' +
          '<text x="98" y="54" text-anchor="end" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">(p, q)</text>' +
          '</g>' +
          '<g data-hl="log">' +
          '<path d="M 74 126 Q 94 74 224 52" fill="none" stroke="#0B7A9E" stroke-width="2.2"/>' +
          '<circle cx="122" cy="84" r="4" fill="#0B7A9E"/>' +
          '<line x1="102" y1="64" x2="122" y2="84" stroke="#5A6370" stroke-width="1.2" stroke-dasharray="3 2"/>' +
          '<text x="130" y="92" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">(q, p)</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 指数曲線 y = aˣ', hl: ['exp'], math: 'q = a^{p}', note: '点 (p, q) が指数関数 y = a^{x} 上にあるとき q = a^{p} を満たす。' },
          { label: '2. 対数の定義へ書き換え', hl: ['exp', 'log'], math: 'p = \\log_{a} q', note: '同じ式を p について解くと p = log_{a} q。つまり点 (q, p) が対数曲線上にある。' },
          { label: '3. y = x 対称', hl: ['mirror', 'exp', 'log'], math: '(p, q) \\leftrightarrow (q, p)', note: 'x座標とy座標の入れ替えは幾何学的に直線 y = x に関する対称移動そのもの。' }
        ]
      },
      pitfalls: [
        { ng: '× 対数不等式で真数条件（x > 0）の確認を忘れる', ok: '○ 対数関数は x > 0 の範囲にしか存在しないため、最初に必ず真数条件を書く。' }
      ],
      apply: [
        { title: '応用：0 < a < 1 での減少反転', desc: 'a = 0.5 にすると指数も対数も右下がりへ反転し、大小関係が逆転する。', action: '盤面へ反映 (a=0.5)', params: { a: 0.5, x0: 1 } }
      ]
    }
  });

  R.registerDoc('integral_area', {
    guide: {
      pattern: '放物線 y = ax^{2} と直線 y = mx + k が囲む図形の面積 S を[[1/6公式]]で求めよ。',
      triggers: [
        { label: '標準 (a=1, m=0.5, k=1.5)', params: { a: 1, m: 0.5, k: 1.5 } },
        { label: '水平切断 (m=0, k=2)', params: { a: 1, m: 0, k: 2 } },
        { label: '接線臨界 (S=0)', params: { a: 1, m: 1, k: -0.25 } }
      ],
      steps: [
        '連立方程式 ax^{2} − mx − k = 0 の2解 α, β（α < β）を求める。',
        '囲まれた面積 S = ∫_{α}^{β} {(mx+k) − ax^{2}} dx = −a ∫_{α}^{β} (x−α)(x−β) dx。',
        '[[1/6公式]]より S = \\frac{|a|}{6}(β − α)^{3}。解と係数の関係で (β−α) だけ求めれば解を代入せずに済む。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[1/6公式]]', text: 'S = \\frac{|a|}{6}(β−α)^{3}。直線の傾き m に関係なく、横幅 (β−α) の3乗だけで面積が決まる。' },
        { sym: 'β − α の高速計算', text: '2次方程式 ax^{2}+bx+c=0 の解の差は \\frac{\\sqrt{D}}{|a|}。ルートの中身だけで面積が出る。' }
      ],
      essence: '放物線と直線を一緒に「直線が水平になるようにせん断変形」しても面積は一切変わりません。そのため面積は横幅 (β − α) と放物線の開き具合 a だけで決まります。',
      proof: {
        title: '図解証明：(x−α)(x−β) の平行移動置換で1/6公式を導く',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="108" x2="300" y2="108" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="area">' +
          '<path d="M 80 76 Q 160 128 240 44 L 80 76 Z" fill="rgba(214,69,39,0.22)" stroke="#D64527" stroke-width="1.8"/>' +
          '<line x1="60" y1="80" x2="264" y2="39" stroke="#0B7A9E" stroke-width="2"/>' +
          '</g>' +
          '<g data-hl="span">' +
          '<line x1="80" y1="76" x2="80" y2="112" stroke="#B87B18" stroke-width="1.3" stroke-dasharray="3 2"/>' +
          '<line x1="240" y1="44" x2="240" y2="112" stroke="#B87B18" stroke-width="1.3" stroke-dasharray="3 2"/>' +
          '<line x1="80" y1="118" x2="240" y2="118" stroke="#B87B18" stroke-width="1.8"/>' +
          '<text x="160" y="130" text-anchor="middle" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">幅 β − α</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 因数分解の形にする', hl: ['area'], math: 'S = a \\int_{α}^{β} -(x-α)(x-β) dx', note: '上側の直線から下側の放物線を引いた式は必ず −a(x−α)(x−β) と因数分解できる。' },
          { label: '2. (x−α) で展開', hl: ['area', 'span'], math: '(x-α)(x-β) = (x-α)^{2} - (β-α)(x-α)', note: 'x−β = (x−α) − (β−α) と書き換えると、下端 α を代入した項がすべて 0 になる。' },
          { label: '3. 1/2 − 1/3 = 1/6', hl: ['span'], math: 'S = a\\left(\\frac{1}{2} - \\frac{1}{3}\\right)(β-α)^{3} = \\frac{a}{6}(β-α)^{3}', note: '係数は 1/2 − 1/3 = 1/6 にまとまり、有名な1/6公式が完成する。' }
        ]
      },
      pitfalls: [
        { ng: '× 積分範囲が交点 α, β ではない区間なのに 1/6 公式を使ってしまう', ok: '○ 1/6公式が使えるのは「被積分関数が 0 になる2解 α, β を両端とする区間」のみ。' }
      ],
      apply: [
        { title: '応用：傾きを変えても横幅が同じなら面積不変', desc: 'm を変えながら β−α と S の関係を確認すると、3乗に比例する急激な増え方が実感できる。', action: '盤面へ反映 (水平切断)', params: { a: 1, m: 0, k: 2 } }
      ]
    }
  });

  R.registerDoc('sequence_rec', {
    guide: {
      pattern: '漸化式 a_{n+1} = pa_{n} + q の一般項を、[[特性方程式]] α = pα + q を用いて求めよ。',
      triggers: [
        { label: '単調収束 (p=0.6)', params: { p: 0.6, q: 1, a1: 0.2 } },
        { label: '振動収束 (p=−0.7)', params: { p: -0.7, q: 1, a1: 2.5 } },
        { label: '臨界・等差 (p=1)', params: { p: 1, q: 0.5, a1: 0 } },
        { label: '発散 (p=1.25)', params: { p: 1.25, q: -0.4, a1: 2.2 } }
      ],
      steps: [
        'p ≠ 1 のとき[[特性方程式]] α = pα + q を解き、不動点 α = \\frac{q}{1-p} を求める。',
        '元の式から α = pα + q を辺々引くと、a_{n+1} − α = p(a_{n} − α) という等比数列へ帰着する。',
        'よって a_{n} = α + (a_{1} − α)p^{n-1}。|p| < 1 なら n → ∞ で不動点 α へ収束する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[特性方程式]]', text: '直線 y = px + q と対角線 y = x の交点 α を求める式。' },
        { sym: 'クモの巣図', text: 'a_{n} → 縦に直線 y=px+q へ当て → 横に y=x へ跳ね返すと次の項 a_{n+1} が視覚的に追える。' }
      ],
      essence: '特性方程式 α = pα + q は「もし数列が収束するとしたら、止まる先は直線 y=px+q と y=x の交点しかない」という幾何学的な不動点を探しています。',
      proof: {
        title: '図解証明：辺々引き算で等比数列へ変換する仕組み',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="114" x2="300" y2="114" stroke="#808B99" stroke-width="1"/>' +
          '<line x1="48" y1="14" x2="48" y2="126" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="diag">' +
          '<line x1="36" y1="126" x2="220" y2="14" stroke="#808B99" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<text x="224" y="24" font-family="monospace" font-size="9.5" fill="#5A6370">y = x</text>' +
          '</g>' +
          '<g data-hl="line">' +
          '<line x1="36" y1="90" x2="260" y2="28" stroke="#0B7A9E" stroke-width="2"/>' +
          '<circle cx="152" cy="58" r="4.5" fill="#B87B18"/>' +
          '<text x="158" y="48" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">不動点 (α, α)</text>' +
          '</g>' +
          '<g data-hl="web">' +
          '<polyline points="72,114 72,80 116,80 116,68 136,68 136,62 146,62" fill="none" stroke="#D64527" stroke-width="2"/>' +
          '<text x="72" y="126" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527">a₁</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 2直線の交点 α', hl: ['diag', 'line'], math: 'α = pα + q \\iff α = \\frac{q}{1-p}', note: '直線 y = px + q と y = x の交点が動かない点（不動点）になる。' },
          { label: '2. 交点からの距離を引く', hl: ['line', 'web'], math: 'a_{n+1} - α = p(a_{n} - α)', note: '不動点 α からのズレ b_{n} = a_{n} − α は毎ステップ p 倍になる。' },
          { label: '3. 一般項を得る', hl: ['web'], math: 'a_{n} = α + (a_{1} - α)p^{n-1}', note: '|p| < 1 ならズレが 0 へ縮み、クモの巣が α へ吸い込まれる。' }
        ]
      },
      pitfalls: [
        { ng: '× p = 1 のときにも特性方程式 α = α + q を解こうとして詰まる', ok: '○ p = 1 は a_{n+1} = a_{n} + q のただの等差数列（2直線が平行で交点なし）。' }
      ],
      apply: [
        { title: '応用：負の公比 p = −0.7 の渦巻き収束', desc: 'p < 0 にするとクモの巣が不動点 α の周りを渦巻き状に回りながら収束する。', action: '盤面へ反映 (p=−0.7)', params: { p: -0.7, q: 1, a1: 2.5 } }
      ]
    }
  });

  R.registerDoc('vector_dot', {
    guide: {
      pattern: '2つのベクトル \\vec{a}, \\vec{b} の[[内積]]と[[正射影]]、および直交条件を幾何学的に理解せよ。',
      triggers: [
        { label: '鋭角 (θ=45°)', params: { ax: 2.5, blen: 2.2, deg: 45 } },
        { label: '直交臨界 (θ=90°)', params: { ax: 2.5, blen: 2.2, deg: 90 } },
        { label: '鈍角・負の内積 (θ=135°)', params: { ax: 2.5, blen: 2.2, deg: 135 } }
      ],
      steps: [
        '[[内積]]の定義は \\vec{a}·\\vec{b} = |\\vec{a}||\\vec{b}|cos θ。成分表示では a_{1}b_{1} + a_{2}b_{2}。',
        '|\\vec{b}|cos θ は \\vec{b} を \\vec{a} 方向へ垂直に落とした影（[[正射影]]）の符号付き長さになる。',
        'θ = 90° で影の長さが 0 になるため、直交条件と \\vec{a}·\\vec{b} = 0 が完全に一致する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[内積]]の符号', text: '鋭角 (θ<90°) で正、直角 (θ=90°) で 0、鈍角 (θ>90°) で負。' },
        { sym: '[[正射影]]ベクトル', text: '\\vec{h} = \\frac{\\vec{a}·\\vec{b}}{|\\vec{a}|^{2}}\\vec{a}。垂線の足の座標を一発で出せる最強ツール。' }
      ],
      essence: '内積は「同じ方向にどれだけ協力し合っているか」の掛け算です。物理の「仕事 W = F·s = |F||s|cos θ」とまったく同じ構造をしています。',
      proof: {
        title: '図解証明：余弦定理から内積の成分公式を導く',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="vecs">' +
          '<line x1="60" y1="104" x2="250" y2="104" stroke="#D64527" stroke-width="2.6"/>' +
          '<line x1="60" y1="104" x2="180" y2="30" stroke="#0B7A9E" stroke-width="2.6"/>' +
          '<text x="155" y="122" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#D64527" font-weight="700">a</text>' +
          '<text x="108" y="60" font-family="monospace" font-size="10.5" fill="#0B7A9E" font-weight="700">b</text>' +
          '</g>' +
          '<g data-hl="diff">' +
          '<line x1="180" y1="30" x2="250" y2="104" stroke="#5A6370" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<text x="226" y="62" font-family="monospace" font-size="10" fill="#5A6370" font-weight="700">a − b</text>' +
          '</g>' +
          '<g data-hl="proj">' +
          '<line x1="180" y1="30" x2="180" y2="104" stroke="#B87B18" stroke-width="1.4" stroke-dasharray="3 2"/>' +
          '<line x1="60" y1="104" x2="180" y2="104" stroke="#B87B18" stroke-width="4.5" opacity="0.55"/>' +
          '<text x="120" y="96" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">|b|cosθ</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 差ベクトルで三角形', hl: ['vecs', 'diff'], math: '|\\vec{a}-\\vec{b}|^{2} = |\\vec{a}|^{2}+|\\vec{b}|^{2}-2|\\vec{a}||\\vec{b}|\\cos θ', note: '3辺が |a|, |b|, |a−b| の三角形に余弦定理を適用する。' },
          { label: '2. 成分で左辺を展開', hl: ['diff'], math: '(a_{1}-b_{1})^{2}+(a_{2}-b_{2})^{2} = |\\vec{a}|^{2}+|\\vec{b}|^{2}-2(a_{1}b_{1}+a_{2}b_{2})', note: '成分の2乗を展開すると |a|² + |b|² が両辺から打ち消し合う。' },
          { label: '3. 定義と成分が一致', hl: ['vecs', 'proj'], math: '\\vec{a}·\\vec{b} = |\\vec{a}||\\vec{b}|\\cos θ = a_{1}b_{1}+a_{2}b_{2}', note: '角度ベースの定義と成分計算が完全に一致することが証明される。' }
        ]
      },
      pitfalls: [
        { ng: '× 内積の結果をベクトル（矢印）だと勘違いする', ok: '○ 内積はただの数値（スカラー）。影のベクトルが欲しいときは正射影ベクトルを使う。' }
      ],
      apply: [
        { title: '応用：直交条件 θ = 90° の確認', desc: 'θ = 90° で黄色い影が原点に潰れて内積 0 になる。3D表示では外積ベクトルも同時に立ち上がる。', action: '盤面へ反映 (θ=90°)', params: { ax: 2.5, blen: 2.2, deg: 90 } }
      ]
    }
  });

  R.registerDoc('complex_rot', {
    guide: {
      pattern: '複素数 z = r(cos θ + i sin θ) のべき乗 z^{n} の軌跡を[[極形式]]とド・モアブルの定理で調べよ。',
      triggers: [
        { label: '正8角形回転 (r=1, 45°)', params: { r: 1, deg: 45, n: 8 } },
        { label: '正6角形 (r=1, 60°)', params: { r: 1, deg: 60, n: 6 } },
        { label: '縮小らせん (r=0.88)', params: { r: 0.88, deg: 45, n: 10 } },
        { label: '拡大らせん (r=1.12)', params: { r: 1.12, deg: 40, n: 8 } }
      ],
      steps: [
        '複素数を[[極形式]] z = r(cos θ + i sin θ) へ直すと、絶対値 r が拡大率、偏角 θ が回転角になる。',
        'ド・モアブルの定理より z^{n} = r^{n}(cos nθ + i sin nθ)。掛けるたびに r 倍＆角度 +θ 回転する。',
        'r = 1 かつ θ = \\frac{360°}{n} のとき、z^{n} = 1 となり単位円上の正 n 角形の頂点を描く。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[極形式]]', text: 'z = r(cos θ + i sin θ)。原点からの距離 r と実軸からの角度 θ で位置を指定する。' },
        { sym: 'ド・モアブルの定理', text: '(cos θ + i sin θ)^{n} = cos nθ + i sin nθ。三角関数の倍角公式もここから一発で出る。' }
      ],
      essence: '複素数の掛け算は「回転と拡大」そのものです。実数の掛け算（数直線上の伸縮）を2次元平面へ拡張したものが複素数平面です。',
      proof: {
        title: '図解証明：加法定理から「偏角の足し算」を導く',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="24" y1="108" x2="296" y2="108" stroke="#808B99" stroke-width="1"/>' +
          '<line x1="88" y1="14" x2="88" y2="124" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="z1">' +
          '<line x1="88" y1="108" x2="188" y2="74" stroke="#0B7A9E" stroke-width="2.2"/>' +
          '<circle cx="188" cy="74" r="4" fill="#0B7A9E"/>' +
          '<text x="194" y="76" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">z₁ (r₁, α)</text>' +
          '</g>' +
          '<g data-hl="rot">' +
          '<path d="M 154 86 A 70 70 0 0 0 130 50" fill="none" stroke="#B87B18" stroke-width="1.8" stroke-dasharray="3 2"/>' +
          '<text x="158" y="60" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">+β 回転</text>' +
          '</g>' +
          '<g data-hl="z12">' +
          '<line x1="88" y1="108" x2="146" y2="26" stroke="#D64527" stroke-width="2.6"/>' +
          '<circle cx="146" cy="26" r="4.5" fill="#D64527"/>' +
          '<text x="154" y="28" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">z₁z₂ (r₁r₂, α+β)</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 2つの極形式を掛ける', hl: ['z1'], math: 'z_{1}z_{2} = r_{1}r_{2}(\\cos α + i\\sin α)(\\cos β + i\\sin β)', note: '実部と虚部を展開し、i² = −1 で整理する。' },
          { label: '2. 加法定理でまとめる', hl: ['rot', 'z12'], math: 'z_{1}z_{2} = r_{1}r_{2}\\{\\cos(α+β) + i\\sin(α+β)\\}', note: '実部が cos(α+β)、虚部が sin(α+β) に一致し、掛け算が「長さは積・角度は和」になる。' },
          { label: '3. n 回繰り返す', hl: ['z1', 'rot', 'z12'], math: 'z^{n} = r^{n}(\\cos nθ + i\\sin nθ)', note: '同じ複素数を n 回掛ければ距離は rⁿ 倍、角度は nθ 回転になる。' }
        ]
      },
      pitfalls: [
        { ng: '× −1 + i のような象限を見ずに tan θ = −1 だけで角度を間違える', ok: '○ 複素数平面上の座標 (実部, 虚部) の象限を必ず確認して偏角 θ を決める。' }
      ],
      apply: [
        { title: '応用：1の6乗根（正六角形）', desc: 'r = 1, θ = 60°, n = 6 にすると 6 回目でちょうど実軸の 1 へ戻る。', action: '盤面へ反映 (正六角形)', params: { r: 1, deg: 60, n: 6 } }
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
})(window);
