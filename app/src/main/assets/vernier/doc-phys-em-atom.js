(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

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

  R.registerTags('lorentz_mag', ['ローレンツ力', '磁場中の円運動', 'らせん運動', '周期一定']);
  R.registerTags('rlc_ac', ['共振', 'インピーダンス', '位相のずれ', '交流回路']);

  R.registerQuiz('lorentz_mag', [
    {
      cat: '高物・電磁',
      q: '一様磁場 B 中を円運動する荷電粒子 (m, q) の周期 T = \frac{2πm}{qB} について正しいものは？',
      choices: ['速さ v に比例する', '速さ v に反比例する', '速さ v に依らず一定', '磁場 B に比例する'],
      ans: 2,
      exp: '速さ v が2倍になると半径 r = \frac{mv}{qB} も2倍になるため、1周の周期 T は速さに依らず一定。',
      payload: { moduleId: 'lorentz_mag', params: { v: 1.8, B: 1, vz: 0.6 } }
    }
  ]);
  R.registerQuiz('rlc_ac', [
    {
      cat: '高物・電磁',
      q: 'RLC直列交流回路で電流が最大となる[[共振周波数]] f_{0} の公式は？',
      choices: ['\frac{1}{2π\sqrt{LC}}', '2π\sqrt{LC}', '\frac{R}{2πL}', '\frac{1}{RC}'],
      ans: 0,
      exp: 'X_{L} = ωL と X_{C} = \frac{1}{ωC} が等しくなる ω = \frac{1}{\sqrt{LC}} より f_{0} = \frac{1}{2π\sqrt{LC}}。',
      payload: { moduleId: 'rlc_ac', params: { f: 50, R: 15, f0: 50 } }
    }
  ]);



  R.registerDoc('coulomb_field', {
    tags: ['等電位面', '電場', '電気力線', 'クーロンの法則'],
    guide: {
      pattern: '電場 E はベクトル合成、電位 V はスカラー和（符号付き足し算）で求める。',
      triggers: [
        { label: '電気双極子 (+q, −q)', params: { q1: 1.0, q2: -1.0, d: 2.4 } },
        { label: '同符号 (+q, +q)', params: { q1: 1.0, q2: 1.0, d: 2.4 } }
      ],
      steps: [
        '電位 V = k\\frac{q_{1}}{r_{1}} + k\\frac{q_{2}}{r_{2}} を向きを気にせずスカラー加算する。',
        '電気力線（電場）は[[等電位面]]に常に垂直で、高電位から低電位へ向かう。',
        '3D モードで電位地形の「山（＋）」「谷（−）」と鞍点（E = 0）を視覚化する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '電場と電位の関係', text: 'E = −\\frac{dV}{dx}。電位地形の「急な下り坂」ほど電場が強い。' },
        { sym: '直交性', text: '電気力線と等電位面は必ず 90° で交わる。' }
      ],
      essence: '空間に電荷が置かれると周囲に電位 V の「地形（山と谷）」が作られ、正電荷が受ける電場 E はその地形を下る最急降下方向（E = −dV/dx）を向きます。だから等高線にあたる等電位面と、水の流れる道筋にあたる電気力線は必ず直交します。',
      proof: {
        title: '図解証明：電位の重ね合わせと勾配 E = −dV/dx',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><g data-hl="q1"><circle cx="96" cy="70" r="14" fill="rgba(214,69,39,0.22)" stroke="#D64527" stroke-width="2"/><text x="96" y="75" text-anchor="middle" font-family="monospace" font-size="13" fill="#D64527" font-weight="700">+</text><circle cx="96" cy="70" r="28" fill="none" stroke="#D64527" stroke-width="1" stroke-dasharray="3 2"/><circle cx="96" cy="70" r="44" fill="none" stroke="#D64527" stroke-width="0.9" stroke-dasharray="3 3"/><circle cx="224" cy="70" r="14" fill="rgba(11,122,158,0.22)" stroke="#0B7A9E" stroke-width="2"/><text x="224" y="75" text-anchor="middle" font-family="monospace" font-size="13" fill="#0B7A9E" font-weight="700">−</text><circle cx="224" cy="70" r="28" fill="none" stroke="#0B7A9E" stroke-width="1" stroke-dasharray="3 2"/><text x="96" y="130" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#D64527">V &gt; 0（山）</text><text x="224" y="130" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#0B7A9E">V &lt; 0（谷）</text></g><g data-hl="e"><line x1="112" y1="70" x2="206" y2="70" stroke="#B87B18" stroke-width="2"/><polygon points="164,70 156,66 156,74" fill="#B87B18"/><path d="M 106 58 Q 160 22 214 58" fill="none" stroke="#B87B18" stroke-width="1.6"/><path d="M 106 82 Q 160 118 214 82" fill="none" stroke="#B87B18" stroke-width="1.6"/><text x="160" y="24" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">電気力線 E = −dV/dx（等電位面と直交）</text></g></svg>',
        steps: [
          { label: '1. スカラー和で電位 V', hl: 'q1', math: 'V = \\sum k\\frac{q_{i}}{r_{i}}', note: '電位はスカラー量なので正負を含めて単純に足し算できる。' },
          { label: '2. 電位勾配から電場 E', hl: 'e', math: 'E = -\\frac{dV}{dx}', note: '電位が極値・鞍点になる場所で電場は 0 になる。' }
        ]
      },
      pitfalls: [
        { ng: '× 電位 V = 0 の点では電場 E も必ず 0 になると思い込む', ok: '○ 双極子の中点は V = 0 だが電位の傾きは急なので E ≠ 0。逆に同符号電荷の中点は V ≠ 0 だが傾き 0 で E = 0。' },
        { ng: '× 電位 V の合成をベクトル合成（方向つき）で計算してしまう', ok: '○ 電位 V はスカラーなので正負の符号を含めてそのまま足し算する。ベクトル合成するのは電場 E。' }
      ],
      apply: [
        { title: '3D 電位地形で双極子の坂道を見る', desc: '3D ボタンを押し、正電荷の山から負電荷の谷へ急斜面が続く様子を確認する。', action: '3D 電位地形で観察する', params: { q1: 1.2, q2: -1.2, d: 2.4 } },
        { title: '同符号電荷（+q, +q）の中点に現れる鞍点 E = 0', desc: 'q2 = +1.0 にすると中点で電場が打ち消し合って 0 になるが、電位 V は正の山の鞍部として残る。', action: '同符号 +q, +q で鞍点確認', params: { q2: 1.0, d: 2.4, q1: 1.0 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・電磁',
        q: '電気力線と[[等電位面]]の幾何学的な交わり方として常に成り立つものは？',
        choices: ['常に平行である', '常に直交（90°）する', '常に 45° で交わる', '電荷の符号で変わる'],
        ans: 1,
        exp: '電位は等電位面上では変化しないため、電位勾配の向きである電気力線は必ず直交する。',
        payload: { moduleId: 'coulomb_field', params: { q1: 1.0, q2: -1.0, d: 2.4 } }
      }
    ]
  });

  R.registerDoc('capacitor_dc', {
    tags: ['静電容量', '時定数', 'コンデンサー', 'RC回路'],
    guide: {
      pattern: '電池接続なら V 一定・切断なら Q 一定で切り分け、RC 過渡応答は時定数 τ = RC で評価する。',
      triggers: [
        { label: '標準 τ=12ms', params: { R: 4.0, C: 3.0, t: 12 } },
        { label: '長時定数 τ=24ms', params: { R: 6.0, C: 4.0, t: 24 } }
      ],
      steps: [
        'まずスイッチ状態を確認し、[[静電容量]] C = ε\\frac{S}{d} と Q = CV を整理する。',
        'RC 充電回路では [[時定数]] τ = RC が時間の尺度になる。',
        't = τ で電圧は E(1 − e^{−1}) ≈ 0.632E まで上昇し、電流は 0.368I_{0} まで減衰する。'
      ]
    },
    lesson: {
      basics: [
        { sym: '時定数 τ = RC', text: '抵抗と容量の積がそのまま秒（s）の次元をもつ特徴時間。' },
        { sym: '静電エネルギー', text: 'U = \\frac{1}{2}CV^{2} = \\frac{Q^{2}}{2C}。' }
      ],
      essence: 'RC 回路ではコンデンサーに電荷が溜まるほど逆電圧 V_C が増え、抵抗に流れる充電電流が指数関数的に減衰していきます。その減衰スピードを支配するのが時定数 τ = RC であり、t = τ で最終電圧の約 63.2% に達し、t = 5τ でほぼ充電が完了します。',
      proof: {
        title: '図解証明：RC 充電曲線と時定数 τ = RC',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="116" x2="292" y2="116" stroke="#808B99" stroke-width="1.2"/><line x1="36" y1="16" x2="36" y2="116" stroke="#808B99" stroke-width="1.2"/><line x1="36" y1="28" x2="286" y2="28" stroke="#5A6370" stroke-width="1.2" stroke-dasharray="4 3"/><text x="24" y="32" font-family="monospace" font-size="10" fill="#5A6370">E</text><text x="284" y="130" font-family="monospace" font-size="10" fill="#5A6370">t</text><g data-hl="vc"><path d="M 36 116 C 64 56 122 32 284 29" fill="none" stroke="#D64527" stroke-width="2.4"/><text x="192" y="22" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">V_C(t) = E(1 − e^(−t/τ))</text></g><g data-hl="tau"><line x1="94" y1="116" x2="94" y2="60" stroke="#0B7A9E" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="36" y1="60" x2="94" y2="60" stroke="#0B7A9E" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="94" cy="60" r="4.5" fill="#0B7A9E"/><text x="94" y="131" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">τ = RC</text><text x="104" y="64" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">0.632 E</text></g></svg>',
        steps: [
          { label: '1. 指数関数的な充電曲線', hl: 'vc', math: 'V_{C}(t) = E(1 - e^{-t/τ})', note: '充電開始直後ほど電流が大きく急激に電圧が上がる。' },
          { label: '2. t = τ で 63.2% 到達', hl: 'tau', math: 'τ = RC \\Rightarrow V_{C}(τ) ≈ 0.632E', note: '5τ 経つと約 99.3% 充電され事実上定常状態になる。' }
        ]
      },
      pitfalls: [
        { ng: '× スイッチを閉じた直後（t = 0）のコンデンサーを「電流が流れない断線」と誤認する', ok: '○ 電荷 0 の直後は V_C = 0 なので導線と同じ（最大電流 I₀ = E/R）。十分時間が経った t → ∞ で断線になる。' },
        { ng: '× 充電完了時に電池がした仕事 CE² がすべてコンデンサーに蓄えられると考える', ok: '○ コンデンサーに蓄えられるのは半分の \\frac{1}{2}CE² だけ。残り半分は必ず抵抗でジュール熱になる。' }
      ],
      apply: [
        { title: '容量を2倍にすると充電に2倍の時間がかかる', desc: 'C = 6μF に上げて時定数 τ が 24ms へ伸びることを確認する。', action: '容量 C = 6μF で τ を比較', params: { R: 4.0, C: 6.0, t: 24 } },
        { title: 't = 5τ での充電完了（99.3%）を確認', desc: 'R = 2kΩ, C = 2μF（τ = 4ms）で t = 20ms にすると充電率が 99.3% に達し電流がほぼ 0 になる。', action: 't = 5τ の定常状態を確認', params: { R: 2, C: 2, t: 20 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・電磁',
        q: '抵抗 R と[[静電容量]] C を直列接続した充電回路の[[時定数]] τ を表す式は？',
        choices: ['R / C', 'C / R', 'RC', '1 / (RC)'],
        ans: 2,
        exp: '電圧・電流が 1/e だけ変化する特徴時間は τ = RC。',
        payload: { moduleId: 'capacitor_dc', params: { R: 4.0, C: 3.0, t: 12 } }
      }
    ]
  });

  R.registerDoc('faraday_emi', {
    tags: ['電磁誘導', 'レンツの法則', '導体棒レール', '終端速度'],
    guide: {
      pattern: '導体棒の運動は「V = vBl → I = V/R → 電磁力 F = IBl → 運動方程式」の4段サイクルで解く。',
      triggers: [
        { label: '加速中 v=1.0', params: { B: 1.2, v: 1.0, R: 1.5 } },
        { label: '終端速度到達', params: { B: 1.2, v: 4.2, R: 1.5 } }
      ],
      steps: [
        '棒が磁場を横切る速さ v から誘導起電力 V = vBl を立てる。',
        'オームの法則で電流 I = \\frac{vBl}{R} を求める。',
        '[[電磁誘導]]の制動力 F_{mag} = IBl = \\frac{B^{2}l^{2}}{R}v と外力がつり合う点が終端速度。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'レンツの法則', text: '誘導電流は必ず「磁束の変化を妨げる向き」（棒の運動を止める向き）に流れる。' },
        { sym: '終端速度', text: 'F_{ext} = \\frac{B^{2}l^{2}}{R}v_{t} より v_{t} = \\frac{F_{ext}R}{B^{2}l^{2}}。' }
      ],
      essence: '磁場中を導体棒が動くと、回路を貫く磁束の変化を妨げる向きに誘導起電力 V = vBl が発生し、流れた誘導電流が磁場から運動を止める向きのローレンツ力（磁気ブレーキ）を受けます。この制動力は速さ v に比例するため、外力とつり合った瞬間に一定の終端速度へ落ち着きます。',
      proof: {
        title: '図解証明：誘導電流・磁気ブレーキ・終端速度',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="34" x2="284" y2="34" stroke="#5A6370" stroke-width="2"/><line x1="36" y1="106" x2="284" y2="106" stroke="#5A6370" stroke-width="2"/><rect x="28" y="54" width="16" height="32" fill="#F4F2EC" stroke="#1B1F24" stroke-width="1.6"/><line x1="36" y1="34" x2="36" y2="54" stroke="#5A6370" stroke-width="1.8"/><line x1="36" y1="86" x2="36" y2="106" stroke="#5A6370" stroke-width="1.8"/><text x="36" y="74" text-anchor="middle" font-family="monospace" font-size="10" fill="#1B1F24" font-weight="700">R</text><text x="86" y="56" font-family="monospace" font-size="11" fill="#808B99">⊗ B</text><text x="234" y="56" font-family="monospace" font-size="11" fill="#808B99">⊗ B</text><g data-hl="rod"><line x1="168" y1="26" x2="168" y2="114" stroke="#1B1F24" stroke-width="4.5"/><line x1="168" y1="90" x2="168" y2="54" stroke="#B87B18" stroke-width="2"/><polygon points="168,48 164,56 172,56" fill="#B87B18"/><text x="176" y="50" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">I = vBl/R</text></g><g data-hl="fm"><line x1="164" y1="70" x2="108" y2="70" stroke="#0B7A9E" stroke-width="2.4"/><polygon points="104,70 112,66 112,74" fill="#0B7A9E"/><text x="102" y="88" font-family="monospace" font-size="9.5" fill="#0B7A9E" font-weight="700">F_mag = IBl</text></g><g data-hl="f"><line x1="172" y1="70" x2="230" y2="70" stroke="#D64527" stroke-width="2.4"/><polygon points="234,70 226,66 226,74" fill="#D64527"/><text x="192" y="88" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">外力 F_ext</text></g></svg>',
        steps: [
          { label: '1. 誘導起電力と電流 I', hl: 'rod', math: 'V = vBl,\\quad I = \\frac{vBl}{R}', note: '速さに比例した誘導電流が回路に発生する。' },
          { label: '2. 速度比例の磁気ブレーキ', hl: 'fm', math: 'F_{mag} = IBl = \\frac{B^{2}l^{2}}{R}v', note: '速度に比例する磁気ブレーキ（粘性抵抗と同じ形）。' },
          { label: '3. つり合いで終端速度 v_t', hl: 'f', math: 'v_{t} = \\frac{F_{ext}R}{B^{2}l^{2}}', note: '外力と制動力がつり合い等速運動（終端速度）へ移行する。' }
        ]
      },
      pitfalls: [
        { ng: '× 終端速度では電流も 0 になって棒が止まると誤解する', ok: '○ 終端速度では「加速度が 0（等速運動）」になるだけで、一定の誘導電流 I が流れ続け、外力の仕事率がそのまま抵抗の消費電力 RI² に変わる。' },
        { ng: '× 誘導電流の向きをフレミングの左手で直接求めて符号を逆にする', ok: '○ まずレンツの法則（磁束が増えるのを打ち消す向き）か右手（またはローレンツ力 qv×B）で電流 I の向きを決め、左手で制動力 F_mag を確認する。' }
      ],
      apply: [
        { title: '磁場を強めて終端速度を1/4にする', desc: 'B = 2.0T にすると制動力が B² 倍になり終端速度が激減する。', action: '磁場 B = 2.0T で実験する', params: { B: 2.0, v: 1.5, R: 1.5 } },
        { title: '抵抗 R を大きくしてブレーキを弱める', desc: 'R = 3.5Ω に増やすと誘導電流が減り、磁気ブレーキが弱まって終端速度が比例して大きくなる。', action: '高抵抗 R = 3.5Ω で実験', params: { B: 1.2, v: 3, R: 3.5 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・電磁',
        q: '磁束密度 B の一様磁場中を長さ l の導体棒が速さ v で横切るとき、生じる誘導起電力は？',
        choices: ['vBl', '\\frac{vB}{l}', 'v^{2}Bl', '\\frac{Bl}{v}'],
        ans: 0,
        exp: '単位時間に横切る磁束 Φ の変化率 ΔΦ/Δt = Blv より V = vBl。',
        payload: { moduleId: 'faraday_emi', params: { B: 1.2, v: 3.0, R: 1.5 } }
      }
    ]
  });

  R.registerDoc('photoelectric_bohr', {
    tags: ['光電効果', '仕事関数', '限界振動数', '阻止電圧'],
    guide: {
      pattern: 'アインシュタインの光電方程式 K_max = hν − W の傾きはプランク定数 h、切片は仕事関数 −W。',
      triggers: [
        { label: '放出なし ν < ν₀', params: { nu: 4.0, W: 2.3, I: 2.5 } },
        { label: '光電子放出 ν = 9.0', params: { nu: 9.0, W: 2.3, I: 1.5 } }
      ],
      steps: [
        '光の強さではなく、1個あたりの光子エネルギー E = hν を計算する。',
        '金属の[[仕事関数]] W と比べ、E > W（ν > ν_{0}）のときのみ[[光電効果]]が起きる。',
        '最大運動エネルギー K_{max} = hν − W から阻止電圧 V_{0} = K_{max}/e を求める。'
      ]
    },
    lesson: {
      basics: [
        { sym: '傾き普遍性', text: '金属の種類を変えても K_{max}−ν グラフの傾き h は絶対に変わらない。' },
        { sym: '光の強さ I の役割', text: 'I を増やすと電子の最大エネルギーは変わらず「飛び出す電子の数（光電流）」が増える。' }
      ],
      essence: '光は連続的な波ではなく、1粒あたり E = hν のエネルギーを持つ光子として電子に1対1で衝突します。そのため1粒のエネルギー hν が金属の仕事関数 W を超えない限り、どれだけ強い光（光子数 I）を当てても電子は1個も飛び出さず、超えた分だけが最大運動エネルギー K_max = hν − W になります。',
      proof: {
        title: '図解証明：アインシュタインの光電方程式',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="90" x2="294" y2="90" stroke="#808B99" stroke-width="1.2"/><line x1="56" y1="14" x2="56" y2="132" stroke="#808B99" stroke-width="1.2"/><text x="284" y="104" font-family="monospace" font-size="10" fill="#5A6370">ν</text><text x="16" y="24" font-family="monospace" font-size="9.5" fill="#5A6370">K_max</text><g data-hl="w"><line x1="56" y1="126" x2="128" y2="90" stroke="#B87B18" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="128" cy="90" r="4.5" fill="#B87B18"/><circle cx="56" cy="126" r="3.5" fill="#B87B18"/><text x="122" y="106" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">限界振動数 ν₀</text><text x="64" y="129" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">−W</text></g><g data-hl="k"><line x1="128" y1="90" x2="268" y2="20" stroke="#D64527" stroke-width="2.4"/><text x="196" y="34" font-family="monospace" font-size="9.5" fill="#D64527" font-weight="700">傾き = プランク定数 h</text><text x="184" y="64" font-family="monospace" font-size="9.5" fill="#0B7A9E">K_max = hν − W = eV₀</text></g></svg>',
        steps: [
          { label: '1. 仕事関数 W = hν₀', hl: 'w', math: 'W = hν_{0}', note: 'x 切片 ν₀ が限界振動数、y 切片 −W が仕事関数。' },
          { label: '2. 傾き h の直線 K_max', hl: 'k', math: 'K_{max} = hν - W = eV_{0}', note: '直線グラフの傾きからプランク定数 h が直接測れる。' }
        ]
      },
      pitfalls: [
        { ng: '× 光を強く（I を大きく）すれば飛び出す電子の最大運動エネルギー K_max も増えると考える', ok: '○ 光の強さ I が増やすのは光子数＝光電流だけ。電子 1 個の最大エネルギー K_max は振動数 ν のみで決まる。' },
        { ng: '× 金属を変えると K_max−ν グラフの傾き h も変わると誤認する', ok: '○ 金属ごとに変わるのは仕事関数 W（切片）だけで、傾きは普遍定数 h のまま平行移動する。' }
      ],
      apply: [
        { title: '限界振動数以下でいくら強くしても出ない', desc: 'nu = 4.0、I = 2.8 に上げても K_max = 0 のまま動かない。', action: '限界振動数以下で実験', params: { nu: 4.0, W: 2.3, I: 2.8 } },
        { title: '仕事関数が大きい金属へ変えて平行移動を確認', desc: 'W = 4.0eV に上げるとグラフが右へ平行移動し、同じ振動数 ν でも阻止電圧 V₀ が減少する。', action: '高仕事関数 W = 4.0eV で比較', params: { nu: 10.5, W: 4.0, I: 1.5 } }
      ]
    },
    quizzes: [
      {
        cat: '高物・原子',
        q: '[[光電効果]]の K_{max}−ν グラフにおいて、金属の種類を変えても「絶対に変わらないもの」は？',
        choices: ['限界振動数 ν₀', '仕事関数 W', 'グラフの傾き h（プランク定数）', '阻止電圧 V₀'],
        ans: 2,
        exp: 'K_{max} = hν − W の傾きは普遍定数であるプランク定数 h であり、金属の種類に依らない。',
        payload: { moduleId: 'photoelectric_bohr', params: { nu: 7.5, W: 2.3, I: 1.5 } }
      }
    ]
  });


  R.registerDoc('cap_switch', {
    guide: {
      pattern: '充電済みコンデンサー C_{1} をスイッチ切替で未充電の C_{2} へ並列接続したとき、[[孤立導体の電荷保存]]から最終電圧と[[ジュール熱]]の収支を求めよ。',
      triggers: [
        { label: '充電状態 (S1接続)', params: { c1: 2, c2: 4, sw: 0 } },
        { label: '切替後 (C1=2, C2=4)', params: { c1: 2, c2: 4, sw: 1 } },
        { label: '等容量 (C1=C2=3)', params: { c1: 3, c2: 3, sw: 1 } }
      ],
      steps: [
        'スイッチ切替後に電池から切り離された「孤立した極板グループ」を赤枠で囲み、電荷の総和 Q_{1} + Q_{2} = Q_{0} を立てる。',
        '並列接続の最終状態では電位差が共通 V_{f} になるので、Q_{1} = C_{1}V_{f}, Q_{2} = C_{2}V_{f} より V_{f} = \\frac{C_{1}}{C_{1}+C_{2}}V_{0} を求める。',
        '切替前後の静電エネルギー差 Q_{J} = U_{0} − U_{f} = \\frac{C_{2}}{C_{1}+C_{2}}U_{0} が導線の抵抗で発生する[[ジュール熱]]になる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '[[孤立導体の電荷保存]]', text: '他の回路と導線で繋がっていない島（孤立部分）では、電荷の逃げ場がないため切替前後で総電荷が不変。' },
        { sym: '[[ジュール熱]]収支', text: '電池が繋がっていない切替では W_{bat} = 0 なので、減った静電エネルギー U_{0} − U_{f} が 100% 熱になる。' }
      ],
      essence: '電荷は1粒も失われないのに、なぜ静電エネルギーだけは必ず減るのか？それは異なる電位差のコンデンサーを繋いだ瞬間に突入電流が流れ、回路のわずかな抵抗で必ずエネルギーが熱として散逸するからです。抵抗値がどれだけ小さくても、発生するジュール熱の総量は容量比だけで一意に決まります。',
      proof: {
        title: '図解証明：孤立島の電荷保存とエネルギー収支',
        svg: '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><g data-hl="iso"><rect x="62" y="20" width="196" height="44" rx="6" fill="rgba(184,123,24,0.12)" stroke="#B87B18" stroke-width="1.6" stroke-dasharray="4 3"/><text x="160" y="36" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#B87B18" font-weight="700">孤立導体（電荷和 Q₁+Q₂ = Q₀）</text><line x1="96" y1="54" x2="224" y2="54" stroke="#1B1F24" stroke-width="1.8"/><line x1="78" y1="54" x2="114" y2="54" stroke="#D64527" stroke-width="3"/><line x1="206" y1="54" x2="242" y2="54" stroke="#0B7A9E" stroke-width="3"/></g><g data-hl="heat"><line x1="78" y1="70" x2="114" y2="70" stroke="#D64527" stroke-width="3"/><line x1="206" y1="70" x2="242" y2="70" stroke="#0B7A9E" stroke-width="3"/><line x1="96" y1="70" x2="96" y2="96" stroke="#1B1F24" stroke-width="1.8"/><line x1="224" y1="70" x2="224" y2="96" stroke="#1B1F24" stroke-width="1.8"/><line x1="96" y1="96" x2="224" y2="96" stroke="#1B1F24" stroke-width="1.8"/><text x="160" y="122" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">U_f = C₁/(C₁+C₂)·U₀  ⇒  発熱 Q_J = U₀ − U_f</text></g></svg>',
        steps: [
          { label: '1. 孤立島の電荷保存', hl: 'iso', math: 'C_{1}V_{f} + C_{2}V_{f} = C_{1}V_{0} \\Rightarrow V_{f} = \\frac{C_{1}}{C_{1}+C_{2}}V_{0}', note: '上側極板の総電荷が保存することから共通電圧 V_f が一意に決まる。' },
          { label: '2. 減少分がジュール熱', hl: 'heat', math: 'Q_{J} = U_{0} - U_{f} = \\frac{C_{2}}{C_{1}+C_{2}}U_{0} > 0', note: '抵抗 R の値によらず、C₂ の割合だけ必ず熱が発生する。' }
        ]
      },
      pitfalls: [
        { ng: '× スイッチ切替前後で静電エネルギー U が保存すると誤認してしまう', ok: '○ 保存するのは「電荷」であって「エネルギー」ではない。必ず Q_J = U_0 − U_f の熱損失が生じる。' },
        { ng: '× 電池が繋がったままの切替でも W_bat = 0 にしてしまう', ok: '○ 電池を通過した電荷 ΔQ があるときは、電池の仕事 W_bat = ΔQ·E をエネルギー収支式（W_bat = ΔU + Q_J）に必ず加える。' }
      ],
      apply: [
        { title: '等容量 C₁ = C₂ = 3μF でエネルギー半減を確認', desc: '同じ容量へ繋ぐと電圧は 1/2 になり、静電エネルギーのちょうど 50% がジュール熱に変わる。', action: '等容量で50%発熱を確認', params: { c1: 3, c2: 3, sw: 1 } },
        { title: '大容量 C₂ = 6μF への接続で大半が熱へ', desc: 'C1 = 1μF, C2 = 6μF にすると最終電圧が大きく下がり、85.7% のエネルギーが熱として失われる。', action: 'C2 = 6μF で高損失確認', params: { c1: 1, c2: 6, sw: 1 } }
      ]
    }
  });

})(window);
