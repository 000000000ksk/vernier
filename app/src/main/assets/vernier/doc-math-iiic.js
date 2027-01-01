(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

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
        { sym: '[[正射影]]ベクトル', text: '\\vec{h} = \\frac{\\vec{a}·\\vec{b}}{|\\vec{a}|^{2}}\\vec{a}。垂線の足の座標を一発で出せる最強ツール。' },
          { sym: '成分による内積', text: '\\vec{a}=(a_{1},a_{2}), \\vec{b}=(b_{1},b_{2}) なら \\vec{a}·\\vec{b} = a_{1}b_{1} + a_{2}b_{2}。角度なしで直交判定ができる。' }
      ],
      essence: '内積は「片方のベクトルへもう片方の影（正射影）を落とし、同じ向きにどれだけ協力し合っているか」を掛け算した量です。物理の仕事 W = F·s = |F||s|cos θ と完全に同じ構造であり、なす角が 90° を超えて逆向きになると負の値になります。',
      proof: {
        title: '図解証明：余弦定理から内積の成分公式を導く',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="vecs">' +
          '<line x1="60" y1="104" x2="250" y2="104" stroke="#D64527" stroke-width="2.6"/>' +
          '<line x1="60" y1="104" x2="180" y2="30" stroke="#0B7A9E" stroke-width="2.6"/>' +
          '<text x="155" y="122" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#D64527" font-weight="700">a</text>' +
          '<text x="108" y="60" font-family="monospace" font-size="10.5" fill="#0B7A9E" font-weight="700">b</text>' +
          '</g>' +
          '<g data-hl="diff″>' +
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
        { ng: '× 内積の結果をベクトル（矢印）だと勘違いする', ok: '○ 内積はただの数値（スカラー）。影のベクトルが欲しいときは正射影ベクトルを使う。' },
          { ng: '× 2 本のベクトルの始点を揃えずに、矢印の先端同士の角をなす角 θ と読んでしまう', ok: '○ なす角 θ は必ず「始点同士を 1 点に重ねたとき」の角度で測る（ズレると符号が逆転する）。' }
      ],
      apply: [
        { title: '応用：直交条件 θ = 90° の確認', desc: 'θ = 90° で黄色い影が原点に潰れて内積 0 になる。3D表示では外積ベクトルも同時に立ち上がる。', action: '盤面へ反映 (θ=90°)', params: { ax: 2.5, blen: 2.2, deg: 90 } },
          { title: '応用：鈍角 θ = 135° で内積が負になる確認', desc: 'θ = 135° に広げると影が逆向きに伸び、内積が負（妨げる向き）へ転じる様子が見える。', action: '盤面へ反映 (θ=135°)', params: { ax: 2.5, blen: 2.2, deg: 135 } }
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
        { sym: 'ド・モアブルの定理', text: '(cos θ + i sin θ)^{n} = cos nθ + i sin nθ。三角関数の倍角公式もここから一発で出る。' },
          { sym: '絶対値と偏角', text: 'z = a + bi の原点からの距離が絶対値 r = \\sqrt{a^{2}+b^{2}}、実軸正方向からの回転角が偏角 θ。' }
      ],
      essence: '複素数の掛け算は「原点まわりの回転と拡大・縮小」そのものです。実数の掛け算（数直線上の伸縮と反転）を 2 次元平面へ拡張したものが複素数平面であり、r = 1 なら純粋な回転、r ≠ 1 なら対数らせんを描きながらべき乗が進みます。',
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
        { ng: '× −1 + i のような象限を見ずに tan θ = −1 だけで角度を間違える', ok: '○ 複素数平面上の座標 (実部, 虚部) の象限を必ず確認して偏角 θ を決める。' },
          { ng: '× z^{n} を計算するときに絶対値 r まで n 倍（nr）にしてしまう', ok: '○ 偏角は n 倍（nθ）だが、絶対値は n 乗（r^{n}）。r = 1 以外のらせんでは急激に伸縮する。' }
      ],
      apply: [
        { title: '応用：1の6乗根（正六角形）', desc: 'r = 1, θ = 60°, n = 6 にすると 6 回目でちょうど実軸の 1 へ戻る。', action: '盤面へ反映 (正六角形)', params: { r: 1, deg: 60, n: 6 } },
          { title: '応用：r < 1 の縮小らせんで原点へ吸い込まれる軌跡', desc: 'r = 0.88, θ = 45°, n = 10 にすると、回転するたびに原点へ収束する対数らせんが描かれる。', action: '盤面へ反映 (縮小らせん)', params: { r: 0.88, deg: 45, n: 10 } }
      ]
    }
  });

  R.registerTags('vector_dot', ['内積', '直交条件', '正射影', 'なす角']);
  R.registerTags('complex_rot', ['複素数平面', '極形式', '回転と拡大', 'ド・モアブル']);

  R.registerQuiz('vector_dot', [
    {
      cat: '高数C',
      q: '零でない2つのベクトル \\vec{a}, \\vec{b} が直交する（θ = 90°）ことと同値な[[内積]]の条件は？',
      choices: ['\\vec{a}·\\vec{b} = 1', '\\vec{a}·\\vec{b} = 0', '\\vec{a}·\\vec{b} = −1', '|\\vec{a}| = |\\vec{b}|'],
      ans: 1,
      exp: 'cos 90° = 0 により[[正射影]]の長さが 0 になるため、直交と \\vec{a}·\\vec{b} = 0 は同値。',
      payload: { moduleId: 'vector_dot', params: { ax: 2.5, blen: 2.2, deg: 90 } }
    }
  ]);
  R.registerQuiz('complex_rot', [
    {
      cat: '高数C',
      q: '複素数 z に虚数単位 i を掛けることは、複素数平面（[[極形式]]）上でどのような幾何変換を表すか？',
      choices: ['原点のまわりに 90° 回転', '原点のまわりに 180° 回転', '実軸に関して対称移動', '大きさ2倍の拡大'],
      ans: 0,
      exp: 'i = cos 90° + i sin 90° なので、掛け算は「大きさ1倍・偏角 +90° の回転」になる。',
      payload: { moduleId: 'complex_rot', params: { r: 1, deg: 90, n: 1 } }
    }
  ]);



  R.registerDoc('limit_squeeze', {
    tags: ['はさみうちの原理', '極限', 'sin(x)/x', '振動減衰'],
    guide: {
      pattern: '直接極限が計算できない関数を、同じ極限値へ収束する2つの関数で上下から挟み込む。',
      triggers: [
        { label: 'sin(x)/x (x=0.1)', params: { x: 0.1, w: 3, mode: 0 } },
        { label: 'x·sin(ω/x) (x=0.15)', params: { x: 0.15, w: 5, mode: 1 } }
      ],
      steps: [
        '対象関数 f(x) を上下から押さえる不等式 g(x) ≤ f(x) ≤ h(x) を作る。',
        '下端 g(x) と上端 h(x) が同じ値 α へ収束することを示す。',
        '[[はさみうちの原理]]により真ん中の f(x) も α へ収束する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '基本極限', text: '\\frac{\\sin x}{x} → 1 (x → 0) は扇形と2つの三角形の面積比較から導く。' },
        { sym: '振動の抑え込み', text: '|\\sin(\\frac{ω}{x})| ≤ 1 を使えば −|x| ≤ x\\sin(\\frac{ω}{x}) ≤ |x| で 0 へ潰せる。' }
      ],
      essence: '直接極限を計算できない関数や激しく振動する関数でも、上下から押さえ込む2つの単純な関数（包絡線）が同じ極限値へ収束するなら、間に挟まれた関数も逃げ場を失って同じ値に収束します。sin x / x → 1 は単位円上の「三角形＜扇形＜外接三角形」の面積比較そのものです。',
      proof: {
        title: '図解証明：面積不等式からはさみうちへ',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="28" y1="116" x2="292" y2="116" stroke="#808B99" stroke-width="1"/><line x1="56" y1="16" x2="56" y2="128" stroke="#808B99" stroke-width="1"/><g data-hl="hi"><line x1="56" y1="36" x2="276" y2="36" stroke="#0B7A9E" stroke-width="1.8" stroke-dasharray="5 3"/><text x="234" y="29" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">上界 y = 1</text></g><g data-hl="lo"><path d="M 56 36 Q 168 42 276 112" fill="none" stroke="#B87B18" stroke-width="1.8" stroke-dasharray="5 3"/><text x="218" y="106" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">下界 y = cos x</text></g><g data-hl="mid"><path d="M 56 36 Q 168 40 276 80" fill="none" stroke="#D64527" stroke-width="2.2"/><text x="210" y="64" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">sin x / x</text></g><g data-hl="lim"><circle cx="56" cy="36" r="5" fill="#F4F2EC" stroke="#D64527" stroke-width="2.2"/><text x="66" y="28" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">(0, 1) へ収束</text></g></svg>',
        steps: [
          { label: '1. 面積の大小関係', hl: 'hi', math: '\\sin x < x < \\tan x \\quad (0 < x < \\frac{π}{2})', note: '三角形＜扇形＜外接三角形の面積不等式。' },
          { label: '2. 上下の包絡線を導出', hl: 'lo', math: '\\cos x < \\frac{\\sin x}{x} < 1', note: '逆数をとって sin x を掛けると上下の包絡線が得られる。' },
          { label: '3. x → 0 で 1 に確定', hl: 'lim', math: 'x → 0 \\Rightarrow \\cos x → 1 \\Rightarrow \\frac{\\sin x}{x} → 1', note: '上下が 1 で一致するため極限値が 1 に確定する。' }
        ]
      },
      pitfalls: [
        { ng: '× x → 0 で sin(1/x) の極限が存在すると誤認し、掛け算を分解してしまう', ok: '○ sin(ω/x) 単体は振動して収束しない。|sin(ω/x)| ≤ 1 で上下を −|x| と +|x| に挟んでから 0 へ飛ばす。' },
        { ng: '× 度数法（deg）のまま sin x / x → 1 を使ってしまう', ok: '○ 扇形の面積公式 \\frac{1}{2}r²x は弧度法（ラジアン）専用の公式。角度は必ずラジアンで扱う。' }
      ],
      apply: [
        { title: '激しく振動しても 0 へ収束する確認', desc: 'mode = 1 にして ω を上げても上下の直線 ±|x| に挟まれて 0 へ収束する。', action: '振動収束モードで実験', params: { x: 0.15, w: 6, mode: 1 } },
        { title: 'x → 0 での cos x と 1 の合流を確認', desc: 'mode = 0 で x = 0.08 まで近づけると、下界 cos x と sin x / x と上界 1 がほぼ 1 点に重なる。', action: 'x = 0.08 で収束を確認', params: { x: 0.08, w: 3, mode: 0 } }
      ]
    },
    quizzes: [
      {
        cat: '高数III',
        q: '[[弧度法]]で x → 0 のとき \\frac{\\sin x}{x} → 1 を証明するときに使う上下の不等式（[[はさみうちの原理]]）は？',
        choices: ['\\cos x < \\frac{\\sin x}{x} < 1', '0 < \\frac{\\sin x}{x} < x', '1 < \\frac{\\sin x}{x} < \\tan x', '−1 < \\frac{\\sin x}{x} < 0'],
        ans: 0,
        exp: '面積比較 \\sin x < x < \\tan x から導かれる \\cos x < \\frac{\\sin x}{x} < 1 で 1 へ挟み込む。',
        payload: { moduleId: 'limit_squeeze', params: { x: 0.15, w: 3, mode: 0 } }
      }
    ]
  });

  R.registerDoc('param_curve', {
    tags: ['媒介変数', 'サイクロイド', '速度ベクトル', 'リサージュ'],
    guide: {
      pattern: '媒介変数表示 (x(t), y(t)) の接線の傾き \\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} と速度ベクトルを解析する。',
      triggers: [
        { label: 'サイクロイド頂点 t=π', params: { t: 3.14, r: 1.0, k: 0 } },
        { label: 'リサージュ k=2', params: { t: 1.57, r: 1.0, k: 2 } }
      ],
      steps: [
        'x(t), y(t) をそれぞれ t で微分し、速度ベクトル (\\frac{dx}{dt}, \\frac{dy}{dt}) を求める。',
        '接線の傾きは \\frac{dy}{dx} = \\frac{y′(t)}{x′(t)} で計算する（x′(t)=0 の点に注意）。',
        '曲線の長さは L = \\int \\sqrt{(x′(t))^{2} + (y′(t))^{2}} dt（速さの積分）。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'サイクロイド', text: 'x = r(t − \\sin t), y = r(1 − \\cos t)。1アーチの長さは 8r、面積は 3πr^{2}。' },
        { sym: '速度ベクトル', text: '(x′(t), y′(t)) は常に曲線の接線方向を向き、大きさが速さになる。' }
      ],
      essence: 'y = f(x) の形に解けない複雑な軌道でも、時刻 t を媒介変数にとれば位置 (x(t), y(t)) と速度ベクトル (x′(t), y′(t)) を独立に追跡できます。サイクロイドは車輪の並進と回転の合成、リサージュ図形は直交2方向の単振動の合成として幾何学的に理解できます。',
      proof: {
        title: '図解証明：サイクロイドの軌跡・速度・弧長',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="112" x2="300" y2="112" stroke="#808B99" stroke-width="1.2"/><g data-hl="arc"><path d="M 30 112 C 62 112 96 28 160 28 C 224 28 258 112 290 112" fill="rgba(214,69,39,0.08)" stroke="#D64527" stroke-width="2.2"/><text x="160" y="18" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">1アーチ弧長 L = 8r</text></g><g data-hl="whl"><circle cx="118" cy="70" r="42" fill="rgba(11,122,158,0.10)" stroke="#0B7A9E" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="118" cy="70" r="2.5" fill="#0B7A9E"/><line x1="118" y1="70" x2="88" y2="41" stroke="#0B7A9E" stroke-width="1.5"/><text x="124" y="76" font-family="monospace" font-size="9.5" fill="#0B7A9E">半径 r</text></g><g data-hl="vel"><circle cx="88" cy="41" r="4" fill="#B87B18"/><line x1="88" y1="41" x2="132" y2="23" stroke="#B87B18" stroke-width="2.2"/><polygon points="134,22 125,21 128,28" fill="#B87B18"/><text x="136" y="34" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">速度 (x′, y′)</text></g></svg>',
        steps: [
          { label: '1. 転がる円と定点の軌跡', hl: 'whl', math: 'x = r(t - \\sin t),\\quad y = r(1 - \\cos t)', note: '半径 r の円が角度 t だけ滑らずに転がった定点の軌跡。' },
          { label: '2. 接線方向の速度ベクトル', hl: 'vel', math: 'x′(t) = r(1 - \\cos t),\\quad y′(t) = r\\sin t', note: '最高点 t = π では x′ = 2r, y′ = 0 で水平に最速通過する。' },
          { label: '3. 速さの積分で弧長 8r', hl: 'arc', math: 'L = \\int_{0}^{2π} 2r\\sin(\\frac{t}{2}) dt = 8r', note: '速さ \\sqrt{(x′)^{2}+(y′)^{2}} = 2r\\sin(t/2) を1周期積分すると 8r。' }
        ]
      },
      pitfalls: [
        { ng: '× 弧長積分で √(x′² + y′²) の 2 乗や平方根を落としてしまう', ok: '○ 速さは √((x′)² + (y′)²) = 2r|sin(t/2)|。半角の公式で根号を外してから積分する。' },
        { ng: '× サイクロイドの尖点（t = 0, 2π）で速度が最大だと勘違いする', ok: '○ 接地する尖点では x′ = y′ = 0 で瞬間的に静止し、最高点 t = π で速さ 2r の最大値をとる。' }
      ],
      apply: [
        { title: 'リサージュ図形 k=3 の閉ループ観察', desc: 'k = 3 にして周波数比 1:3 の美しい閉曲線と速度ベクトルを確認する。', action: 'リサージュ k = 3 を観察', params: { t: 2.0, r: 1.0, k: 3 } },
        { title: 'サイクロイド最高点 t = π の水平最速通過', desc: 'k = 0・t = 3.14 にすると速度ベクトルが完全に水平右向き（大きさ 2r）になる。', action: '最高点 t = π を確認', params: { t: 3.14, r: 1.2, k: 0 } }
      ]
    },
    quizzes: [
      {
        cat: '高数III',
        q: '[[媒介変数]]表示 x = x(t), y = y(t) で表される曲線の接線の傾き \\frac{dy}{dx} は？（x′(t) ≠ 0）',
        choices: ['\\frac{x′(t)}{y′(t)}', '\\frac{y′(t)}{x′(t)}', 'x′(t)y′(t)', '\\sqrt{(x′)^{2}+(y′)^{2}}'],
        ans: 1,
        exp: '合成関数の微分法より \\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{y′(t)}{x′(t)}。',
        payload: { moduleId: 'param_curve', params: { t: 2.2, r: 1.0, k: 0 } }
      }
    ]
  });

  R.registerDoc('volume_rot', {
    tags: ['回転体の体積', '断面積積分', '円盤スライス', '3D体積'],
    guide: {
      pattern: '曲線 y = f(x) を軸周りに回転してできる立体を、垂直な薄い円盤の和 V = π∫y²dx として積分する。',
      triggers: [
        { label: '粗い分割 n=6', params: { a: 1.2, b: 3.0, n: 6 } },
        { label: '細かい分割 n=28', params: { a: 1.2, b: 3.0, n: 28 } }
      ],
      steps: [
        '回転軸に垂直な位置 x での断面半径 r(x) = |f(x)| を確認する。',
        '薄い円盤1枚の体積 dV = π{r(x)}^{2} dx を立てる。',
        '区間 [0, b] で積分し、[[回転体の体積]] V = π\\int_{0}^{b} {f(x)}^{2} dx を計算する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '円盤法', text: 'x 軸回転なら断面は半径 y の円なので断面積 S(x) = πy^{2}。' },
        { sym: 'リーマン和', text: '分割数 n を増やすほど階段状の円盤の和が滑らかな回転体へ収束する。' }
      ],
      essence: '立体の体積は「切り口の断面積 S(x) × 極小の厚み dx」を区間全体で足し合わせたリーマン和の極限です。x 軸まわりの回転体では各位置 x の断面が必ず半径 y = f(x) の円になるため、S(x) = πy² を積分するだけで任意の回転体の体積が求まります。',
      proof: {
        title: '図解証明：円盤スライス法と体積積分',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="26" y1="74" x2="294" y2="74" stroke="#808B99" stroke-width="1.2" stroke-dasharray="4 3"/><g data-hl="prof″><path d="M 46 74 Q 110 24 236 22" fill="none" stroke="#0B7A9E" stroke-width="2.2"/><path d="M 46 74 Q 110 124 236 126" fill="none" stroke="#0B7A9E" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="154" y1="74" x2="154" y2="30" stroke="#0B7A9E" stroke-width="1.6"/><text x="160" y="54" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">r(x)=y</text></g><g data-hl="disk"><ellipse cx="154" cy="74" rx="14" ry="44" fill="rgba(214,69,39,0.22)" stroke="#D64527" stroke-width="1.8"/><ellipse cx="168" cy="74" rx="14" ry="45" fill="rgba(214,69,39,0.10)" stroke="#D64527" stroke-width="1.2" stroke-dasharray="3 2"/><text x="150" y="132" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">dV = πy² dx</text></g><g data-hl="sum"><ellipse cx="236" cy="74" rx="16" ry="52" fill="rgba(184,123,24,0.14)" stroke="#B87B18" stroke-width="1.6"/><text x="260" y="64" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">∫₀ᵇ dV</text><text x="260" y="78" font-family="monospace" font-size="9" fill="#B87B18">全区間和</text></g></svg>',
        steps: [
          { label: '1. 回転半径 r(x) を読む', hl: 'prof', math: 'r(x) = a\\sqrt{x}', note: 'x における回転半径は曲線高さ y そのもの。' },
          { label: '2. 薄い円盤の体積 dV', hl: 'disk', math: 'dV = π{r(x)}^{2} dx = πa^{2}x dx', note: '厚さ dx の薄い円盤1枚の体積。' },
          { label: '3. 全区間で積分して確定', hl: 'sum', math: 'V = π\\int_{0}^{b} a^{2}x dx = \\frac{1}{2}πa^{2}b^{2}', note: '全区間で足し合わせて体積が確定する。' }
        ]
      },
      pitfalls: [
        { ng: '× 体積公式の π を掛け忘れたり、y ではなく y² にするのを忘れる', ok: '○ 断面積は円の面積 S(x) = πr² = πy²。必ず「π × 半径² × 厚さ dx」の次元を確認する。' },
        { ng: '× 回転軸が x 軸以外（例：y = c）のときもそのまま y² を積分してしまう', ok: '○ 回転半径は「回転軸から曲線までの距離 |y − c|」なので、π∫(y − c)² dx に置き換える。' }
      ],
      apply: [
        { title: '3D 視点で円盤スライスを回転観察', desc: '3D ボタンを押し、分割数 n を 6 → 28 へ増やして積分の収束を体感する。', action: '3D 円盤スライスを観察', params: { a: 1.2, b: 3.5, n: 24 } },
        { title: '粗い分割 n = 5 と細分割の誤差比較', desc: '分割数 n = 5 に落とすと階段状の円盤の段差と真の体積とのリーマン誤差がはっきり見える。', action: '粗分割 n = 5 で誤差比較', params: { a: 1.1, b: 3.5, n: 5 } }
      ]
    },
    quizzes: [
      {
        cat: '高数III',
        q: '曲線 y = f(x)（a ≤ x ≤ b）を x 軸のまわりに1回転してできる[[回転体の体積]] V の公式は？',
        choices: ['π\\int_{a}^{b} f(x) dx', 'π\\int_{a}^{b} {f(x)}^{2} dx', '2π\\int_{a}^{b} f(x) dx', '\\int_{a}^{b} {f(x)}^{2} dx'],
        ans: 1,
        exp: '半径 f(x) の円の面積 π{f(x)}^{2} を x = a から b まで積分する。',
        payload: { moduleId: 'volume_rot', params: { a: 1.1, b: 3.0, n: 18 } }
      }
    ]
  });

  R.registerDoc('conic_sections', {
    tags: ['2次曲線', '離心率', '焦点と準線', '楕円・放物線・双曲線'],
    guide: {
      pattern: '焦点 F と準線からの距離比（離心率 e）によって、すべての2次曲線を統一的に分類・解析する。',
      triggers: [
        { label: '楕円 e=0.6', params: { e: 0.6, p: 1.8, deg: 45 } },
        { label: '放物線 e=1.0', params: { e: 1.0, p: 1.8, deg: 60 } },
        { label: '双曲線 e=1.45', params: { e: 1.45, p: 1.8, deg: 120 } }
      ],
      steps: [
        '焦点 F と[[準線]] ℓ を基準に、距離比 e = \\frac{PF}{PH} を立てる。',
        '[[離心率]] e の大きさで曲線の型（円・楕円・放物線・双曲線）を即座に判定する。',
        '極方程式 r = \\frac{ep}{1 − e\\cos θ} で統一的に扱う（惑星軌道にも直結）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '離心率分類', text: 'e = 0（円）、0 < e < 1（楕円）、e = 1（放物線）、e > 1（双曲線）。' },
        { sym: '極方程式', text: '焦点を極にとると r = \\frac{ep}{1 − e\\cos θ} という1本の式に収まる。' }
      ],
      essence: '楕円・放物線・双曲線は別々の図形ではなく、「定点（焦点 F）からの距離 PF と定直線（準線）からの距離 PH の比 e = PF/PH（離心率）」という単一の法則から生まれます。e が 1 を跨ぐ瞬間に閉じた楕円が開いて双曲線へ相転移します。',
      proof: {
        title: '図解証明：焦点・準線比と統一極方程式',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><g data-hl="dir"><line x1="56" y1="16" x2="56" y2="126" stroke="#0B7A9E" stroke-width="2" stroke-dasharray="5 3"/><text x="24" y="28" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">準線</text><text x="20" y="40" font-family="monospace" font-size="9" fill="#0B7A9E">x=−p</text><line x1="56" y1="54" x2="178" y2="54" stroke="#0B7A9E" stroke-width="1.6"/><text x="114" y="48" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">PH</text></g><g data-hl="curv"><ellipse cx="164" cy="76" rx="76" ry="44" fill="rgba(184,123,24,0.08)" stroke="#5A6370" stroke-width="1.6"/></g><g data-hl="foc"><circle cx="118" cy="76" r="4" fill="#D64527"/><line x1="118" y1="76" x2="178" y2="54" stroke="#D64527" stroke-width="1.8"/><text x="110" y="92" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">焦点 F</text><text x="148" y="74" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">PF=r</text></g><g data-hl="ratio"><circle cx="178" cy="54" r="4.5" fill="#B87B18"/><text x="186" y="50" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">P</text><text x="246" y="54" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">PF/PH = e</text><text x="246" y="68" font-family="monospace" font-size="9" fill="#5A6370">e&lt;1 楕円</text><text x="246" y="80" font-family="monospace" font-size="9" fill="#5A6370">e=1 放物線</text><text x="246" y="92" font-family="monospace" font-size="9" fill="#5A6370">e&gt;1 双曲線</text></g></svg>',
        steps: [
          { label: '1. 焦点からの距離 PF', hl: 'foc', math: 'PF = r', note: '焦点 F（原点）から点 P までの距離。' },
          { label: '2. 準線からの距離 PH', hl: 'dir', math: 'PH = p + r\\cos θ', note: '準線 x = −p から点 P までの水平距離。' },
          { label: '3. 比 e から極方程式へ', hl: 'ratio', math: '\\frac{PF}{PH} = e \\iff r = \\frac{ep}{1 - e\\cos θ}', note: 'r について解くだけで全2次曲線の統一極方程式が得られる。' }
        ]
      },
      pitfalls: [
        { ng: '× e = PF / PH の分子と分母を逆にして楕円と双曲線を取り違える', ok: '○ 「焦点からの距離 ÷ 準線からの距離 = e」。e < 1 なら焦点に引き寄せられて閉じ（楕円）、e > 1 で開く（双曲線）。' },
        { ng: '× 双曲線（e > 1）で分母 1 − e cos θ = 0 となる漸近線方向を見落とす', ok: '○ cos θ = 1/e が漸近線の方向角であり、r が発散して第2枝へ切り替わる境界になる。' }
      ],
      apply: [
        { title: 'e = 1 の臨界相転移を体感', desc: 'e を 0.9 → 1.0 → 1.1 と動かすと閉曲線が開き、反対側に第2枝が現れる。', action: 'e = 1 の相転移を観察', params: { e: 1.0, p: 1.8, deg: 60 } },
        { title: '双曲線 e = 1.45 の第2枝と漸近線方向', desc: 'e = 1.45 に上げると曲線が2つの枝に分かれ、cos θ = 1/e 付近で r が急発散する様子が見える。', action: '双曲線 e = 1.45 で実験', params: { e: 1.45, p: 1.6, deg: 30 } }
      ]
    },
    quizzes: [
      {
        cat: '高数C',
        q: '2次曲線の[[離心率]] e が「e = 1」のとき、曲線はどの図形になるか？',
        choices: ['円', '楕円', '放物線', '双曲線'],
        ans: 2,
        exp: 'e = 1 は焦点距離 PF と[[準線]]距離 PH が常に等しい軌跡、すなわち放物線。',
        payload: { moduleId: 'conic_sections', params: { e: 1.0, p: 1.8, deg: 60 } }
      }
    ]
  });

  R.registerDoc('space_vector', {
    tags: ['空間ベクトル', '平面の方程式', '法線ベクトル', '点と平面の距離'],
    guide: {
      pattern: '法線ベクトル n = (a, b, c) から平面の方程式を立て、点 P から平面への垂線の足 H と最短距離 h を求める。',
      triggers: [
        { label: '水平面 nx=ny=0', params: { nx: 0, ny: 0, d: 0.5 } },
        { label: '点Pが平面上', params: { nx: 0.5, ny: 0.5, d: 3.5 } }
      ],
      steps: [
        '平面の[[法線ベクトル]] \\vec{n} = (n_{x}, n_{y}, 1) を係数から読み取る。',
        '垂線の足 H は \\vec{PH} ∥ \\vec{n} より H = P − t\\vec{n} と媒介変数表示する。',
        'H を平面の式へ代入して t を求め、点と平面の距離公式 h = \\frac{|n_{x}x_{0}+n_{y}y_{0}+z_{0}-d|}{\\sqrt{n_{x}^{2}+n_{y}^{2}+1}} を得る。'
      ]
    },
    lesson: {
      basics: [
        { sym: '平面の方程式', text: 'ax + by + cz = d の係数 (a, b, c) がそのまま平面に垂直な法線ベクトル。' },
        { sym: '点と平面の距離', text: '2次元の「点と直線の距離」をそのまま z 成分へ1つ拡張した形。' }
      ],
      essence: '3次元空間の平面は「1つの基準点と、平面に垂直な法線ベクトル n = (a, b, c)」だけで一意に決まります。点 P から平面へ下ろした垂線 PH は法線ベクトル n と平行なので、内積による正射影の長さをとるだけで点と平面の最短距離の公式がそのまま得られます。',
      proof: {
        title: '図解証明：法線ベクトルと点・平面の距離',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><g data-hl="pl"><polygon points="36,104 116,66 286,78 206,118" fill="rgba(11,122,158,0.16)" stroke="#0B7A9E" stroke-width="1.8"/><text x="218" y="106" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">ax+by+cz=d</text></g><g data-hl="norm"><line x1="126" y1="88" x2="126" y2="28" stroke="#B87B18" stroke-width="2.2"/><polygon points="126,22 122,31 130,31" fill="#B87B18"/><rect x="126" y="78" width="10" height="10" fill="none" stroke="#B87B18" stroke-width="1.2"/><text x="80" y="42" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">法線 n</text></g><g data-hl="perp"><circle cx="196" cy="28" r="4.5" fill="#D64527"/><circle cx="196" cy="92" r="3.5" fill="#1B1F24"/><line x1="196" y1="28" x2="196" y2="92" stroke="#D64527" stroke-width="2" stroke-dasharray="4 2"/><rect x="196" y="82" width="10" height="10" fill="none" stroke="#D64527" stroke-width="1.2"/><text x="206" y="32" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">P(x₀,y₀,z₀)</text><text x="206" y="64" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">距離 h</text><text x="206" y="96" font-family="monospace" font-size="10" fill="#1B1F24">垂線の足 H</text></g></svg>',
        steps: [
          { label: '1. 法線との内積 0 で平面', hl: 'pl', math: '\\vec{n}·(\\vec{x} - \\vec{x}_{1}) = 0 \\iff ax + by + cz = d', note: '平面上の任意のベクトルと法線ベクトルの内積が 0。' },
          { label: '2. 垂線 PH は法線と平行', hl: 'norm', math: '\\vec{PH} = -t\\vec{n}', note: '垂線 PH は法線ベクトルと平行。' },
          { label: '3. 正射影で距離 h を導出', hl: 'perp', math: 'h = |\\vec{PH}| = \\frac{|ax_{0} + by_{0} + cz_{0} - d|}{\\sqrt{a^{2} + b^{2} + c^{2}}}', note: '法線の長さで割ることで正射影の絶対値＝最短距離が求まる。' }
        ]
      },
      pitfalls: [
        { ng: '× 点と平面の距離の分母を法線の大きさ √(a²+b²+c²) ではなく 2 乗のまま割ってしまう', ok: '○ 単位法線ベクトルを作るため、必ず平方根 √(a²+b²+c²) で割る。' },
        { ng: '× ax + by + cz = d の定数項 d の移項符号（−d か +d か）を誤る', ok: '○ 右辺を 0 にした ax + by + cz − d = 0 へ点 P の座標を代入して絶対値をとる。' }
      ],
      apply: [
        { title: '3D で法線ベクトルと垂線 PH の平行を確認', desc: '3D 視点で盤面を回し、nx・ny を変えても PH が常に法線 n と平行なまま動くことを確認する。', action: '3D で法線と垂線を観察', params: { nx: 0.6, ny: -0.4, d: 0.5 } },
        { title: '平面を急傾斜させて最短距離 h の変化を確認', desc: 'nx = 1.2, ny = −0.9, d = 1.4 にすると平面が大きく傾き、垂線の足 H が斜めに移動する。', action: '急傾斜平面で観察する', params: { nx: 1.2, ny: -0.9, d: 1.4 } }
      ]
    },
    quizzes: [
      {
        cat: '高数C',
        q: '空間内の平面 2x − y + 2z = 5 に垂直な[[法線ベクトル]] \\vec{n} はどれか？',
        choices: ['(2, −1, 2)', '(2, 1, 5)', '(1, −2, 5)', '(0, 0, 5)'],
        ans: 0,
        exp: '平面 ax + by + cz = d の x, y, z の係数そのもの (a, b, c) が法線ベクトルになる。',
        payload: { moduleId: 'space_vector', params: { nx: 0.5, ny: 0.4, d: 0.5 } }
      }
    ]
  });


  R.registerDoc('complex_apollonius', {
    guide: {
      pattern: '複素数平面上で 2 定点 α, β からの距離比が一定 |z − α| = k|z − β| を満たす点 z の軌跡（[[アポロニウスの円]]）を k の値で分類せよ。',
      triggers: [
        { label: 'アポロニウスの円 (k=1.8)', params: { k: 1.8, ang: 50, d: 1.4 } },
        { label: '垂直二等分線 (k=1.0)', params: { k: 1.0, ang: 45, d: 1.4 } },
        { label: '反転側円 (k=0.55)', params: { k: 0.55, ang: 120, d: 1.4 } }
      ],
      steps: [
        'まず k = 1 のとき |z − α| = |z − β| は線分 αβ の[[垂直二等分線]]になることを別扱いする。',
        'k ≠ 1 のときは両辺を 2 乗し、z\\bar{z} の係数を 1 に揃えて |z − c| = R の標準形へ変形する。',
        '幾何学的には、線分 αβ を k : 1 に内分する点と外分する点を直径の両端とする円（[[アポロニウスの円]]）に一致する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[アポロニウスの円]]', text: '2定点 α, β からの距離比が k : 1 (k ≠ 1) の点の軌跡。内分点と外分点が直径の両端。' },
        { sym: '[[垂直二等分線]]', text: 'k = 1 の臨界ケース。距離が等しい点の集合なので円が直線へ退化する。' }
      ],
      essence: '複素数の絶対値の 2 乗 |z − α|² = (z − α)(\\bar{z} − \\bar{α}) を展開すると、k ≠ 1 のとき z\\bar{z} の項が残るため必ず円の方程式になります。一方 k = 1 では z\\bar{z} がちょうど打ち消し合って 1 次式（直線）だけが残ります。',
      proof: {
        title: '図解証明：内分点・外分点とアポロニウスの円',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="84" x2="296" y2="84" stroke="#808B99" stroke-width="1.1"/><g data-hl="pts"><circle cx="72" cy="84" r="4" fill="#1B1F24"/><circle cx="156" cy="84" r="4" fill="#1B1F24"/><text x="64" y="102" font-family="monospace" font-size="10" fill="#1B1F24">α</text><text x="152" y="102" font-family="monospace" font-size="10" fill="#1B1F24">β</text></g><g data-hl="cir"><circle cx="196" cy="84" r="56" fill="rgba(11,122,158,0.12)" stroke="#0B7A9E" stroke-width="2"/><circle cx="140" cy="84" r="3.5" fill="#0B7A9E"/><circle cx="252" cy="84" r="3.5" fill="#0B7A9E"/><text x="132" y="76" font-family="monospace" font-size="9" fill="#0B7A9E">内分</text><text x="256" y="78" font-family="monospace" font-size="9" fill="#0B7A9E">外分</text></g><g data-hl="ratio"><circle cx="176" cy="31" r="4.5" fill="#D64527"/><line x1="72" y1="84" x2="176" y2="31" stroke="#D64527" stroke-width="1.8"/><line x1="156" y1="84" x2="176" y2="31" stroke="#B87B18" stroke-width="1.8"/><text x="110" y="48" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">k</text><text x="174" y="60" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">1</text></g></svg>',
        steps: [
          { label: '1. 2定点 α, β を置く', hl: 'pts', math: '|z - α| = k|z - β|', note: 'α と β からの距離比が常に k : 1 になる点 z を探す。' },
          { label: '2. 内分・外分点が直径', hl: 'cir', math: 'z_{in} = \\frac{α + kβ}{1+k}, \\quad z_{out} = \\frac{-α + kβ}{k-1}', note: '実軸上の2点（内分点・外分点）を直径の両端とする円になる。' },
          { label: '3. k = 1 で直線へ相転移', hl: 'ratio', math: 'k = 1 \\Rightarrow |z - α| = |z - β|', note: '外分点が無限遠へ飛び、円が垂直二等分線へ変わる。' }
        ]
      },
      pitfalls: [
        { ng: '× k = 1 の場合分けを忘れて分母 1 − k² = 0 で割ってしまう', ok: '○ 必ず「k = 1 のとき垂直二等分線」「k ≠ 1 のとき円」の2通りに分けて記述する。' },
        { ng: '× 円の中心が α と β の中点にあると思い込む', ok: '○ 中心は「内分点と外分点の中点」であり、k > 1 なら β 側、0 < k < 1 なら α 側へ寄る。' }
      ],
      apply: [
        { title: 'k = 1.0 の垂直二等分線への相転移', desc: 'k を 1.0 に合わせると円が開いて垂直二等分線 Re(z) = 0 に変わる。', action: 'k = 1.0 で直線化を確認', params: { k: 1.0, ang: 45, d: 1.4 } },
        { title: 'k < 1 で円が α 側へ反転する挙動', desc: 'k = 0.55 にすると β より α に近い側のアポロニウスの円へ切り替わる。', action: 'k = 0.55 で反転確認', params: { k: 0.55, ang: 120, d: 1.4 } }
      ]
    }
  });

  R.registerDoc('riemann_sum', {
    guide: {
      pattern: '和の極限 \\lim_{n→∞} \\frac{1}{n}\\sum_{k=1}^{n} f(\\frac{k}{n}) を[[区分求積法]]で定積分へ変換し、単調関数の[[積分不等式]]で和を上下から評価せよ。',
      triggers: [
        { label: '上下はさみ (n=10, p=2)', params: { n: 10, p: 2.0, mode: 2 } },
        { label: '細分割収束 (n=36)', params: { n: 36, p: 2.0, mode: 2 } },
        { label: '平方根曲線 (p=0.5)', params: { n: 12, p: 0.5, mode: 2 } }
      ],
      steps: [
        '和の中から「幅 \\frac{1}{n}」を外へ括り出し、残りを「\\frac{k}{n} の関数 f(\\frac{k}{n})」の形に揃える。',
        '単調増加関数では左端和（k=0..n−1）が定積分の下界、右端和（k=1..n）が上界になる。',
        '上界と下界の差は \\frac{f(1)−f(0)}{n} だけなので、n → ∞ で必ず真の定積分 ∫_{0}^{1} f(x)dx へ一致する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[区分求積法]]', text: '区間 [0, 1] を n 等分した長方形の面積和の極限を定積分 ∫_{0}^{1} f(x)dx に置き換える手法。' },
        { sym: '[[積分不等式]]', text: '単調関数の階段面積と曲線面積の大小比較。級数の収束判定や和の概算の最強武器。' }
      ],
      essence: '定積分とはもともと「幅 1/n の細長い短冊の面積を足し合わせた極限」そのものです。単調増加する曲線なら、短冊を右端の高さで切れば必ず曲線より大きく、左端で切れば必ず小さくなるため、n が有限の段階でも厳密な上下の不等式評価が得られます。',
      proof: {
        title: '図解証明：短冊の上界和・下界和と誤差 1/n',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="116" x2="284" y2="116" stroke="#808B99" stroke-width="1.2"/><line x1="36" y1="18" x2="36" y2="116" stroke="#808B99" stroke-width="1.2"/><g data-hl="hi"><rect x="36" y="106" width="54" height="10" fill="rgba(184,123,24,0.20)" stroke="#B87B18" stroke-width="1.2"/><rect x="90" y="88" width="54" height="28" fill="rgba(184,123,24,0.20)" stroke="#B87B18" stroke-width="1.2"/><rect x="144" y="60" width="54" height="56" fill="rgba(184,123,24,0.20)" stroke="#B87B18" stroke-width="1.2"/><rect x="198" y="24" width="54" height="92" fill="rgba(184,123,24,0.20)" stroke="#B87B18" stroke-width="1.2"/><text x="260" y="34" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">上界和</text></g><g data-hl="lo"><rect x="90" y="106" width="54" height="10" fill="rgba(11,122,158,0.24)" stroke="#0B7A9E" stroke-width="1.2"/><rect x="144" y="88" width="54" height="28" fill="rgba(11,122,158,0.24)" stroke="#0B7A9E" stroke-width="1.2"/><rect x="198" y="60" width="54" height="56" fill="rgba(11,122,158,0.24)" stroke="#0B7A9E" stroke-width="1.2"/><text x="260" y="78" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">下界和</text></g><g data-hl="int"><path d="M 36 116 Q 156 108 252 24" fill="none" stroke="#D64527" stroke-width="2.4"/><text x="120" y="42" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">∫₀¹ f(x)dx</text></g></svg>',
        steps: [
          { label: '1. 右端短冊＝上界和', hl: 'hi', math: 'S_{hi} = \\frac{1}{n}\\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right) > \\int_{0}^{1} f(x)dx', note: '単調増加なので右端の高さで張った短冊は曲線の上へはみ出す。' },
          { label: '2. 左端短冊＝下界和', hl: 'lo', math: 'S_{lo} = \\frac{1}{n}\\sum_{k=0}^{n-1} f\\left(\\frac{k}{n}\\right) < \\int_{0}^{1} f(x)dx', note: '左端の高さで張った短冊は曲線の内側に収まる。' },
          { label: '3. 差 1/n が 0 へ潰れる', hl: 'int', math: 'S_{hi} - S_{lo} = \\frac{f(1)-f(0)}{n} → 0', note: 'はみ出し部分をすべて右端へ寄せると幅 1/n の1列に収まり、n → ∞ で消滅する。' }
        ]
      },
      pitfalls: [
        { ng: '× 単調減少関数（例：1/x）でも右端和を上界として不等号の向きを逆にする', ok: '○ 単調減少では左端が上界、右端が下界になる。必ずグラフの増減を描いて上下を確認する。' },
        { ng: '× 和の上限が 2n になっているのに積分区間を [0, 1] のままにしてしまう', ok: '○ k = 1..2n なら \\frac{k}{n} は 0 から 2 まで動くので積分区間は [0, 2] になる。' }
      ],
      apply: [
        { title: '細分割 n = 36 で誤差 1/n の縮小を体感', desc: 'n = 36 に増やすと上界和と下界和の隙間がほぼ消え、厳密値 0.3333 へ張り付く。', action: '細分割 n = 36 を確認', params: { n: 36, p: 2.0, mode: 2 } },
        { title: '上に凸の曲線 p = 0.5 での収束比較', desc: 'p = 0.5（√x）にしても単調増加なので下界 < ∫ = 2/3 < 上界の順序は変わらない。', action: '√x (p = 0.5) で実験', params: { n: 12, p: 0.5, mode: 2 } }
      ]
    }
  });


R.registerDoc('convex_ineq', {
    guide: {
      pattern: '2階導関数 f″(x) の符号（[[凹凸]]）を用いて、e^{x} ≥ 1 + x や[[ジョルダンの不等式]] \\frac{2}{π}x \\le \\sin x \\le x を図形的に評価・証明せよ。',
      triggers: [
        { label: 'eˣ ≥ 1 + x (下に凸)', params: { mode: 0, t: 0.0, x: 0.8 } },
        { label: 'ジョルダンの不等式 (上に凸)', params: { mode: 1, t: 0.0, x: 0.8 } },
        { label: '任意点 t=1.0 の接線評価', params: { mode: 0, t: 1.0, x: -0.2 } }
      ],
      steps: [
        'f″(x) > 0（下に凸）の区間では「曲線 ≥ 接線」かつ「割線 ≥ 曲線」が常に成り立つ。',
        'f″(x) < 0（上に凸）の区間では逆に「接線 ≥ 曲線 ≥ 割線」で上下から挟み撃ちできる。',
        '入試で頻出の「e^{x} ≥ 1 + x」「\\log x ≤ x − 1」「\\frac{2}{π}x ≤ \\sin x ≤ x」はすべて接線・割線評価の具体例。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'f″(x) > 0', text: '傾き f′(x) が増加し続ける「下に凸」。グラフはどの接線よりも上側に横たわる。' },
        { sym: '[[イェンゼンの不等式]]', text: '下に凸な関数で、2点の平均の関数値より関数値の平均の方が大きい関係（割線が曲線の上）。' },
        { sym: '[[ジョルダンの不等式]]', text: '0 ≤ x ≤ π/2 で sin x が上に凸であることから従う (2/π)x ≤ sin x ≤ x。定積分評価の切り札。' }
      ],
      essence: '複雑な不等式証明で行き詰まったとき、「差をとって微分する」だけでなく「曲線の凹凸と接線・割線の位置関係」に気づくと一瞬で見通しが立ちます。下に凸なら接線が下界を、割線が上界を与え、上に凸ならその逆がそのまま幾何学的な証明図になります。',
      proof: {
        title: '図解証明：上に凸の曲線と接線・割線の挟み撃ち',
        svg: '<svg viewBox="0 0 320 140" class="proof-svg"><line x1="35" y1="118" x2="295" y2="118" stroke="#888" stroke-width="1.2"/><line x1="50" y1="15" x2="50" y2="128" stroke="#888" stroke-width="1.2"/><path d="M 50 118 Q 130 28 245 36" fill="none" stroke="#D64527" stroke-width="2.6" data-hl="curve"/><line x1="50" y1="118" x2="245" y2="36" stroke="#0B7A9E" stroke-width="2.0" data-hl="sec"/><line x1="50" y1="118" x2="185" y2="16" stroke="#B87B18" stroke-dasharray="4 3" stroke-width="2.0" data-hl="tan"/><line x1="145" y1="46" x2="145" y2="78" stroke="#B87B18" stroke-width="2.2"/><text x="190" y="24" font-size="10" fill="#B87B18">接線 y=x (上界)</text><text x="200" y="56" font-size="10" fill="#D64527">y=sin x</text><text x="165" y="96" font-size="10" fill="#0B7A9E">割線 (2/π)x (下界)</text></svg>',
        steps: [
          { label: '1. 凹凸の判定', hl: 'curve', math: '(\\sin x)″ = −\\sin x \\le 0', note: '0 ≤ x ≤ π/2 で f″(x) ≤ 0 なので上に凸。' },
          { label: '2. 原点接線が上界', hl: 'tan', math: '\\sin x \\le x', note: '上に凸の曲線は原点での接線 y = x を決して上回らない。' },
          { label: '3. 2点割線が下界', hl: 'sec', math: '\\frac{2}{π}x \\le \\sin x', note: '(0, 0) と (π/2, 1) を結ぶ割線が常に曲線の下側を通る。' }
        ]
      },
      pitfalls: [
        { ng: '× 答案で「グラフが上に凸だから自明」と一言だけ書いて減点される', ok: '○ 必ず f″(x) の符号を計算して凹凸を明記するか、差 g(x) = sin x − (2/π)x の増減表を添えて厳密に示す。' },
        { ng: '× 変曲点をまたぐ区間で接線との上下関係が一定だと誤認する', ok: '○ f″(x) の符号が変わる変曲点で接線は曲線を突き抜ける。必ず凹凸が一定の区間内に限定して適用する。' }
      ],
      apply: [
        { title: 'ジョルダンの不等式で sin x を挟む', desc: 'mode = 1 に切り替えると [0, π/2] 上で割線 (2/π)x と接線 y = x が sin x を綺麗に挟み込む。', action: 'ジョルダンの不等式へ', params: { mode: 1, t: 0.0, x: 0.8 } },
        { title: 'eˣ の任意接線でも下界になる確認', desc: '接点 t = 1.0 に移しても下に凸の性質は変わらず、すべての x で eˣ ≥ e(x) が成立する。', action: 't = 1.0 の接線で確認', params: { mode: 0, t: 1.0, x: -0.2 } }
      ]
    },
    quizzes: [
      {
        cat: '高数III',
        q: '0 ≤ x ≤ π/2 において、ジョルダンの不等式が与える sin x の下界と上界の組み合わせは？',
        choices: ['(2/π)x ≤ sin x ≤ x', 'x ≤ sin x ≤ (2/π)x', 'x/2 ≤ sin x ≤ x', '(1/π)x ≤ sin x ≤ 2x'],
        ans: 0,
        exp: 'sin x は [0, π/2] で上に凸なので、(0,0) と (π/2,1) を結ぶ割線 (2/π)x が下界、原点接線 x が上界になる。',
        payload: { moduleId: 'convex_ineq', params: { mode: 1, t: 0.0, x: 0.8 } }
      }
    ]
  });

})(window);
