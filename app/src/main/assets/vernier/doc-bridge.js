(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;

  // ===== 1. sets_logic =====
  R.registerDoc('sets_logic', {
    guide: {
      pattern: '2 つの条件 p, q の真理集合 P, Q の包含関係から、必要条件・十分条件および対偶の真偽を判定せよ。',
      triggers: [
        { label: '十分条件 (P ⊂ Q)', params: { mode: 0, rP: 1.0, shift: 0.3 } },
        { label: '必要条件 (Q ⊂ P)', params: { mode: 1, rP: 1.5, shift: 0.3 } },
        { label: '必要十分 (P = Q)', params: { mode: 2, rP: 1.3, shift: 0 } },
        { label: '反例あり (交差)', params: { mode: 3, rP: 1.2, shift: 1.4 } }
      ],
      steps: [
        '条件 p, q を満たす要素の集合 P, Q をベン図（または数直線）で描く。',
        'P が Q にすっぽり入る（P ⊂ Q）なら「p ⇒ q が真（p は十分条件）」、逆に入る（Q ⊂ P）なら「q ⇒ p が真（p は必要条件）」。',
        '元の命題が判定しにくいときは、対偶「q でない ⇒ p でない」に書き換える（真偽は必ず一致する）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '十分条件 (P ⊂ Q)', text: '「p でありさえすれば自動で q になる」状態。矢印の根元（小さい円 P）が十分条件。' },
        { sym: '必要条件 (Q ⊂ P)', text: '「q であるために最低限 p が必要」な状態。矢印の先（大きい円 P）が必要条件。' },
        { sym: '対偶の同値性', text: '「p ⇒ q」と「\\bar{q} ⇒ \\bar{p}」はベン図の補集合の包含（\\bar{Q} ⊂ \\bar{P}）で完全に同じ意味。' }
      ],
      essence: '必要・十分で迷わなくなる最強のコツは「言葉の暗記」を捨ててベン図の円の大小に翻訳することです。小さい円（厳しい条件）から大きい円（緩い条件）へ矢印が通り、根元が十分・先が必要。「正方形 ⇒ 長方形」のように具体例を 1 つ持つと絶対に迷いません。',
      proof: {
        title: '図解証明：ベン図包含と対偶の完全一致',
        svg: '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="14" y="12" width="292" height="106" rx="6" fill="none" stroke="#8C95A4" stroke-width="1.2"/>' +
          '<g data-hl="q"><circle cx="160" cy="66" r="44" fill="rgba(11,122,158,0.14)" stroke="#0B7A9E" stroke-width="2"/><text x="190" y="42" font-size="12" font-weight="700" fill="#0B7A9E">Q</text></g>' +
          '<g data-hl="p"><circle cx="148" cy="70" r="24" fill="rgba(214,69,39,0.20)" stroke="#D64527" stroke-width="2"/><text x="148" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#D64527">P</text></g>' +
          '<g data-hl="out"><text x="34" y="34" font-size="11" font-weight="700" fill="#B87B18">Qの外 (\\bar{Q})</text></g>' +
          '</svg>',
        steps: [
          { label: '1. 真理集合の包含 P ⊂ Q', hl: ['p', 'q'], math: 'P \\subset Q \\iff (p \\Rightarrow q  が真)', note: 'P の中のどの点を選んでも必ず Q の中に入っているため、反例が存在せず命題 p ⇒ q は真になる。' },
          { label: '2. 矢印の向きで十分・必要を確定', hl: 'p', math: 'p （小） \\Rightarrow q （大）', note: '矢印の出発点 p が「十分条件」、到達点 q が「必要条件」。両向きが真（P = Q）のときだけ必要十分条件。' },
          { label: '3. 外側（補集合）を見ると対偶が一致', hl: 'out', math: 'P \\subset Q \\iff \\bar{Q} \\subset \\bar{P} \\iff (\\bar{q} \\Rightarrow \\bar{p})', note: '大きい円 Q の外側にある点は、当然小さい円 P の外側にもある。だから元の命題と対偶の真偽は常に一致する。' }
        ]
      },
      pitfalls: [
        { ng: '× 「x = 2 は x^{2} = 4 の必要条件」と主語と向きを逆にしてしまう', ok: '○ {2} ⊂ {−2, 2}（小さい集合 → 大きい集合）なので x = 2 は十分条件。主語が矢印の根元か先かを毎回確認する。' },
        { ng: '× 命題「p ⇒ q」が偽のときに、反例を「p を満たさないもの」から探してしまう', ok: '○ 反例は必ず「仮定 p は満たすのに、結論 q を満たさない（P の中で Q の外にある）」要素を 1 つ挙げる。' }
      ],
      apply: [
        { title: '応用：P = Q（完全一致＝必要十分条件）の確認', desc: 'mode = 2 にすると 2 円が完全に重なり、双方向の矢印がともに真になる。', action: '盤面へ反映 (必要十分)', params: { mode: 2, rP: 1.3, shift: 0 } },
        { title: '応用：交差のみ（反例あり）の視覚化', desc: 'mode = 3 にすると互いにはみ出す領域（反例ゾーン）が残り、どちらも偽になる。', action: '盤面へ反映 (反例あり)', params: { mode: 3, rP: 1.2, shift: 1.4 } }
      ]
    },
    quizzes: [
      {
      cat: '高数I・集合',
      q: '条件 p, q の真理集合が P ⊂ Q（P ≠ Q）を満たすとき、p は q であるための何条件か？',
      choices: ['必要条件だが十分条件でない', '十分条件だが必要条件でない', '必要十分条件', '必要条件でも十分条件でもない'],
      ans: 1,
      exp: 'P ⊂ Q は p ⇒ q が真（十分）かつ q ⇒ p が偽（必要でない）を意味する。',
      payload: { moduleId: 'sets_logic', params: { mode: 0, rP: 1.0, shift: 0.3 } }
      }
    ]
  });

  // ===== 2. deriv_origin =====
  R.registerDoc('deriv_origin', {
    guide: {
      pattern: '関数 f(x) の x = a における平均変化率から、h → 0 の極限として[[微分係数]] f′(a) と[[導関数]] f′(x) を導け。',
      triggers: [
        { label: '割線 (h = 1.2)', params: { x0: 1.0, h: 1.2, k: 1.0 } },
        { label: '接近 (h = 0.3)', params: { x0: 1.0, h: 0.3, k: 1.0 } },
        { label: '接線臨界 (h = 0.02)', params: { x0: 1.0, h: 0.02, k: 1.0 } },
        { label: '頂点 (a = 0)', params: { x0: 0, h: 0.02, k: 1.0 } }
      ],
      steps: [
        '2 点 A(a, f(a)) と B(a+h, f(a+h)) を結ぶ割線の傾き（平均変化率）\\frac{f(a+h)-f(a)}{h} を立てる。',
        '分子を展開して h でくくり、分母の h を約分する（0/0 の不定形を解消するステップ）。',
        '残った式で h → 0 とした極限が x = a での接線の傾き f′(a) であり、a を変数 x に一般化したものが[[導関数]] f′(x)。'
      ]
    },
    lesson: {
      basics: [
        { sym: '平均変化率', text: '\\frac{f(a+h)-f(a)}{h}。2 点 A, B を結ぶ「割線」の傾き（物理では平均の速さ）。' },
        { sym: '[[微分係数]] f′(a)', text: 'h → 0 の極限値。点 A における「接線」の傾き（物理では瞬間の速さ）。' },
        { sym: '[[導関数]] f′(x)', text: '任意の点 x での接線の傾きを返す新しい関数。x^{n} を微分すると nx^{n−1}。' }
      ],
      essence: '微分とは「曲線を極限までズームインして 1 本の直線（接線）として傾きを読む操作」です。2 点間の幅 h をいきなり 0 にすると 0/0 で壊れるため、先に分子から h を約分してから h → 0 をとる——これが微分公式 (x^{n})′ = nx^{n−1} の本当の正体です。',
      proof: {
        title: '図解証明：f(x) = x² の割線から導関数 2x へ',
        svg: '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M 30 110 Q 150 115 270 18" fill="none" stroke="#1C1A17" stroke-width="2"/>' +
          '<g data-hl="tri"><polygon points="120,96 220,96 220,48" fill="rgba(184,123,24,0.20)" stroke="#B87B18" stroke-width="1.4"/><text x="170" y="110" text-anchor="middle" font-size="10" fill="#B87B18">Δx = h</text><text x="242" y="76" font-size="10" fill="#B87B18">Δy</text></g>' +
          '<g data-hl="sec"><line x1="80" y1="115" x2="250" y2="33" stroke="#D64527" stroke-width="2"/></g>' +
          '<g data-hl="tan"><line x1="70" y1="112" x2="210" y2="66" stroke="#0B7A9E" stroke-width="1.8" stroke-dasharray="4 3"/></g>' +
          '</svg>',
        steps: [
          { label: '1. 2 点を結ぶ割線の傾きを立てる', hl: ['tri', 'sec'], math: '\\frac{f(a+h) - f(a)}{h} = \\frac{(a+h)^{2} - a^{2}}{h}', note: 'x が h 増えたときの y の増分を h で割ったものが、2 点 A, B を通る割線の傾き。' },
          { label: '2. 展開して分母の h を約分する', hl: 'sec', math: '= \\frac{2ah + h^{2}}{h} = 2a + h \\quad (h \\neq 0)', note: 'a^{2} が打ち消し合って分子全体が h で割り切れるため、h → 0 で 0/0 になる障害が消える。' },
          { label: '3. h → 0 の極限で接線の傾き確定', hl: 'tan', math: 'f′(a) = \\lim_{h\\to 0}(2a + h) = 2a', note: '幅 h を 0 に潰すと割線が接線へ一致し、傾き 2a（導関数 f′(x) = 2x）が導かれる。' }
        ]
      },
      pitfalls: [
        { ng: '× 約分する前に h = 0 を代入して 0/0 で計算不能にしてしまう', ok: '○ 必ず分子を整理して分母の h を約分してから、最後に残った h へ 0 を代入する。' },
        { ng: '× 微分係数 f′(a)（ただの数値）と導関数 f′(x)（関数）を混同する', ok: '○ f′(x) は「x を入れると傾きを返す式」、f′(a) はそこへ x = a を代入した具体的な傾きの値。' }
      ],
      apply: [
        { title: '応用：h = 0.02 まで縮めて接線へ一致させる', desc: '赤い割線が青い破線の接線にピタリと重なり、平均変化率が 2ka に収束する瞬間を確認。', action: '盤面へ反映 (h=0.02)', params: { x0: 1.0, h: 0.02, k: 1.0 } },
        { title: '応用：頂点 x = 0 では接線の傾きがちょうど 0', desc: '基準点を a = 0 に合わせると接線が水平（f′(0) = 0）になり極値条件とつながる。', action: '盤面へ反映 (a=0)', params: { x0: 0, h: 0.02, k: 1.0 } }
      ]
    },
    quizzes: [
      {
      cat: '高数II・微分',
      q: '関数 f(x) の x = a における[[微分係数]] f′(a) の定義式はどれか？',
      choices: ['\\lim_{h\\to 0}\\frac{f(a+h)+f(a)}{h}', '\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}', '\\frac{f(a)}{a}', '\\lim_{h\\to\\infty}\\frac{f(a+h)-f(a)}{h}'],
      ans: 1,
      exp: '平均変化率 \\frac{f(a+h)-f(a)}{h} の h → 0 の極限が微分係数（接線の傾き）f′(a)。',
      payload: { moduleId: 'deriv_origin', params: { x0: 1.0, h: 0.02, k: 1.0 } }
      }
    ]
  });

  // ===== 3. integ_origin =====
  R.registerDoc('integ_origin', {
    guide: {
      pattern: '曲線 y = f(t) の下の面積関数 S(x) = \\int_{0}^{x} f(t)\\,dt を微分すると元の関数 f(x) に戻る理由（微積分学の基本定理）を理解せよ。',
      triggers: [
        { label: '標準短冊 (Δx = 0.25)', params: { x: 2.0, dx: 0.25, p: 2 } },
        { label: '極細短冊 (Δx = 0.05)', params: { x: 2.0, dx: 0.05, p: 2 } },
        { label: '1次関数 (三角形面積)', params: { x: 2.5, dx: 0.1, p: 1 } }
      ],
      steps: [
        '右端を x から x + Δx へ少し動かしたとき増える面積 ΔS = S(x+Δx) − S(x) に注目する。',
        '極細の短冊 ΔS は「幅 Δx × 高さ f(x)」の長方形で挟めるため、ΔS/Δx が Δx → 0 で f(x) に収束する。',
        'すなわち S′(x) = f(x)（面積を微分すると元の関数）なので、逆に面積を求める定積分は「微分の逆（原始関数 F(b) − F(a)）」で計算できる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '面積関数 S(x)', text: '左端 0 から右端 x までの曲線下の面積。右端 x を動かすほど値が増えていく関数。' },
        { sym: '基本定理 S′(x)=f(x)', text: '面積の増えるスピード（微分）は、その瞬間の曲線の高さ f(x) そのものに等しい。' },
        { sym: '原始関数 F(x)', text: '微分すると f(x) になる関数。定積分 \\int_{a}^{b} f(x)\\,dx = F(b) − F(a) で面積が一発で出る。' }
      ],
      essence: 'なぜ「接線の傾きを求める微分」と「図形の面積を求める積分」が真逆の演算になるのか——答えは 1 枚の極細短冊にあります。右端を Δx だけ広げると面積は高さ f(x)×幅 Δx だけ増えるため、面積の増加率 ΔS/Δx がそのまま高さ f(x) になるからです。',
      proof: {
        title: '図解証明：1 枚の短冊から S′(x) = f(x) へ',
        svg: '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="28" y1="108" x2="292" y2="108" stroke="#1C1A17" stroke-width="1.5"/>' +
          '<g data-hl="area"><path d="M 48 108 Q 120 96 188 46 L 188 108 Z" fill="rgba(11,122,158,0.22)"/><text x="128" y="92" font-size="11" font-weight="700" fill="#0B7A9E">S(x)</text></g>' +
          '<g data-hl="strip"><rect x="188" y="46" width="24" height="62" fill="rgba(214,69,39,0.32)" stroke="#D64527" stroke-width="1.6"/><text x="200" y="122" text-anchor="middle" font-size="10" fill="#D64527">Δx</text><text x="220" y="76" font-size="10" fill="#D64527">高さ f(x)</text></g>' +
          '<path d="M 48 108 Q 120 96 248 18" fill="none" stroke="#1C1A17" stroke-width="2"/>' +
          '</svg>',
        steps: [
          { label: '1. 右端を Δx 広げた増分 ΔS を挟む', hl: 'strip', math: 'f(x)\\cdot Δx \\le ΔS \\le f(x+Δx)\\cdot Δx', note: '単調増加なら、増えた短冊の面積 ΔS は左端高さの長方形と右端高さの長方形の間に収まる。' },
          { label: '2. 両辺を Δx で割り Δx → 0 とする', hl: ['area', 'strip'], math: 'f(x) \\le \\frac{S(x+Δx) - S(x)}{Δx} \\le f(x+Δx) \\Rightarrow S′(x) = f(x)', note: 'はさみうちの原理より、Δx → 0 で面積の変化率 S′(x) がその位置の高さ f(x) に完全一致する。' },
          { label: '3. 原始関数 F(x) の差で面積を計算', hl: 'area', math: '\\int_{a}^{b} f(x)\\,dx = F(b) - F(a) \\quad (F′(x) = f(x))', note: 'S(x) と原始関数 F(x) は定数差しかないので、上端と下端の引き算 F(b) − F(a) で正確な面積が求まる。' }
        ]
      },
      pitfalls: [
        { ng: '× 曲線が x 軸より下にある区間（f(x) < 0）をそのまま積分して面積が負になる', ok: '○ 定積分は「符号付き面積」。図形の面積を求めるときは必ず x 軸より下の区間へマイナス（絶対値）を付ける。' },
        { ng: '× \\frac{d}{dx}\\int_{a}^{x} f(t)\\,dt の計算でわざわざ積分してから微分し直す', ok: '○ 基本定理により、そのまま t を x に書き換えた f(x) が 1 秒で答えになる。' }
      ],
      apply: [
        { title: '応用：Δx = 0.05 で ΔS/Δx が高さ f(x) に一致', desc: '短冊を極限まで細くすると、増分比率 ΔS/Δx が曲線高さ f(x) と小数第 2 位まで一致する。', action: '盤面へ反映 (Δx=0.05)', params: { x: 2.0, dx: 0.05, p: 2 } },
        { title: '応用：1 次関数（三角形の面積）で公式を検算', desc: 'p = 1（直線 y = 0.4t）にすると ∫_{0}^{x} 0.4t dt = 0.2x^{2} が三角形底辺×高さ÷2と一致。', action: '盤面へ反映 (1次関数)', params: { x: 2.5, dx: 0.1, p: 1 } }
      ]
    },
    quizzes: [
      {
      cat: '高数II・積分',
      q: '定数 a に対し、S(x) = \\int_{a}^{x} f(t)\\,dt を x で微分した S′(x) はどれか？',
      choices: ['f(x)', 'f(x) − f(a)', 'f′(x)', '0'],
      ans: 0,
      exp: '微積分学の基本定理より、下端 a が定数であれば微分で F(a) が消え S′(x) = f(x) になる。',
      payload: { moduleId: 'integ_origin', params: { x: 2.0, dx: 0.05, p: 2 } }
      }
    ]
  });

  // ===== 4. counting_pc =====
  R.registerDoc('counting_pc', {
    guide: {
      pattern: 'n 個のものから r 個を選ぶとき、「重複を許すか」「並べる順序を区別するか」の 2 軸で n^{r}・_{n}P_{r}・_{n}C_{r} を使い分けよ。',
      triggers: [
        { label: '順列 nPr (4P2 = 12)', params: { n: 4, r: 2, mode: 0 } },
        { label: '組合せ nCr (4C2 = 6)', params: { n: 4, r: 2, mode: 1 } },
        { label: '重複順列 n^r (4² = 16)', params: { n: 4, r: 2, mode: 2 } },
        { label: 'r = 3 で差が拡大', params: { n: 5, r: 3, mode: 1 } }
      ],
      steps: [
        'まず「同じものを 2 回選んでよいか（重複 OK か）」を確認する。重複 OK かつ順序ありなら n^{r}。',
        '重複 NG なら r 個の箱へ順に n, n−1, … を掛けた積が順列 _{n}P_{r}（順序あり）。',
        '「選ぶだけ（順序を区別しない）」なら、同じ r 個の並べ方 r! 通りが重複して数えられているため _{n}P_{r} を r! で割って _{n}C_{r} にする。'
      ]
    },
    lesson: {
      basics: [
        { sym: '重複順列 n^{r}', text: '毎回 n 通りすべてから選べる（例：暗証番号・サイコロ r 回）。積の法則で n×n×…×n。' },
        { sym: '順列 _{n}P_{r}', text: '重複なしで 1 列に並べる（例：リレー走順・会長と副会長）。n から 1 つずつ減らして r 個掛ける。' },
        { sym: '組合せ _{n}C_{r}', text: '順序を区別せずグループを選ぶ（例：委員 3 人を選ぶ）。_{n}P_{r} を並べ替えの重複 r! で割る。' }
      ],
      essence: 'P と C を別々の公式として覚える必要はありません。「まず 1 列に並べて _{n}P_{r} 通りを数え、もし順序が関係ないなら同じ組の並べ替え r! 通りで割って 1 通りに潰す」——この 1 本の関係 _{n}C_{r} = _{n}P_{r} / r! だけで場合の数の大半が整理できます。',
      proof: {
        title: '図解証明：なぜ C は P を r! で割るのか',
        svg: '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="rep"><rect x="18" y="16" width="284" height="28" rx="4" fill="rgba(184,123,24,0.16)" stroke="#B87B18"/><text x="28" y="34" font-size="11" font-weight="700" fill="#B87B18">重複順列 n^r ：毎回 n 通り（重複OK・順あり）</text></g>' +
          '<g data-hl="perm"><rect x="18" y="52" width="220" height="28" rx="4" fill="rgba(214,69,39,0.16)" stroke="#D64527"/><text x="28" y="70" font-size="11" font-weight="700" fill="#D64527">順列 nPr ：(A,B) と (B,A) を別カウント</text></g>' +
          '<g data-hl="comb"><rect x="18" y="88" width="128" height="28" rx="4" fill="rgba(11,122,158,0.18)" stroke="#0B7A9E"/><text x="28" y="106" font-size="11" font-weight="700" fill="#0B7A9E">組合せ nCr = nPr / r!</text></g>' +
          '</svg>',
        steps: [
          { label: '1. 重複を許すと各枠 n 通りで n^{r}', hl: 'rep', math: 'n \\times n \\times \\cdots \\times n = n^{r}', note: '1 枠目から r 枠目まで毎回 n 個すべてが候補に残るため、積の法則より n の r 乗になる。' },
          { label: '2. 重複を禁じると 1 枠ごとに 1 減る (P)', hl: 'perm', math: '_{n}P_{r} = n(n-1)\\cdots(n-r+1) = \\frac{n!}{(n-r)!}', note: '一度使ったものを除外するため選択肢が 1 つずつ減る。ここまでは並び順 (A, B) と (B, A) を区別している。' },
          { label: '3. 順序の重複 r! で割って組合せ (C) へ', hl: 'comb', math: '_{n}C_{r} = \\frac{_{n}P_{r}}{r!} = \\frac{n!}{r!(n-r)!}', note: '選んだ r 個の並べ替え r! 通りがすべて同じ 1 組なので、r! で割ることで順序を消し去る。' }
        ]
      },
      pitfalls: [
        { ng: '× 「区別のない委員 3 人を選ぶ」のに _{n}P_{3} で順序まで数えてしまう', ok: '○ 役職の区別がないなら順序不要なので _{n}C_{3}。逆に「委員長・副委員長・書記」なら区別ありなので _{n}P_{3}。' },
        { ng: '× 重複順列で「3 人を 2 部屋に分ける」を 3^{2} と 2^{3} で逆にしてしまう', ok: '○ 「各人が 2 通りの部屋を選ぶ」と考え、選択肢の数（2）を人数（3）乗する（2^{3} = 8 通り）。' }
      ],
      apply: [
        { title: '応用：n = 5, r = 3 で P と C が 3! = 6 倍開く確認', desc: '_{5}P_{3} = 60 に対して _{5}C_{3} = 10。ちょうど 3! = 6 倍の差が棒グラフで一目瞭然になる。', action: '盤面へ反映 (n=5, r=3)', params: { n: 5, r: 3, mode: 1 } },
        { title: '応用：r = 1 では 3 公式がすべて n で一致', desc: '1 個だけ選ぶときは重複も順序も発生しないため n^{1} = _{n}P_{1} = _{n}C_{1} = n。', action: '盤面へ反映 (r=1)', params: { n: 4, r: 1, mode: 0 } }
      ]
    },
    quizzes: [
      {
      cat: '高数A・場合の数',
      q: '順列 _{n}P_{r} と組合せ _{n}C_{r} の正しい関係式はどれか？',
      choices: ['_{n}P_{r} = _{n}C_{r} \\cdot r!', '_{n}C_{r} = _{n}P_{r} \\cdot r!', '_{n}P_{r} = _{n}C_{r} + r!', '_{n}C_{r} = \\frac{_{n}P_{r}}{n!}'],
      ans: 0,
      exp: 'まず _{n}C_{r} 通りで r 個を選び、それを r! 通りに並べ替えると順列 _{n}P_{r} になる。',
      payload: { moduleId: 'counting_pc', params: { n: 5, r: 3, mode: 1 } }
      }
    ]
  });

  // ===== 5. kinematics_vt =====
  R.registerDoc('kinematics_vt', {
    guide: {
      pattern: '等加速度直線運動の 3 公式を丸暗記せず、v-t グラフの「傾き＝加速度 a」「面積＝変位 x」から導き出せ。',
      triggers: [
        { label: '標準加速 (v₀=2, a=2)', params: { v0: 2, a: 2, t: 3 } },
        { label: '等速運動 (a=0)', params: { v0: 5, a: 0, t: 3 } },
        { label: '減速折返し (a=−2)', params: { v0: 4, a: -2, t: 3.5 } }
      ],
      steps: [
        '縦軸を速度 v、横軸を時間 t にとり、切片 v_{0}・傾き a の直線 v = v_{0} + at を描く。',
        '時刻 0〜t の間の台形面積を「下の長方形 v_{0}t」＋「上の三角形 \\frac{1}{2}at^{2}」に分割すると x = v_{0}t + \\frac{1}{2}at^{2} が即座に出る。',
        '時間が与えられない問題では t = \\frac{v - v_{0}}{a} を台形面積 x = \\frac{v_{0}+v}{2}t へ代入し、v^{2} − v_{0}^{2} = 2ax を使う。'
      ]
    },
    lesson: {
      basics: [
        { sym: '傾き = 加速度 a', text: '1 秒あたりに速度がどれだけ増えるか。v-t グラフが直線なら等加速度運動。' },
        { sym: '面積 = 変位 x', text: 'v-t グラフと t 軸に囲まれた符号付き面積が移動距離（変位）に一致する。' },
        { sym: '時間消去式', text: 'v^{2} − v_{0}^{2} = 2ax。t を求めずに初速・終速・加速度・距離を直接つなぐ第 3 公式。' }
      ],
      essence: '等加速度の 3 公式はバラバラに覚えるものではなく、すべて 1 枚の「台形 v-t グラフ」の読み替えに過ぎません。傾きが加速度、面積が変位——これさえ頭にあれば、公式を忘れても 5 秒でその場復元でき、負の加速度による折り返し運動も面積の正負で迷わず解けます。',
      proof: {
        title: '図解証明：v-t グラフの台形分割から 3 公式を導く',
        svg: '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="36" y1="108" x2="288" y2="108" stroke="#1C1A17" stroke-width="1.5"/>' +
          '<line x1="36" y1="16" x2="36" y2="108" stroke="#1C1A17" stroke-width="1.5"/>' +
          '<g data-hl="rect"><rect x="36" y="68" width="180" height="40" fill="rgba(11,122,158,0.20)" stroke="#0B7A9E" stroke-width="1.4"/><text x="126" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0B7A9E">長方形 v₀t</text></g>' +
          '<g data-hl="tri"><polygon points="36,68 216,68 216,24" fill="rgba(214,69,39,0.24)" stroke="#D64527" stroke-width="1.5"/><text x="160" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#D64527">三角形 ½at²</text></g>' +
          '<g data-hl="line"><line x1="36" y1="68" x2="216" y2="24" stroke="#D64527" stroke-width="2.4"/></g>' +
          '</svg>',
        steps: [
          { label: '1. 傾き a の直線から第 1 公式', hl: 'line', math: 'v = v_{0} + at', note: '毎秒 a ずつ速度が増えるため、t 秒後の速度は切片 v_{0} に増加分 at を足した直線になる。' },
          { label: '2. 長方形＋三角形の面積から第 2 公式', hl: ['rect', 'tri'], math: 'x = v_{0}t + \\frac{1}{2}t(at) = v_{0}t + \\frac{1}{2}at^{2}', note: '台形を水平に切ると、下は v_{0}×t、上は底辺 t × 高さ at ÷ 2 の三角形になり変位公式が出る。' },
          { label: '3. t を消去して第 3 公式へ', hl: ['line', 'rect'], math: 'x = \\frac{v_{0}+v}{2}\\cdot\\frac{v-v_{0}}{a} \\iff v^{2} - v_{0}^{2} = 2ax', note: '台形面積「(上底+下底)×高さ÷2」へ t = (v − v_{0})/a を代入すると、時間 t を含まない 3 本目が得られる。' }
        ]
      },
      pitfalls: [
        { ng: '× 途中で速度が 0 になって折り返したのに、「移動距離」と「変位」を同じ値で答える', ok: '○ 変位は正の面積−負の面積、道のり（総移動距離）は正の面積＋|負の面積|。v = 0 の時刻で必ず区切る。' },
        { ng: '× 減速しているのに加速度 a を正のまま代入してしまう', ok: '○ 最初に正の向き（例：初速度の向き）を決め、逆向きの減速加速度には必ずマイナス符号を付ける。' }
      ],
      apply: [
        { title: '応用：減速して折り返す運動 (a = −2 m/s²)', desc: 't = 2 s で速度が 0 になり、それ以降は t 軸の下側（負の面積＝後退）へ入る様子を確認。', action: '盤面へ反映 (減速折返し)', params: { v0: 4, a: -2, t: 3.5 } },
        { title: '応用：a = 0 の等速直線運動へ退化', desc: '加速度を 0 にすると赤い三角形が消え、青い長方形 x = v_{0}t だけが残る。', action: '盤面へ反映 (等速 a=0)', params: { v0: 5, a: 0, t: 3 } }
      ]
    },
    quizzes: [
      {
      cat: '高物・力学',
      q: 'v-t グラフにおいて、「グラフの傾き」と「グラフと t 軸が囲む面積」がそれぞれ表す物理量は？',
      choices: ['傾き＝変位、面積＝加速度', '傾き＝加速度、面積＝変位', '傾き＝力、面積＝仕事', '傾き＝速さ、面積＝時間'],
      ans: 1,
      exp: 'a = Δv/Δt（傾き）、x = ∫v dt（面積）。この 2 つだけで等加速度の 3 公式がすべて導ける。',
      payload: { moduleId: 'kinematics_vt', params: { v0: 2, a: 2, t: 3 } }
      }
    ]
  });

  // ===== 6. force_balance =====
  R.registerDoc('force_balance', {
    guide: {
      pattern: '斜めに働く力 F を水平成分 F\\cos θ と鉛直成分 F\\sin θ に分解し、つり合い式から垂直抗力 N を求めよ。またつり合いと作用反作用を区別せよ。',
      triggers: [
        { label: '標準斜め引き (θ=35°)', params: { F: 12, deg: 35, m: 2 } },
        { label: '水平引き (θ=0°, N=mg)', params: { F: 12, deg: 0, m: 2 } },
        { label: '浮き上がり臨界', params: { F: 24, deg: 60, m: 2 } }
      ],
      steps: [
        '注目する物体を 1 つだけ決め、その物体に「触れているもの」と「重力」から受ける力をすべて描く。',
        '斜めの力 F は角度 θ を挟む辺に cos θ（F\\cos θ）、向かい合う辺に sin θ（F\\sin θ）で直交 2 方向へ分解する。',
        '鉛直方向のつり合い N + F\\sin θ = mg から N = mg − F\\sin θ を求める（N は常に mg ではない！）。'
      ]
    },
    lesson: {
      basics: [
        { sym: '力の分解', text: '角度 θ を挟む側が F\\cos θ、反対側が F\\sin θ。分解したら元の斜めの矢印は二重計上しない。' },
        { sym: '垂直抗力 N', text: '床が物体を押し返す力。斜め上に引くと床を押す力が軽くなるため N = mg − F\\sin θ に減る。' },
        { sym: 'つり合い vs 作用反作用', text: 'つり合いは「1 つの物体に働く 2 力」、作用反作用は「異なる 2 物体が互いに押し合う 2 力」。' }
      ],
      essence: '力学で最初につまずく原因は「垂直抗力はいつも mg だと思い込むこと」と「つり合いと作用反作用の混同」です。斜め上へ引っ張れば物体が軽くなって N が減る——この 1 枚を盤面で動かすと、重力・垂直抗力・床を押す反作用の違いがはっきり分離できます。',
      proof: {
        title: '図解証明：斜め力の分解と鉛直つり合い',
        svg: '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="106" x2="300" y2="106" stroke="#1C1A17" stroke-width="2"/>' +
          '<rect x="115" y="62" width="54" height="44" fill="#F4F2EC" stroke="#1C1A17" stroke-width="1.8"/>' +
          '<g data-hl="dec"><line x1="142" y1="84" x2="222" y2="34" stroke="#D64527" stroke-width="2.4"/><line x1="142" y1="84" x2="222" y2="84" stroke="#0B7A9E" stroke-width="2"/><line x1="142" y1="84" x2="142" y2="34" stroke="#0B7A9E" stroke-width="2"/></g>' +
          '<g data-hl="bal"><line x1="134" y1="84" x2="134" y2="124" stroke="#1C1A17" stroke-width="2"/><line x1="150" y1="106" x2="150" y2="70" stroke="#B87B18" stroke-width="2.2"/></g>' +
          '</svg>',
        steps: [
          { label: '1. 斜めの力 F を直角三角形で分解', hl: 'dec', math: 'F_{x} = F\\cos θ, \\quad F_{y} = F\\sin θ', note: '水平・鉛直の 2 軸へ正射影することで、斜めの力を互いに独立な 2 本の力へ置き換える。' },
          { label: '2. 鉛直方向の力のつり合いを立てる', hl: 'bal', math: 'N + F\\sin θ = mg \\Rightarrow N = mg - F\\sin θ', note: '上向きの力（N と F\\sin θ）の和が下向きの重力 mg と等しいため、上へ引くほど垂直抗力 N は小さくなる。' },
          { label: '3. N = 0 が床から浮き上がる臨界条件', hl: ['dec', 'bal'], math: 'F\\sin θ \\ge mg \\Rightarrow N = 0 （離床）', note: '垂直抗力は床が押すだけの力（N ≥ 0）なので、F\\sin θ が mg に達した瞬間に物体は床から離れる。' }
        ]
      },
      pitfalls: [
        { ng: '× 物体に働く重力 mg の反作用を「床からの垂直抗力 N」と答えてしまう', ok: '○ 重力（地球が物体を引く）の反作用は「物体が地球を引く万有引力」。垂直抗力 N の反作用は「物体が床を押す力」。' },
        { ng: '× 斜めに引っ張っているのに垂直抗力を N = mg のまま摩擦力を計算してしまう', ok: '○ 必ず鉛直方向のつり合い N = mg − F\\sin θ を立ててから摩擦力 μN へ代入する。' }
      ],
      apply: [
        { title: '応用：Fsinθ が mg に達して浮き上がる臨界', desc: 'F = 24 N, θ = 60° に上げると上向き成分が重力を上回り N = 0（離床）になる。', action: '盤面へ反映 (離床臨界)', params: { F: 24, deg: 60, m: 2 } },
        { title: '応用：θ = 0° の水平引きで N = mg へ一致', desc: '角度を 0° にすると F\\sin 0° = 0 となり、初めて N = mg が成り立つ。', action: '盤面へ反映 (水平引き)', params: { F: 12, deg: 0, m: 2 } }
      ]
    },
    quizzes: [
      {
      cat: '高物・力学',
      q: '水平な床に置かれた質量 m の物体を、水平から角度 θ だけ斜め上向きに力 F で引くとき（床から離れない）、垂直抗力 N は？',
      choices: ['mg', 'mg + F\\sin θ', 'mg - F\\sin θ', 'mg - F\\cos θ'],
      ans: 2,
      exp: '鉛直方向のつり合い N + F\\sin θ = mg を N について解くと N = mg − F\\sin θ。',
      payload: { moduleId: 'force_balance', params: { F: 12, deg: 35, m: 2 } }
      }
    ]
  });

  // ===== 7. work_energy =====
  R.registerDoc('work_energy', {
    guide: {
      pattern: '外力が物体にした仕事 W = Fx\\cos θ（F-x グラフの面積）が、運動エネルギーの変化 ΔK = \\frac{1}{2}mv^{2} − \\frac{1}{2}mv_{0}^{2} に等しいことを導け。',
      triggers: [
        { label: '斜め仕事 (θ=30°)', params: { F: 6, x: 3, deg: 30 } },
        { label: '最大効率 (θ=0°)', params: { F: 6, x: 3, deg: 0 } },
        { label: '仕事ゼロ (θ=90°)', params: { F: 6, x: 3, deg: 90 } }
      ],
      steps: [
        '移動方向と平行な力の成分 F\\cos θ を取り出し、距離 x を掛けて仕事 W = Fx\\cos θ を求める。',
        '運動方程式 ma = F と等加速度式 v^{2} − v_{0}^{2} = 2ax を組み合わせると、\\frac{1}{2}mv^{2} − \\frac{1}{2}mv_{0}^{2} = Fx（仕事とエネルギーの関係）が導かれる。',
        '重力やばねの保存力による仕事は位置エネルギー（mgh, \\frac{1}{2}kx^{2}）へ移し替えれば、力学的エネルギー保存則になる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '仕事 W = Fx\\cos θ', text: '移動方向に効いた力 F\\cos θ と距離 x の積（ベクトルの内積 \\vec{F}·\\vec{x}）。単位は J。' },
        { sym: '運動エネルギー K', text: 'K = \\frac{1}{2}mv^{2}。速さの 2 乗に比例するため、速さ 2 倍で止めるのに必要な距離は 4 倍。' },
        { sym: 'エネルギー原理', text: 'ΔK = W_{全}。物体に正の仕事をすれば運動エネルギーが増え、負の仕事（摩擦など）で減る。' }
      ],
      essence: '運動エネルギー \\frac{1}{2}mv^{2} の「\\frac{1}{2}」はどこから来たのか——答えは等加速度公式 v^{2} − v_{0}^{2} = 2ax の両辺に \\frac{1}{2}m を掛けるだけです。F-x グラフの面積（仕事）がそのままエネルギーのタンクを満たす関係が、力学の最重要ブリッジになります。',
      proof: {
        title: '図解証明：運動方程式から「仕事＝ΔK」を導く',
        svg: '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="36" y1="106" x2="186" y2="106" stroke="#1C1A17" stroke-width="1.5"/>' +
          '<line x1="36" y1="20" x2="36" y2="106" stroke="#1C1A17" stroke-width="1.5"/>' +
          '<g data-hl="area"><rect x="36" y="42" width="120" height="64" fill="rgba(214,69,39,0.24)" stroke="#D64527" stroke-width="1.6"/><text x="96" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#D64527">面積 W = Fx</text></g>' +
          '<g data-hl="tank"><rect x="228" y="28" width="48" height="78" fill="none" stroke="#0B7A9E" stroke-width="1.8"/><rect x="230" y="54" width="44" height="50" fill="rgba(11,122,158,0.28)"/><text x="252" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#0B7A9E">ΔK</text></g>' +
          '</svg>',
        steps: [
          { label: '1. 等加速度の第 3 公式に ½m を掛ける', hl: 'tank', math: 'v^{2} - v_{0}^{2} = 2ax \\Rightarrow \\frac{1}{2}mv^{2} - \\frac{1}{2}mv_{0}^{2} = max', note: '両辺に \\frac{1}{2}m を掛けるだけで、左辺に運動エネルギーの変化 ΔK = \\frac{1}{2}mv^{2} − \\frac{1}{2}mv_{0}^{2} が自然に現れる。' },
          { label: '2. 運動方程式 ma = Fcosθ を右辺へ代入', hl: 'area', math: '\\frac{1}{2}mv^{2} - \\frac{1}{2}mv_{0}^{2} = (F\\cos θ)\\cdot x = W', note: '右辺の ma を移動方向の合力 F\\cos θ に置き換えると、左辺のエネルギー変化がそのまま仕事 W に一致する。' },
          { label: '3. 力が変化しても F-x グラフの面積が仕事', hl: ['area', 'tank'], math: 'W = \\int F(x)\\,dx = ΔK', note: 'ばね力 F = kx のように力が変化する場合は三角形の面積 \\frac{1}{2}kx^{2} が仕事（弾性エネルギー）になる。' }
        ]
      },
      pitfalls: [
        { ng: '× 垂直抗力や向心力のように「力が働いているから仕事もしている」と答える', ok: '○ 移動方向と常に 90° 直交する力は cos 90° = 0 なので、どれだけ大きな力でも仕事は常に 0 J。' },
        { ng: '× 動摩擦力がする仕事を正の値 (+μ′Nx) で足してしまう', ok: '○ 動摩擦力は移動方向と 180° 逆向き（cos 180° = −1）なので必ず負の仕事 −μ′Nx をし、エネルギーを奪う。' }
      ],
      apply: [
        { title: '応用：θ = 90° で仕事 W と ΔK が完全に 0', desc: '角度を 90° にすると F-x グラフの高さもエネルギー変化 ΔK も 0 に潰れる。', action: '盤面へ反映 (θ=90°)', params: { F: 6, x: 3, deg: 90 } },
        { title: '応用：θ = 0° で力を 100% 仕事へ変換', desc: '移動方向へまっすぐ引くと cos 0° = 1 で面積 W = Fx が最大になる。', action: '盤面へ反映 (θ=0°)', params: { F: 6, x: 3, deg: 0 } }
      ]
    },
    quizzes: [
      {
      cat: '高物・力学',
      q: '移動方向と常に垂直（θ = 90°）に働く力（垂直抗力や等速円運動の向心力など）が物体にする仕事 W はいくらか？',
      choices: ['Fx', '\\frac{1}{2}Fx', '0', '−Fx'],
      ans: 2,
      exp: 'W = Fx\\cos 90° = 0。移動方向と直交する力は速さを変えず仕事をしない。',
      payload: { moduleId: 'work_energy', params: { F: 6, x: 3, deg: 90 } }
      }
    ]
  });

  // ===== 8. ohm_kirchhoff =====
  R.registerDoc('ohm_kirchhoff', {
    guide: {
      pattern: 'オームの法則 V = RI とキルヒホッフの法則を「電位の高低マップ」で捉え、直列・並列の合成抵抗と分圧・分流を求めよ。',
      triggers: [
        { label: '直列 (R₁=2, R₂=4)', params: { E: 12, R1: 2, R2: 4, mode: 0 } },
        { label: '並列 (R₁=2, R₂=4)', params: { E: 12, R1: 2, R2: 4, mode: 1 } },
        { label: '等抵抗直列 (等分圧)', params: { E: 12, R1: 4, R2: 4, mode: 0 } }
      ],
      steps: [
        '電池のマイナス極を基準 0 V とし、プラス極側を高さ E の「高い場所」として電位を色分けする。',
        '直列（1 本道）では電流 I が共通なので、電池で +E 上がり、R_{1} で RI_{1}、R_{2} で RI_{2} 下がって 0 V へ戻る（E = R_{1}I + R_{2}I）。',
        '並列（分岐路）では両枝の落差（電圧 E）が共通なので、I = I_{1} + I_{2} = E/R_{1} + E/R_{2} から逆数和の合成抵抗が出る。'
      ]
    },
    lesson: {
      basics: [
        { sym: 'オームの法則 V=RI', text: '抵抗 R を電流 I が通ると、電位（高さ）が RI だけ下がる「落差の式」。' },
        { sym: '第 1 法則（分岐）', text: '分岐点へ流れ込む電流の和＝流れ出る電流の和（電荷は途中で湧いたり消えたりしない）。' },
        { sym: '第 2 法則（閉回路）', text: '回路を 1 周して元の点へ戻れば、上がった電位（起電力）と下がった電位（電圧降下）の和は必ず等しい。' }
      ],
      essence: '回路問題が苦手になる最大の原因は「電圧 V を点ではなく区間（落差）として見ていないこと」です。導線は平らな水路、電池は水を E だけ汲み上げるポンプ、抵抗は水が RI だけ落ちる滝——この電位マップで描けば、直列も並列も複雑なブリッジ回路も一気に解けます。',
      proof: {
        title: '図解証明：電位階段から直列・並列の合成抵抗を導く',
        svg: '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="20" y1="110" x2="300" y2="110" stroke="#1C1A17" stroke-width="1.5"/>' +
          '<g data-hl="bat"><polyline points="28,110 56,110 64,26 128,26" fill="none" stroke="#D64527" stroke-width="2.4"/><text x="92" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#D64527">+E</text></g>' +
          '<g data-hl="r1"><polyline points="128,26 144,64 204,64" fill="none" stroke="#0B7A9E" stroke-width="2.4"/><text x="174" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#0B7A9E">−R₁I</text></g>' +
          '<g data-hl="r2"><polyline points="204,64 220,110 292,110" fill="none" stroke="#B87B18" stroke-width="2.4"/><text x="256" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#B87B18">−R₂I → 0V</text></g>' +
          '</svg>',
        steps: [
          { label: '1. 直列は 1 周の電位差 0（第 2 法則）', hl: ['bat', 'r1', 'r2'], math: 'E = R_{1}I + R_{2}I = (R_{1} + R_{2})I \\Rightarrow R = R_{1} + R_{2}', note: '1 本道なので電流 I が共通。起電力 E の上昇と 2 つの降下 R_{1}I, R_{2}I が釣り合い、合成抵抗は単純和になる。' },
          { label: '2. 並列は分岐の和（第 1 法則）と共通電圧 E', hl: ['r1', 'r2'], math: 'I = I_{1} + I_{2} = \\frac{E}{R_{1}} + \\frac{E}{R_{2}}', note: '両方の抵抗の端が同じ高い導線 (E) と低い導線 (0) に繋がっているため、落差 E が共通で電流だけが分かれる。' },
          { label: '3. 両辺を E で割り並列合成抵抗を導出', hl: 'bat', math: '\\frac{1}{R} = \\frac{I}{E} = \\frac{1}{R_{1}} + \\frac{1}{R_{2}}', note: '並列に道が増えるほど電流が流れやすくなるため、合成抵抗 R は必ず R_{1}, R_{2} のどちらよりも小さくなる。' }
        ]
      },
      pitfalls: [
        { ng: '× 並列合成抵抗で \\frac{1}{R} = \\frac{1}{R_{1}} + \\frac{1}{R_{2}} を計算したあと逆数に戻し忘れる', ok: '○ 2 本の並列なら「和分の積」R = \\frac{R_{1}R_{2}}{R_{1}+R_{2}} を使うと逆数忘れがゼロになる。' },
        { ng: '× 並列回路で「抵抗が大きい方に電流が多く流れる」と逆にしてしまう', ok: '○ 同じ電圧 E が掛かるので I = E/R。抵抗が小さい（通りやすい）枝ほど電流が多く流れる（逆比分配）。' }
      ],
      apply: [
        { title: '応用：並列接続で同じ落差 E・電流逆比分配を確認', desc: 'mode = 1 に切替えると R_{1}=2Ω に 6A、R_{2}=4Ω に 3A が流れ、合計 9A になる。', action: '盤面へ反映 (並列)', params: { E: 12, R1: 2, R2: 4, mode: 1 } },
        { title: '応用：同じ抵抗 2 本の直列でちょうど半分ずつ降下', desc: 'R_{1} = R_{2} = 4Ω なら中間の電位がちょうど E/2 = 6 V の階段になる。', action: '盤面へ反映 (等分圧)', params: { E: 12, R1: 4, R2: 4, mode: 0 } }
      ]
    },
    quizzes: [
      {
      cat: '高物・電磁気',
      q: '抵抗 R_{1} = 3 Ω と R_{2} = 6 Ω を並列接続したときの合成抵抗 R はいくらか？',
      choices: ['9 Ω', '4.5 Ω', '2 Ω', '0.5 Ω'],
      ans: 2,
      exp: '並列の合成抵抗は和分の積 R = \\frac{3×6}{3+6} = \\frac{18}{9} = 2 Ω（元の 3 Ω より小さくなる）。',
      payload: { moduleId: 'ohm_kirchhoff', params: { E: 12, R1: 3, R2: 6, mode: 1 } }
      }
    ]
  });
})(window);
