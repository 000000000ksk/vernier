(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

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
            math: 'f′(α)=0 (+→ -) \\Rightarrow 極大, \\quad f′(β)=0 (-→ +) \\Rightarrow 極小',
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
      essence: '三角関数の正体は「単位円周上を一定の角速度 ω で回る点の高さ（sin）と横位置（cos）」です。3D 表示に切り替えると、円柱の表面を走るらせんを真横から見た影が sin 波、真上から見た影が cos 波であることが一目でつながります。',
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
        { ng: '× y = sin(2x + \\frac{π}{2}) を x 軸方向へ −\\frac{π}{2} 平行移動したと思う', ok: '○ 2 でくくって y = sin(2(x + \\frac{π}{4})) にするため、平行移動は −\\frac{π}{4}。' },
          { ng: '× y = sin(2x) の周期を 2 倍の 4π にしてしまう', ok: '○ 角速度 ω が 2 倍速く回るので 1 周が半分で終わる。周期は T = \\frac{2π}{2} = π。' }
      ],
      apply: [
        { title: '応用：sin と cos の位相関係', desc: 'φ = \\frac{π}{2} に合わせると sin(x + \\frac{π}{2}) = cos x を盤面でそのまま確認できる。', action: '盤面へ反映 (φ=π/2)', params: { A: 1.5, w: 1, phi: 1.57 } },
          { title: '応用：角速度 ω = 2 で周期が半分になる確認', desc: 'ω = 2 に上げると、同じ横幅の中に波が 2 倍ぎっしり詰まる（T = π）様子が見える。', action: '盤面へ反映 (ω=2)', params: { A: 1.5, w: 2, phi: 0 } }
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
        { sym: '接線条件', text: 'd = r すなわち |k| = r\\sqrt{m^{2}+1}。判別式 D=0 より計算量が大幅に減る。' },
          { sym: '弦の長さ L', text: '2 点で交わるとき（d < r）、三平方の定理より弦の長さは L = 2\\sqrt{r^{2} − d^{2}} で一発で求まる。' }
      ],
      essence: '円は「中心からの距離が r の点の集合」なので、直線と交わるかどうかは「中心から直線へ下ろした一番短い垂線 d が r 以下か」を見るだけで完結します。d < r のときも三平方の定理で弦の長さが即座に出るため、連立展開より圧倒的に安全です。',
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
        { ng: '× y = mx + k を代入して判別式 D を毎回展開してしまう', ok: '○ d と r の比較なら分数1つで終わり、計算ミスが激減する。' },
          { ng: '× 直線 y = mx + k を一般形に直さず、d の分子をそのまま k ではなく符号や係数を間違える', ok: '○ mx − y + k = 0 の形に揃えてから、中心 (0, 0) を代入し d = \\frac{|k|}{\\sqrt{m^{2}+1}} とする。' }
      ],
      apply: [
        { title: '応用：傾き m = 0.75 の接線切片 k = 2.5', desc: 'r = 2, m = 0.75 のとき r\\sqrt{m^{2}+1} = 2×1.25 = 2.5 でピタリと接する。', action: '盤面へ反映 (接線)', params: { r: 2, m: 0.75, k: 2.5 } },
          { title: '応用：d < r で切り取られる弦の長さを確認', desc: 'k = 1.2 に下げると直線が円の内部を横切り、d と r から三平方で弦の長さが決まる。', action: '盤面へ反映 (2点交差)', params: { r: 2, m: 0.75, k: 1.2 } }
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
        { sym: '[[逆関数]]', text: 'y = a^{x} の (x, y) を入れ替えたのが y = log_{a} x。グラフは y = x で折り返した鏡像。' },
          { sym: '真数条件・底の条件', text: 'log_{a} x が定義される必須条件は「底 a > 0, a ≠ 1」かつ「真数 x > 0」。' }
      ],
      essence: '対数 log_{a} X は「底 a を何乗したら X になるか」という指数の逆質問です。そのため点 (x_{0}, a^{x_{0}}) と点 (a^{x_{0}}, x_{0}) は常に直線 y = x の向かい側に鏡像ペアで並び、a > 1 で単調増加、0 < a < 1 で単調減少へ鮮やかに反転します。',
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
        { ng: '× 対数不等式で真数条件（x > 0）の確認を忘れる', ok: '○ 対数関数は x > 0 の範囲にしか存在しないため、最初に必ず真数条件を書く。' },
          { ng: '× 0 < a < 1 の対数不等式で log を外すときに不等号の向きをそのままにしてしまう', ok: '○ 底が 1 未満（例：a = 0.5）は単調減少なので、log を外した瞬間に不等号を逆転させる。' }
      ],
      apply: [
        { title: '応用：0 < a < 1 での減少反転', desc: 'a = 0.5 にすると指数も対数も右下がりへ反転し、大小関係が逆転する。', action: '盤面へ反映 (a=0.5)', params: { a: 0.5, x0: 1 } },
          { title: '応用：自然対数の底 e ≈ 2.72 での接線の傾き 1', desc: 'a = 2.72 に合わせると、y = e^{x} の (0, 1) における傾きがちょうど 1（y = x に平行）になる。', action: '盤面へ反映 (底 e)', params: { a: 2.72, x0: 0 } }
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
        { sym: 'β − α の高速計算', text: '2次方程式 ax^{2}+bx+c=0 の解の差は \\frac{\\sqrt{D}}{|a|}。ルートの中身だけで面積が出る。' },
          { sym: '上下判定', text: '積分面積は常に ∫_{α}^{β} (上の曲線 − 下の曲線) dx。直線が上なら (mx + k) − ax^{2} を積分する。' }
      ],
      essence: '放物線と直線を一緒に「直線が水平になるようにせん断変形」しても、縦の短冊の長さは 1 ミリも変わらないため面積は完全不変です。だから囲まれる面積 S は直線の傾き m に無関係で、横幅 (β − α) の 3 乗と開き具合 |a| だけで決まります。',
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
        { ng: '× 積分範囲が交点 α, β ではない区間なのに 1/6 公式を使ってしまう', ok: '○ 1/6公式が使えるのは「被積分関数が 0 になる2解 α, β を両端とする区間」のみ。' },
          { ng: '× 2 次関数の係数 a（特に a ≠ 1）を掛け忘れて \\frac{1}{6}(β − α)^{3} と答えてしまう', ok: '○ 公式は必ず |a| が前に掛かる S = \\frac{|a|}{6}(β − α)^{3}。2 放物線なら |a_{1} − a_{2}| を掛ける。' }
      ],
      apply: [
        { title: '応用：傾きを変えても横幅が同じなら面積不変', desc: 'm を変えながら β−α と S の関係を確認すると、3乗に比例する急激な増え方が実感できる。', action: '盤面へ反映 (水平切断)', params: { a: 1, m: 0, k: 2 } },
          { title: '応用：接線臨界（β − α = 0）で面積が 0 に潰れる瞬間', desc: 'm = 1, k = −0.25 に合わせると直線が放物線に接し、囲まれる面積がちょうど 0 になる。', action: '盤面へ反映 (接線臨界)', params: { a: 1, m: 1, k: -0.25 } }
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
        { sym: 'クモの巣図', text: 'a_{n} → 縦に直線 y=px+q へ当て → 横に y=x へ跳ね返すと次の項 a_{n+1} が視覚的に追える。' },
          { sym: '収束条件 |p| < 1', text: '|p| < 1 のときだけ初項 a_{1} によらず必ず α へ収束し、|p| > 1 では遠ざかって発散する。' }
      ],
      essence: '特性方程式 α = pα + q は「もし数列が収束するとしたら、止まる先は直線 y = px + q と対角線 y = x の交点（不動点）しかない」という幾何学的な一点を探しています。α だけ平行移動すれば、あとは単なる公比 p の等比数列に帰着します。',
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
        { ng: '× p = 1 のときにも特性方程式 α = α + q を解こうとして詰まる', ok: '○ p = 1 は a_{n+1} = a_{n} + q のただの等差数列（2直線が平行で交点なし）。' },
          { ng: '× a_{n} − α の初項を a_{1} のままにして (a_{1} − α) を引き忘れる', ok: '○ 新しい数列 b_{n} = a_{n} − α の初項は b_{1} = a_{1} − α。最後に α を足し戻して a_{n} にする。' }
      ],
      apply: [
        { title: '応用：負の公比 p = −0.7 の渦巻き収束', desc: 'p < 0 にするとクモの巣が不動点 α の周りを渦巻き状に回りながら収束する。', action: '盤面へ反映 (p=−0.7)', params: { p: -0.7, q: 1, a1: 2.5 } },
          { title: '応用：|p| > 1 で不動点から外側へ発散する階段', desc: 'p = 1.25 にすると、クモの巣が交点 α から外側へどんどん弾き飛ばされる発散挙動が見える。', action: '盤面へ反映 (発散 p=1.25)', params: { p: 1.25, q: -0.4, a1: 2.2 } }
      ]
    }
  });

  R.registerTags('cubic', ['極値', '導関数', '判別式', '接線の本数']);
  R.registerTags('trig_circle', ['単位円', '三角関数合成', '周期と位相', '最大最小']);
  R.registerTags('circle_line', ['円と直線', '点と直線の距離', '接線条件', '弦の長さ']);
  R.registerTags('exp_log', ['指数・対数', '逆関数', 'y=x対称', '底の大小']);
  R.registerTags('integral_area', ['定積分', '1/6公式', '面積最小', '交点差の3乗']);
  R.registerTags('sequence_rec', ['漸化式', '特性方程式', '等比型帰着', '収束と発散']);

  R.registerQuiz('cubic', [
    {
      cat: '高数II',
      q: '3次関数 f(x) = ax^{3} + bx + c が[[極値]]をもつための、[[導関数]] f′(x) の[[判別式]] D の条件は？',
      choices: ['D ≥ 0', 'D > 0', 'D = 0', 'D < 0'],
      ans: 1,
      exp: 'D = 0（重解）では f′(x) の符号が変わらず極値にならないため、必ず厳密な D > 0 が必要。',
      payload: { moduleId: 'cubic', params: { a: 1, b: -3, c: 0 } }
    }
  ]);
  R.registerQuiz('trig_circle', [
    {
      cat: '高数II',
      q: 'y = A sin(ωx + φ) の周期 T を表す式は？（ω > 0）',
      choices: ['\\frac{π}{ω}', '\\frac{2π}{ω}', '2πω', '\\frac{ω}{2π}'],
      ans: 1,
      exp: '角速度 ω が大きいほど波は細かくなり、1周期は T = \\frac{2π}{ω} で縮む。',
      payload: { moduleId: 'trig_circle', params: { A: 1.5, w: 2, phi: 0 } }
    }
  ]);
  R.registerQuiz('circle_line', [
    {
      cat: '高数II',
      q: '半径 r の円と直線が「接する」ための、中心と直線の距離 d の条件は？',
      choices: ['d < r', 'd = r', 'd > r', 'd = 2r'],
      ans: 1,
      exp: '中心から直線へ下ろした垂線の長さ d が半径 r と一致するとき、交点が1点（接点）になる。',
      payload: { moduleId: 'circle_line', params: { r: 2, m: 1, k: 2.83 } }
    }
  ]);
  R.registerQuiz('exp_log', [
    {
      cat: '高数II',
      q: '指数関数 y = a^{x} と対数関数 y = \\log_{a} x のグラフは、どの直線に関して対称か？',
      choices: ['x 軸', 'y 軸', '直線 y = x', '直線 y = −x'],
      ans: 2,
      exp: 'x と y を入れ替えた[[逆関数]]の関係にあるため、グラフは必ず直線 y = x に関して線対称になる。',
      payload: { moduleId: 'exp_log', params: { a: 2 } }
    }
  ]);
  R.registerQuiz('integral_area', [
    {
      cat: '高数II',
      q: '放物線 y = ax^{2} と直線が2点 α, β で交わるとき、囲まれる面積 S の[[1/6公式]]は？',
      choices: ['\\frac{|a|}{6}(β-α)^{2}', '\\frac{|a|}{6}(β-α)^{3}', '\\frac{|a|}{3}(β-α)^{3}', '\\frac{|a|}{2}(β-α)^{2}'],
      ans: 1,
      exp: '交点差の3乗に比例し S = \\frac{|a|}{6}(β-α)^{3} となる。',
      payload: { moduleId: 'integral_area', params: { a: 1, m: 0.5, k: 1.5 } }
    }
  ]);
  R.registerQuiz('sequence_rec', [
    {
      cat: '高数B',
      q: '隣接2項間漸化式 a_{n+1} = p a_{n} + q が一定の値へ収束する（|p| < 1）とき、極限値はどこに一致するか？',
      choices: ['初項 a_{1}', '切片 q', '[[特性方程式]] α = pα + q の解', '傾き p'],
      ans: 2,
      exp: 'クモの巣図法で階段が y = px + q と y = x の交点（不動点 α）へ吸い込まれる。',
      payload: { moduleId: 'sequence_rec', params: { p: 0.6, q: 1.2, a1: 0.2 } }
    }
  ]);



  R.registerDoc('linear_prog', {
    tags: ['線形計画法', '領域と最大最小', '傾きの比較', '頂点'],
    guide: {
      pattern: '不等式領域上で目的式 x + my = k の最大・最小を、直線の傾き −1/m と境界の傾き比較で決定する。',
      triggers: [
        { label: '傾き m=1（交点B最大）', params: { k: 4, m: 1, lim: 6 } },
        { label: '傾き m=2.5（切片C最大）', params: { k: 7.5, m: 2.5, lim: 6 } }
      ],
      steps: [
        '制約不等式を図示し、凸多角形のすべての頂点座標を連立方程式で求める。',
        '目的式を y = −\\frac{1}{m}x + \\frac{k}{m} と変形し、y 切片の最大・最小へ読み替える。',
        '目的直線の傾きと境界辺の傾きを比べ、最大値を与える頂点を特定する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '線形計画法', text: '1次式の最大・最小は凸領域の内部ではなく必ず頂点（または辺上）で生じる。' },
        { sym: '傾き比較', text: '境界線の傾き −\\frac{1}{2} と −2 の間に −\\frac{1}{m} があるかで最適頂点が切り替わる。' }
      ],
      essence: '目的関数 k = x + my は「傾き −1/m の直線族の切片の大小」を測るものさしです。制約条件が作る凸多角形の上を平行移動させると、領域から最後に離れる点（または最初に触れる点）は必ず多角形の頂点になるため、境界の傾きと目的直線の傾きを比較するだけで最適解が即座に決まります。',
      proof: {
        title: '図解証明：凸領域と目的直線の平行移動',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="118" x2="292" y2="118" stroke="#808B99" stroke-width="1.2"/><line x1="48" y1="14" x2="48" y2="128" stroke="#808B99" stroke-width="1.2"/><text x="284" y="132" font-family="monospace" font-size="10" fill="#5A6370">x</text><text x="36" y="22" font-family="monospace" font-size="10" fill="#5A6370">y</text><g data-hl="reg"><polygon points="48,118 48,46 128,68 164,118" fill="rgba(11,122,158,0.18)" stroke="#0B7A9E" stroke-width="1.8"/><text x="74" y="96" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">実行可能領域</text></g><g data-hl="obj"><line x1="32" y1="78" x2="184" y2="124" stroke="#B87B18" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="40" y1="30" x2="224" y2="96" stroke="#D64527" stroke-width="2"/><text x="218" y="84" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">傾き −1/m</text><text x="218" y="98" font-family="monospace" font-size="9" fill="#5A6370">k↑ で右上移動</text></g><g data-hl="vtx"><circle cx="128" cy="68" r="5" fill="#D64527"/><circle cx="48" cy="46" r="3.5" fill="#0B7A9E"/><circle cx="164" cy="118" r="3.5" fill="#0B7A9E"/><text x="136" y="60" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">最適頂点 B</text></g></svg>',
        steps: [
          { label: '1. 凸多角形領域を描く', hl: 'reg', math: 'x + 2y ≤ L,\\quad 2x + y ≤ L', note: '制約条件をすべて満たす凸多角形領域を描く。' },
          { label: '2. 目的直線を平行移動', hl: 'obj', math: 'y = -\\frac{1}{m}x + \\frac{k}{m}', note: 'k を増やすほど直線は右上へ平行移動する。' },
          { label: '3. 最適頂点で k 最大', hl: 'vtx', math: 'k_{max} は頂点 (\\frac{L}{3}, \\frac{L}{3}) 等で達成', note: '領域から離れる最後の共有点（頂点）が最大値を与える。' }
        ]
      },
      pitfalls: [
        { ng: '× 領域の境界の傾きを比べず、常に交点 B が最大値だと決めつける', ok: '○ 目的直線の傾き −\\frac{1}{m} が境界の傾き（−\\frac{1}{2} や −2）を超えると最適頂点が軸上の端点へ移る。' },
        { ng: '× 切片 \\frac{k}{m} の符号を見落とし、m < 0 でも上端を最大としてしまう', ok: '○ y = −\\frac{1}{m}x + \\frac{k}{m} なので、m の符号によって「上に動かすほど k が増えるか減るか」を必ず確認する。' }
      ],
      apply: [
        { title: '傾き逆転による最適頂点の切替', desc: 'm = 2.5 にすると交点 B ではなく y 軸上の頂点 C で最大値になる。', action: '傾き逆転 m = 2.5 で実験', params: { k: 7.5, m: 2.5, lim: 6 } },
        { title: 'x 軸上の頂点 A が最適になる傾き条件', desc: 'm = 0.35 にして目的直線を急にすると、交点 B ではなく x 軸上の端点 A で最大値 k をとる。', action: '急勾配 m = 0.35 で実験', params: { k: 6, m: 0.35, lim: 6 } }
      ]
    },
    quizzes: [
      {
        cat: '高数II',
        q: '[[線形計画法]]で、凸多角形の領域上における1次式 k = ax + by の最大値・最小値は必ずどこに現れるか？',
        choices: ['領域の重心', '領域の頂点（または辺上）', '原点のみ', '必ず領域の内部'],
        ans: 1,
        exp: '1次式の等高線は平行直線なので、領域から外れる直前の境界頂点で必ず最大・最小をとる。',
        payload: { moduleId: 'linear_prog', params: { k: 4, m: 1, lim: 6 } }
      }
    ]
  });

  R.registerDoc('locus_envelope', {
    tags: ['通過領域', '包絡線', '逆像法', '判別式'],
    guide: {
      pattern: 'パラメータ t を含む直線群 y = 2atx − at² が通過する領域を、t の2次方程式の解の存在条件（逆像法）で求める。',
      triggers: [
        { label: '標準 a=0.5', params: { t: 1.0, a: 0.5, n: 20 } },
        { label: '急峻 a=1.2', params: { t: -1.2, a: 1.2, n: 24 } }
      ],
      steps: [
        '直線式をパラメータ t について降べきの順に整理する：at^{2} − 2axt + y = 0。',
        '点 (x, y) が通過領域にある ⇔ 実数 t が存在する ⇔ [[判別式]] D/4 ≥ 0。',
        'D/4 = a^{2}x^{2} − ay ≥ 0 より y ≤ ax^{2}（境界が[[包絡線]]）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '逆像法', text: '「(x, y) を固定したとき、そこを通る実数 t が存在するか？」と言い換える最強定石。' },
        { sym: '包絡線', text: 'すべての直線が接する境界曲線（ここでは放物線 y = ax^{2}）。' }
      ],
      essence: '動く直線群の通過領域は「パラメータ t を動かして全直線を塗る（順像法）」よりも、「点 (x, y) を固定し、そこを通る実数 t が存在するか？（逆像法）」へ視点を反転させると、ただの2次方程式の判別式 D ≥ 0 に帰着します。重解 D = 0 がそのまま全直線の接する境界（包絡線）を描き出します。',
      proof: {
        title: '図解証明：逆像法（判別式 D ≥ 0）と包絡線',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="114" x2="296" y2="114" stroke="#808B99" stroke-width="1"/><line x1="160" y1="14" x2="160" y2="128" stroke="#808B99" stroke-width="1"/><g data-hl="tan"><line x1="36" y1="120" x2="210" y2="28" stroke="#808B99" stroke-width="1.1" stroke-dasharray="3 2"/><line x1="110" y1="28" x2="284" y2="120" stroke="#808B99" stroke-width="1.1" stroke-dasharray="3 2"/><line x1="72" y1="124" x2="274" y2="44" stroke="#B87B18" stroke-width="1.8"/><text x="236" y="42" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">直線族 y=2atx−at²</text></g><g data-hl="env"><path d="M 52 120 Q 160 12 268 120" fill="rgba(11,122,158,0.14)" stroke="#0B7A9E" stroke-width="2.2"/><text x="160" y="96" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">通過領域 D ≥ 0</text><text x="160" y="109" text-anchor="middle" font-family="monospace" font-size="9" fill="#0B7A9E">(y ≤ ax²)</text></g><g data-hl="pt"><circle cx="195" cy="75" r="4.5" fill="#D64527"/><text x="204" y="74" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">接点 D=0 (t=x)</text></g></svg>',
        steps: [
          { label: '1. t の2次方程式と見る', hl: 'tan', math: 'at^{2} - 2axt + y = 0', note: '変数 t を主役にした2次方程式と見直す。' },
          { label: '2. 判別式 D ≥ 0 で領域確定', hl: 'env', math: 'D/4 = a^{2}x^{2} - ay ≥ 0 \\iff y ≤ ax^{2}', note: '実数解 t が存在する範囲がそのまま通過領域になる。' },
          { label: '3. 重解 D = 0 が包絡線', hl: 'pt', math: 'D = 0 \\iff t = x', note: '重解のとき直線は放物線 y = ax^{2} にちょうど接する。' }
        ]
      },
      pitfalls: [
        { ng: '× パラメータ t に範囲制限（例：t ≥ 0）があるのに D ≥ 0 だけで済ませてしまう', ok: '○ t に範囲があるときは「指定範囲内に実数解を少なくとも 1 つもつ条件（解の配置問題）」へ切り替える。' },
        { ng: '× 逆像法で主役にする文字を x のままにして混乱する', ok: '○ 点 (x, y) は定数として固定し、存在を問うパラメータ t についての2次方程式 at² − 2axt + y = 0 に整理する。' }
      ],
      apply: [
        { title: '3D で線織面から通過領域を見下ろす', desc: '3D 視点へ切り替えると、各時刻 t の直線がねじれ面を作り、その影が通過領域になる。', action: '3D 線織面で観察する', params: { t: 1.0, a: 0.5, n: 22 } },
        { title: '曲率 a を大きくして包絡線の鋭さを確認', desc: 'a = 1.2・本数 n = 28 に増やすと、直線群の隙間が消えて鋭い放物線 y = 1.2x² がくっきり浮かび上がる。', action: '高密度 n=28, a=1.2 で観察', params: { t: 0.8, a: 1.2, n: 28 } }
      ]
    },
    quizzes: [
      {
        cat: '高数II',
        q: '実数 t を動かしたときの直線 y = 2tx − t^{2} の通過領域を逆像法で求めると、境界（[[包絡線]]）はどうなるか？',
        choices: ['y = x^{2}', 'y = -x^{2}', 'y = 2x', 'x^{2} + y^{2} = 1'],
        ans: 0,
        exp: 't^{2} - 2xt + y = 0 の判別式 D/4 = x^{2} - y ≥ 0 より y ≤ x^{2}。境界は放物線 y = x^{2}。',
        payload: { moduleId: 'locus_envelope', params: { t: 1.0, a: 1.0, n: 20 } }
      }
    ]
  });


  R.registerDoc('prob_markov', {
    guide: {
      pattern: '2状態 A, B を確率 p, q で行き来するとき、n 回目に状態 A にいる確率 P_{n} の[[確率漸化式]]を立て一般項と[[定常分布]]を求めよ。',
      triggers: [
        { label: '標準収束 (p=0.3, q=0.4)', params: { p: 0.3, q: 0.4, n: 6 } },
        { label: '振動収束 (p=0.8, q=0.7)', params: { p: 0.8, q: 0.7, n: 5 } },
        { label: '定常状態付近 (n=18)', params: { p: 0.3, q: 0.4, n: 18 } }
      ],
      steps: [
        'n 回目に A にいる確率を P_{n} とおき、排反な余事象（B にいる確率）を 1 − P_{n} で表す。',
        '状態遷移図から P_{n+1} = (1 − p)P_{n} + q(1 − P_{n}) = (1 − p − q)P_{n} + q を立式する。',
        '特性方程式 α = (1 − p − q)α + q を解いて α = \\frac{q}{p+q}（[[定常分布]]）を求め、等比数列へ帰着する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[確率漸化式]]', text: 'n+1 回目の確率を n 回目の各状態の確率から遷移図で書き下す漸化式。' },
        { sym: '公比 r = 1−p−q', text: '収束スピードを決める固有値。|r| < 1 なので必ず定常値へ近づき、r < 0 なら交互に振動しながら収束する。' },
        { sym: '[[定常分布]]', text: 'n → ∞ で落ち着く極限確率 α = \\frac{q}{p+q}。出ていく流量 pα と入ってくる流量 q(1−α) が等しい点。' }
      ],
      essence: '確率漸化式は「n 回目の全状態の確率の和が 1」という制約を使うと変数が 1 つ減り、ただの 1 次漸化式 P_{n+1} = rP_{n} + q になります。特性解 α = q/(p+q) は「A から出る確率と B から戻る確率がつり合う平衡点」であり、初期状態との差が毎回 r 倍ずつ縮んでいきます。',
      proof: {
        title: '図解証明：状態遷移図から等比数列への帰着',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><g data-hl="tr"><circle cx="84" cy="64" r="24" fill="rgba(214,69,39,0.16)" stroke="#D64527" stroke-width="1.8"/><text x="84" y="68" text-anchor="middle" font-family="monospace" font-size="11" fill="#D64527" font-weight="700">A (P_n)</text><circle cx="236" cy="64" r="24" fill="rgba(11,122,158,0.16)" stroke="#0B7A9E" stroke-width="1.8"/><text x="236" y="68" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">B (1−P_n)</text><path d="M 108 54 Q 160 22 212 54" fill="none" stroke="#D64527" stroke-width="1.8"/><text x="160" y="30" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">p</text><path d="M 212 74 Q 160 106 108 74" fill="none" stroke="#0B7A9E" stroke-width="1.8"/><text x="160" y="102" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">q</text></g><g data-hl="eq"><text x="160" y="128" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">平衡点 pα = q(1−α) ⇒ α = q/(p+q)</text></g></svg>',
        steps: [
            { label: '1. 1 ステップ先の遷移を立式', hl: 'tr', math: 'P_{n+1} = (1-p)P_{n} + q(1-P_{n})', note: 'n 回目に A に居て留まる確率 (1−p)P_{n} と、B に居て A へ移る確率 q(1−P_{n}) を排反和として足す。' },
            { label: '2. P_{n} で整理して 2 項間漸化式へ', hl: 'tr', math: 'P_{n+1} = (1-p-q)P_{n} + q', note: '右辺を P_{n} の 1 次式にまとめると、公比 r = 1−p−q のおなじみ隣接 2 項間漸化式 a_{n+1} = ra_{n} + q になる。' },
            { label: '3. 特性解 α で等比数列化', hl: 'eq', math: 'P_{n+1} - α = (1-p-q)(P_{n} - α), \\quad α = \\frac{q}{p+q}', note: '特性方程式 α = (1−p−q)α + q を解くと α = q/(p+q)。|1−p−q| < 1 なら n → ∞ で必ず定常分布 α へ収束する。' }
          ]
      },
      pitfalls: [
        { ng: '× 初期条件 P_{0} = 1 と P_{1} の添字が 1 つズレて指数を間違える', ok: '○ n = 1 を具体的に代入して初項 P_{1} = 1 − p が一致するかを必ず検算する。' },
        { ng: '× 3状態以上あるのに安易に 1−P_{n} と置いてしまう', ok: '○ 対称性でまとめられる状態を見抜き、全状態の和 P_{n}+Q_{n}+R_{n} = 1 を明記してから消去する。' }
      ],
      apply: [
        { title: '公比 r < 0 での振動収束を観察', desc: 'p = 0.8, q = 0.7 にすると公比 r = −0.5 になり、A と B を激しく往復しながら定常値へ収束する。', action: '振動収束 r = −0.5 を実験', params: { p: 0.8, q: 0.7, n: 5 } },
        { title: '遅い収束（p, q が小さい）の比較', desc: 'p = 0.1, q = 0.1 では公比 r = 0.8 となり、n = 15 でも初期状態の影響が残る。', action: '遅い収束 r = 0.8 を観察', params: { p: 0.1, q: 0.1, n: 10 } }
      ]
    }
  });

  R.registerDoc('cubic_tangents', {
    guide: {
      pattern: '点 (a, b) から 3次曲線 y = k(x^{3} − 3x) に引ける[[接線の本数]]を、接点の x 座標 t の 3次方程式の実数解の個数へ帰着せよ。',
      triggers: [
        { label: '3本領域 (a=1.2, b=0.5)', params: { a: 1.2, b: 0.5, k: 1.0 } },
        { label: '変曲点接線上 (2本)', params: { a: 1.0, b: -3.0, k: 1.0 } },
        { label: '1本領域 (a=0.5, b=3.0)', params: { a: 0.5, b: 3.0, k: 1.0 } }
      ],
      steps: [
        '接点を (t, f(t)) とおき、接線 y − f(t) = f′(t)(x − t) が点 (a, b) を通る条件を立てる。',
        't の 3次方程式 h(t) = 2t^{3} − 3at^{2} + 3a + \\frac{b}{k} = 0 の異なる実数解の個数がそのまま[[接線の本数]]になる。',
        '極値積 h(0)·h(a) の符号を調べると、曲線自身と[[変曲点]]の接線が 1本／2本／3本 の境界線になる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[接線の本数]]', text: '3次曲線では異なる接点どうしが同じ接線を共有しないため、「接点の個数＝接線の本数」が厳密に成り立つ。' },
        { sym: '境界線 2 本', text: '3次曲線自身 y = k(x^{3} − 3x) と、[[変曲点]]における接線 y = −3kx が領域を分割する。' }
      ],
      essence: '点 (a, b) から引ける接線の本数は「接線の方程式に (a, b) を代入した t の 3次方程式がいくつ実数解をもつか」という純粋な代数の問題に変換できます。極値が t = 0 と t = a に現れるため、極大値と極小値の積 h(0)·h(a) の符号を見るだけで、空間全体が 1本・2本・3本 の領域へ鮮やかに分かれます。',
      proof: {
        title: '図解証明：極値積 h(0)·h(a) と接線本数領域',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="70" x2="296" y2="70" stroke="#808B99" stroke-width="1"/><line x1="160" y1="14" x2="160" y2="128" stroke="#808B99" stroke-width="1"/><g data-hl="curv"><path d="M 88 124 C 118 22 142 46 160 70 C 178 94 202 118 232 16" fill="none" stroke="#0B7A9E" stroke-width="2.2"/><text x="236" y="28" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">曲線 y=f(x)</text></g><g data-hl="inf"><line x1="94" y1="16" x2="226" y2="124" stroke="#B87B18" stroke-width="1.8" stroke-dasharray="5 3"/><circle cx="160" cy="70" r="4" fill="#B87B18"/><text x="218" y="114" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">変曲点接線</text></g><g data-hl="reg"><circle cx="206" cy="58" r="4.5" fill="#D64527"/><text x="216" y="62" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">3本領域</text><text x="40" y="42" font-family="monospace" font-size="10" fill="#5A6370">1本領域</text></g></svg>',
        steps: [
          { label: '1. 曲線自身が第1境界', hl: 'curv', math: 'h(a) = 0 \\iff b = k(a^{3} - 3a)', note: '点 P が曲線上にあるとき t = a が重解になり本数が切り替わる。' },
          { label: '2. 変曲点接線が第2境界', hl: 'inf', math: 'h(0) = 0 \\iff b = -3ka', note: '点 P が変曲点の接線上にあるとき t = 0 が重解になる。' },
          { label: '3. 極値積で本数確定', hl: 'reg', math: 'h(0)\\cdot h(a) < 0 \\iff 3本', note: '2本の境界線に挟まれた領域では実数解が3個になり接線が3本引ける。' }
        ]
      },
      pitfalls: [
        { ng: '× 変曲点 (0, 0) 上でも「境界線だから 2 本」と数えてしまう', ok: '○ 変曲点では 3重解 t = 0 になるため、接線は 2 本ではなく 1 本のみ。' },
        { ng: '× 4次曲線などでも無条件に「接点の個数＝接線の本数」としてしまう', ok: '○ 4次曲線には二重接線があり得る。3次曲線だから 1対1 対応が成り立つことを答案で一言触れる。' }
      ],
      apply: [
        { title: '3本領域で3本の接線を同時表示', desc: 'a = 1.2, b = 0.5 は曲線と変曲点接線の間にあり、3つの接点へ朱色の接線が伸びる。', action: '3本領域を確認する', params: { a: 1.2, b: 0.5, k: 1.0 } },
        { title: '変曲点接線上の臨界（ちょうど2本）', desc: 'a = 1.0, b = −3.0 にすると接点のうち2つが重なり、接線がちょうど2本になる。', action: '境界の2本を確認', params: { a: 1.0, b: -3.0, k: 1.0 } }
      ]
    }
  });


R.registerDoc('trig_synth', {
    guide: {
      pattern: 'a\\sinθ + b\\cosθ を 1 つの正弦波 r\\sin(θ + α) へ[[三角関数の合成]]し、定義域内での最大・最小を求めよ。',
      triggers: [
        { label: '有名角 (1, √3) → α=60°', params: { a: 1.0, b: 1.7, th: 30 } },
        { label: '等振幅 (1, 1) → α=45°', params: { a: 1.0, b: 1.0, th: 45 } },
        { label: '負の cos 係数 (1, −1)', params: { a: 1.0, b: -1.0, th: 135 } }
      ],
      steps: [
        '座標平面上に点 (a, b) をプロットし、原点からの距離 r = \\sqrt{a^{2}+b^{2}} と偏角 α を読み取る。',
        '最大・最小問題では必ず「角 θ + α の動く範囲」を単位円上に塗りつぶしてから sin の端点を調べる。',
        '係数 a が sin の前、b が cos の前であることを絶対に逆転させない（点 (a, b) の x 座標が sin の係数）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[三角関数の合成]]', text: '同じ角 θ の sin と cos の1次結合を、加法定理の逆回しで 1 つの正弦波にまとめる変形。' },
        { sym: 'r = \\sqrt{a^{2}+b^{2}}', text: '合成後の振幅。実数全体なら最大値 +r、最小値 −r となる。' },
        { sym: '[[位相シフト]] α', text: 'cosα = a/r, sinα = b/r を満たす偏角。波形を左へ α だけ平行移動させる。' }
      ],
      essence: '三角関数の合成は新しい公式ではなく、加法定理 sin(θ+α) = sinθcosα + cosθsinα を右から左へ読んだだけです。ベクトル (a, b) を長さ r で割れば必ず単位円上の点 (cosα, sinα) になるため、どんな係数の組み合わせでも単一の正弦波へ畳み込めます。',
      proof: {
        title: '図解証明：点 (a, b) の極座標と加法定理の逆回し',
        svg: '<svg viewBox="0 0 320 140" class="proof-svg"><line x1="35" y1="115" x2="290" y2="115" stroke="#888" stroke-width="1.2"/><line x1="70" y1="15" x2="70" y2="128" stroke="#888" stroke-width="1.2"/><line x1="70" y1="115" x2="195" y2="38" stroke="#D64527" stroke-width="2.5" data-hl="amp"/><line x1="70" y1="115" x2="195" y2="115" stroke="#B87B18" stroke-width="2.2" data-hl="coord"/><line x1="195" y1="115" x2="195" y2="38" stroke="#0B7A9E" stroke-width="2.2" data-hl="coord"/><path d="M 105 115 A 35 35 0 0 0 99 97" fill="none" stroke="#0B7A9E" stroke-width="2" data-hl="phase"/><circle cx="195" cy="38" r="4.5" fill="#D64527" data-hl="coord"/><text x="202" y="38" font-size="11" fill="#D64527">(a, b)</text><text x="115" y="70" font-size="11" fill="#D64527">r=√(a²+b²)</text><text x="128" y="130" font-size="10" fill="#B87B18">a = r cosα</text><text x="202" y="82" font-size="10" fill="#0B7A9E">b = r sinα</text><text x="108" y="108" font-size="11" fill="#0B7A9E">α</text></svg>',
        steps: [
          { label: '1. 点 (a, b) を取る', hl: 'coord', math: 'a = r\\cosα, b = r\\sinα', note: 'sin の係数を横軸、cos の係数を縦軸にとる。' },
          { label: '2. 距離 r でくくる', hl: 'amp', math: 'r(\\sinθ\\cosα + \\cosθ\\sinα)', note: 'r = √(a²+b²) を前に出すと単位ベクトルが現れる。' },
          { label: '3. 加法定理で畳む', hl: 'phase', math: 'r\\sin(θ + α)', note: '振幅 r・位相 α の 1 つの正弦波へ統合完了。' }
        ]
      },
      pitfalls: [
        { ng: '× sinθ + √3 cosθ で a と b を取り違えて α = 30° にしてしまう', ok: '○ 点 (1, √3) は横 1・縦 √3 なので偏角は 60° (π/3)。必ず横=sin係数、縦=cos係数と確認する。' },
        { ng: '× 定義域 0 ≤ θ ≤ π/2 なのに最大値を無条件で +r と答えてしまう', ok: '○ θ + α の範囲に 90° が含まれないときは端点が最大になる。必ず角の範囲を単位円で確認する。' }
      ],
      apply: [
        { title: '最大値到達の位相 θ + α = 90° を確認', desc: '(a, b) = (1.0, 1.7) は α ≈ 60° なので θ = 30° でちょうど最大値 +r に達する。', action: 'α=60° 最大値点へ', params: { a: 1.0, b: 1.7, th: 30 } },
        { title: '負の cos 係数で位相が右へずれる挙動', desc: 'b = −1.0 にすると α = −45° となり、波の山が θ = 135° 側へシフトする。', action: 'b = −1.0 で位相反転', params: { a: 1.0, b: -1.0, th: 135 } }
      ]
    },
    quizzes: [
      {
        cat: '高数II',
        q: '√3 sinθ − cosθ を r sin(θ + α) の形に合成したとき、r と α（−π < α ≤ π）は？',
        choices: ['r = 2, α = −π/6', 'r = 2, α = π/6', 'r = 2, α = −π/3', 'r = √2, α = −π/4'],
        ans: 0,
        exp: '点 (√3, −1) は原点からの距離 r = 2、第4象限の偏角 α = −30° = −π/6。',
        payload: { moduleId: 'trig_synth', params: { a: 1.7, b: -1.0, th: 120 } }
      }
    ]
  });

  R.registerDoc('stat_ci_test', {
    guide: {
      pattern: '標本サイズ n から得た標本比率 p̂ を用いて母比率 p の[[信頼区間]]を求め、帰無仮説 H_{0}: p = p_{0} を有意水準 5% で[[仮説検定]]せよ。',
      triggers: [
        { label: '棄却域突入 (有意差あり)', params: { phat: 0.62, n: 100, p0: 0.50 } },
        { label: 'n=400 で区間幅が半分', params: { phat: 0.60, n: 400, p0: 0.50 } },
        { label: '棄却できず (有意差なし)', params: { phat: 0.56, n: 100, p0: 0.50 } }
      ],
      steps: [
        '95% 信頼区間は p̂ ± 1.96\\sqrt{\\frac{p̂(1−p̂)}{n}}。幅を 1/2 にするには標本サイズ n を 4 倍にする必要がある。',
        '両側 5% 検定では帰無仮説 p_{0} の下で z = \\frac{p̂ − p_{0}}{\\sqrt{p_{0}(1−p_{0})/n}} を計算し、|z| ≥ 1.96 なら H_{0} を棄却する。',
        '検定の標準誤差の分母には p̂ ではなく「帰無仮説の p_{0}」を使うのが厳密なルール。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[信頼区間]]', text: '同じ抽出を繰り返したとき 95% の割合で真の母比率 p を捕まえる区間の構成法。' },
        { sym: '[[仮説検定]]', text: '帰無仮説 H_{0} が正しいと仮定したとき、観測結果が 5% 未満の珍しい事象なら H_{0} を棄却する背理法的推論。' },
        { sym: '1.96', text: '標準正規分布 N(0, 1) で両側合計 5%（片側 2.5%）を切り出す臨界値。' }
      ],
      essence: '二項分布は n が十分大きいと正規分布に近似できるため、比率のばらつきは 1/√n のペースで縮みます。信頼区間は「標本 p̂ の周りに ±1.96 標準誤差の網を張る」操作であり、仮説検定は逆に「仮説 p₀ の周りに網を張り、標本 p̂ が網の外（棄却域）へ飛び出したか」を判定する表裏一体の手続きです。',
      proof: {
        title: '図解証明：帰無分布の棄却域と95%信頼区間バー',
        svg: '<svg viewBox="0 0 320 140" class="proof-svg"><line x1="25" y1="98" x2="295" y2="98" stroke="#888" stroke-width="1.2"/><path d="M 30 98 Q 95 96 130 50 Q 160 12 190 50 Q 225 96 290 98" fill="none" stroke="#B87B18" stroke-width="2.2" data-hl="h0"/><path d="M 222 86 Q 250 96 290 98 L 222 98 Z" fill="#D6452744" data-hl="rej"/><path d="M 30 98 Q 70 96 98 86 L 98 98 Z" fill="#D6452744" data-hl="rej"/><line x1="160" y1="18" x2="160" y2="98" stroke="#B87B18" stroke-dasharray="3 3" data-hl="h0"/><line x1="175" y1="118" x2="285" y2="118" stroke="#0B7A9E" stroke-width="4" data-hl="ci"/><circle cx="230" cy="118" r="4.5" fill="#D64527" data-hl="ci"/><text x="150" y="14" font-size="10" fill="#B87B18">H₀: p₀</text><text x="235" y="84" font-size="10" fill="#D64527">棄却域 2.5%</text><text x="195" y="134" font-size="10" fill="#0B7A9E">95%信頼区間 (幅∝1/√n)</text></svg>',
        steps: [
          { label: '1. 帰無仮説の正規近似', hl: 'h0', math: 'p̂ 〜 N(p_{0}, \\frac{p_{0}(1−p_{0})}{n})', note: 'H₀ が真なら標本比率は p₀ を中心に正規分布する。' },
          { label: '2. 両側5%の棄却域', hl: 'rej', math: '|z| ≥ 1.96 \\Rightarrow H_{0} を棄却', note: '裾の 2.5%×2 に入れば偶然とは考えにくく有意差あり。' },
          { label: '3. 信頼区間幅と n', hl: 'ci', math: 'E = 1.96\\sqrt{\\frac{p̂(1−p̂)}{n}}', note: 'n を 4 倍にすると標準誤差と区間幅はちょうど 1/2 になる。' }
        ]
      },
      pitfalls: [
        { ng: '× 「信頼区間の幅を半分にするには標本数 n を 2 倍にすればよい」と答える', ok: '○ 分母が √n なので、幅を 1/2 にするには n を 2² = 4 倍にする必要がある。' },
        { ng: '× 棄却できなかったときに「帰無仮説 H₀ が正しいと証明された」と書く', ok: '○ 検定で言えるのは「H₀ を棄却する十分な証拠がない（有意差なし）」までであり、正しさの証明ではない。' }
      ],
      apply: [
        { title: 'n を 4 倍にして区間幅 1/2 を体感する', desc: 'n = 100 から n = 400 へ増やすと片側幅 E が半分になり、同じ p̂ = 0.60 でも z が 2 倍へ跳ね上がる。', action: 'n = 400 で精度検証', params: { phat: 0.60, n: 400, p0: 0.50 } },
        { title: '境界ギリギリの棄却判定を見る', desc: 'n = 100, p₀ = 0.50 で p̂ = 0.60 にすると z = 2.00 ≥ 1.96 となり 5% 水準で棄却される。', action: 'z = 2.00 の棄却境界へ', params: { phat: 0.60, n: 100, p0: 0.50 } }
      ]
    },
    quizzes: [
      {
        cat: '高数B',
        q: '母比率の 95% 信頼区間の幅を 1/3 以下にしたいとき、標本サイズ n は元の何倍以上必要か？',
        choices: ['3倍', '6倍', '9倍', '12倍'],
        ans: 2,
        exp: '信頼区間の幅は 1/√n に比例するため、幅を 1/3 にするには n を 3² = 9 倍以上にする必要がある。',
        payload: { moduleId: 'stat_ci_test', params: { phat: 0.60, n: 400, p0: 0.50 } }
      }
    ]
  });

})(window);
