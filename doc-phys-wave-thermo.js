(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

  R.registerDoc('pv_gas', {
    guide: {
      pattern: '理想気体の P-V 図上で[[等温変化]]と[[断熱変化]]の曲線を比較し、膨張時に気体が外部へする仕事 W を求めよ。',
      triggers: [
        { label: '単原子分子 (γ=5/3)', params: { T: 2.2, v2: 3.0, gam: 1.67 } },
        { label: '二原子分子 (γ=7/5)', params: { T: 2.2, v2: 3.0, gam: 1.4 } },
        { label: '高温大膨張 (T=3.4)', params: { T: 3.4, v2: 4.2, gam: 1.67 } }
      ],
      steps: [
        'P-V 図の曲線の下の面積がそのまま気体が外部へした仕事 W = ∫ P dV になる。',
        '[[等温変化]]は P ∝ \\frac{1}{V}、[[断熱変化]]は P ∝ \\frac{1}{V^{γ}}（γ > 1）のため、同じ点から膨張すると断熱曲線の方が必ず下に潜る。',
        '熱力学第一法則 Q = ΔU + W より、等温なら Q = W（ΔU=0）、断熱なら W = −ΔU（Q=0）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[等温変化]]', text: '温度一定（PV = 一定）。吸収した熱 Q がそのまま全部仕事 W に変わる。' },
        { sym: '[[断熱変化]]', text: '熱の出入りゼロ（PV^{γ} = 一定）。膨張すると自分の内部エネルギーを使って仕事をするため温度が下がる。' }
      ],
      essence: '断熱膨張で圧力が等温より急に下がる理由は「体積が増える効果」に加えて「仕事をして温度 T 自体が冷える効果」がダブルで効くからです。',
      proof: {
        title: '図解証明：等温曲線と断熱曲線の傾き比が γ 倍になる理由',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="32" y1="112" x2="296" y2="112" stroke="#808B99" stroke-width="1"/>' +
          '<line x1="32" y1="16" x2="32" y2="112" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="iso">' +
          '<path d="M 74 28 Q 140 68 272 86" fill="none" stroke="#D64527" stroke-width="2.4"/>' +
          '<text x="272" y="78" text-anchor="end" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">等温 PV=c</text>' +
          '</g>' +
          '<g data-hl="adia">' +
          '<path d="M 74 28 Q 124 84 260 104" fill="none" stroke="#0B7A9E" stroke-width="2.2" stroke-dasharray="5 3"/>' +
          '<text x="260" y="100" text-anchor="end" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">断熱 PV^γ=c</text>' +
          '</g>' +
          '<g data-hl="pt">' +
          '<circle cx="74" cy="28" r="4.5" fill="#B87B18"/>' +
          '<text x="82" y="26" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">交点 (V₀, P₀)</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 等温曲線の傾き', hl: ['iso', 'pt'], math: 'PV = c \\Rightarrow \\frac{dP}{dV} = -\\frac{P}{V}', note: '両辺を V で微分すると、等温曲線の傾きは −P/V になる。' },
          { label: '2. 断熱曲線の傾き', hl: ['adia', 'pt'], math: 'PV^{γ} = c \\Rightarrow \\frac{dP}{dV} = -γ\\frac{P}{V}', note: '同様に微分すると、断熱曲線の傾きは −γ(P/V) になる。' },
          { label: '3. 常に γ 倍急になる', hl: ['iso', 'adia'], math: 'γ > 1 \\Rightarrow |傾き_{断熱}| = γ|傾き_{等温}|', note: '比熱比 γ > 1 なので、どの交点でも断熱曲線が必ず急角度で下へ突き抜ける。' }
        ]
      },
      pitfalls: [
        { ng: '× 断熱圧縮でも温度は変わらないと思ってしまう', ok: '○ 外部から仕事をされると ΔU = −W > 0 となり気体の温度は急上昇する（ディーゼル機関の着火原理）。' }
      ],
      apply: [
        { title: '応用：単原子分子(γ=5/3)と二原子分子(γ=7/5)の違い', desc: 'γ を 1.67 と 1.40 で切り替えると、断熱曲線の落ち込み方が変わる様子が見える。', action: '盤面へ反映 (γ=1.40)', params: { T: 2.2, v2: 3.0, gam: 1.4 } }
      ]
    }
  });

  R.registerDoc('doppler_wave', {
    guide: {
      pattern: '音速 c = 340 m/s の空気中で音源が速度 v_{s}、観測者が速度 v_{o} で動くときの[[ドップラー効果]]の振動数 f を求めよ。',
      triggers: [
        { label: '静止 (vₛ=0)', params: { vs: 0, vo: 0, f0: 440 } },
        { label: '接近中 (vₛ=140)', params: { vs: 140, vo: 0, f0: 440 } },
        { label: '音速臨界 (vₛ=340)', params: { vs: 340, vo: 0, f0: 440 } },
        { label: '超音速 (vₛ=400)', params: { vs: 400, vo: 0, f0: 440 } }
      ],
      steps: [
        '「音源 → 観測者」の向きを正として、v_{s} と v_{o} の符号を決める。',
        '音源が動くと前方の波長が λ′ = \\frac{c - v_{s}}{f_{0}} へ縮む（波面の圧縮）。',
        '観測者から見た音の相対速度は c − v_{o} なので、f = \\frac{c - v_{o}}{λ′} = \\frac{c - v_{o}}{c - v_{s}} f_{0} となる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[ドップラー効果]]', text: '公式 f = \\frac{c - v_{o}}{c - v_{s}} f_{0}。分子が観測者（Observer）、分母が音源（Source）。' },
        { sym: '符号の鉄則', text: '常に「音源から観測者へ向かう向き」を正と統一すれば、近づく・遠ざかるの符号ミスがゼロになる。' }
      ],
      essence: '救急車が近づくと音が高くなるのは「1秒間に f_{0} 個の波を出しながら、自分も v_{s} だけ追いかけるので、波が狭い距離 (c − v_{s}) にギュッと押し込められるから」です。',
      proof: {
        title: '図解証明：1秒間の波面圧縮から公式を一発導出',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="74" x2="300" y2="74" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="emit">' +
          '<circle cx="150" cy="74" r="56" fill="none" stroke="#0B7A9E" stroke-width="1.5"/>' +
          '<circle cx="176" cy="74" r="36" fill="none" stroke="#0B7A9E" stroke-width="1.5"/>' +
          '<circle cx="202" cy="74" r="16" fill="none" stroke="#D64527" stroke-width="1.8"/>' +
          '</g>' +
          '<g data-hl="span">' +
          '<line x1="150" y1="116" x2="218" y2="116" stroke="#D64527" stroke-width="2"/>' +
          '<text x="184" y="130" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">vₛ (1秒移動)</text>' +
          '<line x1="218" y1="116" x2="274" y2="116" stroke="#B87B18" stroke-width="2"/>' +
          '<text x="246" y="130" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">c − vₛ に f₀ 個</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 1秒で波が詰まる幅', hl: ['emit', 'span'], math: 'λ′ = \\frac{c - v_{s}}{f_{0}}', note: '先頭の波は c 進み、音源は vₛ 進むため、f₀ 個の波が幅 (c − vₛ) に圧縮される。' },
          { label: '2. 観測者の相対速度', hl: ['span'], math: 'v_{rel} = c - v_{o}', note: '観測者が同方向へ vₒ で逃げると、波が通り過ぎる相対速度は c − vₒ に減る。' },
          { label: '3. f = v / λ′ へ代入', hl: ['emit', 'span'], math: 'f = \\frac{c - v_{o}}{λ′} = \\frac{c - v_{o}}{c - v_{s}} f_{0}', note: '波の基本式 f = v/λ へ入れるだけでドップラー効果の完全公式が得られる。' }
        ]
      },
      pitfalls: [
        { ng: '× 分子と分母（vₒ と vₛ）を逆にしてしまう', ok: '○ アルファベット順で上（分子）が O（Observer）、下（分母）が S（Source）と覚える。' }
      ],
      apply: [
        { title: '応用：マッハ1（音速の壁）の波面重なり', desc: 'vₛ = 340 m/s に合わせると、前方のすべての円が1点で重なり衝撃波（ソニックブーム）になる。', action: '盤面へ反映 (マッハ1)', params: { vs: 340, vo: 0, f0: 440 } }
      ]
    }
  });

  R.registerDoc('young_slit', {
    guide: {
      pattern: 'スリット間隔 d、スクリーン距離 L、波長 λ のヤングの実験で、[[光路差]]と明線間隔 Δx を求めよ。',
      triggers: [
        { label: '黄色光 (580nm)', params: { lam: 580, d: 0.25, L: 1.2 } },
        { label: '青色光・幅狭 (440nm)', params: { lam: 440, d: 0.25, L: 1.2 } },
        { label: '赤色光・幅広 (680nm)', params: { lam: 680, d: 0.25, L: 1.2 } },
        { label: '狭スリット (d=0.14mm)', params: { lam: 580, d: 0.14, L: 1.2 } }
      ],
      steps: [
        'L ≫ d, x の近似のもとで、2つのスリットからの[[光路差]]は Δl = d sin θ ≈ d\\frac{x}{L}。',
        '強め合い（明線）条件 d\\frac{x}{L} = mλ（m = 0, ±1, ±2, ...）より、x_{m} = m\\frac{Lλ}{d}。',
        '隣り合う明線の間隔は Δx = \\frac{Lλ}{d}。波長 λ が長い（赤い）ほど、またスリット間隔 d が狭いほど縞は広がる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[光路差]] Δl', text: 'Δl ≈ d\\frac{x}{L}。2つのスリットからスクリーン上の点 P までの距離の差。' },
        { sym: '明線間隔 Δx', text: 'Δx = \\frac{Lλ}{d}。中央から何番目の明線でも等間隔に並ぶ。' }
      ],
      essence: 'スリット間隔 d を狭くすると縞が「広がる」のが直感と逆でよく狙われます。角度を大きく開かないと光路差 1波長分が稼げなくなるためです。',
      proof: {
        title: '図解証明：平行光線近似による光路差 d sin θ ≈ dx/L',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="68" y1="16" x2="68" y2="120" stroke="#5A6370" stroke-width="2.5"/>' +
          '<line x1="276" y1="16" x2="276" y2="120" stroke="#1B1E23" stroke-width="2"/>' +
          '<g data-hl="rays">' +
          '<line x1="68" y1="48" x2="276" y2="32" stroke="#B87B18" stroke-width="1.8"/>' +
          '<line x1="68" y1="88" x2="276" y2="32" stroke="#0B7A9E" stroke-width="1.8"/>' +
          '<text x="58" y="72" text-anchor="end" font-family="monospace" font-size="10" fill="#1B1E23" font-weight="700">d</text>' +
          '</g>' +
          '<g data-hl="diff">' +
          '<line x1="68" y1="48" x2="79" y2="85" stroke="#D64527" stroke-width="1.8"/>' +
          '<line x1="68" y1="88" x2="79" y2="85" stroke="#D64527" stroke-width="3.2"/>' +
          '<text x="90" y="102" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">光路差 d sinθ</text>' +
          '</g>' +
          '<g data-hl="scr">' +
          '<line x1="68" y1="68" x2="276" y2="68" stroke="#808B99" stroke-dasharray="3 2"/>' +
          '<text x="282" y="54" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">x</text>' +
          '<text x="172" y="82" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#5A6370">L</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 2光線を平行とみなす', hl: ['rays', 'diff'], math: 'Δl \\approx d\\sin θ', note: 'L ≫ d なので2本の光線はほぼ平行。垂線を下ろすと下の光線が d sin θ だけ長い。' },
          { label: '2. 微小角近似 sinθ ≈ tanθ', hl: ['diff', 'scr'], math: '\\sin θ \\approx \\tan θ = \\frac{x}{L} \\Rightarrow Δl = d\\frac{x}{L}', note: '角 θ が極めて小さいため sin θ をスクリーン上の比 x/L で置き換えられる。' },
          { label: '3. 強め合い条件へ', hl: ['rays', 'scr'], math: 'd\\frac{x}{L} = mλ \\iff Δx = \\frac{Lλ}{d}', note: 'm が 1 増えるごとの移動量 Lλ/d が明線間隔 Δx になる。' }
        ]
      },
      pitfalls: [
        { ng: '× 装置全体を屈折率 n の水中へ沈めたのに波長を λ のままにする', ok: '○ 水中では波長が \\frac{λ}{n} に縮むため、明線間隔 Δx も \\frac{1}{n} 倍に狭くなる。' }
      ],
      apply: [
        { title: '応用：赤色光(680nm)と青色光(440nm)の縞幅比較', desc: '波長を長くすると干渉縞が広がるため、白色光では外側ほど赤く色づく。', action: '盤面へ反映 (赤680nm)', params: { lam: 680, d: 0.25, L: 1.2 } }
      ]
    }
  });

  R.registerDoc('lens', {
    guide: {
      pattern: '[[焦点距離]] f の凸レンズ前方の距離 a に物体を置くとき、像の位置 b と倍率 m を求めよ。',
      triggers: [
        { label: 'a = 2f (等倍実像)', params: { a: 160, f: 80, h: 42 } },
        { label: 'a = 1.4f (拡大実像)', params: { a: 112, f: 80, h: 42 } },
        { label: 'a = f (像消失)', params: { a: 80, f: 80, h: 42 } },
        { label: 'a = 0.6f (正立虚像)', params: { a: 48, f: 80, h: 42 } }
      ],
      steps: [
        '薄肉レンズの写像公式 \\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f} を立てる（凸レンズは f > 0）。',
        'b = \\frac{af}{a - f} と解き、分母 a − f の符号で[[実像]] (b > 0) か[[虚像]] (b < 0) かを判定する。',
        '倍率 m = \\frac{|b|}{a} = \\frac{f}{|a - f|} を求め、倒立（実像）か正立（虚像）かを明記する。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'a > 0', text: 'レンズ前方（光が来る側）の物体距離。' },
        { sym: 'b の符号', text: 'b > 0 はレンズ後方の「倒立[[実像]]」、b < 0 はレンズ前方の「正立[[虚像]]」。' },
        { sym: '[[焦点距離|f の符号]]', text: '凸レンズは f > 0（収束）、凹レンズは f < 0（発散）。' }
      ],
      essence: '光線の作図に現れる「2組の相似な直角三角形」の辺の比をイコールで結ぶだけで、写像公式 \\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f} は一発で導出できます。暗記ではなく相似比からいつでも再現できます。',
      proof: {
        title: '図解証明：2組の相似三角形から写像公式を導く',
        svg: '<svg viewBox="0 0 320 145" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="12" y1="74" x2="308" y2="74" stroke="#808B99" stroke-width="1"/>' +
          '<line x1="150" y1="14" x2="150" y2="134" stroke="#0B7A9E" stroke-width="2"/>' +
          '<g data-hl="sim1">' +
          '<polygon points="46,74 46,34 150,74" fill="rgba(214,69,39,0.16)" stroke="#D64527" stroke-width="1.4"/>' +
          '<polygon points="150,74 274,74 274,122" fill="rgba(214,69,39,0.16)" stroke="#D64527" stroke-width="1.4"/>' +
          '<text x="95" y="68" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">a</text>' +
          '<text x="212" y="68" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">b</text>' +
          '</g>' +
          '<g data-hl="sim2">' +
          '<polygon points="150,34 150,74 206,74" fill="rgba(184,123,24,0.22)" stroke="#B87B18" stroke-width="1.4"/>' +
          '<polygon points="206,74 274,74 274,122" fill="rgba(184,123,24,0.22)" stroke="#B87B18" stroke-width="1.4"/>' +
          '<line x1="46" y1="34" x2="150" y2="34" stroke="#B87B18" stroke-width="1.4"/>' +
          '<text x="178" y="88" text-anchor="middle" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">f</text>' +
          '<text x="240" y="88" text-anchor="middle" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">b-f</text>' +
          '</g>' +
          '<g data-hl="obj">' +
          '<line x1="46" y1="74" x2="46" y2="34" stroke="#D64527" stroke-width="2.6"/>' +
          '<text x="35" y="56" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">h</text>' +
          '<line x1="274" y1="74" x2="274" y2="122" stroke="#1B1E23" stroke-width="2.6"/>' +
          '<text x="287" y="102" text-anchor="middle" font-family="monospace" font-size="10" fill="#5A6370" font-weight="700">h′</text>' +
          '<circle cx="206" cy="74" r="3.5" fill="#B87B18"/>' +
          '<text x="206" y="65" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">F′</text>' +
          '</g>' +
          '</svg>',
        steps: [
          {
            label: '1. 中心光線の相似',
            hl: ['sim1', 'obj'],
            math: '\\frac{h′}{h} = \\frac{b}{a}',
            note: 'レンズ中心を通る直進光線は曲がらないため、左右の赤い直角三角形が相似になる。'
          },
          {
            label: '2. 焦点光線の相似',
            hl: ['sim2', 'obj'],
            math: '\\frac{h′}{h} = \\frac{b - f}{f}',
            note: '光軸に平行に入った光線は焦点 F′ を通るため、F′ を挟む黄色の2つの直角三角形も相似になる。'
          },
          {
            label: '3. 2式を等置する',
            hl: ['sim1', 'sim2'],
            math: '\\frac{b}{a} = \\frac{b - f}{f} = \\frac{b}{f} - 1',
            note: 'どちらも倍率 \\frac{h′}{h} に等しいので、右辺どうしをイコールで結ぶ。'
          },
          {
            label: '4. 両辺を b で割る',
            hl: ['sim1', 'sim2', 'obj'],
            math: '\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f}',
            note: '両辺を b で割って移項するだけで、薄肉レンズの写像公式が完成する。'
          }
        ]
      },
      pitfalls: [
        {
          ng: '× 虚像の距離を正の数のまま \\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f} へ代入する',
          ok: '○ [[虚像]]は必ず負の b（例：前方30cmなら b = −30）として符号込みで扱う。'
        },
        {
          ng: '× レンズの上半分を紙で隠すと像の上半分が消えると思う',
          ok: '○ レンズのどの部分を通る光線も同じ像点に集まるため、像は欠けず「暗くなる」だけ。'
        }
      ],
      apply: [
        {
          title: '応用①：虫眼鏡（拡大鏡）の原理 (a < f)',
          desc: '物体を焦点の内側へ入れると光線が収束せず、レンズ前方に大きな正立[[虚像]]が見える。',
          action: '盤面へ反映 (a=48mm)',
          params: { a: 48, f: 80, h: 42 }
        },
        {
          title: '応用②：プロジェクタ・カメラのピント合わせ (a > f)',
          desc: 'f < a < 2f で拡大倒立[[実像]]（プロジェクタ）、a > 2f で縮小倒立実像（カメラ）になる。',
          action: '盤面へ反映 (拡大実像)',
          params: { a: 112, f: 80, h: 42 }
        }
      ]
    }
  });

  R.registerTags('pv_gas', ['P-V図', '等温変化', '断熱変化', '気体の仕事']);
  R.registerTags('doppler_wave', ['ドップラー効果', '波面の圧縮', '音源の移動', '衝撃波']);
  R.registerTags('young_slit', ['干渉', 'ヤングの実験', '光路差', '明線間隔']);
  R.registerTags('lens', ['虚像', '実像', '焦点距離', 'レンズ公式']);

  R.registerQuiz('pv_gas', [
    {
      cat: '高物・熱',
      q: 'P-V 図上の同じ点から膨張させたとき、[[等温変化]]と[[断熱変化]]でより急に圧力が下がるのは？',
      choices: ['等温変化', '断熱変化', 'どちらも同じ', '単原子分子のみ等温'],
      ans: 1,
      exp: '断熱変化（PV^{γ} = 一定）は膨張時に温度も低下するため、傾きが等温曲線の γ 倍（γ > 1）急になる。',
      payload: { moduleId: 'pv_gas', params: { T: 2.2, v2: 3, gam: 1.67 } }
    }
  ]);
  R.registerQuiz('doppler_wave', [
    {
      cat: '高物・波動',
      q: '音速 V の静止空気中を、音源が速さ v_{s} で観測者へ近づくとき、観測される振動数 f′ は？',
      choices: ['\frac{V}{V-v_{s}} f', '\frac{V}{V+v_{s}} f', '\frac{V-v_{s}}{V} f', '\frac{V+v_{s}}{V} f'],
      ans: 0,
      exp: '音源が近づくと前方の波長が縮むため、分母が V − v_{s} になり振動数は高くなる。',
      payload: { moduleId: 'doppler_wave', params: { vs: 0.45, vo: 0, f0: 440 } }
    }
  ]);
  R.registerQuiz('young_slit', [
    {
      cat: '高物・波動',
      q: 'ヤングの干渉実験で、スリット間隔 d を半分にするとスクリーン上の明線間隔 Δx = \frac{Lλ}{d} はどうなる？',
      choices: ['半分になる', '変わらない', '2倍になる', '4倍になる'],
      ans: 2,
      exp: '明線間隔 Δx はスリット間隔 d に反比例するため、d を半分にすると干渉縞は2倍に広がる。',
      payload: { moduleId: 'young_slit', params: { d: 0.25, lam: 550, L: 1.5 } }
    }
  ]);
  R.registerQuiz('lens', [
    {
      cat: '高物・光学',
      q: '[[焦点距離]] f の凸レンズで、スクリーンには映らない「正立[[虚像]]」が見える物体距離 a の条件は？',
      choices: ['a < f', 'a = f', 'f < a < 2f', 'a > 2f'],
      ans: 0,
      exp: 'a < f のとき b = \frac{af}{a-f} < 0 となり、レンズ前方に拡大された正立虚像（虫眼鏡の原理）ができる。',
      payload: { moduleId: 'lens', params: { a: 48, f: 80, h: 42 } }
    }
  ]);

})(window);
