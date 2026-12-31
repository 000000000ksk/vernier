(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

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

  R.registerDoc('damping', {
    guide: {
      pattern: '質量 m・ばね定数 k・抵抗係数 c の減衰振動子において、[[減衰比]] ζ の値によって解の振る舞いを分類せよ。',
      triggers: [
        { label: '単振動 (ζ = 0)', params: { zeta: 0, w0: 2, x0: 1.5 } },
        { label: '減衰振動 (ζ = 0.2)', params: { zeta: 0.2, w0: 2, x0: 1.5 } },
        { label: '臨界減衰 (ζ = 1.0)', params: { zeta: 1, w0: 2, x0: 1.5 } },
        { label: '過減衰 (ζ = 1.6)', params: { zeta: 1.6, w0: 2, x0: 1.5 } }
      ],
      steps: [
        '運動方程式 mx″ + cx′ + kx = 0 を m で割り、ω_{0} = \\sqrt{\\frac{k}{m}}・ζ = \\frac{c}{2\\sqrt{mk}} で無次元化する。',
        '特性方程式 λ^{2} + 2ζω_{0}λ + ω_{0}^{2} = 0 を解き、λ = ω_{0}(-ζ ± \\sqrt{ζ^{2} - 1}) を得る。',
        '根号内の符号で「ζ < 1（振動しながら減衰）」「ζ = 1（[[臨界減衰]]）」「ζ > 1（過減衰）」の3相に分かれる。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'ω_{0} = \\sqrt{\\frac{k}{m}}', text: '抵抗がないときの固有角振動数。ばねが硬いほど速く、質量が重いほど遅い。' },
        { sym: '[[減衰比]] ζ', text: 'ζ = \\frac{c}{2\\sqrt{mk}}。ブレーキの強さを表す無次元パラメータ。' },
        { sym: '包絡線 e^{-ζω_{0}t}', text: '振幅が時間とともに指数関数的に縮んでいく外枠のカーブ。' }
      ],
      essence: '特性方程式の[[判別式]] D′ = ω_{0}^{2}(ζ^{2} − 1) が負なら虚数解（三角関数＝振動）になり、正なら実数解（指数関数＝振動なし）になります。その境界 ζ = 1 がドアのドアクローザーや車のサスペンションで狙う「[[臨界減衰]]」です。',
      proof: {
        title: '図解証明：特性根 λ の複素平面移動と3相の分岐',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="70" x2="296" y2="70" stroke="#808B99" stroke-width="1"/>' +
          '<line x1="220" y1="14" x2="220" y2="126" stroke="#808B99" stroke-width="1"/>' +
          '<text x="292" y="64" text-anchor="end" font-family="monospace" font-size="9.5" fill="#5A6370">Re(λ)</text>' +
          '<text x="226" y="22" font-family="monospace" font-size="9.5" fill="#5A6370">Im(λ)</text>' +
          '<g data-hl="under">' +
          '<path d="M 220 24 A 46 46 0 0 0 174 70 A 46 46 0 0 0 220 116" fill="none" stroke="#0B7A9E" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<circle cx="196" cy="31" r="4" fill="#0B7A9E"/>' +
          '<circle cx="196" cy="109" r="4" fill="#0B7A9E"/>' +
          '<text x="174" y="24" text-anchor="end" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">ζ&lt;1 複素共役根</text>' +
          '</g>' +
          '<g data-hl="crit">' +
          '<circle cx="174" cy="70" r="5" fill="#D64527"/>' +
          '<text x="174" y="56" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">ζ=1 重根(-ω₀)</text>' +
          '</g>' +
          '<g data-hl="over">' +
          '<line x1="48" y1="70" x2="206" y2="70" stroke="#B87B18" stroke-width="2.4"/>' +
          '<circle cx="96" cy="70" r="4" fill="#B87B18"/>' +
          '<circle cx="204" cy="70" r="4" fill="#B87B18"/>' +
          '<text x="108" y="90" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">ζ&gt;1 実数2根へ分裂</text>' +
          '</g>' +
          '</svg>',
        steps: [
          {
            label: '1. 指数解を仮定',
            hl: ['under', 'crit', 'over'],
            math: 'x(t) = e^{λt} \\Rightarrow λ^{2} + 2ζω_{0}λ + ω_{0}^{2} = 0',
            note: '微分しても形が変わらない指数関数を代入すると、微分方程式がただの2次方程式に変わる。'
          },
          {
            label: '2. ζ < 1 (不足減衰)',
            hl: ['under'],
            math: 'λ = -ζω_{0} ± iω_{0}\\sqrt{1 - ζ^{2}}',
            note: '根は半径 ω₀ の半円上を動く複素数。実部が減衰、虚部が振動（cos/sin）を生む。'
          },
          {
            label: '3. ζ = 1 (臨界減衰)',
            hl: ['crit'],
            math: 'λ = -ω_{0} \\ (重根), \\quad x(t) = x_{0}(1 + ω_{0}t)e^{-ω_{0}t}',
            note: '2つの根が実軸上の −ω₀ で衝突合体。振動せずに最も速く 0 へ戻る。'
          },
          {
            label: '4. ζ > 1 (過減衰)',
            hl: ['over'],
            math: 'λ_{1,2} = ω_{0}(-ζ ± \\sqrt{ζ^{2}-1}) < 0',
            note: '2根が実軸上を左右へ分裂。原点に近い遅い根が足を引っ張り、収束が逆に遅くなる。'
          }
        ]
      },
      pitfalls: [
        {
          ng: '× ブレーキ（ζ）を強くするほど速く止まると思い込む',
          ok: '○ ζ = 1（[[臨界減衰]]）を超えると過減衰になり、粘性が強すぎて戻るのが逆に遅くなる。'
        },
        {
          ng: '× 減衰があっても振動周期 T は単振動と同じ \\frac{2π}{ω_{0}} だとする',
          ok: '○ 実際の角振動数は ω_{d} = ω_{0}\\sqrt{1 − ζ^{2}} となり、減衰が増えるほど周期は少し伸びる。'
        }
      ],
      apply: [
        {
          title: '応用①：車のサスペンション調整（臨界減衰の体感）',
          desc: 'ζ = 1.00 と ζ = 0.20 / 1.60 を見比べると、振動せず最短で落ち着く理由が一目でわかる。',
          action: '盤面へ反映 (ζ=1.00)',
          params: { zeta: 1, w0: 2, x0: 1.5 }
        },
        {
          title: '応用②：3D位相空間らせん (t, x, v)',
          desc: '上部の「3D」を押すと、変位 x と速度 v のらせん軌道が原点へ吸い込まれる様子を立体回転できる。',
          action: '盤面へ反映 (ζ=0.15)',
          params: { zeta: 0.15, w0: 2.2, x0: 1.6 }
        }
      ]
    }
  });

})(window);

(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

  R.registerDoc('projectile', {
    guide: {
      pattern: '初速度 v_{0}、仰角 θ で投げ上げた物体の最高点 H と[[水平到達距離]] R を求めよ。',
      triggers: [
        { label: '最大射程 (θ=45°)', params: { v0: 20, deg: 45, g: 9.8 } },
        { label: '低弾道 (θ=30°)', params: { v0: 20, deg: 30, g: 9.8 } },
        { label: '高弾道 (θ=60°)', params: { v0: 20, deg: 60, g: 9.8 } },
        { label: '月面重力 (g=1.6)', params: { v0: 20, deg: 45, g: 1.6 } }
      ],
      steps: [
        '初速度を水平成分 v_{x} = v_{0}cos θ（等速）と鉛直成分 v_{y} = v_{0}sin θ（鉛直投げ上げ）に完全分解する。',
        '着弾時刻 t_{1} = \\frac{2v_{0}sin θ}{g} を水平距離 x = v_{x}t へ代入し、倍角公式で R = \\frac{v_{0}^{2}sin 2θ}{g} を得る。',
        'sin 2θ = 1 となる θ = 45° で最大到達距離になり、30° と 60° のように足して 90° の組は同じ地点へ着弾する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '運動の独立性', text: '横方向（等速直線運動）と縦方向（等加速度 −g）は互いに干渉せず独立に計算できる。' },
        { sym: '[[水平到達距離]] R', text: 'R = \\frac{v_{0}^{2}sin 2θ}{g}。初速度の2乗に比例し、重力加速度 g に反比例する。' }
      ],
      essence: '斜方投射は「横へ一定速度で進むベルトコンベアの上で、真上へボールを投げ上げている」のと同じです。だから最高点では縦速度だけが 0 になり、横速度 v_{0}cos θ は最後まで変わりません。',
      proof: {
        title: '図解証明：時間 t を消去して放物線と最大射程を導く',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="110" x2="300" y2="110" stroke="#808B99" stroke-width="1"/>' +
          '<g data-hl="vel">' +
          '<line x1="40" y1="110" x2="96" y2="54" stroke="#B87B18" stroke-width="2.2"/>' +
          '<line x1="40" y1="110" x2="96" y2="110" stroke="#0B7A9E" stroke-width="2"/>' +
          '<line x1="96" y1="110" x2="96" y2="54" stroke="#D64527" stroke-width="1.8" stroke-dasharray="3 2"/>' +
          '<text x="68" y="124" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">v₀cosθ</text>' +
          '<text x="102" y="84" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">v₀sinθ</text>' +
          '</g>' +
          '<g data-hl="arc">' +
          '<path d="M 40 110 Q 160 -2 280 110" fill="none" stroke="#D64527" stroke-width="2.4"/>' +
          '<circle cx="160" cy="54" r="4" fill="#B87B18"/>' +
          '<text x="160" y="42" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">最高点 v_y=0</text>' +
          '</g>' +
          '<g data-hl="range">' +
          '<line x1="40" y1="118" x2="280" y2="118" stroke="#0B7A9E" stroke-width="1.8"/>' +
          '<text x="160" y="131" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">R = v₀²sin2θ / g</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 速度を縦横に分解', hl: ['vel'], math: 'x = (v_{0}\\cos θ)t, \\quad y = (v_{0}\\sin θ)t - \\frac{1}{2}gt^{2}', note: 'x方向は等速、y方向は下向き加速度 g の運動方程式を並べる。' },
          { label: '2. 滞空時間 t₁ を求める', hl: ['arc'], math: 'y = 0 \\Rightarrow t_{1} = \\frac{2v_{0}\\sin θ}{g}', note: '最高点までの時間 \\frac{v_{0}sin θ}{g} のちょうど2倍で地面へ戻る。' },
          { label: '3. 倍角公式で R へ', hl: ['range'], math: 'R = (v_{0}\\cos θ)t_{1} = \\frac{v_{0}^{2}\\sin 2θ}{g}', note: '2 sin θ cos θ = sin 2θ を使うと、θ = 45° で最大になることが一目でわかる。' }
        ]
      },
      pitfalls: [
        { ng: '× 最高点での速度を 0 として運動エネルギーを 0 にしてしまう', ok: '○ 最高点でも水平成分 v_{0}cos θ が残っているため速さは 0 にならない。' }
      ],
      apply: [
        { title: '応用：30°と60°の同着弾チェック', desc: 'シアン破線が 90°−θ の軌道。30°にしても60°にしても着弾点 R がピタリと重なる。', action: '盤面へ反映 (θ=30°)', params: { v0: 20, deg: 30, g: 9.8 } }
      ]
    }
  });

  R.registerDoc('slope_friction', {
    guide: {
      pattern: '傾角 θ の粗い斜面（静止摩擦係数 μ）に質量 m の物体を置いたとき、滑り出す臨界条件を求めよ。',
      triggers: [
        { label: '静止中 (θ=25°, μ=0.6)', params: { deg: 25, mu: 0.6, m: 2 } },
        { label: '臨界直前 (θ=31°, μ=0.6)', params: { deg: 31, mu: 0.6, m: 2 } },
        { label: '滑落中 (θ=45°, μ=0.6)', params: { deg: 45, mu: 0.6, m: 2 } }
      ],
      steps: [
        '重力 mg を斜面平行成分 mg sin θ と斜面垂直成分 mg cos θ に分解する。',
        '斜面垂直方向のつり合いより、垂直抗力 N = mg cos θ。よって[[最大静止摩擦力]]は F_{max} = μN = μmg cos θ。',
        '滑り出す条件 mg sin θ > μmg cos θ を整理すると、質量 m が消えて tan θ > μ となる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[最大静止摩擦力]]', text: 'F_{max} = μN。静止している間は常に μN ではなく、斜面下向き成分 mg sin θ と同じ大きさだけ働く。' },
        { sym: '摩擦角', text: 'tan θ = μ となる臨界角。物体の質量 m にも重力 g にも一切依存しない。' }
      ],
      essence: '重い物体ほど斜面を滑り落ちようとする力（mg sin θ）も大きくなりますが、同時に斜面を押す力 N（mg cos θ）も同じ倍率で増えるため、滑り出す角度は軽さ重さに無関係になります。',
      proof: {
        title: '図解証明：重力の斜面分解と tan θ = μ の導出',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<polygon points="40,115 280,115 40,25" fill="rgba(11,122,158,0.12)" stroke="#5A6370" stroke-width="1.5"/>' +
          '<g data-hl="mg">' +
          '<circle cx="136" cy="61" r="5" fill="#1B1E23"/>' +
          '<line x1="136" y1="61" x2="136" y2="112" stroke="#1B1E23" stroke-width="2.2"/>' +
          '<text x="142" y="108" font-family="monospace" font-size="10" fill="#1B1E23" font-weight="700">mg</text>' +
          '</g>' +
          '<g data-hl="comp">' +
          '<line x1="136" y1="61" x2="180" y2="78" stroke="#D64527" stroke-width="2.4"/>' +
          '<line x1="136" y1="61" x2="118" y2="105" stroke="#0B7A9E" stroke-width="2.2" stroke-dasharray="3 2"/>' +
          '<line x1="136" y1="61" x2="154" y2="17" stroke="#0B7A9E" stroke-width="2.2"/>' +
          '<text x="186" y="82" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">mg sinθ</text>' +
          '<text x="160" y="24" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">N = mg cosθ</text>' +
          '</g>' +
          '<g data-hl="fric">' +
          '<line x1="136" y1="61" x2="92" y2="44" stroke="#B87B18" stroke-width="2.6"/>' +
          '<text x="72" y="38" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">f ≤ μN</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 重力を斜面座標へ分解', hl: ['mg', 'comp'], math: 'F_{\\parallel} = mg\\sin θ, \\quad N = mg\\cos θ', note: '斜面方向と垂直方向へ分解し、垂直方向のつり合いから N を確定する。' },
          { label: '2. 静止摩擦の限界', hl: ['fric'], math: 'mg\\sin θ = μN = μmg\\cos θ', note: '滑り出す瞬間に静止摩擦力が上限 μN に達する。' },
          { label: '3. 両辺を mg cosθ で割る', hl: ['comp', 'fric'], math: '\\tan θ = μ', note: 'm も g も約分で消え、斜面角と摩擦係数だけの関係式が残る。' }
        ]
      },
      pitfalls: [
        { ng: '× 静止している物体にも常に摩擦力 μN が働いていると書いてしまう', ok: '○ 静止中の摩擦力は「つり合いに必要な分だけ（f = mg sin θ）」。μN は滑り出す直前の上限値。' }
      ],
      apply: [
        { title: '応用：μ = 0.6 の臨界角 θ ≈ 31°', desc: 'θ を 30° から 32° へ1目盛り動かすだけで静止→滑落へ切り替わる瞬間を確認できる。', action: '盤面へ反映 (臨界角)', params: { deg: 31, mu: 0.6, m: 2 } }
      ]
    }
  });

  R.registerDoc('circular_motion', {
    guide: {
      pattern: '半径 r の円周上を角速度 ω で等速円運動する物体の速さ v・向心加速度 a・[[向心力]] F を求めよ。',
      triggers: [
        { label: '標準 (r=1.8, ω=1.5)', params: { r: 1.8, w: 1.5, deg: 45 } },
        { label: '高速回転 (ω=3.0)', params: { r: 1.8, w: 3.0, deg: 120 } },
        { label: '小半径 (r=0.8)', params: { r: 0.8, w: 2.0, deg: 210 } }
      ],
      steps: [
        '1秒間に進む弧の長さより v = rω、1周の周期は T = \\frac{2π}{ω} = \\frac{2πr}{v}。',
        '速度の向きが中心側へ曲がり続けるため、中心向きの向心加速度 a = rω^{2} = \\frac{v^{2}}{r} が生じる。',
        '運動方程式 mrω^{2} = F より、中心向きの合力が[[向心力]]の役割を果たす。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'v = rω', text: '速さは半径 r と角速度 ω の積。向きは常に円の接線方向。' },
        { sym: '[[向心力]] F = mrω^{2}', text: '速さが一定でも「向き」が変わり続けるため、常に中心向きの加速度と力が必要。' }
      ],
      essence: '等速円運動は「速さが変わらないのに加速している」運動です。速度ベクトルを少し先の時刻と引き算すると、差ベクトル Δv が必ず円の中心を指すことが図から一発でわかります。',
      proof: {
        title: '図解証明：位置三角形と速度三角形の相似から a = v²/r を導く',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="pos">' +
          '<path d="M 36 105 A 78 78 0 0 1 134 45" fill="none" stroke="#0B7A9E" stroke-width="1.6"/>' +
          '<polygon points="88,118 52,58 124,58" fill="rgba(11,122,158,0.14)" stroke="#0B7A9E" stroke-width="1.5"/>' +
          '<text x="88" y="48" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">Δs = vΔt</text>' +
          '<text x="58" y="96" font-family="monospace" font-size="9.5" fill="#0B7A9E">r</text>' +
          '</g>' +
          '<g data-hl="vel">' +
          '<polygon points="232,108 196,48 268,48" fill="rgba(214,69,39,0.14)" stroke="#D64527" stroke-width="1.5"/>' +
          '<text x="232" y="38" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">Δv (中心向き)</text>' +
          '<text x="202" y="88" font-family="monospace" font-size="9.5" fill="#D64527">v</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 微小時間 Δt の位置変化', hl: ['pos'], math: 'Δs \\approx vΔt, \\quad 頂角 Δθ = ωΔt', note: '2本の半径 r と弧 Δs が細い二等辺三角形を作る。' },
          { label: '2. 速度ベクトルも Δθ 回転', hl: ['vel'], math: '\\frac{Δv}{v} = \\frac{Δs}{r} = \\frac{vΔt}{r}', note: '速度 v も同じ角 Δθ だけ回転するため、2つの二等辺三角形は相似になる。' },
          { label: '3. Δt で割って加速度へ', hl: ['pos', 'vel'], math: 'a = \\frac{Δv}{Δt} = \\frac{v^{2}}{r} = rω^{2}', note: '向きは円の中心を向き、大きさは v²/r = rω² になる。' }
        ]
      },
      pitfalls: [
        { ng: '× 静止系から見ているのに、張力とは別に「向心力」という矢印をもう1本描き足す', ok: '○ 張力や重力の中心成分そのものが向心力。余計な力を二重計上しない。' }
      ],
      apply: [
        { title: '応用：角速度2倍で向心力は4倍', desc: 'ω を 1.5 から 3.0 へ2倍にすると、赤い向心力矢印が2乗（4倍）で急増する。', action: '盤面へ反映 (ω=3.0)', params: { r: 1.8, w: 3.0, deg: 120 } }
      ]
    }
  });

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

  R.registerDoc('lorentz_mag', {
    guide: {
      pattern: '一様な磁束密度 B の磁場へ垂直に速度 v で入射した荷電粒子 (m, q) の円軌道半径 r と周期 T を求めよ。',
      triggers: [
        { label: '標準円軌道 (v=1.8, B=1)', params: { v: 1.8, B: 1, vz: 0.6 } },
        { label: '強磁場・小半径 (B=2.0)', params: { v: 1.8, B: 2.0, vz: 0.6 } },
        { label: '高速・大半径 (v=2.8)', params: { v: 2.8, B: 1, vz: 0.8 } }
      ],
      steps: [
        '[[ローレンツ力]] F = qvB が常に速度と垂直に働き、[[向心力]]となって等速円運動をする。',
        '運動方程式 m\\frac{v^{2}}{r} = qvB より、軌道半径 r = \\frac{mv}{qB}。',
        '1周の周期は T = \\frac{2πr}{v} = \\frac{2πm}{qB} となり、粒子の速さ v が完全に約分されて消える（サイクロトロンの原理）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[ローレンツ力]]', text: 'F = qvB sin θ。磁場と平行な速度成分 v∥ には力が働かないため、3Dでは等速直線＋円運動＝らせんになる。' },
        { sym: '周期の独立性', text: '速さ v を 2 倍にすると半径 r も 2 倍に膨らむため、1周にかかる時間 T は変わらない。' }
      ],
      essence: '磁場によるローレンツ力は「ハンドルを切るだけ」でアクセルもブレーキも踏みません。だから粒子の速さ v と運動エネルギーは1ミリも変わらず、きれいな円（またはらせん）を描きます。',
      proof: {
        title: '図解証明：向心力 = ローレンツ力から半径 r と周期 T を導く',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="orbit">' +
          '<circle cx="160" cy="68" r="46" fill="rgba(214,69,39,0.08)" stroke="#D64527" stroke-width="2"/>' +
          '<circle cx="160" cy="68" r="3" fill="#5A6370"/>' +
          '<text x="160" y="128" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#5A6370">一様磁場 B (紙面奥向き ×)</text>' +
          '</g>' +
          '<g data-hl="forces">' +
          '<circle cx="206" cy="68" r="5" fill="#D64527"/>' +
          '<line x1="206" y1="68" x2="206" y2="26" stroke="#0B7A9E" stroke-width="2.4"/>' +
          '<line x1="206" y1="68" x2="172" y2="68" stroke="#B87B18" stroke-width="2.4"/>' +
          '<text x="214" y="34" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">v</text>' +
          '<text x="184" y="60" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">qvB</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 円運動の方程式', hl: ['orbit', 'forces'], math: 'm\\frac{v^{2}}{r} = qvB', note: 'ローレンツ力 qvB がそのまま中心向きの向心力になる。' },
          { label: '2. 半径 r を解く', hl: ['orbit'], math: 'r = \\frac{mv}{qB}', note: '速いほど大回りし、磁場 B が強いほど小さく曲がる。' },
          { label: '3. 周期 T で v が消える', hl: ['orbit', 'forces'], math: 'T = \\frac{2πr}{v} = \\frac{2πm}{qB}', note: 'v が約分されるため、加速しても1周の時間は完全に一定になる。' }
        ]
      },
      pitfalls: [
        { ng: '× 負電荷（電子など）なのに正電荷と同じ向きへ曲げてしまう', ok: '○ 電流の向きは負電荷の進行方向と逆なので、ローレンツ力の向きも正電荷と真逆になる。' }
      ],
      apply: [
        { title: '応用：3Dらせん軌道の観察', desc: '上の「3D」を押すと、磁場方向の速度 v∥ によって荷電粒子が磁力線へ巻き付くらせん運動が見える。', action: '盤面へ反映 (大半径)', params: { v: 2.6, B: 1, vz: 0.9 } }
      ]
    }
  });

  R.registerDoc('rlc_ac', {
    guide: {
      pattern: 'RLC直列交流回路の[[インピーダンス]] Z と、電流が最大となる[[共振周波数]] f_{0} を求めよ。',
      triggers: [
        { label: '共振ピーク (f = f₀)', params: { f: 50, R: 15, f0: 50 } },
        { label: '誘導性 (f = 85Hz)', params: { f: 85, R: 15, f0: 50 } },
        { label: '容量性 (f = 25Hz)', params: { f: 25, R: 15, f0: 50 } },
        { label: '鋭い共振 (R = 7Ω)', params: { f: 50, R: 7, f0: 50 } }
      ],
      steps: [
        'コイルとコンデンサーの[[リアクタンス]]は X_{L} = ωL、X_{C} = \\frac{1}{ωC}（ω = 2πf）。',
        '電圧の位相が R(0°)、L(+90°)、C(−90°) と直交するため、[[インピーダンス]]は Z = \\sqrt{R^{2} + (X_{L} - X_{C})^{2}}。',
        'X_{L} = X_{C} すなわち f_{0} = \\frac{1}{2π\\sqrt{LC}} のとき Z が最小値 R になり、電流が最大化する（ラジオの同調原理）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[リアクタンス]]', text: 'X_{L} = ωL は高周波を通しにくく、X_{C} = \\frac{1}{ωC} は低周波を通しにくい。' },
        { sym: '[[共振周波数]] f₀', text: 'f_{0} = \\frac{1}{2π\\sqrt{LC}}。この周波数だけを狙い撃ちで通すフィルターになる。' }
      ],
      essence: 'コイルの電圧は電流より 90° 進み、コンデンサーの電圧は 90° 遅れるため、2つは常に 180° 真逆を向いて綱引きをしています。綱引きが引き分けになる周波数が「共振」です。',
      proof: {
        title: '図解証明：電圧ベクトル図（フェーザ）から Z = √(R²+(X_L−X_C)²) を導く',
        svg: '<svg viewBox="0 0 320 135" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="res">' +
          '<line x1="60" y1="74" x2="180" y2="74" stroke="#B87B18" stroke-width="2.6"/>' +
          '<text x="120" y="90" text-anchor="middle" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">R (位相 0°)</text>' +
          '</g>' +
          '<g data-hl="react">' +
          '<line x1="180" y1="74" x2="180" y2="24" stroke="#0B7A9E" stroke-width="2.2"/>' +
          '<line x1="180" y1="74" x2="180" y2="108" stroke="#5A6370" stroke-width="1.8" stroke-dasharray="3 2"/>' +
          '<text x="188" y="42" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">X_L − X_C (+90°)</text>' +
          '<text x="188" y="106" font-family="monospace" font-size="9" fill="#5A6370">X_C (−90°)</text>' +
          '</g>' +
          '<g data-hl="imp">' +
          '<line x1="60" y1="74" x2="180" y2="24" stroke="#D64527" stroke-width="2.8"/>' +
          '<text x="108" y="42" font-family="monospace" font-size="10.5" fill="#D64527" font-weight="700">Z</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 位相を矢印で描く', hl: ['res', 'react'], math: 'V_{R} \\perp (V_{L} - V_{C})', note: '直列回路では電流が共通なので、R を横、L を真上、C を真下へ描く。' },
          { label: '2. 三平方の定理で合成', hl: ['imp'], math: 'Z = \\sqrt{R^{2} + \\left(ωL - \\frac{1}{ωC}\\right)^{2}}', note: '横辺 R と縦辺 (X_L − X_C) の斜辺が回路全体のインピーダンス Z になる。' },
          { label: '3. 縦辺 = 0 が共振', hl: ['res', 'imp'], math: 'ωL = \\frac{1}{ωC} \\iff f_{0} = \\frac{1}{2π\\sqrt{LC}}', note: '縦辺が完全に打ち消し合って Z = R へ縮む瞬間が共振周波数 f₀。' }
        ]
      },
      pitfalls: [
        { ng: '× 直列なので Z = R + X_L + X_C と単純に足し算してしまう', ok: '○ 位相が 90° 異なるため、必ずベクトル合成（三平方の定理）で計算する。' }
      ],
      apply: [
        { title: '応用：抵抗 R を小さくすると共振ピークが鋭くなる', desc: 'R = 7Ω にすると特定周波数だけ急峻に突き抜ける（ラジオの選局性能 Q値）。', action: '盤面へ反映 (鋭い共振)', params: { f: 50, R: 7, f0: 50 } }
      ]
    }
  });
})(window);
