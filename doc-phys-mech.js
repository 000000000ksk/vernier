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

  R.registerTags('projectile', ['斜方投射', '水平到達距離', '最大仰角45°', '運動の独立性']);
  R.registerTags('slope_friction', ['摩擦', '静止摩擦角', '斜面の分解', '滑り出し条件']);
  R.registerTags('circular_motion', ['円運動', '向心力', '角速度', '遠心力']);
  R.registerTags('damping', ['減衰振動', '臨界減衰', '減衰比', '共振と位相']);

  R.registerQuiz('projectile', [
    {
      cat: '高物・力学',
      q: '初速度 v_{0} の斜方投射で、[[水平到達距離]] R = \frac{v_{0}^{2}sin 2θ}{g} が最大になる仰角 θ は？',
      choices: ['30°', '45°', '60°', '90°'],
      ans: 1,
      exp: 'sin 2θ が最大値 1 となる 2θ = 90° すなわち θ = 45° で水平到達距離が最大になる。',
      payload: { moduleId: 'projectile', params: { v0: 20, deg: 45, g: 9.8 } }
    }
  ]);
  R.registerQuiz('slope_friction', [
    {
      cat: '高物・力学',
      q: '静止摩擦係数 μ の粗い斜面に物体を置いたとき、滑り出す直前の臨界角 θ の条件は？',
      choices: ['sin θ = μ', 'cos θ = μ', 'tan θ = μ', 'mg = μ'],
      ans: 2,
      exp: 'mg sin θ = μ mg cos θ の両辺を mg cos θ で割ると質量 m が消えて tan θ = μ になる。',
      payload: { moduleId: 'slope_friction', params: { deg: 31, mu: 0.6, m: 2 } }
    }
  ]);
  R.registerQuiz('circular_motion', [
    {
      cat: '高物・力学',
      q: '半径 r、角速度 ω で等速円運動する質量 m の物体にはたらく[[向心力]]の大きさは？',
      choices: ['mrω', 'mrω^{2}', '\frac{mω^{2}}{r}', 'mvr'],
      ans: 1,
      exp: 'v = rω より向心加速度は a = \frac{v^{2}}{r} = rω^{2} となり、向心力は F = mrω^{2}。',
      payload: { moduleId: 'circular_motion', params: { r: 2, w: 2, m: 1.5 } }
    }
  ]);
  R.registerQuiz('damping', [
    {
      cat: '高物・振動',
      q: '減衰振動で振動せずに最も速く平衡点へ収束する[[臨界減衰]]の[[減衰比]] ζ は？',
      choices: ['ζ = 0', 'ζ = 0.5', 'ζ = 1', 'ζ = 2'],
      ans: 2,
      exp: '特性方程式が重根をもつ ζ = 1 が不足減衰と過減衰の境界（臨界減衰）。',
      payload: { moduleId: 'damping', params: { zeta: 1, w0: 2, x0: 1.5 } }
    }
  ]);

})(window);
