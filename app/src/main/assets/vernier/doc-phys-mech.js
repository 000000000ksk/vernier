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
        { sym: '[[水平到達距離]] R', text: 'R = \\frac{v_{0}^{2}sin 2θ}{g}。初速度の2乗に比例し、重力加速度 g に反比例する。' },
          { sym: '最高点到達時間 t_{top}', text: '縦速度 v_{y} = v_{0}sin θ − gt = 0 より t_{top} = \\frac{v_{0}sin θ}{g}。着弾までの全滞空時間はちょうど 2t_{top}。' }
      ],
      essence: '斜方投射は「横へ等速 v_{0}cos θ で走るベルトコンベアの上で、真上へ初速 v_{0}sin θ のボールを投げ上げている」のと完全に同じです。横と縦を独立に切れば、最高点で縦速度だけ 0 になること、45° で射程最大になることが一気に見通せます。',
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
        { ng: '× 最高点での速度を 0 として運動エネルギーを 0 にしてしまう', ok: '○ 最高点でも水平成分 v_{0}cos θ が残っているため速さは 0 にならない。' },
          { ng: '× 着弾点までの時間 T を最高点までの時間 t_{top} のまま計算して射程 R を半分にしてしまう', ok: '○ 上りと下りは対称なので全滞空時間は 2t_{top} = \\frac{2v_{0}sin θ}{g}。これに v_{0}cos θ を掛ける。' }
      ],
      apply: [
        { title: '応用：30°と60°の同着弾チェック', desc: 'シアン破線が 90°−θ の軌道。30°にしても60°にしても着弾点 R がピタリと重なる。', action: '盤面へ反映 (θ=30°)', params: { v0: 20, deg: 30, g: 9.8 } },
          { title: '応用：月面重力 (g = 1.6 m/s²) での大放物線', desc: 'g を 1.6 まで下げると滞空時間も水平到達距離も地球の約 6 倍に跳ね上がる。', action: '盤面へ反映 (月面重力)', params: { v0: 20, deg: 45, g: 1.6 } }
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
        { sym: '摩擦角', text: 'tan θ = μ となる臨界角。物体の質量 m にも重力 g にも一切依存しない。' },
          { sym: '垂直抗力 N = mg cos θ', text: '斜面上の垂直抗力は mg ではなく必ず mg cos θ。傾き θ が急になるほど斜面を押す力は弱まる。' }
      ],
      essence: '重い物体ほど斜面を滑り落ちようとする力（mg sin θ）も大きくなりますが、同時に斜面を押す垂直抗力 N（mg cos θ）も同じ倍率で増えるため、滑り出す臨界角（tan θ = μ）は物体の質量 m にも重力加速度 g にも一切依存しません。',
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
        { ng: '× 静止している物体にも常に摩擦力 μN が働いていると書いてしまう', ok: '○ 静止中の摩擦力は「つり合いに必要な分だけ（f = mg sin θ）」。μN は滑り出す直前の上限値。' },
          { ng: '× 斜面上の垂直抗力を水平面と同じ N = mg として最大静止摩擦力を μmg にしてしまう', ok: '○ 斜面に垂直方向のつり合いは N = mg cos θ なので、最大静止摩擦力は μmg cos θ。' }
      ],
      apply: [
        { title: '応用：μ = 0.6 の臨界角 θ ≈ 31°', desc: 'θ を 30° から 32° へ1目盛り動かすだけで静止→滑落へ切り替わる瞬間を確認できる。', action: '盤面へ反映 (臨界角)', params: { deg: 31, mu: 0.6, m: 2 } },
          { title: '応用：θ = 45° で滑落・加速している状態の確認', desc: 'θ を 45° まで傾けると mg sin θ > μN となり、斜面下向きに正味の加速力が生じる。', action: '盤面へ反映 (滑落中)', params: { deg: 45, mu: 0.6, m: 2 } }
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
        { sym: '[[向心力]] F = mrω^{2}', text: '速さが一定でも「向き」が変わり続けるため、常に中心向きの加速度と力が必要。' },
          { sym: '周期 T と回転数 f', text: '1 周 2π を角速度 ω で回るので T = \\frac{2π}{ω} = \\frac{2πr}{v}、1 秒あたりの回転数は f = \\frac{1}{T}。' }
      ],
      essence: '等速円運動は「速さは変わらないのに、向きが毎秒変わり続けているから加速している」運動です。少し先の時刻の速度ベクトルと引き算すると、差ベクトル Δv が常に円の中心を向くことが図から一発でわかり、中心向きの向心力が不可欠な理由が腹落ちします。',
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
        { ng: '× 静止系から見ているのに、張力とは別に「向心力」という矢印をもう1本描き足す', ok: '○ 張力や重力の中心成分そのものが向心力。余計な力を二重計上しない。' },
          { ng: '× 静止系で運動方程式を立てるのに、遠心力 mrω^{2} まで同時に書き込んでしまう', ok: '○ 静止系なら「中心向きの合力 = mrω^{2}」、回転系（物体に乗る）なら「外向きの遠心力とのつり合い」のどちらか一方に統一する。' }
      ],
      apply: [
        { title: '応用：角速度2倍で向心力は4倍', desc: 'ω を 1.5 から 3.0 へ2倍にすると、赤い向心力矢印が2乗（4倍）で急増する。', action: '盤面へ反映 (ω=3.0)', params: { r: 1.8, w: 3.0, deg: 120 } },
          { title: '応用：同じ速さでも半径 r を縮めると急カーブで向心力が急増', desc: 'r = 0.8 に縮めて回転させると、小さい軌道ほど中心向きに強く引き続ける必要があることが見える。', action: '盤面へ反映 (小半径 r=0.8)', params: { r: 0.8, w: 2.0, deg: 210 } }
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
      q: '初速度 v_{0} の斜方投射で、[[水平到達距離]] R = \\frac{v_{0}^{2}sin 2θ}{g} が最大になる仰角 θ は？',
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
      choices: ['mrω', 'mrω^{2}', '\\frac{mω^{2}}{r}', 'mvr'],
      ans: 1,
      exp: 'v = rω より向心加速度は a = \\frac{v^{2}}{r} = rω^{2} となり、向心力は F = mrω^{2}。',
      payload: { moduleId: 'circular_motion', params: { r: 2, w: 2 } }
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



  R.registerDoc('collision_e', {
    tags: ['運動量保存則', '反発係数', '弾性衝突', 'エネルギー損失'],
    guide: {
      pattern: '2体の正面衝突は「運動量保存則」と「反発係数 e の式」の2本を連立して衝突後の速度を求める。',
      triggers: [
        { label: '完全弾性 e=1.0', params: { m1: 2, v1: 4, e: 1.0 } },
        { label: '完全非弾性 e=0.0', params: { m1: 2, v1: 4, e: 0.0 } }
      ],
      steps: [
        '正の向きを決め、[[運動量保存則]] m_{1}v_{1} = m_{1}v_{1}′ + m_{2}v_{2}′ を立てる。',
        '[[反発係数]]の式 e = −\\frac{v_{1}′ − v_{2}′}{v_{1} − 0} を立てる。',
        '2式を連立して v_{1}′, v_{2}′ を求め、必要に応じて失われた運動エネルギー ΔK を算出する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '運動量保存', text: '内力のみで衝突する限り、e の値によらず常に成立する。' },
        { sym: '速度交換', text: '等質量（m_{1}=m_{2}）かつ弾性衝突（e=1）では2体の速度が完全に入れ替わる。' }
      ],
      essence: '2体が衝突するとき、互いに及ぼし合う撃力は作用・反作用で必ず打ち消し合うため、外力が働かなければ反発係数 e の値によらず全運動量は厳密に保存されます。一方、力学的エネルギーは e < 1 のとき熱や音として失われ、e = 1 の弾性衝突のときだけ保存されます。',
      proof: {
        title: '図解証明：運動量保存則と跳ね返りの式',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="70" x2="300" y2="70" stroke="#808B99" stroke-width="1" stroke-dasharray="4 3"/><text x="24" y="24" font-family="monospace" font-size="9.5" fill="#5A6370">衝突前 BEFORE</text><text x="24" y="88" font-family="monospace" font-size="9.5" fill="#5A6370">衝突後 AFTER</text><g data-hl="m1"><circle cx="90" cy="46" r="16" fill="rgba(214,69,39,0.20)" stroke="#D64527" stroke-width="1.8"/><text x="90" y="50" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">m₁</text><circle cx="210" cy="46" r="16" fill="rgba(11,122,158,0.18)" stroke="#0B7A9E" stroke-width="1.8"/><text x="210" y="50" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">m₂</text><line x1="108" y1="46" x2="152" y2="46" stroke="#D64527" stroke-width="2"/><polygon points="156,46 148,42 148,50" fill="#D64527"/><text x="130" y="38" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527">v₁</text></g><g data-hl="v1"><circle cx="118" cy="110" r="16" fill="rgba(214,69,39,0.14)" stroke="#D64527" stroke-width="1.6"/><text x="118" y="114" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527">m₁</text><circle cx="236" cy="110" r="16" fill="rgba(11,122,158,0.24)" stroke="#0B7A9E" stroke-width="1.8"/><text x="236" y="114" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">m₂</text><line x1="254" y1="110" x2="294" y2="110" stroke="#0B7A9E" stroke-width="2.2"/><polygon points="298,110 290,106 290,114" fill="#0B7A9E"/><text x="274" y="102" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">v₂′</text><text x="178" y="132" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">v₂′−v₁′ = e(v₁−v₂)</text></g></svg>',
        steps: [
            { label: '1. 運動量保存則（1 本目）', hl: 'm1', math: 'm_{1}v_{1} + m_{2}v_{2} = m_{1}v_{1}′ + m_{2}v_{2}′', note: '衝突中に働く力積は作用・反作用（内力）のみなので、反発係数 e によらず系全体の運動量合計が保存される。' },
            { label: '2. 反発係数の式（2 本目）', hl: 'v1', math: 'v_{2}′ - v_{1}′ = e(v_{1} - v_{2})', note: '衝突後の相対速度（離れる速さ）は衝突前の e 倍。向きが反転するため右辺と左辺の引き算順を逆にするのが鉄則。' },
            { label: '3. 連立して衝突後の 2 速度を確定', hl: ['m1', 'v1'], math: 'v_{1}′ = \\frac{(m_{1}-em_{2})v_{1} + (1+e)m_{2}v_{2}}{m_{1}+m_{2}}', note: '未知数は v_{1}′, v_{2}′ の 2 つ。上の 2 式を連立すれば一意に解け、特に e = 1・m_{1} = m_{2} で完全な速度交換になる。' }
          ]
      },
      pitfalls: [
        { ng: '× e < 1 の非弾性衝突でも力学的エネルギー保存則を立ててしまう', ok: '○ 衝突で常に保存するのは運動量だけ。エネルギー保存が使えるのは e = 1（弾性衝突）のときだけ。' },
        { ng: '× 跳ね返りの式で前後どちらにマイナスを付けるか符号を逆にする', ok: '○ 「遠ざかる相対速度 = e × 近づく相対速度」すなわち v₂′ − v₁′ = e(v₁ − v₂) で覚えれば符号ミスしない。' }
      ],
      apply: [
        { title: '等質量・弾性衝突での完全速度交換', desc: 'm1 = 2, e = 1 にすると球1がピタリと停止し球2が v1 で飛び出す。', action: '等質量・弾性衝突を実験', params: { m1: 2, v1: 4, e: 1.0 } },
        { title: '完全非弾性衝突 e = 0 の合体とエネルギー損失', desc: 'e = 0 にすると衝突後に2球が同じ速度で合体し、運動エネルギーの半分が熱・音として失われる。', action: '完全非弾性 e = 0 で実験', params: { m1: 2, v1: 4, e: 0 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・力学',
        q: '非弾性衝突（0 < e < 1）の前後で、常に保存される物理量はどれか？',
        choices: ['運動エネルギー', '力学的エネルギー', '運動量の総和', '速さの和'],
        ans: 2,
        exp: '外力がはたらかない限り[[運動量保存則]]は e に関わらず常に成立する。',
        payload: { moduleId: 'collision_e', params: { m1: 2, v1: 4, e: 0.5 } }
      }
    ]
  });

  R.registerDoc('rigid_torque', {
    tags: ['力のモーメント', '剛体のつり合い', '滑るか倒れるか', '転倒条件'],
    guide: {
      pattern: '直方体を押す問題では「滑り始める力 μmg」と「倒れ始める力 mg(b/h)」を比較する。',
      triggers: [
        { label: '静止つり合い', params: { F: 3.5, h: 2.0, mu: 0.6 } },
        { label: '転倒開始', params: { F: 6.5, h: 2.0, mu: 0.8 } }
      ],
      steps: [
        '水平・鉛直の力のつり合いから f = F, N = mg を求める。',
        '底面中央まわりの[[力のモーメント]]のつり合い F·h = N·x_{N} を立てる。',
        '垂直抗力の作用点 x_{N} が底面の端 b を超える前に f が最大静止摩擦力 μmg を超えるかを判定する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '先滑り', text: 'μ < \\frac{b}{h} のとき、倒れるより先に滑り出す。' },
        { sym: '先倒れ', text: 'μ > \\frac{b}{h} のとき、滑るより先に角を支点に倒れ始める。' }
      ],
      essence: '大きさのある剛体が静止し続けるには、「水平・鉛直の力のつり合い」に加えて「回転しない（力のモーメントの和が 0）」が必要です。押す力 F を強めると垂直抗力 N の作用点は回転を防ぐ側へ移動し、作用点が底面の端に達した瞬間が「転倒」、摩擦が上限に達した瞬間が「滑り出し」です。',
      proof: {
        title: '図解証明：垂直抗力の作用点移動と転倒条件',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="114" x2="296" y2="114" stroke="#5A6370" stroke-width="2"/><g data-hl="box"><rect x="116" y="34" width="84" height="80" fill="rgba(90,99,112,0.12)" stroke="#1B1F24" stroke-width="1.8"/><circle cx="158" cy="74" r="3.5" fill="#1B1F24"/><line x1="158" y1="74" x2="158" y2="108" stroke="#1B1F24" stroke-width="1.8"/><polygon points="158,113 154,105 162,105" fill="#1B1F24"/><text x="142" y="96" font-family="monospace" font-size="10" fill="#1B1F24" font-weight="700">mg</text></g><g data-hl="f"><line x1="64" y1="54" x2="112" y2="54" stroke="#D64527" stroke-width="2.2"/><polygon points="116,54 108,50 108,58" fill="#D64527"/><text x="64" y="46" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">外力 F (高さ h)</text><line x1="168" y1="114" x2="122" y2="114" stroke="#B87B18" stroke-width="2.4"/><polygon points="118,114 126,110 126,118" fill="#B87B18"/><text x="118" y="130" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">摩擦力 f</text></g><g data-hl="n"><line x1="194" y1="132" x2="194" y2="118" stroke="#0B7A9E" stroke-width="2.2"/><polygon points="194,114 190,122 198,122" fill="#0B7A9E"/><circle cx="200" cy="114" r="4" fill="#D64527"/><text x="206" y="106" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">N の作用点 x_N</text><text x="206" y="128" font-family="monospace" font-size="9" fill="#D64527">右端到達で転倒</text></g></svg>',
        steps: [
          { label: '1. 水平・鉛直のつり合い', hl: 'box', math: 'N = mg,\\quad f = F', note: '水平・鉛直方向の力のつり合い。' },
          { label: '2. モーメントで作用点 x_N', hl: 'f', math: 'F·h = N·x_{N} = mg·x_{N}', note: '重心の真下を基準にモーメントをつり合わせる。' },
          { label: '3. 右端到達で転倒臨界', hl: 'n', math: 'x_{N} = b \\Rightarrow F_{tip} = \\frac{b}{h}mg', note: '垂直抗力が右端へ達した瞬間が転倒の臨界点。' }
        ]
      },
      pitfalls: [
        { ng: '× 垂直抗力 N は常に底面の中央（重心の真下）に働くと固定してしまう', ok: '○ 横から押すと回転を防ぐために N の作用点は押す向きへ移動し、右端 b に達した瞬間が転倒臨界になる。' },
        { ng: '× 静止摩擦力 f をいつでも最大静止摩擦力 μN と置いてしまう', ok: '○ 滑り出すまでは f = F がつり合いの値。μN になるのは「滑り出す直前」の臨界条件だけ。' }
      ],
      apply: [
        { title: '高い位置を押すと少ない力で倒れる確認', desc: 'h = 3.2m にすると F = 3.5N でも転倒条件を超える。', action: '高い位置 h = 3.2m で実験', params: { F: 3.5, h: 3.2, mu: 0.7 } },
        { title: '低い位置を押して「先滑り」を確認する', desc: 'h = 0.8m・μ = 0.35 にするとモーメントが小さく、倒れる前に底面が滑り出す。', action: '低位置 h = 0.8m で先滑り', params: { F: 6, h: 0.8, mu: 0.35 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・力学',
        q: '底面半幅 b・質量 m の直方体の高さ h の位置を水平に押すとき、転倒が始まる臨界力 F_{tip} は？',
        choices: ['μmg', '\\frac{b}{h}mg', '\\frac{h}{b}mg', 'mgh'],
        ans: 1,
        exp: '転倒直前には垂直抗力 N = mg が端 b に寄るため、モーメントのつり合い F·h = mg·b より F_{tip} = \\frac{b}{h}mg。',
        payload: { moduleId: 'rigid_torque', params: { F: 5.0, h: 2.0, mu: 0.8 } }
      }
    ]
  });

  R.registerDoc('kepler_orbit', {
    tags: ['ケプラーの法則', '万有引力', '面積速度一定', '楕円軌道'],
    guide: {
      pattern: '楕円軌道上の近日点・遠日点は「面積速度一定」と「力学的エネルギー保存則」の2本で解く。',
      triggers: [
        { label: '円軌道 e=0', params: { e: 0, deg: 40, a: 2.2 } },
        { label: '長楕円 e=0.65', params: { e: 0.65, deg: 15, a: 2.2 } }
      ],
      steps: [
        '近日点（r_{1}）と遠日点（r_{2}）では動径と速度が直交するため、[[面積速度一定]]が \\frac{1}{2}r_{1}v_{1} = \\frac{1}{2}r_{2}v_{2} になる。',
        'エネルギー保存則 \\frac{1}{2}mv^{2} − \\frac{GMm}{r} = 一定 を連立する。',
        '周期と長半径の関係はケプラー第3法則 \\frac{T^{2}}{a^{3}} = 一定。'
      ]
    },
    lesson: {
      basics: [
        { sym: '面積速度一定', text: '太陽からの万有引力は中心力なので、角運動量が保存し単位時間の掃引面積が一定。' },
        { sym: '調和の法則', text: 'すべての惑星で公転周期の2乗と長半径の3乗の比 T^{2}/a^{3} が同じ定数。' }
      ],
      essence: '万有引力は常に太陽の中心を向く中心力なので、惑星に働く力のモーメントは常に 0 となり、角運動量（面積速度）が厳密に保存されます。そのため太陽に近い近日点ほど速く、遠い遠日点ほど遅く公転し、さらに円軌道・楕円軌道を通じて周期の2乗が長半径の3乗に比例します。',
      proof: {
        title: '図解証明：近日点・遠日点の面積速度保存',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><g data-hl="orb"><ellipse cx="160" cy="70" rx="116" ry="50" fill="rgba(11,122,158,0.06)" stroke="#0B7A9E" stroke-width="1.8"/><line x1="44" y1="70" x2="276" y2="70" stroke="#808B99" stroke-width="1" stroke-dasharray="3 3"/><text x="24" y="64" font-family="monospace" font-size="9" fill="#D64527" font-weight="700">近日点</text><text x="278" y="64" font-family="monospace" font-size="9" fill="#0B7A9E">遠日点</text></g><g data-hl="sun"><circle cx="96" cy="70" r="8" fill="#B87B18"/><text x="96" y="92" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">太陽(焦点)</text><text x="68" y="64" font-family="monospace" font-size="9" fill="#D64527">r₁</text><text x="184" y="64" font-family="monospace" font-size="9" fill="#0B7A9E">r₂</text></g><g data-hl="sec"><path d="M 96 70 L 49 48 A 116 50 0 0 0 49 92 Z" fill="rgba(214,69,39,0.28)" stroke="#D64527" stroke-width="1.5"/><path d="M 96 70 L 274 61 A 116 50 0 0 1 274 79 Z" fill="rgba(184,123,24,0.24)" stroke="#B87B18" stroke-width="1.5"/><text x="160" y="133" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">同時間 Δt の掃引面積 S₁ = S₂（面積速度一定）</text></g></svg>',
        steps: [
          { label: '1. 近日点・遠日点の距離', hl: 'sun', math: 'r_{1} = a(1-e),\\quad r_{2} = a(1+e)', note: '近日点距離と遠日点距離。' },
          { label: '2. 面積速度一定の等式', hl: 'sec', math: '\\frac{1}{2}r_{1}v_{1} = \\frac{1}{2}r_{2}v_{2}', note: '近日点・遠日点での面積速度一定の式。' },
          { label: '3. 速さの比 v₁ / v₂ を導出', hl: 'orb', math: '\\frac{v_{1}}{v_{2}} = \\frac{1+e}{1-e}', note: '距離に反比例して近日点で最も速くなる。' }
        ]
      },
      pitfalls: [
        { ng: '× 任意の点でも面積速度を \\frac{1}{2}rv（sin θ 抜き）で計算してしまう', ok: '○ \\frac{1}{2}rv がそのまま使えるのは動径と速度が直交する近日点・遠日点のみ。一般の点では \\frac{1}{2}rv\\sinθ。' },
        { ng: '× ケプラー第3法則 T²/a³ = 一定 の a を近日点距離や長軸 2a と取り違える', ok: '○ a は長軸の半分である「半長軸（長半径）」。楕円では a = \\frac{r₁ + r₂}{2} で求める。' }
      ],
      apply: [
        { title: '近日点での急加速と掃引扇形', desc: 'deg = 0° と 180° を切り替えて同じ面積の扇形がどれだけ太く／長くなるか比較する。', action: '近日点の加速を観察する', params: { e: 0.65, deg: 0, a: 2.2 } },
        { title: '真円軌道 e = 0 で等速円運動と一致を確認', desc: '離心率 e = 0 にすると焦点が中心に一致し、全周で速さ v と距離 r が一定になる。', action: '真円軌道 e = 0 を確認', params: { e: 0, deg: 45, a: 2.2 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・力学',
        q: 'ケプラーの第2法則（[[面積速度一定]]）により、惑星が太陽に最も近い「近日点」を通るときの速さは？',
        choices: ['最小になる', '最大になる', '遠日点と同じ', '0 になる'],
        ans: 1,
        exp: 'rv\\sin θ が一定なので、距離 r が最小の近日点で速さ v は最大になる。',
        payload: { moduleId: 'kepler_orbit', params: { e: 0.55, deg: 0, a: 2.2 } }
      }
    ]
  });


  R.registerDoc('inertial_force', {
    guide: {
      pattern: '加速度 a で動く台車内の物体には進行方向と逆向きの[[慣性力]] −ma が働く。重力と合成した[[見かけの重力]] g′ で静止問題へ帰着せよ。',
      triggers: [
        { label: '右加速 (a=4.9, 台車系)', params: { a: 4.9, l: 2.0, frame: 0 } },
        { label: '地上系で見る (frame=1)', params: { a: 4.9, l: 2.0, frame: 1 } },
        { label: '急ブレーキ (a=−6.0)', params: { a: -6.0, l: 2.0, frame: 0 } }
      ],
      steps: [
        '加速する観測者（台車系）に乗ったら、接触力・重力に加えて「進行方向と逆向きに大きさ ma」の[[慣性力]]を書き足す。',
        '重力 mg と慣性力 −ma のベクトル和を「[[見かけの重力]] mg′（大きさ m\\sqrt{g^{2}+a^{2}}）」とみなす。',
        'つり合い角は \\tan θ = \\frac{a}{g}、単振り子の周期は g を g′ に置き換えた T = 2π\\sqrt{\\frac{l}{g′}} で即座に求まる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[慣性力]] −ma', text: '加速度 a の非慣性系で現れる見かけの力。必ず「座標系の加速度と逆向き」に働く。' },
        { sym: '[[見かけの重力]] g′', text: 'g′ = \\sqrt{g^{2} + a^{2}}。台車内では鉛直下向きが角度 θ だけ傾き、重力自体が強くなったように振る舞う。' }
      ],
      essence: '地上から見れば「張力の水平成分 T sinθ が小球を右へ加速させている（ma = T sinθ）」だけですが、台車の中から見ると小球は止まって見えます。この運動方程式の右辺 ma を左辺へ移項して −ma としたものが慣性力であり、これにより加速中の力学をいつもの「力のつり合い」へ変換できます。',
      proof: {
        title: '図解証明：地上系の運動方程式と台車系のつり合い',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="160" y1="16" x2="160" y2="124" stroke="#808B99" stroke-width="1" stroke-dasharray="4 3"/><line x1="160" y1="18" x2="122" y2="82" stroke="#1B1F24" stroke-width="1.8"/><g data-hl="mg"><line x1="122" y1="82" x2="122" y2="124" stroke="#1B1F24" stroke-width="2"/><text x="128" y="120" font-family="monospace" font-size="10" fill="#1B1F24" font-weight="700">mg</text></g><g data-hl="in"><line x1="122" y1="82" x2="80" y2="82" stroke="#B87B18" stroke-width="2.2"/><text x="58" y="76" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">−ma</text></g><g data-hl="gp"><line x1="122" y1="82" x2="80" y2="124" stroke="#0B7A9E" stroke-width="2.2" stroke-dasharray="4 2"/><line x1="122" y1="82" x2="164" y2="40" stroke="#D64527" stroke-width="2.2"/><circle cx="122" cy="82" r="6" fill="#0B7A9E"/><text x="56" y="124" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">mg′</text><text x="170" y="44" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">張力 T</text></g></svg>',
        steps: [
          { label: '1. 重力 mg を描く', hl: 'mg', math: 'T\\cos θ = mg', note: '鉛直方向は加速していないので張力の鉛直成分と重力がつり合う。' },
          { label: '2. 慣性力 −ma を加える', hl: 'in', math: 'T\\sin θ - ma = 0 \\iff \\tan θ = \\frac{a}{g}', note: '加速度 a と逆向きに慣性力を描くと水平方向もつり合いになる。' },
          { label: '3. 見かけの重力 g′ で統合', hl: 'gp', math: 'g′ = \\sqrt{g^{2}+a^{2}}, \\quad T_{osc} = 2π\\sqrt{\\frac{l}{g′}}', note: '張力 T は mg′ と真逆につり合い、振り子の周期も短くなる。' }
        ]
      },
      pitfalls: [
        { ng: '× 地上系で運動方程式を立てているのに慣性力 −ma も同時に足してしまう（二重計上）', ok: '○ 「地上系（ma = 合力）」か「台車系（0 = 合力 − ma）」のどちらか一方だけを徹底する。' },
        { ng: '× 急ブレーキ（減速）のときも後ろ向きに慣性力が働くと勘違いする', ok: '○ 減速時は加速度が後ろ向きなので、慣性力は「前向き（進行方向）」に働き、振り子は前へ振れる。' }
      ],
      apply: [
        { title: '地上系と台車系のベクトル表示を比較', desc: 'frame = 1（地上系）へ切り替えると慣性力が消え、張力の水平成分が ma を生む構造が見える。', action: '地上系へ切り替える', params: { a: 4.9, l: 2.0, frame: 1 } },
        { title: '急ブレーキ a = −6.0 m/s² での前方傾斜', desc: '負の加速度にすると慣性力が右（前）向きになり、振り子が進行方向へ大きく傾く。', action: '急ブレーキを実験する', params: { a: -6.0, l: 2.0, frame: 0 } }
      ]
    }
  });

  R.registerDoc('moving_wedge', {
    guide: {
      pattern: 'なめらかな床の上の[[動く台]]へ小物体が乗り上げるとき、水平方向の[[運動量保存則]]と力学的エネルギー保存則を連立して最高点と分離速度を求めよ。',
      triggers: [
        { label: '最高点 (prog=0.50)', params: { M: 3.0, v0: 5.0, prog: 0.5 } },
        { label: '分離完了 (prog=1.00)', params: { M: 3.0, v0: 5.0, prog: 1.0 } },
        { label: '軽い台 (M=1.0kg)', params: { M: 1.0, v0: 5.0, prog: 0.5 } }
      ],
      steps: [
        '最高点では小物体は台に対して一瞬静止するため、「小物体と台の水平速度が一致（共通速度 V_{c}）」と置く。',
        '水平外力が 0 なので mv_{0} = (m + M)V_{c} より V_{c} = \\frac{m}{m+M}v_{0} を確定する。',
        'エネルギー保存 \\frac{1}{2}mv_{0}^{2} = \\frac{1}{2}(m+M)V_{c}^{2} + mgh_{max} から h_{max} = \\frac{M}{m+M}\\frac{v_{0}^{2}}{2g} を得る。'
      ]
    },
    lesson: {
      basics: [
        { sym: '最高点の条件', text: '小物体が台の上で一番高くなる瞬間、台から見た相対速度が 0 ＝ 地上から見た水平速度が等しい（v = V = V_{c}）。' },
        { sym: '[[動く台]]のエネルギー', text: '台が動いて運動エネルギーを持ち去るため、固定台（\\frac{v_{0}^{2}}{2g}）より必ず低い \\frac{M}{m+M} 倍しか登れない。' }
      ],
      essence: '水平方向に外力が働かない限り、2体全体の重心 G は最初から最後まで一定速度 V_{c} で進み続けます。だから最高点でも系全体の運動エネルギーが 0 になることはなく、「重心運動のエネルギー \\frac{1}{2}(m+M)V_{c}²」を除いた相対運動エネルギーだけが位置エネルギー mgh に変換されます。',
      proof: {
        title: '図解証明：最高点の同速度条件とエネルギー分配',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="112" x2="300" y2="112" stroke="#5A6370" stroke-width="1.8"/><g data-hl="vc"><path d="M 100 112 Q 170 112 214 34 L 214 112 Z" fill="rgba(11,122,158,0.16)" stroke="#0B7A9E" stroke-width="1.8"/><circle cx="198" cy="54" r="7" fill="#D64527"/><line x1="206" y1="54" x2="246" y2="54" stroke="#D64527" stroke-width="2"/><line x1="216" y1="90" x2="256" y2="90" stroke="#0B7A9E" stroke-width="2"/><text x="250" y="58" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">V_c</text><text x="260" y="94" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">V_c</text></g><g data-hl="h"><line x1="198" y1="54" x2="198" y2="112" stroke="#B87B18" stroke-width="1.6" stroke-dasharray="3 2"/><text x="160" y="86" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">h_max</text></g></svg>',
        steps: [
            { label: '1. 最高点で水平速度が一致', hl: 'vc', math: 'mv_{0} = (m+M)V_{c} \\Rightarrow V_{c} = \\frac{m}{m+M}v_{0}', note: '小物体が台に対して最高点へ達した瞬間は相対速度 0（2 体が同じ水平速度 V_{c}）。水平運動量保存から V_{c} が即決する。' },
            { label: '2. 2 体のエネルギー保存則を立式', hl: 'h', math: '\\frac{1}{2}mv_{0}^{2} = \\frac{1}{2}(m+M)V_{c}^{2} + mgh_{max}', note: '摩擦がないため、最初の運動エネルギーが「最高点での 2 体の並進エネルギー」と「位置エネルギー mgh」へ分配される。' },
            { label: '3. V_{c} を代入して最高点 h_{max} を導出', hl: ['vc', 'h'], math: 'h_{max} = \\frac{M}{m+M}\\cdot\\frac{v_{0}^{2}}{2g}', note: 'ステップ 1 の V_{c} を代入して整理すると係数 M/(m+M) が前に出る。M → ∞（固定台）で馴染みの v_{0}^{2}/(2g) に一致する。' }
          ]
      },
      pitfalls: [
        { ng: '× 最高点で小物体の速度を 0 と置いて \\frac{1}{2}mv_{0}^{2} = mgh にしてしまう', ok: '○ 台が動くため最高点でも小物体は速度 V_{c} ≠ 0 を持つ。固定台と動く台を厳密に区別する。' },
        { ng: '× 鉛直方向にも運動量保存則を立ててしまう', ok: '○ 鉛直方向には重力と床からの垂直抗力という外力が働くため、運動量が保存するのは水平方向のみ。' }
      ],
      apply: [
        { title: '軽い台 M = 1kg で最高点が半分になる確認', desc: 'M = m = 1kg にすると重心運動にエネルギーの半分が使われ、h_max が固定台の 1/2 になる。', action: 'M = 1kg で最高点を比較', params: { M: 1.0, v0: 5.0, prog: 0.5 } },
        { title: '滑り降りて分離した後の弾性衝突と同じ速度', desc: 'prog = 1.0 にすると、エネルギー損失がないため1次元弾性衝突と全く同じ分離速度になる。', action: '分離後 prog = 1.0 を確認', params: { M: 3.0, v0: 5.0, prog: 1.0 } }
      ]
    }
  });

  R.registerDoc('two_body_spring', {
    guide: {
      pattern: 'ばねで結ばれた 2 物体 m_{1}, m_{2} の運動を、重心運動と[[換算質量]] μ による相対単振動へ分解して周期 T と振幅比を求めよ。',
      triggers: [
        { label: '質量比 1:2 (m1=1, m2=2)', params: { m1: 1.0, m2: 2.0, t: 1.4 } },
        { label: '等質量 2:2 (対称振動)', params: { m1: 2.0, m2: 2.0, t: 1.4 } },
        { label: '重い壁に近似 (m2=4.0)', params: { m1: 0.5, m2: 4.0, t: 1.4 } }
      ],
      steps: [
        '外力が 0 なので重心 G は等速直線運動（初速度 0 なら不動）を続ける。',
        '2物体の運動方程式 m_{1}a_{1} = kx, m_{2}a_{2} = −kx から相対加速度を作ると、[[換算質量]] μ = \\frac{m_{1}m_{2}}{m_{1}+m_{2}} の単振動になる。',
        '周期は T = 2π\\sqrt{\\frac{μ}{k}}、重心から見た各球の振幅比は質量の逆比 A_{1} : A_{2} = m_{2} : m_{1} になる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[換算質量]] μ', text: 'μ = \\frac{m_{1}m_{2}}{m_{1}+m_{2}}（または \\frac{1}{μ} = \\frac{1}{m_{1}} + \\frac{1}{m_{2}}）。軽い方の質量より必ず小さくなる。' },
        { sym: '振幅比 A₁:A₂', text: '重心の位置が変わらないため m_{1}x_{1} + m_{2}x_{2} = 0 が常に成り立ち、軽い球ほど大きく振れる。' }
      ],
      essence: '2物体がばねで引き合う運動は一見複雑ですが、「重心 G の位置」と「2球の相対距離 r = x₂ − x₁」に分けると完全に独立します。重心 G を不動の壁とみなせば、ばねを m₂ : m₁ に内分した2本の短いばねをそれぞれの球が揺らしているのと同じです。',
      proof: {
        title: '図解証明：相対運動方程式と換算質量 μ',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="176" y1="18" x2="176" y2="122" stroke="#B87B18" stroke-width="1.6" stroke-dasharray="4 3"/><text x="176" y="13" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">重心 G</text><g data-hl="sp"><path d="M 80 68 L 96 58 L 112 78 L 128 58 L 144 78 L 160 58 L 176 78 L 192 58 L 208 78 L 224 68" fill="none" stroke="#5A6370" stroke-width="1.8"/></g><g data-hl="amp"><circle cx="80" cy="68" r="13" fill="rgba(214,69,39,0.22)" stroke="#D64527" stroke-width="2"/><text x="80" y="72" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">m₁</text><circle cx="224" cy="68" r="18" fill="rgba(11,122,158,0.22)" stroke="#0B7A9E" stroke-width="2"/><text x="224" y="72" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">m₂</text><text x="128" y="106" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">A₁ ∝ m₂</text><text x="200" y="106" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">A₂ ∝ m₁</text></g></svg>',
        steps: [
            { label: '1. 2 球それぞれの運動方程式を立てる', hl: 'sp', math: 'm_{1}a_{1} = +kx, \\quad m_{2}a_{2} = -kx', note: 'ばねの伸びを x = x_{2} − x_{1} − l_{0} とおくと、弾性力は作用・反作用で大きさ等しく逆向きに働く。' },
            { label: '2. 質量で割って引き算し換算質量 μ を導出', hl: 'sp', math: 'a_{2}-a_{1} = -k\\left(\\frac{1}{m_{1}}+\\frac{1}{m_{2}}\\right)x = -\\frac{k}{μ}x', note: '2 式をそれぞれ m_{1}, m_{2} で割ってから引き算すると、相対変位 x の単振動方程式に縮約され換算質量 μ = m_{1}m_{2}/(m_{1}+m_{2}) が現れる。' },
            { label: '3. 周期 T と重心からの振幅比を確定', hl: 'amp', math: 'T = 2π\\sqrt{\\frac{μ}{k}}, \\quad \\frac{A_{1}}{A_{2}} = \\frac{m_{2}}{m_{1}}', note: '単振動の公式へ μ を当てはめて周期 T を得る。外力 0 で重心位置不変のため、振幅は質量の逆比 m_{2} : m_{1} になる。' }
          ]
      },
      pitfalls: [
        { ng: '× 2物体の周期を T = 2π\\sqrt{(m₁+m₂)/k} と足し算で誤記してしまう', ok: '○ 和ではなく調和平均の半分 μ = \\frac{m₁m₂}{m₁+m₂}。等質量 m, m なら μ = \\frac{m}{2} となり周期は 1/√2 倍に短くなる。' },
        { ng: '× ばねが最も縮んだ瞬間に両球が静止していると誤認する（重心が動いている場合）', ok: '○ ばねの最長・最短時は「相対速度が 0」つまり「2球が重心速度 V_G で等速」になる瞬間。' }
      ],
      apply: [
        { title: '等質量 m₁ = m₂ = 2kg の完全対称振動', desc: '同じ質量にすると重心 G が中央に固定され、2球が同じ振幅・逆位相で揺れる。', action: '等質量 2:2 で対称確認', params: { m1: 2.0, m2: 2.0, t: 1.4 } },
        { title: '片方を極端に重くして「壁＋ばね」へ近似', desc: 'm1 = 0.5, m2 = 4.0 にすると重い球2はほぼ動かず、換算質量 μ ≈ m1 に近づく。', action: '壁近似 m2 = 4kg を確認', params: { m1: 0.5, m2: 4.0, t: 1.4 } }
      ]
    }
  });


R.registerDoc('vert_circle', {
    guide: {
      pattern: '長さ l の糸につけた小球に最下点で初速 v_{0} を与えて鉛直面内で円運動させるとき、[[最高点通過条件]]と糸がたるむ瞬間（T = 0）の角度を求めよ。',
      triggers: [
        { label: '途中で糸がたるむ (v₀=6.0)', params: { v0: 6.0, l: 1.0, th: 120 } },
        { label: '1周通過 (v₀=7.2 ≥ √5gl)', params: { v0: 7.2, l: 1.0, th: 180 } },
        { label: '下半円往復 (v₀=4.0)', params: { v0: 4.0, l: 1.0, th: 75 } }
      ],
      steps: [
        '常に「① エネルギー保存則」と「② 中心方向の円運動方程式 m\\frac{v^{2}}{l} = T + mg\\cosθ」の 2 本立てで連立する。',
        '糸やレールの最高点通過条件は「最高点で T ≥ 0（速さ v ≥ \\sqrt{gl}）」であり、最下点初速では v_{0} ≥ \\sqrt{5gl} となる。',
        '\\sqrt{2gl} < v_{0} < \\sqrt{5gl} では上半円で T = 0 となった瞬間に糸がたるみ、その点の接線速度で斜方投射（放物運動）へ移行する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[最高点通過条件]]', text: '糸や内側レールで最高点を通過するには張力・垂直抗力 T ≥ 0 すなわち v_{top} ≥ \\sqrt{gl} が必要。' },
        { sym: 'v_{0} ≥ \\sqrt{5gl}', text: '最高点通過に必要な最下点初速。高さ 2l 分の 4gl と最高点の運動エネルギー gl の合計が 5gl。' },
        { sym: 'T = 0', text: '糸がたるむ（または面から離れる）臨界条件。速さ v = 0 ではない点に最大の注意が必要。' }
      ],
      essence: '鉛直円運動で最も多い誤解は「最高点で速さ v = 0 になれば到達できる」という思い込みです。糸は押す力が出せないため、重力 mg だけで向心力を賄う限界速度 v = √(gl) を下回ると、最高点に届く前に円軌道の内側へ落ち込んでしまいます。だから軽くて剛性のある棒なら √(4gl) で足りますが、糸では √(5gl) が必要になります。',
      proof: {
        title: '図解証明：エネルギー保存と中心方向運動方程式の連立',
        svg: '<svg viewBox="0 0 320 140" class="proof-svg"><circle cx="150" cy="70" r="52" fill="none" stroke="#888" stroke-dasharray="4 3" stroke-width="1.4"/><circle cx="150" cy="70" r="3" fill="#222"/><line x1="150" y1="70" x2="188" y2="34" stroke="#222" stroke-width="1.6"/><circle cx="188" cy="34" r="5.5" fill="#B87B18" data-hl="ball"/><line x1="188" y1="34" x2="164" y2="57" stroke="#0B7A9E" stroke-width="2.4" data-hl="cent"/><line x1="188" y1="34" x2="188" y2="66" stroke="#D64527" stroke-width="2.2" data-hl="grav"/><path d="M 188 34 Q 160 10 120 42" fill="none" stroke="#D64527" stroke-dasharray="4 3" stroke-width="2" data-hl="para"/><text x="196" y="34" font-size="10" fill="#B87B18">T=0 離脱点</text><text x="193" y="64" font-size="10" fill="#D64527">mg</text><text x="148" y="54" font-size="10" fill="#0B7A9E">T</text><text x="72" y="28" font-size="10" fill="#D64527">放物軌道</text></svg>',
        steps: [
          { label: '1. エネルギー保存', hl: 'ball', math: '\\frac{1}{2}mv^{2} + mgl(1−\\cosθ) = \\frac{1}{2}mv_{0}^{2}', note: '角度 θ における速さ v² を最下点初速 v₀ で表す。' },
          { label: '2. 中心方向の運動方程式', hl: 'cent', math: 'm\\frac{v^{2}}{l} = T + mg\\cosθ', note: '糸の張力 T と重力の中心成分を足したものが向心力。' },
          { label: '3. T=0 で離脱・放物へ', hl: 'para', math: 'T = 0 \\Rightarrow \\cosθ^{*} = \\frac{2gl − v_{0}^{2}}{3gl}', note: '張力が 0 になった瞬間に円運動を終了し放物運動へ移る。' }
        ]
      },
      pitfalls: [
        { ng: '× 糸の最高点通過条件を「最高点で v ≥ 0（つまり v₀ ≥ √(4gl)）」と解いてしまう', ok: '○ v₀ ≥ √(4gl) は「軽い剛体棒」や「両側ガイドレール」の条件。糸や片側レールは必ず T ≥ 0 → v₀ ≥ √(5gl) を使う。' },
        { ng: '× 糸がたるむ瞬間の速さを v = 0 だと勘違いして最高到達高さを誤る', ok: '○ 上半円で糸がたるむ瞬間も接線方向に速さ v = √(−gl cosθ*) > 0 をもっており、そのまま斜方投射でさらに少し上昇する。' }
      ],
      apply: [
        { title: '1周通過の境界 v₀ = √(5gl) を確認', desc: 'l = 1.0 m では √(5gl) = 7.00 m/s。v₀ = 7.2 m/s に上げると最高点でも張力 T > 0 を保って通過する。', action: '1周通過 (v₀=7.2) へ', params: { v0: 7.2, l: 1.0, th: 180 } },
        { title: '下半円だけの往復振り子モード', desc: 'v₀ = 4.0 m/s ≤ √(2gl) = 4.43 m/s に下げると水平面より下で v = 0 になり、糸は一度もたるまない。', action: '下半円往復 (v₀=4.0) へ', params: { v0: 4.0, l: 1.0, th: 75 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・力学',
        q: '長さ l の糸につけた小球が最下点から出発して鉛直面内を 1 周するための最下点初速 v₀ の最小値は？',
        choices: ['√(2gl)', '√(3gl)', '√(4gl)', '√(5gl)'],
        ans: 3,
        exp: '最高点で張力 T ≥ 0 より v_top² ≥ gl。エネルギー保存 v₀² = v_top² + 4gl より v₀ ≥ √(5gl)。',
        payload: { moduleId: 'vert_circle', params: { v0: 7.2, l: 1.0, th: 180 } }
      }
    ]
  });

  /* 12. 3種の単振動（水平・鉛直・単振り子）周期比較 */
  R.registerDoc('shm_three_types', {
    guide: {
      pattern: '3種の[[単振動]]（水平ばね・鉛直ばね・単振り子）の周期は、万能公式 T = 2π\\sqrt{\\frac{m}{K}} から「何が消えるか」を一発比較せよ。',
      triggers: [
        { label: '月面実験 (g=1.6：単振り子だけ遅くなる)', params: { m: 1.0, k: 16, l: 1.0, g: 1.6, t: 0.4 } },
        { label: '質量 4 倍実験 (ばねだけ周期 2 倍)', params: { m: 4.0, k: 16, l: 1.0, g: 9.8, t: 0.4 } },
        { label: '標準比較 (地球上)', params: { m: 1.0, k: 16, l: 1.0, g: 9.8, t: 0.4 } }
      ],
      steps: [
        'つり合い位置を原点にとり、運動方程式 ma = -Kx から[[復元力]]定数 K を読み取る。',
        '水平ばね・鉛直ばねはともに K = k なので T = 2π\\sqrt{\\frac{m}{k}}（重力 g に無関係）。',
        '単振り子は微小角で K = \\frac{mg}{l} より m が約分され T = 2π\\sqrt{\\frac{l}{g}}（質量 m に無関係）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[単振動]]の万能周期', text: '復元力 F = −Kx のとき周期は常に T = 2π√(m/K)。振幅 A には依存しない（等時性）。' },
        { sym: '水平・鉛直ばね', text: '重力でつり合い中心がずれても復元力は F = −kx のまま。T = 2π√(m/k) は g に無関係。' },
        { sym: '単振り子', text: '復元力 −mg sinθ ≈ −(mg/l)x より質量 m が約分され、T = 2π√(l/g) は m に無関係。' }
      ],
      essence: '鉛直ばねではつり合い条件 mg = kx_0 により、つり合い位置からの変位 x で運動方程式を立てると mg - k(x_0+x) = -kx となって重力が完全に消滅します。一方、単振り子では慣性質量 m と重力質量 m が両辺で約分されるため質量によらず同じリズムで振れます。',
      proof: {
        title: '図解証明：重力が消える鉛直ばね vs 質量が消える単振り子',
        svg: '<svg viewBox="0 0 320 115" class="proof-svg"><rect x="16" y="18" width="134" height="78" rx="6" fill="#D6452712" stroke="#D64527" data-hl="spr"/><text x="26" y="42" font-size="11" fill="#D64527" font-weight="700">水平・鉛直ばね</text><text x="26" y="64" font-size="11" fill="#181A1F">ma = −kx (g消滅)</text><text x="26" y="84" font-size="10" fill="#666">T = 2π√(m/k)</text><rect x="168" y="18" width="136" height="78" rx="6" fill="#B87B1812" stroke="#B87B18" data-hl="pen"/><text x="178" y="42" font-size="11" fill="#B87B18" font-weight="700">単振り子</text><text x="178" y="64" font-size="11" fill="#181A1F">ma = −(mg/l)x</text><text x="178" y="84" font-size="10" fill="#666">m約分 → T = 2π√(l/g)</text></svg>',
        steps: [
            { label: '1. 水平ばねは復元力がそのまま −kx', hl: 'spr', math: 'ma = -kx \\Rightarrow ω = \\sqrt{\\frac{k}{m}}, \\quad T = 2π\\sqrt{\\frac{m}{k}}', note: '自然長を原点にとると運動方程式がそのまま a = −ω^{2}x の標準形になり、周期 T = 2π/ω が即座に決まる。' },
            { label: '2. 鉛直ばねはつり合い位置で重力が相殺', hl: 'spr', math: 'mg - k(x_{0} + x) = -kx \\quad (mg = kx_{0})', note: 'つり合い位置の伸び x_{0} では mg = kx_{0} が成立するため、そこを原点に測り直すと重力が完全に消え、水平ばねと同一周期になる。' },
            { label: '3. 単振り子は質量 m が両辺で約分される', hl: 'pen', math: 'ma = -mg\\frac{x}{l} \\Rightarrow a = -\\frac{g}{l}x \\Rightarrow T = 2π\\sqrt{\\frac{l}{g}}', note: '微小角近似 sin θ ≈ x/l を入れて両辺の m を約分すると ω^{2} = g/l。質量 m によらず長さと重力だけで周期が決まる。' }
          ]
      },
      pitfalls: [
        { ng: '× 鉛直ばねを月面（g が 1/6）へ持って行くと周期も遅くなると思う', ok: '○ ばねの自然長からの伸び x₀ = mg/k が 1/6 になるだけで、周期 T = 2π√(m/k) は完全に不変。' },
        { ng: '× 単振り子のおもりを 4 倍の質量にすると周期が 2 倍になると思う', ok: '○ T = 2π√(l/g) に質量 m は含まれないため不変。' }
      ],
      apply: [
        { title: '月面 (g=1.6) で 3 種を同時比較', desc: '水平・鉛直ばねの周期バーは動かず、単振り子の周期バーだけが大きく伸びる。', action: '月面重力で実験', params: { m: 1.0, k: 16, l: 1.0, g: 1.6, t: 0.4 } },
        { title: '質量 m を 4 倍にして比較', desc: 'ばね 2 種は周期が 2 倍になり、単振り子の周期バーだけはピクリとも動かない。', action: '質量 4 倍で実験', params: { m: 4.0, k: 16, l: 1.0, g: 9.8, t: 0.4 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・力学',
        q: '地球上で周期 2.0 s の「鉛直ばね振り子」と「単振り子」を月面（重力加速度が 1/6）へ持って行ったとき、それぞれの周期はどうなるか？',
        choices: ['両方とも √6 倍になる', '鉛直ばねは 2.0 s のまま、単振り子だけ √6 倍になる', '単振り子は 2.0 s のまま、鉛直ばねだけ √6 倍になる', '両方とも 2.0 s のまま'],
        ans: 1,
        exp: '鉛直ばねの周期 T = 2π√(m/k) は g に無関係。単振り子の周期 T = 2π√(l/g) だけが √6 倍になる。',
        payload: { moduleId: 'shm_three_types', params: { m: 1.0, k: 16, l: 1.0, g: 1.6, t: 0.4 } }
      },
      {
        cat: '高物・力学',
        q: '3種の単振動（水平ばね・鉛直ばね・単振り子）のおもりの質量 m だけを 4 倍にしたとき、周期が 2 倍になるのはどれか？',
        choices: ['3種すべて', '水平ばねと鉛直ばねのみ（単振り子は不変）', '単振り子のみ', '水平ばねのみ'],
        ans: 1,
        exp: 'ばね系は √m に比例して 2 倍になるが、単振り子 T = 2π√(l/g) は質量 m に依存しない。',
        payload: { moduleId: 'shm_three_types', params: { m: 4.0, k: 16, l: 1.0, g: 9.8, t: 0.4 } }
      }
    ]
  });

})(window);
