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

})(window);
