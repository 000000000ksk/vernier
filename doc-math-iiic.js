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

  R.registerTags('vector_dot', ['内積', '直交条件', '正射影', 'なす角']);
  R.registerTags('complex_rot', ['複素数平面', '極形式', '回転と拡大', 'ド・モアブル']);

  R.registerQuiz('vector_dot', [
    {
      cat: '高数C',
      q: '零でない2つのベクトル \vec{a}, \vec{b} が直交する（θ = 90°）ことと同値な[[内積]]の条件は？',
      choices: ['\vec{a}·\vec{b} = 1', '\vec{a}·\vec{b} = 0', '\vec{a}·\vec{b} = −1', '|\vec{a}| = |\vec{b}|'],
      ans: 1,
      exp: 'cos 90° = 0 により[[正射影]]の長さが 0 になるため、直交と \vec{a}·\vec{b} = 0 は同値。',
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
        svg: '<svg viewBox="0 0 300 115"><line data-hl="hi" x1="30" y1="25" x2="270" y2="25" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="4 3"/><path data-hl="lo" d="M 30 95 Q 150 25 270 95" fill="none" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="4 3"/><path data-hl="mid" d="M 30 62 Q 150 25 270 62" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4"/><circle data-hl="lim" cx="150" cy="25" r="4.5" fill="var(--bg-stage)" stroke="var(--accent-vermilion)" stroke-width="2"/></svg>',
        steps: [
          { label: '1. 面積の大小関係', hl: 'hi', math: '\\sin x < x < \\tan x \\quad (0 < x < \\frac{π}{2})', note: '三角形＜扇形＜外接三角形の面積不等式。' },
          { label: '2. 上下の包絡線を導出', hl: 'lo', math: '\\cos x < \\frac{\\sin x}{x} < 1', note: '逆数をとって sin x を掛けると上下の包絡線が得られる。' },
          { label: '3. x → 0 で 1 に確定', hl: 'lim', math: 'x → 0 \\Rightarrow \\cos x → 1 \\Rightarrow \\frac{\\sin x}{x} → 1', note: '上下が 1 で一致するため極限値が 1 に確定する。' }
        ]
      },
      pitfalls: [
        { ng: 'sin(x)/x → 1 を度数法（°）の x にもそのまま使ってしまう', ok: '必ず[[弧度法]]（ラジアン）でのみ成り立つ。度数法では \\frac{π}{180} が掛かる。' }
      ],
      apply: [
        { title: '激しく振動しても 0 へ収束する確認', desc: 'mode = 1 にして ω を上げても上下の直線 ±|x| に挟まれて 0 へ収束する。', action: '振動収束モードで実験', params: { x: 0.15, w: 6, mode: 1 } }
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
        svg: '<svg viewBox="0 0 300 110"><path data-hl="arc" d="M 30 92 Q 150 -10 270 92" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4"/><circle data-hl="whl" cx="150" cy="60" r="32" fill="none" stroke="var(--accent-amber)" stroke-width="1.6"/><line data-hl="vel" x1="150" y1="28" x2="215" y2="28" stroke="var(--accent-vermilion)" stroke-width="2.4"/></svg>',
        steps: [
          { label: '1. 転がる円と定点の軌跡', hl: 'whl', math: 'x = r(t - \\sin t),\\quad y = r(1 - \\cos t)', note: '半径 r の円が角度 t だけ滑らずに転がった定点の軌跡。' },
          { label: '2. 接線方向の速度ベクトル', hl: 'vel', math: 'x′(t) = r(1 - \\cos t),\\quad y′(t) = r\\sin t', note: '最高点 t = π では x′ = 2r, y′ = 0 で水平に最速通過する。' },
          { label: '3. 速さの積分で弧長 8r', hl: 'arc', math: 'L = \\int_{0}^{2π} 2r\\sin(\\frac{t}{2}) dt = 8r', note: '速さ \\sqrt{(x′)^{2}+(y′)^{2}} = 2r\\sin(t/2) を1周期積分すると 8r。' }
        ]
      },
      pitfalls: [
        { ng: 'サイクロイドの尖点 t = 0, 2π で傾きを計算しようとして 0/0 になる', ok: '尖点では x′(t) = y′(t) = 0 となり一瞬停止して向きが反転する。' }
      ],
      apply: [
        { title: 'リサージュ図形 k=3 の閉ループ観察', desc: 'k = 3 にして周波数比 1:3 の美しい閉曲線と速度ベクトルを確認する。', action: 'リサージュ k = 3 を観察', params: { t: 2.0, r: 1.0, k: 3 } }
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
        svg: '<svg viewBox="0 0 300 115"><ellipse data-hl="disk" cx="170" cy="58" rx="14" ry="38" fill="var(--accent-cyan-soft)" stroke="var(--accent-cyan)" stroke-width="2"/><path data-hl="prof" d="M 45 58 Q 130 18 250 14 M 45 58 Q 130 98 250 102" fill="none" stroke="var(--accent-vermilion)" stroke-width="2.2"/><line x1="25" y1="58" x2="275" y2="58" stroke="var(--ink)" stroke-width="1" stroke-dasharray="3 3"/></svg>',
        steps: [
          { label: '1. 回転半径 r(x) を読む', hl: 'prof', math: 'r(x) = a\\sqrt{x}', note: 'x における回転半径は曲線高さ y そのもの。' },
          { label: '2. 薄い円盤の体積 dV', hl: 'disk', math: 'dV = π{r(x)}^{2} dx = πa^{2}x dx', note: '厚さ dx の薄い円盤1枚の体積。' },
          { label: '3. 全区間で積分して確定', hl: 'disk', math: 'V = π\\int_{0}^{b} a^{2}x dx = \\frac{1}{2}πa^{2}b^{2}', note: '全区間で足し合わせて体積が確定する。' }
        ]
      },
      pitfalls: [
        { ng: '2曲線で囲まれた領域を回転するとき (f(x) − g(x))^{2} を積分してしまう', ok: '外側円盤から内側円盤を引くので {f(x)}^{2} − {g(x)}^{2} が正しい。' }
      ],
      apply: [
        { title: '3D 視点で円盤スライスを回転観察', desc: '3D ボタンを押し、分割数 n を 6 → 28 へ増やして積分の収束を体感する。', action: '3D 円盤スライスを観察', params: { a: 1.2, b: 3.5, n: 24 } }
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
        svg: '<svg viewBox="0 0 300 115"><line data-hl="dir" x1="55" y1="12" x2="55" y2="103" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="4 3"/><ellipse data-hl="curv" cx="170" cy="58" rx="75" ry="42" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2"/><circle data-hl="foc" cx="125" cy="58" r="4" fill="var(--accent-vermilion)"/><line data-hl="ratio" x1="125" y1="58" x2="185" y2="20" stroke="var(--accent-vermilion)" stroke-width="1.8"/><line data-hl="ratio" x1="55" y1="20" x2="185" y2="20" stroke="var(--accent-amber)" stroke-width="1.8"/></svg>',
        steps: [
          { label: '1. 焦点からの距離 PF', hl: 'foc', math: 'PF = r', note: '焦点 F（原点）から点 P までの距離。' },
          { label: '2. 準線からの距離 PH', hl: 'dir', math: 'PH = p + r\\cos θ', note: '準線 x = −p から点 P までの水平距離。' },
          { label: '3. 比 e から極方程式へ', hl: 'ratio', math: '\\frac{PF}{PH} = e \\iff r = \\frac{ep}{1 - e\\cos θ}', note: 'r について解くだけで全2次曲線の統一極方程式が得られる。' }
        ]
      },
      pitfalls: [
        { ng: '楕円と双曲線の標準形の符号（＋と−）を取り違える', ok: '楕円は距離の和が一定（＋）、双曲線は距離の差が一定（−）。' }
      ],
      apply: [
        { title: 'e = 1 の臨界相転移を体感', desc: 'e を 0.9 → 1.0 → 1.1 と動かすと閉曲線が開き、反対側に第2枝が現れる。', action: 'e = 1 の相転移を観察', params: { e: 1.0, p: 1.8, deg: 60 } }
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
        svg: '<svg viewBox="0 0 300 115"><polygon data-hl="pl" points="40,85 210,95 265,55 95,45" fill="var(--accent-cyan-soft)" stroke="var(--accent-cyan)" stroke-width="1.8"/><line data-hl="perp" x1="155" y1="16" x2="155" y2="70" stroke="var(--accent-vermilion)" stroke-width="2.2" stroke-dasharray="4 3"/><line data-hl="norm" x1="95" y1="70" x2="95" y2="30" stroke="var(--accent-amber)" stroke-width="2.2"/><circle cx="155" cy="16" r="4" fill="var(--accent-vermilion)"/><circle cx="155" cy="70" r="3.5" fill="var(--accent-cyan)"/></svg>',
        steps: [
          { label: '1. 法線との内積 0 で平面', hl: 'pl', math: '\\vec{n}·(\\vec{x} - \\vec{x}_{1}) = 0 \\iff ax + by + cz = d', note: '平面上の任意のベクトルと法線ベクトルの内積が 0。' },
          { label: '2. 垂線 PH は法線と平行', hl: 'norm', math: '\\vec{PH} = -t\\vec{n}', note: '垂線 PH は法線ベクトルと平行。' },
          { label: '3. 正射影で距離 h を導出', hl: 'perp', math: 'h = |\\vec{PH}| = \\frac{|ax_{0} + by_{0} + cz_{0} - d|}{\\sqrt{a^{2} + b^{2} + c^{2}}}', note: '法線の長さで割ることで正射影の絶対値＝最短距離が求まる。' }
        ]
      },
      pitfalls: [
        { ng: '空間で ax + by + cz = d を直線の方程式と勘違いする', ok: '3次元空間では1次方程式1本が「平面」を表し、直線は2平面の交線（または媒介変数）で表す。' }
      ],
      apply: [
        { title: '3D で法線ベクトルと垂線 PH の平行を確認', desc: '3D 視点で盤面を回し、nx・ny を変えても PH が常に法線 n と平行なまま動くことを確認する。', action: '3D で法線と垂線を観察', params: { nx: 0.6, ny: -0.4, d: 0.5 } }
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

})(window);
