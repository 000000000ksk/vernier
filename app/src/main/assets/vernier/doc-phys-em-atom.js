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

})(window);
