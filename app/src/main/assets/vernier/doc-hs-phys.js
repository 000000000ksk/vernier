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
