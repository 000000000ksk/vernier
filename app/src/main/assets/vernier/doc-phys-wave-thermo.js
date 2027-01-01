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
        { sym: '[[断熱変化]]', text: '熱の出入りゼロ（PV^{γ} = 一定）。膨張すると自分の内部エネルギーを使って仕事をするため温度が下がる。' },
          { sym: '熱力学第一法則 Q = ΔU + W', text: '気体が受け取った熱 Q は「内部エネルギー増加 ΔU（温度上昇）」と「外部へする仕事 W（膨張面積）」に分配される。' }
      ],
      essence: '断熱膨張の曲線が等温曲線より急に落ち込む理由は、「体積が増えて圧力が下がる効果」に加えて「外部へ仕事をした分だけ自分の内部エネルギーが減り、温度 T 自体が冷える効果」がダブルで効くためです。P-V 図の面積がそのまま仕事 W を表します。',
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
        { ng: '× 断熱圧縮でも温度は変わらないと思ってしまう', ok: '○ 外部から仕事をされると ΔU = −W > 0 となり気体の温度は急上昇する（ディーゼル機関の着火原理）。' },
          { ng: '× 等温変化で温度一定なのに仕事 W = 0 と勘違いする', ok: '○ 等温変化で 0 になるのは内部エネルギー変化 ΔU = 0。体積が膨張すれば必ず正の仕事 W > 0 をする。' }
      ],
      apply: [
        { title: '応用：単原子分子(γ=5/3)と二原子分子(γ=7/5)の違い', desc: 'γ を 1.67 と 1.40 で切り替えると、断熱曲線の落ち込み方が変わる様子が見える。', action: '盤面へ反映 (γ=1.40)', params: { T: 2.2, v2: 3.0, gam: 1.4 } },
          { title: '応用：高温・大膨張での仕事面積（等温 vs 断熱）の差', desc: 'T = 3.4, V_{2} = 4.2 に広げると、等温と断熱の曲線の下の面積差（仕事差）がくっきり拡大する。', action: '盤面へ反映 (高温大膨張)', params: { T: 3.4, v2: 4.2, gam: 1.67 } }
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
        { sym: '符号の鉄則', text: '常に「音源から観測者へ向かう向き」を正と統一すれば、近づく・遠ざかるの符号ミスがゼロになる。' },
          { sym: '見かけの波長 λ′', text: '音源が速さ v_{s} で動くとき、前方の波長は λ′ = \\frac{c − v_{s}}{f_{0}} に縮み、後方は \\frac{c + v_{s}}{f_{0}} に伸びる。' }
      ],
      essence: '救急車が近づくと音が高くなるのは「1 秒間に f_{0} 個の波を出しながら自分も v_{s} だけ追いかけるため、波が狭い距離 (c − v_{s}) に押し込められて波長が縮むから」です。一方、観測者だけが動くときは波長は変わらず、波を横切る相対速度だけが変わります。',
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
        { ng: '× 分子と分母（vₒ と vₛ）を逆にしてしまう', ok: '○ アルファベット順で上（分子）が O（Observer）、下（分母）が S（Source）と覚える。' },
          { ng: '× 観測者が動く場合でも「波長が縮む」と答えてしまう', ok: '○ 波長が変わるのは音源が動くときだけ。観測者が動くときは空気中の波長は不変で、相対音速 (c ± v_{o}) が変わる。' }
      ],
      apply: [
        { title: '応用：マッハ1（音速の壁）の波面重なり', desc: 'vₛ = 340 m/s に合わせると、前方のすべての円が1点で重なり衝撃波（ソニックブーム）になる。', action: '盤面へ反映 (マッハ1)', params: { vs: 340, vo: 0, f0: 440 } },
          { title: '応用：超音速 (vₛ = 400 m/s) で発生するマッハコーン', desc: 'v_{s} > 340 に上げると音源が自分の波を追い越し、後方にV字型の衝撃波面（マッハコーン）が形成される。', action: '盤面へ反映 (超音速)', params: { vs: 400, vo: 0, f0: 440 } }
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
        { sym: '明線間隔 Δx', text: 'Δx = \\frac{Lλ}{d}。中央から何番目の明線でも等間隔に並ぶ。' },
          { sym: '明線・暗線の条件', text: '[[光路差]] Δl = mλ（m=0,1,2,…）で強め合い（明線）、(m + \\frac{1}{2})λ で弱め合い（暗線）になる。' }
      ],
      essence: 'スリット間隔 d を狭くすると干渉縞が逆に「広がる」点が直感と反対で入試の最頻出です。2 つのスリットが近づくほど光路差がつきにくくなるため、1 波長分の差を稼ぐにはスクリーン上でより大きく外へ開く必要があるからです。',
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
        { ng: '× 装置全体を屈折率 n の水中へ沈めたのに波長を λ のままにする', ok: '○ 水中では波長が \\frac{λ}{n} に縮むため、明線間隔 Δx も \\frac{1}{n} 倍に狭くなる。' },
          { ng: '× 片方のスリットに薄い透明板（屈折率 n, 厚さ t）を挟んだとき、光路差の変化を nt にしてしまう', ok: '○ 元々あった空気の厚さ t を差し引くため、光路差の増分は (n − 1)t。縞全体が板を置いた側へずれる。' }
      ],
      apply: [
        { title: '応用：赤色光(680nm)と青色光(440nm)の縞幅比較', desc: '波長を長くすると干渉縞が広がるため、白色光では外側ほど赤く色づく。', action: '盤面へ反映 (赤680nm)', params: { lam: 680, d: 0.25, L: 1.2 } },
          { title: '応用：スリット間隔 d を狭くして縞を広げる実験', desc: 'd = 0.14 mm まで狭めると Δx = \\frac{Lλ}{d} が約 1.8 倍に広がり、明線が粗く並ぶ様子が見える。', action: '盤面へ反映 (狭スリット)', params: { lam: 580, d: 0.14, L: 1.2 } }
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
      choices: ['\\frac{V}{V-v_{s}} f', '\\frac{V}{V+v_{s}} f', '\\frac{V-v_{s}}{V} f', '\\frac{V+v_{s}}{V} f'],
      ans: 0,
      exp: '音源が近づくと前方の波長が縮むため、分母が V − v_{s} になり振動数は高くなる。',
      payload: { moduleId: 'doppler_wave', params: { vs: 0.45, vo: 0, f0: 440 } }
    }
  ]);
  R.registerQuiz('young_slit', [
    {
      cat: '高物・波動',
      q: 'ヤングの干渉実験で、スリット間隔 d を半分にするとスクリーン上の明線間隔 Δx = \\frac{Lλ}{d} はどうなる？',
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
      exp: 'a < f のとき b = \\frac{af}{a-f} < 0 となり、レンズ前方に拡大された正立虚像（虫眼鏡の原理）ができる。',
      payload: { moduleId: 'lens', params: { a: 48, f: 80, h: 42 } }
    }
  ]);



  R.registerDoc('heat_engine', {
    tags: ['熱効率', '熱サイクル', 'P-V図', '気体の仕事'],
    guide: {
      pattern: '閉サイクルの熱効率は e = \\frac{正味の仕事 W}{吸収熱量 Q_{in}} で計算し、放出熱量 Q_{out} は分母に入れない。',
      triggers: [
        { label: '単原子分子', params: { pr: 2.5, vr: 2.5, cv: 1.5 } },
        { label: '二原子分子', params: { pr: 2.5, vr: 2.5, cv: 2.5 } }
      ],
      steps: [
        '各過程の吸熱・放熱を熱力学第一法則 Q = ΔU + W で符号付きに計算する。',
        'Q > 0 の過程だけをすべて足して吸収熱量 Q_{in} とする。',
        'P-V 図のループ面積＝正味の仕事 W を出し、[[熱効率]] e = \\frac{W}{Q_{in}} を得る。'
      ]
    },
    lesson: {
      basics: [
        { sym: '熱効率', text: 'e = \\frac{W}{Q_{in}} = 1 − \\frac{Q_{out}}{Q_{in}}（必ず 0 < e < 1）。' },
        { sym: '符号の規則', text: '時計回りサイクルなら膨張時の仕事＞圧縮時の仕事となり W > 0（熱機関）。' }
      ],
      essence: '気体が P-V 図上で1周のサイクルを描くと、膨張時に外部へした仕事と圧縮時にされた仕事の差（囲まれたループの面積）が正味の仕事 W になります。内部エネルギーは1周で元に戻るため、吸熱量 Q_in から放熱量 Q_out を差し引いた残りが W となり、熱効率 e = W / Q_in は必ず 1 未満に抑えられます。',
      proof: {
        title: '図解証明：P-V ループ面積と熱効率 e',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="42" y1="118" x2="292" y2="118" stroke="#808B99" stroke-width="1.2"/><line x1="42" y1="16" x2="42" y2="118" stroke="#808B99" stroke-width="1.2"/><text x="284" y="132" font-family="monospace" font-size="10" fill="#5A6370">V</text><text x="28" y="24" font-family="monospace" font-size="10" fill="#5A6370">P</text><g data-hl="w"><rect x="86" y="36" width="114" height="58" fill="rgba(214,69,39,0.20)" stroke="#D64527" stroke-width="2"/><polygon points="148,36 140,32 140,40" fill="#D64527"/><polygon points="200,68 196,60 204,60" fill="#D64527"/><polygon points="138,94 146,90 146,98" fill="#0B7A9E"/><polygon points="86,62 82,70 90,70" fill="#D64527"/><text x="143" y="69" text-anchor="middle" font-family="monospace" font-size="11" fill="#D64527" font-weight="700">仕事 W</text></g><g data-hl="eff"><text x="212" y="42" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">吸熱 Q_in</text><text x="212" y="56" font-family="monospace" font-size="9" fill="#5A6370">(昇温＋膨張)</text><text x="212" y="82" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">放熱 Q_out</text><text x="212" y="102" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">e = W / Q_in &lt; 1</text></g></svg>',
        steps: [
            { label: '1. ループ面積から正味の仕事 W を求める', hl: 'w', math: 'W = W_{膨張} - |W_{圧縮}| = (P_{2} - P_{1})(V_{2} - V_{1})', note: 'P-V 図の上側（膨張）の面積から下側（圧縮）の面積を引いた、時計回り閉ループの内部面積が 1 サイクルの正味の仕事になる。' },
            { label: '2. 1 周で ΔU = 0 より Q_{in} − Q_{out} = W', hl: 'w', math: 'ΔU_{1周} = 0 \\Rightarrow Q_{in} - Q_{out} = W', note: '内部エネルギー U は温度だけの状態量なので、元の点へ戻れば ΔU = 0。熱力学第一法則から吸熱と排熱の差が仕事 W に一致する。' },
            { label: '3. 吸熱過程のみで割り熱効率 e を計算', hl: 'eff', math: 'e = \\frac{W}{Q_{in}} = 1 - \\frac{Q_{out}}{Q_{in}} < 1', note: '分母は「Q > 0 の吸熱過程の和 Q_{in}」だけをとる（正味の熱 Q_{in}−Q_{out} で割らない）。排熱 Q_{out} > 0 のため必ず e < 1。' }
          ]
      },
      pitfalls: [
        { ng: '× 熱効率の分母 Q_in に「1周の正味の吸熱 Q_in − Q_out」を入れて e = 1 にしてしまう', ok: '○ 分母 Q_in は「気体が熱を吸収した過程（Q > 0）だけの和」。放熱過程は絶対に含めない。' },
        { ng: '× 膨張と圧縮が混ざる 1 周で ΔU ≠ 0 としてしまう', ok: '○ 状態が元の点に戻る 1 サイクルでは温度も元に戻るため、必ず ΔU_total = 0 となり W = Q_in − Q_out が成立する。' }
      ],
      apply: [
        { title: '二原子分子で効率が下がる理由', desc: '定積モル比熱 C_V が大きいと温度上昇に余分な熱を食われ効率が低下する。', action: '二原子分子で効率を比較', params: { pr: 2.5, vr: 2.5, cv: 2.5 } },
        { title: '単原子分子（Cv = 1.5R）で圧力比を上げる', desc: 'pr = 3.5・vr = 3.5・cv = 1.5 にするとループ面積 W が広がり熱効率 e が大きく上昇する。', action: '単原子・高圧縮比で実験', params: { pr: 3.5, vr: 3.5, cv: 1.5 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・熱',
        q: '吸収熱量 Q_{in}、放出熱量 Q_{out}、正味の仕事 W の熱機関の[[熱効率]] e の定義式は？',
        choices: ['\\frac{W}{Q_{out}}', '\\frac{W}{Q_{in}}', '\\frac{Q_{out}}{Q_{in}}', '\\frac{Q_{in}}{W}'],
        ans: 1,
        exp: '熱効率は投入した熱 Q_{in} に対する有効仕事 W の割合 e = \\frac{W}{Q_{in}} = 1 − \\frac{Q_{out}}{Q_{in}}。',
        payload: { moduleId: 'heat_engine', params: { pr: 2.5, vr: 2.5, cv: 1.5 } }
      }
    ]
  });

  R.registerDoc('standing_wave', {
    tags: ['定常波', '固有振動', '弦の振動', '気柱の共鳴'],
    guide: {
      pattern: '弦や気柱の長さ L と波長 λ の関係（固定端＝節・自由端＝腹）から固有振動数を決める。',
      triggers: [
        { label: '弦 3倍振動', params: { m: 3, phase: 0.4, open: 0 } },
        { label: '閉管 奇数倍', params: { m: 2, phase: 0.4, open: 1 } }
      ],
      steps: [
        '境界条件（壁＝節、開いた管口＝腹）を確認する。',
        '弦・開管なら L = m·\\frac{λ}{2}、閉管なら L = (2m−1)·\\frac{λ}{4}。',
        'v = fλ より固有振動数 f を求める。'
      ]
    },
    lesson: {
      basics: [
        { sym: '節と腹の間隔', text: '節どうし・腹どうしは \\frac{λ}{2}、節と隣の腹は \\frac{λ}{4}。' },
        { sym: '閉管の制約', text: '片側節・片側腹なので奇数倍（1, 3, 5…倍）しか共鳴しない。' }
      ],
      essence: '同じ振幅・波長で逆向きに進む2つの波が重なると、波形が進まずにその場で振動する定常波が生まれます。弦や気柱では両端の境界条件（固定端＝節、自由端＝腹）にぴったり収まる波長だけが生き残るため、固有振動数はとびとびの離散的な値だけをとります。',
      proof: {
        title: '図解証明：境界条件と固有振動数 f_m',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="34" y1="70" x2="286" y2="70" stroke="#808B99" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="34" y1="30" x2="34" y2="110" stroke="#1B1F24" stroke-width="2.4"/><line x1="286" y1="30" x2="286" y2="110" stroke="#1B1F24" stroke-width="2.4"/><g data-hl="sw"><path d="M 34 70 Q 76 22 118 70 T 202 70 T 286 70" fill="none" stroke="#D64527" stroke-width="2.2"/><path d="M 34 70 Q 76 118 118 70 T 202 70 T 286 70" fill="none" stroke="#D64527" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="34" cy="70" r="3.5" fill="#1B1F24"/><circle cx="118" cy="70" r="3.5" fill="#1B1F24"/><circle cx="202" cy="70" r="3.5" fill="#1B1F24"/><circle cx="286" cy="70" r="3.5" fill="#1B1F24"/><text x="76" y="18" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">腹</text><text x="118" y="88" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#1B1F24">節</text></g><g data-hl="fm"><line x1="34" y1="122" x2="118" y2="122" stroke="#0B7A9E" stroke-width="1.6"/><text x="76" y="135" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">λ/2</text><text x="202" y="135" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">L = m·(λ/2) ⇒ f_m = mv/(2L)</text></g></svg>',
        steps: [
            { label: '1. 境界条件から管長 L と波長 λ の関係を決める', hl: 'sw', math: 'L = m\\frac{λ}{2} \\quad (m = 1, 2, 3, …)', note: '弦（両端が節）と開管（両端が腹）では、隣り合う同じ端の間隔が半波長 λ/2 なので L にちょうど整数個 m 個の腹が収まる。' },
            { label: '2. 波長 λ_{m} について解く', hl: 'sw', math: 'λ_{m} = \\frac{2L}{m}', note: '上の条件式を λ について解くと、倍振動の次数 m が増えるほど波長は 1/m 倍へ細かく刻まれることが分かる。' },
            { label: '3. 波の基本式 v = fλ に代入して固有振動数 f_{m} を導出', hl: 'fm', math: 'f_{m} = \\frac{v}{λ_{m}} = m\\frac{v}{2L}', note: '媒質の波速 v は一定なので f = v/λ に代入すれば、基本振動数 f_{1} = v/(2L) の整数倍で共鳴することが導ける。' }
          ]
      },
      pitfalls: [
        { ng: '× 閉管でも開管と同じく 2 倍・4 倍の偶数倍振動が起きるとしてしまう', ok: '○ 閉管は片側節・片側腹なので L = (2k−1)·\\frac{λ}{4} となり、奇数倍（1, 3, 5…倍）しか共鳴しない。' },
        { ng: '× 節から隣の節までの距離を 1 波長 λ と勘違いする', ok: '○ 節どうし・腹どうしの間隔は半波長 \\frac{λ}{2}。1 波長 λ には腹が 2 つ入る。' }
      ],
      apply: [
        { title: '閉管モードへの切替', desc: 'open = 1 にすると右端が腹になり、波長が長い奇数倍モードになる。', action: '閉管モードへ切り替える', params: { m: 2, phase: 0.4, open: 1 } },
        { title: '弦・開管の 4 倍振動と位相の反転', desc: 'm = 4・open = 0 にすると管内に半波長が 4 個並び、隣り合う腹が常に逆位相で振動する。', action: '4倍振動 m = 4 を観察', params: { m: 4, phase: 0.4, open: 0 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・波動',
        q: '[[定常波]]において、隣り合う「節」と「腹」の距離は波長 λ の何倍か？',
        choices: ['\\frac{λ}{4}', '\\frac{λ}{2}', 'λ', '2λ'],
        ans: 0,
        exp: '節どうし・腹どうしは \\frac{λ}{2}、節と隣の腹はその半分の \\frac{λ}{4}。',
        payload: { moduleId: 'standing_wave', params: { m: 3, phase: 0.4, open: 0 } }
      }
    ]
  });

  R.registerDoc('refraction_prism', {
    tags: ['屈折の法則', '全反射', '臨界角', 'スネルの法則'],
    guide: {
      pattern: '境界面の法線を基準に角 θ を測り、n₁sinθ₁ = n₂sinθ₂ と全反射条件 sinθ_c = n₂/n₁ を適用する。',
      triggers: [
        { label: 'ガラス→空気 屈折', params: { th1: 30, n1: 1.5, n2: 1.0 } },
        { label: '全反射 θ₁=50°', params: { th1: 50, n1: 1.5, n2: 1.0 } }
      ],
      steps: [
        '角度 θ は必ず境界面の「法線」から測る。',
        '[[屈折の法則]] n_{1}\\sin θ_{1} = n_{2}\\sin θ_{2} を立てる。',
        'n_{1} > n_{2} で \\sin θ_{2} ≥ 1 なら[[全反射]]が起きる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '臨界角', text: '\\sin θ_{c} = \\frac{n_{2}}{n_{1}}（屈折角がちょうど 90° になるときの入射角）。' },
        { sym: '光ファイバー', text: 'コア（高屈折率）からクラッド（低屈折率）への全反射で光を閉じ込める。' }
      ],
      essence: '光が異なる媒質の境界を通過するとき、媒質中の光速 c/n の違いによって波面が折れ曲がり、両側で n sinθ の積が保存されます（スネルの法則）。光速が遅い媒質（高屈折率）から速い媒質（低屈折率）へ出るとき、屈折角が 90° を超える入射角（臨界角以上）では透過光が存在できず 100% 反射します。',
      proof: {
        title: '図解証明：スネルの法則と全反射の臨界角',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="72" width="272" height="58" fill="rgba(11,122,158,0.12)"/><line x1="24" y1="72" x2="296" y2="72" stroke="#1B1F24" stroke-width="1.8"/><line x1="160" y1="14" x2="160" y2="130" stroke="#808B99" stroke-width="1.1" stroke-dasharray="4 3"/><text x="34" y="28" font-family="monospace" font-size="9.5" fill="#5A6370">媒質2 (n₂ 低屈折率)</text><text x="34" y="122" font-family="monospace" font-size="9.5" fill="#0B7A9E">媒質1 (n₁ 高屈折率)</text><g data-hl="inc"><line x1="92" y1="126" x2="160" y2="72" stroke="#D64527" stroke-width="2.2"/><polygon points="132,94 123,96 128,102" fill="#D64527"/><text x="142" y="106" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">θ₁</text></g><g data-hl="ref"><line x1="160" y1="72" x2="274" y2="48" stroke="#0B7A9E" stroke-width="2" stroke-dasharray="4 2"/><line x1="160" y1="72" x2="228" y2="126" stroke="#B87B18" stroke-width="2.2"/><text x="176" y="54" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">θ₂ → 90°</text><text x="224" y="114" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">全反射</text></g></svg>',
        steps: [
            { label: '1. 境界面でスネルの法則を立式', hl: 'inc', math: 'n_{1}\\sin θ_{1} = n_{2}\\sin θ_{2}', note: '波面の連続性（境界面に沿った波の速さが一致）から、屈折率と角度の正弦の積 n sin θ が両側で常に保存される。' },
            { label: '2. 屈折角 θ_{2} について解く', hl: 'ref', math: '\\sin θ_{2} = \\frac{n_{1}}{n_{2}}\\sin θ_{1}', note: 'n_{1} > n_{2}（密 → 疎）のとき右辺の係数が 1 より大きくなるため、θ_{1} を増やすと θ_{2} が先に 90° へ到達する。' },
            { label: '3. θ_{2} = 90° を代入して臨界角 θ_{c} を確定', hl: ['inc', 'ref'], math: 'θ_{2} = 90° \\Rightarrow \\sin θ_{c} = \\frac{n_{2}}{n_{1}}', note: 'sin θ_{2} = 1 となる入射角が臨界角 θ_{c}。これを超える θ_{1} > θ_{c} では sin θ_{2} > 1 となり屈折光が存在できず全反射する。' }
          ]
      },
      pitfalls: [
        { ng: '× 空気（n = 1）からガラス（n = 1.5）へ入るときにも全反射が起きると考える', ok: '○ 全反射は必ず「屈折率が大きい媒質 → 小さい媒質（n₁ > n₂）」の向きでしか起きない。' },
        { ng: '× 入射角・屈折角を「境界面とのなす角」で測ってしまう', ok: '○ スネルの法則の角度 θ₁, θ₂ はすべて境界面に垂直な「法線とのなす角」で定義される。' }
      ],
      apply: [
        { title: 'ガラス→空気の臨界角 41.8° の確認', desc: 'th1 を 41° → 42° へ動かすと一瞬で全反射へ切り替わる。', action: '臨界角 41.8° 付近を実験', params: { th1: 42, n1: 1.5, n2: 1.0 } },
        { title: '水中（n₁ = 1.33）から空気への臨界角 48.8°', desc: 'n1 = 1.33, n2 = 1.0 に変えると臨界角が 48.8° へ広がり、ガラスより全反射しにくくなる。', action: '水→空気の臨界角を確認', params: { th1: 49, n1: 1.33, n2: 1.0 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・光学',
        q: '屈折率 n_{1} の媒質から n_{2} の媒質へ光が入射するとき、[[全反射]]が起きるための大前提は？',
        choices: ['n_{1} < n_{2}', 'n_{1} > n_{2}', 'n_{1} = n_{2}', 'θ_{1} = 0°'],
        ans: 1,
        exp: '\\sin θ_{c} = \\frac{n_{2}}{n_{1}} ≤ 1 である必要があるため、必ず n_{1} > n_{2}（密→疎）のときのみ全反射が起きる。',
        payload: { moduleId: 'refraction_prism', params: { th1: 50, n1: 1.5, n2: 1.0 } }
      }
    ]
  });


R.registerDoc('thin_film', {
    guide: {
      pattern: '屈折率 n・厚さ d の薄膜（シャボン膜など）に光が入射するとき、[[光路差]] 2nd\\cos r と[[固定端反射]]による位相のずれを考慮して明暗条件を求めよ。',
      triggers: [
        { label: '強め合い明線 (2nd=1.5λ)', params: { d: 310, n: 1.35, lam: 560 } },
        { label: '弱め合い暗線 (2nd=1.0λ)', params: { d: 210, n: 1.35, lam: 560 } },
        { label: '厚膜高次干渉 (d=520nm)', params: { d: 520, n: 1.50, lam: 520 } }
      ],
      steps: [
        'まず「屈折率 小 → 大 の反射」が何回起きるか数える（奇数回なら位相 π 反転、偶数回なら反転なし）。',
        '空気中の薄膜（1 → n → 1）では上面だけ固定端反射（1回反転）なので、強め合いが 2nd\\cos r = (m + \\frac{1}{2})λ へ入れ替わる。',
        '薄膜の厚さが極めて薄い（d → 0）とき、空気中のシャボン膜は必ず暗くなる（位相 π ずれの証拠）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[光路差]] 2nd\\cos r', text: '屈折率 n の媒質中では波長が 1/n に縮むため、幾何学的距離に n を掛けた光学的距離の差をとる。' },
        { sym: '[[固定端反射]]', text: '屈折率の小さい媒質から大きい媒質（n₁ < n₂）へ反射すると位相が π（半波長分）ずれる現象。' },
        { sym: 'くさび形空気層', text: '2枚のガラス板に挟まれた空気層（n=1）。下面のガラス表面で 1 回だけ固定端反射が起きるため同じく反転する。' }
      ],
      essence: '薄膜干渉・くさび形空気層・ニュートンリングの 3 大干渉問題は、すべて「① 光路差 2nd cos r を出す → ② 固定端反射（小→大）の回数を数える」の 2 ステップで統一処理できます。公式の m か m+1/2 かを暗記せず、毎回「d → 0 の極限で明か暗か」を検算すれば符号ミスはゼロになります。',
      proof: {
        title: '図解証明：上面の固定端反射と下面の自由端反射',
        svg: '<svg viewBox="0 0 320 140" class="proof-svg"><rect x="35" y="55" width="250" height="45" fill="#0B7A9E1A" stroke="#0B7A9E" stroke-width="1.5" data-hl="film"/><line x1="60" y1="18" x2="115" y2="55" stroke="#B87B18" stroke-width="2.2"/><line x1="115" y1="55" x2="170" y2="18" stroke="#D64527" stroke-width="2.2" data-hl="fix"/><line x1="115" y1="55" x2="148" y2="100" stroke="#0B7A9E" stroke-width="2.2" data-hl="opd"/><line x1="148" y1="100" x2="181" y2="55" stroke="#0B7A9E" stroke-width="2.2" data-hl="opd"/><line x1="181" y1="55" x2="236" y2="18" stroke="#0B7A9E" stroke-width="2.2" data-hl="opd"/><circle cx="115" cy="55" r="4.5" fill="#D64527" data-hl="fix"/><text x="42" y="45" font-size="10" fill="#888">空気 n=1</text><text x="42" y="82" font-size="10" fill="#0B7A9E">薄膜 n &gt; 1 (厚 d)</text><text x="122" y="48" font-size="10" fill="#D64527">小→大: 位相π</text><text x="155" y="116" font-size="10" fill="#0B7A9E">大→小: 位相0</text></svg>',
        steps: [
          { label: '1. 上面の固定端反射', hl: 'fix', math: '1 → n  (小→大) で位相  π  ずれ', note: '反射光①はここで半波長分だけ位相が反転する。' },
          { label: '2. 膜内の往復光路差', hl: 'opd', math: 'Δ L = 2nd\\cos r', note: '反射光②は屈折率 n の膜内を往復し、下面は大→小なので位相ずれ 0。' },
          { label: '3. 明暗条件の反転', hl: 'film', math: '2nd\\cos r = (m + \\frac{1}{2})λ  (明線)', note: '位相 π ずれが 1 回だけあるため、通常の強め合い・弱め合いが逆転する。' }
        ]
      },
      pitfalls: [
        { ng: '× 反射防止膜（空気 1 → 膜 1.3 → ガラス 1.5）でも無条件に明暗を反転してしまう', ok: '○ 小→大 の固定端反射が上面と下面の両方（計 2 回）で起きるため、位相差 2π ≡ 0 となり反転しない。必ず 2 境界面の大小を比較する。' },
        { ng: '× 光路差を 2d cos r と書き、屈折率 n を掛け忘れる', ok: '○ 媒質中では波長が λ/n になるため、真空換算の光路差は必ず n 倍して 2nd cos r とする。' }
      ],
      apply: [
        { title: '弱め合い暗線 2nd = 1.0λ を確認', desc: 'd = 210 nm, n = 1.35, λ = 560 nm では 2nd/λ ≈ 1.01 となり反射強度がほぼ 0% へ消光する。', action: '弱め合い暗線へ調整', params: { d: 210, n: 1.35, lam: 560 } },
        { title: '強め合い明線 2nd = 1.5λ を確認', desc: 'd = 310 nm に厚くすると 2nd/λ ≈ 1.50 となり、位相 π 反転と合わせて完全な強め合い（強度 ≈ 100%）になる。', action: '強め合い明線へ調整', params: { d: 310, n: 1.35, lam: 560 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・波動',
        q: '空気中にあるシャボン膜（屈折率 n）に垂直入射した光が強め合う（明るく見える）条件は？',
        choices: ['2nd = mλ', '2nd = (m + 1/2)λ', 'nd = mλ', '2d/n = (m + 1/2)λ'],
        ans: 1,
        exp: '上面（1→n）で固定端反射 1 回、下面（n→1）で自由端反射なので位相 π 反転が 1 回入り、2nd = (m + 1/2)λ が明線。',
        payload: { moduleId: 'thin_film', params: { d: 310, n: 1.35, lam: 560 } }
      }
    ]
  });

  /* 9. 縦波と横波の変換 */
  R.registerDoc('wave_long_trans', {
    guide: {
      pattern: '[[縦波と横波]]の変換で[[密と疎]]や媒質速度を問われたら、横波表示 y(x) の「右下がりゼロ点＝密／右上がりゼロ点＝疎」で即判定せよ。',
      triggers: [
        { label: '位相 0（標準配置で密・疎確認）', params: { phase: 0.0, amp: 0.6, k: 1.5 } },
        { label: '1/4 周期進めて媒質速度を確認', params: { phase: 0.25, amp: 0.7, k: 1.5 } },
        { label: '高波数（密・疎の周期性比較）', params: { phase: 0.0, amp: 0.6, k: 2.5 } }
      ],
      steps: [
        '縦波の各粒子の右向き変位を +y、左向き変位を −y へ反時計回りに 90° 倒して横波表示 y(x) を描く。',
        'y = 0 の点のうち、右下がり（dy/dx < 0）が最も「密」、右上がり（dy/dx > 0）が最も「疎」。山と谷は密でも疎でもない。',
        '媒質速度は波形を進行方向へ微小時間だけずらした次の波形と見比べて向きを判定する（右向き進行波なら密の点で右向き最大速度）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[縦波と横波]]', text: '縦波は進行方向と平行に媒質が振動する波（音波）。横波表示に倒すことで視覚化できる。' },
        { sym: '[[密と疎]]', text: '粒子が最も集中する点が密、最も薄い点が疎。横波表示では山谷ではなく y = 0 の点に現れる。' },
        { sym: '[[波長と波の速さ]]', text: '隣り合う密と密の間隔が 1 波長 λ、密と疎の間隔が半波長 λ/2。' }
      ],
      essence: '点 x₀ の少し左が y > 0（右へズレ）、少し右が y < 0（左へズレ）だと周囲の粒子がすべて x₀ へ押し寄せるため最も「密」になります。したがって横波表示 y(x) の「右下がりゼロ点」が密、「右上がりゼロ点」が疎になるのは幾何学的な必然です。',
      proof: {
        title: '図解証明：90°変換と右下がりゼロ点＝密の対応',
        svg: '<svg viewBox="0 0 320 120" class="proof-svg"><line x1="20" y1="62" x2="300" y2="62" stroke="#999"/><path d="M 35 62 Q 95 14 155 62 T 275 62" fill="none" stroke="#181A1F" stroke-width="2"/><circle cx="155" cy="62" r="6" fill="#D64527" data-hl="dense"/><circle cx="275" cy="62" r="6" fill="#0B7A9E" data-hl="rare"/><text x="72" y="24" font-size="10" fill="#B87B18" data-hl="rot">+y (右ズレ→)</text><text x="190" y="106" font-size="10" fill="#0B7A9E" data-hl="rot">−y (←左ズレ)</text><text x="148" y="48" font-size="11" fill="#D64527" font-weight="700" data-hl="dense">密</text><text x="268" y="48" font-size="11" fill="#0B7A9E" font-weight="700" data-hl="rare">疎</text></svg>',
        steps: [
          { label: '1. 右ズレを +y へ倒す', hl: 'rot', math: 'Δ x > 0 → +y,  Δ x < 0 → -y', note: '反時計回りに 90° 回転させて横波グラフにする。' },
          { label: '2. 右下がりゼロ点＝密', hl: 'dense', math: 'y = 0  かつ  y′ < 0 \\Rightarrow 密', note: '左から右へ、右から左へ粒子が押し寄せて最高密度になる。' },
          { label: '3. 右上がりゼロ点＝疎', hl: 'rare', math: 'y = 0  かつ  y′ > 0 \\Rightarrow 疎', note: '左右へ粒子が逃げ出して最低密度になる。' }
        ]
      },
      pitfalls: [
        { ng: '× 横波表示の「山」を密、「谷」を疎と答えてしまう', ok: '○ 山と谷は変位が最大なだけで周囲との間隔は普通。密・疎は必ず変位 0 の点に出る。' },
        { ng: '× 密の点の媒質速度を 0 と思ってしまう', ok: '○ 密は単振動の中心（変位 0）なので速さは逆に最大（進行波と同じ向き）。' }
      ],
      apply: [
        { title: '位相を 0.25 進めて密の移動を追う', desc: '時刻位相を 0 → 0.25 へ動かすと、密の点と右下がりゼロ点が一緒に右へ移動する。', action: '位相 0.25 で確認', params: { phase: 0.25, amp: 0.7, k: 1.5 } },
        { title: '波数 2.5 で密と疎の並びを比較', desc: '1波長ごとに密と疎が交互に現れる周期構造を確認。', action: '波数 2.5 で確認', params: { phase: 0.0, amp: 0.6, k: 2.5 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・波動',
        q: '縦波の横波表示 y(x) において、「最も密」になる位置はグラフ上のどの点か？',
        choices: ['山の頂点 (y = +A)', '谷の底 (y = −A)', 'グラフが右下がりに x 軸を横切る点 (y = 0)', 'グラフが右上がりに x 軸を横切る点 (y = 0)'],
        ans: 2,
        exp: '右下がりゼロ点では左側が右向き(+y)、右側が左向き(−y)に変位して粒子が集中するため最も密になる。',
        payload: { moduleId: 'wave_long_trans', params: { phase: 0.0, amp: 0.7, k: 1.5 } }
      },
      {
        cat: '高物・波動',
        q: 'x 軸正の向きへ進む縦波で、最も「密」な位置にある媒質の速度はどうなっているか？',
        choices: ['速度 0', 'x 軸正の向きに最大', 'x 軸負の向きに最大', '振幅によらず一定'],
        ans: 1,
        exp: '波形を少し右へずらすと右下がりゼロ点の変位 y が正方向へ最も増えるため、媒質速度は正の向きに最大。',
        payload: { moduleId: 'wave_long_trans', params: { phase: 0.1, amp: 0.7, k: 1.5 } }
      }
    ]
  });

  /* 10. 弦 vs 開管 vs 閉管の気柱共鳴 */
  R.registerDoc('pipe_string_res', {
    guide: {
      pattern: '弦・開管・閉管の[[共鳴（共振）]]は公式を丸暗記せず、両端の[[腹と節]]の条件から長さ L と波長 λ の比を一発導出せよ。',
      triggers: [
        { label: 'm=1（基本振動：閉管だけ半分の高さ）', params: { m: 1, L: 1.0, v: 340 } },
        { label: 'm=2（弦・開管2倍音 vs 閉管3倍音）', params: { m: 2, L: 1.0, v: 340 } },
        { label: 'm=3（弦・開管3倍音 vs 閉管5倍音）', params: { m: 3, L: 1.0, v: 340 } }
      ],
      steps: [
        '固定端・閉端＝「節」、自由端・開端＝「腹」を両端に印す。',
        '弦（節-節）と開管（腹-腹）はどちらも L = m\\frac{λ}{2} \\Rightarrow f_m = m\\frac{v}{2L}（全整数倍音）。',
        '閉管（節-腹）だけは L = (2m-1)\\frac{λ}{4} \\Rightarrow f_m = (2m-1)\\frac{v}{4L}（奇数倍音のみ）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[腹と節]]の間隔', text: '隣り合う節と節（または腹と腹）は λ/2、隣り合う腹と節は λ/4。' },
        { sym: '[[開管と閉管]]', text: '同じ長さ L なら閉管の基本振動数 v/(4L) は開管 v/(2L) のちょうど半分（1オクターブ低い）。' },
        { sym: '[[共鳴（共振）]]', text: '固有振動数 f_m に一致する音波を与えると、管内の[[定常波]]が大きく増幅される。' }
      ],
      essence: '弦と開管は端の条件こそ逆（節-節 vs 腹-腹）ですが、どちらも管長 L に半波長 λ/2 が整数個収まるため振動数式は完全に同一です。閉管だけは片側が節・片側が腹のため λ/4 の奇数倍しか入れず、偶数倍音が消えます。',
      proof: {
        title: '図解証明：3種の境界条件と基本波長 λ₁ の一発比較',
        svg: '<svg viewBox="0 0 320 125" class="proof-svg"><path d="M 45 26 Q 165 6 285 26 Q 165 46 45 26" fill="none" stroke="#D64527" stroke-width="1.8" data-hl="str"/><text x="10" y="30" font-size="10" fill="#D64527">弦</text><path d="M 45 56 Q 165 66 285 76 M 45 76 Q 165 66 285 56" fill="none" stroke="#0B7A9E" stroke-width="1.8" data-hl="open"/><text x="10" y="70" font-size="10" fill="#0B7A9E">開管</text><line x1="45" y1="92" x2="45" y2="116" stroke="#181A1F" stroke-width="3"/><path d="M 45 104 Q 165 92 285 92 M 45 104 Q 165 116 285 116" fill="none" stroke="#B87B18" stroke-width="1.8" data-hl="cls"/><text x="10" y="108" font-size="10" fill="#B87B18">閉管</text></svg>',
        steps: [
          { label: '1. 弦（両端が節）', hl: 'str', math: 'L = m \\cdot \\frac{λ}{2} \\Rightarrow f_m = m\\frac{v}{2L}', note: '1, 2, 3, … すべての整数倍音が出る。' },
          { label: '2. 開管（両端が腹）', hl: 'open', math: 'L = m \\cdot \\frac{λ}{2} \\Rightarrow f_m = m\\frac{v}{2L}', note: '節と腹が入れ替わっても式は弦と完全に同じ。' },
          { label: '3. 閉管（節と腹）', hl: 'cls', math: 'L = (2m-1)\\frac{λ}{4} \\Rightarrow f_m = (2m-1)\\frac{v}{4L}', note: '1, 3, 5, … の奇数倍音のみ。基本音は開管の半分。' }
        ]
      },
      pitfalls: [
        { ng: '× 閉管の「2番目の共鳴」を 2 倍振動 (2f₁) としてしまう', ok: '○ 閉管は奇数倍音しか存在しないため、2番目の共鳴は 3 倍振動 (3f₁)。' },
        { ng: '× 開口端補正 ΔL を開管でも片側分 (+ΔL) しか足さない', ok: '○ 開管は両端が開いているため実質長さ L + 2ΔL、閉管は片側なので L + ΔL。' }
      ],
      apply: [
        { title: '基本振動 (m=1) の 3 種比較', desc: '同じ L = 1.0 m で開管 170 Hz に対し閉管 85 Hz となる 2:1 の関係を確認。', action: 'm=1 で比較', params: { m: 1, L: 1.0, v: 340 } },
        { title: 'm=2 で 2倍音 vs 3倍音のズレを見る', desc: 'モードを 1 段上げると弦・開管は 2 倍音、閉管は一気に 3 倍音へ跳ぶ。', action: 'm=2 で比較', params: { m: 2, L: 1.0, v: 340 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・波動',
        q: '長さ L が同じ「開管」と「閉管」の基本振動数の比 f_開 : f_閉 はいくらか？',
        choices: ['1 : 1', '2 : 1', '1 : 2', '4 : 1'],
        ans: 1,
        exp: '開管は f_開 = v/(2L)、閉管は f_閉 = v/(4L) なので、f_開 : f_閉 = 2 : 1。',
        payload: { moduleId: 'pipe_string_res', params: { m: 1, L: 1.0, v: 340 } }
      },
      {
        cat: '高物・波動',
        q: '閉管の基本振動数が 100 Hz のとき、次に高い共鳴振動数（2番目の共鳴）は何 Hz か？',
        choices: ['150 Hz', '200 Hz', '300 Hz', '400 Hz'],
        ans: 2,
        exp: '閉管は奇数倍音（1, 3, 5…倍）しか共鳴しないため、基本 100 Hz の次は 3 倍の 300 Hz。',
        payload: { moduleId: 'pipe_string_res', params: { m: 2, L: 0.85, v: 340 } }
      }
    ]
  });

})(window);
