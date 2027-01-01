(function (global) {
  'use strict';

  const DATA = {
    quadratic: {
      mission: {
        goal: '下に凸 (a > 0) のまま軸 p を動かして、最小値が x = 0（左端）で生じる領域へ入れよ',
        hint: '軸 x = p が定義域 [0, 2] の左外（p < 0）に出れば最小値は左端 x = 0 に移ります。',
        check: function (p) { return p.a > 0.1 && p.p <= -0.15; },
        sol: { a: 1, p: -0.5, q: -1 }
      },
      template: [
        '① 平方完成：f(x) = a(x − p)^{2} + q より軸は x = p、頂点は (p, q)。',
        '② 場合分け：a > 0 の最小値は「p < 0 / 0 ≤ p ≤ 2 / p > 2」の3通り、最大値は「p < 1 / p = 1 / p > 1」で分ける。',
        '③ 結論検算：各境界（p = 0, 1, 2）で値が連続に一致することを確認して答える。'
      ]
    },
    normal_dist: {
      mission: {
        goal: '標準化 Z = (x − μ)/σ がちょうど +2.0（上位約 2.3% ライン）になるよう x か μ を調整せよ',
        hint: 'μ = 0, σ = 1 のまま x = 2.0 に合わせるか、x − μ = 2σ を満たす値にします。',
        check: function (p) { return Math.abs((p.x - p.mu) / p.sig - 2.0) <= 0.08; },
        sol: { mu: 0, sig: 1, x: 2.0 }
      },
      template: [
        '① 分布宣言：確率変数 X は正規分布 N(μ, σ^{2}) に従うので Z = \\frac{X − μ}{σ} は N(0, 1) に従う。',
        '② 標準化変換：P(X ≥ x) = P(Z ≥ \\frac{x − μ}{σ}) と書き直し、正規分布表から面積を読む。',
        '③ 対称性確認：標準正規分布の左右対称性（全面積 1、片側 0.5）で引き算ミスを検算する。'
      ]
    },
    trig_triangle: {
      mission: {
        goal: '角 C を直角（90°）にして外接円の直径 2R が斜辺 c と一致する状態を作れ',
        hint: 'Cdeg を 90° に合わせて、外心が斜辺の中点に乗ることを確認しましょう。',
        check: function (p) { return Math.abs(p.Cdeg - 90) <= 2; },
        sol: { a: 3.2, b: 2.8, Cdeg: 90 }
      },
      template: [
        '① 辺角整理：与えられた 2辺挟角（または 3辺）から余弦定理 c^{2} = a^{2} + b^{2} − 2ab\\cos C で未知量を確定する。',
        '② 円の半径：正弦定理 2R = \\frac{c}{\\sin C} で外接円半径 R、面積等置 S = \\frac{1}{2}ab\\sin C = \\frac{1}{2}r(a+b+c) で内接円半径 r を求める。',
        '③ 鈍角確認：\\sin 値から角を求める際は辺の長さの大小から鋭角・鈍角の候補を絞る。'
      ]
    },
    prob_bayes: {
      mission: {
        goal: '事前確率 prior を 0.05 以下に下げ、感度 95% でも事後確率 P(A|B) が 40% 未満になるベースレート錯誤を再現せよ',
        hint: 'prior を 0.04 付近へ下げ、偽陽性率 fpr ≥ 0.08 にすると偽陽性面積が真陽性を上回ります。',
        check: function (p) {
          const tp = p.prior * p.sens, fp = (1 - p.prior) * p.fpr;
          return p.prior <= 0.05 && (tp / (tp + fp)) < 0.40;
        },
        sol: { prior: 0.04, sens: 0.95, fpr: 0.1 }
      },
      template: [
        '① 事象定義：原因を A（余事象 \\bar{A}）、観測結果を B とおき、P(A), P(B|A), P(B|\\bar{A}) を整理する。',
        '② 全確率の公式：P(B) = P(A)P(B|A) + P(\\bar{A})P(B|\\bar{A}) で分母（観測全体）を計算する。',
        '③ ベイズ更新：P(A|B) = \\frac{P(A)P(B|A)}{P(B)} に代入し、0 < P(A|B) < 1 と直感のズレを確認する。'
      ]
    },
    integer_euclid: {
      mission: {
        goal: 'a, b, c を調整して「c が gcd(a, b) の倍数にならない（整数解なし）」状態を作れ',
        hint: 'a と b を偶数（例：a = 12, b = 8 で gcd = 4）にし、c を 4 の倍数以外（例：c = 3）にします。',
        check: function (p) {
          function gcd(x, y) { x = Math.abs(Math.round(x)); y = Math.abs(Math.round(y)); while (y) { const t = x % y; x = y; y = t; } return x; }
          const g = gcd(p.a, p.b);
          return g > 1 && (Math.round(p.c) % g !== 0);
        },
        sol: { a: 12, b: 8, c: 3 }
      },
      template: [
        '① 互除法実行：a = bq + r を余り 0 まで繰り返し gcd(a, b) を確定し、c が倍数か判定する。',
        '② 特殊解復元：余りの式を逆に代入して ax_{0} + by_{0} = c を満たす特殊解 (x_{0}, y_{0}) を 1 組得る。',
        '③ 一般解記述：辺々を引いて a(x − x_{0}) = −b(y − y_{0}) とし、互いに素の条件から整数 k を用いて表す。'
      ]
    },
    cubic: {
      mission: {
        goal: '係数 b を 0 以上にして「極値をもたない（単調増加／単調減少）」状態を作れ',
        hint: 'a > 0 のまま b ≥ 0 にすると導関数 f′(x) = 3ax² + b ≥ 0 となり極値が消滅します。',
        check: function (p) { return p.a * p.b >= 0 && Math.abs(p.a) >= 0.2; },
        sol: { a: 1, b: 0.5, c: 0 }
      },
      template: [
        '① 導関数計算：f′(x) = 3ax^{2} + b を求め、f′(x) = 0 の判別式 D で実数解の個数を判定する。',
        '② 増減表作成：D > 0 なら 2 解前後で f′(x) の符号が変わるため極値あり、D ≤ 0 なら極値なし。',
        '③ 変曲点活用：f″(x) = 0 の点に関して 3次曲線が点対称であることを検算に使う。'
      ]
    },
    trig_circle: {
      mission: {
        goal: '角周波数 ω = 2.0 にして、波の周期を初期値のちょうど半分（π）に縮めよ',
        hint: 'パラメータ w を 2.0 に合わせます。',
        check: function (p) { return Math.abs(p.w - 2.0) <= 0.08; },
        sol: { A: 1.5, w: 2.0, phi: 0 }
      },
      template: [
        '① 標準形整理：y = A\\sin(ωx + φ) = A\\sin ω(x + \\frac{φ}{ω}) の形に括る。',
        '② 3要素読取：振幅 |A|、周期 T = \\frac{2π}{|ω|}、x 軸方向の平行移動 −\\frac{φ}{ω} を明記する。',
        '③ 単位円確認：範囲内の最大・最小は単位円上の y 座標（sin）または x 座標（cos）の端点で決定する。'
      ]
    },
    circle_line: {
      mission: {
        goal: '直線 y = mx + k が円 x² + y² = r² にちょうど「接する（d = r）」臨界点へ合わせよ',
        hint: '中心 (0, 0) と直線の距離 d = |k|/√(1+m²) が半径 r と等しくなるよう k を調整します（r=2, m=0.75 なら k=2.5 は初期値より微調整、または m=0, k=2.0）。',
        check: function (p) {
          const d = Math.abs(p.k) / Math.sqrt(1 + p.m * p.m);
          return Math.abs(d - p.r) <= 0.08 && !(Math.abs(p.m - 0.75) < 0.02 && Math.abs(p.k - 2.5) < 0.02 && Math.abs(p.r - 2) < 0.02);
        },
        sol: { r: 2, m: 0, k: 2.0 }
      },
      template: [
        '① 距離立式：円の中心 (0, 0) と直線 mx − y + k = 0 の距離 d = \\frac{|k|}{\\sqrt{m^{2}+1}} を計算する。',
        '② 位置分類：d < r で 2 点交差、d = r で接する、d > r で共有点なし（判別式より計算が圧倒的に速い）。',
        '③ 弦の長さ：2 点交差時の弦長は三平方の定理 L = 2\\sqrt{r^{2} − d^{2}} で求める。'
      ]
    },
    exp_log: {
      mission: {
        goal: '底 a を 0 < a < 1 の範囲に下げて、指数・対数ともに「単調減少」へ反転させよ',
        hint: '底 a が 1 を下回ると（例：a = 0.5）、大小関係がすべて逆転します。',
        check: function (p) { return p.a > 0.2 && p.a <= 0.85; },
        sol: { a: 0.5, x0: 1 }
      },
      template: [
        '① 真数条件：対数を含む方程式・不等式では最初に「真数 > 0」「底 > 0, 底 ≠ 1」を宣言する。',
        '② 底の統一：底 a を揃え、a > 1 なら不等号そのまま、0 < a < 1 なら不等号を反転して外す。',
        '③ 逆関数検算：y = a^{x} と y = \\log_{a} x は直線 y = x に関して対称であることを図で確認する。'
      ]
    },
    integral_area: {
      mission: {
        goal: '切片 k を下げて直線と放物線の交点幅を狭め、面積 S を 1.0 以下にせよ（ただし共有点 2 個を保つ）',
        hint: 'k を 0.2〜0.5 付近まで下げると放物線と直線の囲む面積が小さくなります。',
        check: function (p) {
          const disc = p.m * p.m + 4 * p.a * p.k;
          if (disc <= 0.05) return false;
          const diff = Math.sqrt(disc) / p.a;
          const area = (p.a / 6) * diff * diff * diff;
          return area > 0.05 && area <= 1.0;
        },
        sol: { a: 1, m: 0.5, k: 0.2 }
      },
      template: [
        '① 交点立式：2 曲線の差 f(x) − g(x) = 0 の 2 解 α, β（α < β）を求める（解の公式または解と係数の関係）。',
        '② 1/6 公式適用：S = \\int_{α}^{β} |a(x−α)(x−β)| dx = \\frac{|a|}{6}(β − α)^{3} に代入する。',
        '③ 符号確認：面積は必ず正。上下関係と (β − α) = \\frac{\\sqrt{D}}{|a|} の 3 乗計算を検算する。'
      ]
    },
    sequence_rec: {
      mission: {
        goal: '公比 p を −1 < p < 0 にして、数列が特性解 α の周りを交互に振動しながら収束する状態を作れ',
        hint: 'p を −0.6 付近に動かすと、階段図がクモの巣状に内側へ巻き込みます。',
        check: function (p) { return p.p <= -0.2 && p.p > -0.95; },
        sol: { p: -0.6, q: 1, a1: 0.2 }
      },
      template: [
        '① 特性方程式：α = pα + q を解いて不動点 α = \\frac{q}{1−p}（p ≠ 1）を求める。',
        '② 等比化変形：a_{n+1} − α = p(a_{n} − α) と変形し、初項 a_{1} − α・公比 p の等比数列として解く。',
        '③ 検算確認：求めた一般項に n = 1, 2 を代入し、元の漸化式と一致することを確認する。'
      ]
    },
    linear_prog: {
      mission: {
        goal: '傾きパラメータ m を 2.2 以上にして、最適頂点が交点 B から y 軸上の頂点 C へ切り替わる条件を作れ',
        hint: '目的直線の傾き −1/m が境界 −1/2 より緩やか（m > 2）になると頂点 C が最大になります。',
        check: function (p) { return p.m >= 2.2; },
        sol: { k: 6, m: 2.5, lim: 6 }
      },
      template: [
        '① 領域図示：不等式群が定める凸多角形領域とすべての頂点座標を明示する。',
        '② 目的関数変形：k = x + my を y = −\\frac{1}{m}x + \\frac{k}{m} に直し、傾き −\\frac{1}{m} と境界の傾きを比較する。',
        '③ 最適値確定：領域と共有点をもつ最大の切片を与える頂点を特定し、座標と最大値 k を答える。'
      ]
    },
    locus_envelope: {
      mission: {
        goal: '曲率 a を 1.0 以上・本数 n を 24 以上にして、包絡線 y = ax² の境界をくっきり浮かび上がらせよ',
        hint: 'a ≥ 1.0、n ≥ 24 へ調整して直線群の隙間を詰めます。',
        check: function (p) { return p.a >= 1.0 && p.n >= 24; },
        sol: { t: 1.0, a: 1.1, n: 26 }
      },
      template: [
        '① 逆像法宣言：点 (x, y) が通過領域に属する ⇔ 方程式 at^{2} − 2axt + y = 0 が実数解 t をもつ。',
        '② 判別式計算：D/4 = a^{2}x^{2} − ay ≥ 0 より y ≤ ax^{2}（t に範囲があれば解の配置条件を課す）。',
        '③ 境界吟味：等号 D = 0 は包絡線 y = ax^{2} を与え、境界を含むか否かを明記して図示する。'
      ]
    },
    prob_markov: {
      mission: {
        goal: 'p + q > 1.2 にして、公比 r = 1 − p − q < 0 の「振動収束」モードへ入れよ',
        hint: '例えば p = 0.7, q = 0.7 にすると公比 r = −0.4 で交互に跳ねながら収束します。',
        check: function (p) { return (p.p + p.q) >= 1.25; },
        sol: { p: 0.75, q: 0.7, n: 6 }
      },
      template: [
        '① 確率定義：n 回目に状態 A にいる確率を P_{n} とおき、排反な残余状態 B を 1 − P_{n} と表す。',
        '② 漸化式立式：遷移図より P_{n+1} = (1 − p)P_{n} + q(1 − P_{n}) = (1 − p − q)P_{n} + q を得る。',
        '③ 一般項導出：特性解 α = \\frac{q}{p+q} で等比数列化し、n = 1 の初項と極限値で検算する。'
      ]
    },
    cubic_tangents: {
      mission: {
        goal: '点 P(a, b) を動かして、3次曲線へ接線が「3 本」引ける領域（曲線と変曲点接線の間）へ入れよ',
        hint: '例えば a = 1.4, b = −2.0 のように曲線と変曲点接線の間へ動かすと 3 本の接線が同時に現れます。',
        check: function (p) {
          const h0 = 3 * p.a + p.b / p.k;
          const ha = -p.a * p.a * p.a + 3 * p.a + p.b / p.k;
          return h0 * ha < -0.2;
        },
        sol: { a: 1.4, b: -2.0, k: 1.0 }
      },
      template: [
        '① 接線通過条件：接点 (t, f(t)) での接線が点 (a, b) を通る条件を t の 3 次方程式 h(t) = 0 に整理する。',
        '② 1対1対応宣言：3次曲線では異なる接点が同一接線を共有しないため「実数解の個数＝接線の本数」。',
        '③ 極値積判定：h′(t) = 0 の 2 解 t = 0, a での極値積 h(0)·h(a) の符号（負→3本、0→2本、正→1本）で分類する。'
      ]
    },
    vector_dot: {
      mission: {
        goal: 'なす角 deg を 90° にして内積 a·b = 0（直交条件）を実現せよ',
        hint: 'deg を 90° に合わせると正射影の長さがちょうど 0 になります。',
        check: function (p) { return Math.abs(p.deg - 90) <= 2; },
        sol: { ax: 2.5, blen: 2.2, deg: 90 }
      },
      template: [
        '① 内積定義：\\vec{a}·\\vec{b} = |\\vec{a}||\\vec{b}|\\cos θ = a_{1}b_{1} + a_{2}b_{2} の 2 表現を状況に応じて選ぶ。',
        '② 直交・正射影：垂直条件は \\vec{a}·\\vec{b} = 0、正射影ベクトルは \\frac{\\vec{a}·\\vec{b}}{|\\vec{a}|^{2}}\\vec{a} を用いる。',
        '③ 大きさ2乗展開：|\\vec{a} + t\\vec{b}|^{2} を 2 次式へ展開して最短距離・最小値を求める。'
      ]
    },
    complex_rot: {
      mission: {
        goal: '回転角 deg = 90°、拡大率 r = 1.0 にして純虚数 i の掛け算（90° 純回転）を再現せよ',
        hint: 'deg を 90°（r は 1.0 のまま）に合わせると、4回掛けて元の位置へ戻ります。',
        check: function (p) { return Math.abs(p.deg - 90) <= 3 && Math.abs(p.r - 1.0) <= 0.05; },
        sol: { r: 1.0, deg: 90, n: 6 }
      },
      template: [
        '① 極形式変換：複素数 z = r(\\cos θ + i\\sin θ) へ直し、絶対値 r と偏角 θ を取り出す。',
        '② ド・モアブル：z^{n} = r^{n}(\\cos nθ + i\\sin nθ) より回転拡大を n 回合成する。',
        '③ 幾何翻訳：点 α まわりの回転は z′ − α = r(\\cos θ + i\\sin θ)(z − α) で記述する。'
      ]
    },
    limit_squeeze: {
      mission: {
        goal: 'mode = 1（振動関数 x sin(ω/x)）へ切り替え、x を 0.15 以下まで絞って 0 への収束を確認せよ',
        hint: 'mode を 1 にし、x を 0.10 付近へ動かします。',
        check: function (p) { return Math.round(p.mode) === 1 && p.x <= 0.15; },
        sol: { x: 0.1, w: 3, mode: 1 }
      },
      template: [
        '① 上下評価：直接極限が求まらない項（例：|\\sin(ω/x)| ≤ 1）を単純な関数 g(x) ≤ f(x) ≤ h(x) で挟む。',
        '② 両端極限：\\lim g(x) = \\lim h(x) = L となることを示す。',
        '③ はさみうち宣言：はさみうちの原理より \\lim f(x) = L と結論づける（三角極限では弧度法を前提とする）。'
      ]
    },
    param_curve: {
      mission: {
        goal: 'サイクロイド（k = 0）のまま時刻 t を最高点 π (≈ 3.14) に合わせて速度を水平最大にせよ',
        hint: 'k = 0 のまま t を 3.14 付近へ調整します。',
        check: function (p) { return Math.round(p.k) === 0 && Math.abs(p.t - Math.PI) <= 0.12; },
        sol: { t: 3.14, r: 1, k: 0 }
      },
      template: [
        '① 媒介微分：x′(t), y′(t) を求め、接線の傾き \\frac{dy}{dx} = \\frac{y′(t)}{x′(t)}（x′ ≠ 0）を得る。',
        '② 面積・弧長：面積は ∫y·x′(t)dt、曲線の長さは L = ∫\\sqrt{(x′)^{2} + (y′)^{2}} dt で立式する。',
        '③ 根号処理：サイクロイドでは 1 − \\cos t = 2\\sin^{2}(t/2) を用いて絶対値付きで根号を外す。'
      ]
    },
    volume_rot: {
      mission: {
        goal: '分割数 n を 24 以上まで増やして、円盤スライスの和を真の回転体体積へ近づけよ',
        hint: 'n を 24〜28 に上げると階段の段差が滑らかになります。',
        check: function (p) { return p.n >= 24; },
        sol: { a: 1.1, b: 3, n: 26 }
      },
      template: [
        '① 断面積設定：回転軸に垂直な断面 x における回転半径 r(x) を求め、断面積 S(x) = π{r(x)}^{2} を書く。',
        '② 体積積分：区間 [a, b] で V = ∫_{a}^{b} S(x) dx = π∫_{a}^{b} {r(x)}^{2} dx を計算する。',
        '③ 次元検算：結果に π が付いていること、長さの 3 乗次元になっていることを確認する。'
      ]
    },
    conic_sections: {
      mission: {
        goal: '離心率 e を 1.2 以上に上げて、閉じた楕円から開いた「双曲線」へ相転移させよ',
        hint: 'e > 1（例：e = 1.4）にすると第 2 枝が現れます。',
        check: function (p) { return p.e >= 1.2; },
        sol: { e: 1.4, p: 1.8, deg: 45 }
      },
      template: [
        '① 定義立式：焦点 F と準線からの距離比 \\frac{PF}{PH} = e（または 2 焦点からの距離和・差一定）を置く。',
        '② 離心率分類：0 < e < 1 は楕円、e = 1 は放物線、e > 1 は双曲線であることを明記する。',
        '③ 標準形整理：極方程式 r = \\frac{ep}{1 − e\\cos θ} または直交標準形から頂点・焦点・漸近線を読む。'
      ]
    },
    space_vector: {
      mission: {
        goal: '法線傾き nx = 0, ny = 0 にして、完全に水平な平面 z = d を作れ',
        hint: 'nx と ny を両方 0.0 に合わせると法線ベクトルが z 軸と平行になります。',
        check: function (p) { return Math.abs(p.nx) <= 0.06 && Math.abs(p.ny) <= 0.06; },
        sol: { nx: 0, ny: 0, d: 0.5 }
      },
      template: [
        '① 法線抽出：平面 ax + by + cz = d の係数から法線ベクトル \\vec{n} = (a, b, c) を取り出す。',
        '② 垂線立式：点 P から平面へ下ろした垂線の足 H を \\vec{OH} = \\vec{OP} + t\\vec{n} とおいて代入する。',
        '③ 距離公式：最短距離は h = \\frac{|ax_{0} + by_{0} + cz_{0} − d|}{\\sqrt{a^{2} + b^{2} + c^{2}}} で検算する。'
      ]
    },
    complex_apollonius: {
      mission: {
        goal: '距離比 k をちょうど 1.0 に合わせて、アポロニウスの円を「垂直二等分線」へ開け',
        hint: 'k = 1.0 にスナップさせると半径が無限大になり直線へ相転移します。',
        check: function (p) { return Math.abs(p.k - 1.0) <= 0.04; },
        sol: { k: 1.0, ang: 50, d: 1.4 }
      },
      template: [
        '① 臨界分類：k = 1 のとき |z − α| = |z − β| は線分 αβ の垂直二等分線と別記する。',
        '② 2乗展開：k ≠ 1 のとき両辺 2 乗を (z − α)(\\bar{z} − \\bar{α}) で展開し、|z − c| = R の標準形へ平方完成する。',
        '③ 幾何確認：線分 αβ を k : 1 に内分・外分する 2 点が直径の両端であることを検算に使う。'
      ]
    },
    riemann_sum: {
      mission: {
        goal: '分割数 n を 30 以上に増やして、上界和と下界和の差 1/n を 0.035 以下に縮めよ',
        hint: 'n ≥ 30 へ上げると短冊が曲線 y = x^p にほぼ張り付きます。',
        check: function (p) { return p.n >= 30; },
        sol: { n: 32, p: 2.0, mode: 2 }
      },
      template: [
        '① 標準形変形：和から \\frac{1}{n} を括り出し、\\frac{1}{n}\\sum f(\\frac{k}{n}) の形を作る。',
        '② 積分変換：\\lim_{n→∞} \\frac{1}{n}\\sum_{k=1}^{n} f(\\frac{k}{n}) = ∫_{0}^{1} f(x)dx を適用する（積分区間に注意）。',
        '③ 不等式評価：有限の n では単調性から左端和・右端和で定積分を上下から挟む。'
      ]
    },
    projectile: {
      mission: {
        goal: '仰角 deg を 70° 以上に上げて、高い弾道で到達距離が縮む様子を再現せよ',
        hint: '45° が水平到達距離最大なので、70° 以上へ上げると高く上がる代わりに手前に落ちます。',
        check: function (p) { return p.deg >= 70; },
        sol: { v0: 20, deg: 75, g: 9.8 }
      },
      template: [
        '① 成分分解：水平方向は等速 x = (v_{0}\\cos θ)t、鉛直方向は等加速度 y = (v_{0}\\sin θ)t − \\frac{1}{2}gt^{2}。',
        '② 特徴量計算：最高点は v_{y} = 0、落下時刻は y = 0（t > 0）から求め、水平到達距離 R = \\frac{v_{0}^{2}\\sin 2θ}{g} を得る。',
        '③ 軌道消去：t を消去した放物線式から、最大到達角 θ = 45° と相補角（θ と 90°−θ）の一致を確認する。'
      ]
    },
    slope_friction: {
      mission: {
        goal: '斜面角 deg を増やして tan θ > μ（滑り出し条件）を超えさせよ',
        hint: '初期値 μ = 0.6 では臨界角は約 31.0° です。deg を 35° 以上に上げてみましょう。',
        check: function (p) { return Math.tan(p.deg * Math.PI / 180) > p.mu + 0.05; },
        sol: { deg: 40, mu: 0.6, m: 2 }
      },
      template: [
        '① 座標設定：斜面に平行・垂直な 2 軸をとり、重力 mg を mg\\sin θ と mg\\cos θ に分解する。',
        '② 垂直抗力：斜面垂直方向のつり合いより N = mg\\cos θ を確定する。',
        '③ 臨界判定：静止中は f = mg\\sin θ ≤ μN、滑り出し臨界は \\tan θ = μ、滑走中は動摩擦力 μ′N で運動方程式を立てる。'
      ]
    },
    circular_motion: {
      mission: {
        goal: '角速度 ω を 2.5 rad/s 以上に上げて、向心加速度 a = rω² を 10 m/s² 超にせよ',
        hint: 'w を 2.5 以上（r = 1.8 のままなら a = 11.25）へ上げます。',
        check: function (p) { return p.r * p.w * p.w >= 10.0; },
        sol: { r: 1.8, w: 2.6, deg: 45 }
      },
      template: [
        '① 運動学確認：速さ v = rω、中心向き加速度 a = rω^{2} = \\frac{v^{2}}{r} を明記する。',
        '② 中心方向立式：実在する力（重力・張力・垂直抗力等）の中心向き合力を m\\frac{v^{2}}{r} と等置する。',
        '③ 遠心力注意：回転系で遠心力を書く場合は静止つり合いとし、地上系の運動方程式と混ぜない。'
      ]
    },
    damping: {
      mission: {
        goal: '減衰比 ζ をちょうど 1.0（臨界減衰）または 1.2 以上（過減衰）にして振動を完全に止めよ',
        hint: 'zeta を 1.0 以上に上げるとオーバーシュートせずに 0 へ収束します。',
        check: function (p) { return p.zeta >= 0.98; },
        sol: { zeta: 1.0, w0: 2, x0: 1.5 }
      },
      template: [
        '① 運動方程式：mx″ + cx′ + kx = 0 を標準形 x″ + 2ζω_{0}x′ + ω_{0}^{2}x = 0 へ整理する。',
        '② 減衰分類：0 < ζ < 1 で減衰振動、ζ = 1 で臨界減衰（最速収束）、ζ > 1 で過減衰。',
        '③ 単振動接続：抵抗 0（ζ = 0）のとき固有角振動数 ω_{0} = \\sqrt{\\frac{k}{m}}・周期 T = \\frac{2π}{ω_{0}} に一致する。'
      ]
    },
    collision_e: {
      mission: {
        goal: '反発係数 e = 1.0（弾性衝突）にしてエネルギー損失を 0% にせよ',
        hint: 'e を 1.00 まで上げると等質量 m1 = 2 では球1が停止し球2へ速度が完全移譲されます。',
        check: function (p) { return p.e >= 0.98; },
        sol: { m1: 2, v1: 4, e: 1.0 }
      },
      template: [
        '① 運動量保存：正の向きを宣言し、m_{1}v_{1} + m_{2}v_{2} = m_{1}v_{1}′ + m_{2}v_{2}′ を立てる。',
        '② 跳ね返り式：v_{2}′ − v_{1}′ = e(v_{1} − v_{2}) を連立して衝突後速度 v_{1}′, v_{2}′ を解く。',
        '③ 損失確認：運動エネルギー減少量 ΔK = K_{前} − K_{後} を計算し、e = 1 で 0 になることを検算する。'
      ]
    },
    rigid_torque: {
      mission: {
        goal: '押す高さ h を 3.0m 以上・外力 F を 6N 以上にして「転倒」を引き起こせ',
        hint: '高い位置を押すとモーメント F·h が増大し、垂直抗力の作用点が右端を超えて倒れます。',
        check: function (p) { return p.h >= 3.0 && p.F >= 6.0; },
        sol: { F: 7.0, h: 3.2, mu: 0.55 }
      },
      template: [
        '① 力のつり合い：水平 f = F、鉛直 N = mg を立てる。',
        '② モーメント式：底面中央または右端を軸に F·h = N·x_{N} を立て、作用点 x_{N} を求める。',
        '③ 先滑り／先倒れ：滑り臨界 F_{slip} = μmg と転倒臨界 F_{tip} = \\frac{b}{h}mg の大小（μ と \\frac{b}{h}）を比較する。'
      ]
    },
    kepler_orbit: {
      mission: {
        goal: '位置角 deg を近日点（0° または 360° 付近）へ合わせ、速さが最大になる瞬間を捉えよ',
        hint: 'deg を 0° 付近（10° 以下または 350° 以上）へ動かします。',
        check: function (p) { return p.deg <= 10 || p.deg >= 350; },
        sol: { e: 0.5, deg: 0, a: 2.2 }
      },
      template: [
        '① 面積速度保存：近日点・遠日点では速度と動径が直交するため \\frac{1}{2}r_{1}v_{1} = \\frac{1}{2}r_{2}v_{2} を立てる。',
        '② エネルギー保存：\\frac{1}{2}mv^{2} − G\\frac{Mm}{r} = 一定 を連立して速度や軌道長半径 a を求める。',
        '③ 第3法則接続：公転周期は T^{2} = \\frac{4π^{2}}{GM}a^{3}（a = \\frac{r_{1}+r_{2}}{2}）から計算する。'
      ]
    },
    inertial_force: {
      mission: {
        goal: '加速度 a を負（−4.0 m/s² 以下）にして、急ブレーキで振り子が前方へ傾く挙動を再現せよ',
        hint: 'a を −4.0 以下にすると慣性力 −ma が右向き（進行方向）に働きます。',
        check: function (p) { return p.a <= -4.0; },
        sol: { a: -5.0, l: 2.0, frame: 0 }
      },
      template: [
        '① 座標系宣言：「加速度 a の台車に乗った観測者から見る」と明記し、慣性力 −ma を作図する。',
        '② 見かけの重力：重力 mg と慣性力 −ma の合力 mg′（g′ = \\sqrt{g^{2}+a^{2}}、傾き \\tan θ = \\frac{a}{g}）を求める。',
        '③ つり合い・周期：張力 T = mg′、単振り子周期 T_{osc} = 2π\\sqrt{\\frac{l}{g′}} を導く。'
      ]
    },
    moving_wedge: {
      mission: {
        goal: '進行度 prog = 1.0（完全分離後）にして、軽い台 M = 1.5kg 以下での反跳速度を確認せよ',
        hint: 'prog を 1.0、M を 1.5 以下に合わせます。',
        check: function (p) { return p.prog >= 0.96 && p.M <= 1.5; },
        sol: { M: 1.5, v0: 5.0, prog: 1.0 }
      },
      template: [
        '① 水平運動量保存：床との摩擦 0 より水平外力 0、よって mv_{0} = mv + MV（最高点では v = V = V_{c}）。',
        '② エネルギー保存：\\frac{1}{2}mv_{0}^{2} = \\frac{1}{2}mv^{2} + \\frac{1}{2}MV^{2} + mgh を連立する。',
        '③ 極限検算：M → ∞ で h_{max} → \\frac{v_{0}^{2}}{2g}（固定台）に一致することを確認する。'
      ]
    },
    two_body_spring: {
      mission: {
        goal: '2球の質量を等しく（m₁ = m₂ = 2.0kg）にして、重心中央の完全対称振動を作れ',
        hint: 'm1 と m2 を両方 2.0 に揃えます。',
        check: function (p) { return Math.abs(p.m1 - 2.0) <= 0.1 && Math.abs(p.m2 - 2.0) <= 0.1; },
        sol: { m1: 2.0, m2: 2.0, t: 1.4 }
      },
      template: [
        '① 重心運動：外力 0 より重心速度 V_{G} = \\frac{m_{1}v_{1}+m_{2}v_{2}}{m_{1}+m_{2}} は一定（等速直線運動）。',
        '② 相対単振動：運動方程式の差から換算質量 μ = \\frac{m_{1}m_{2}}{m_{1}+m_{2}} を得て周期 T = 2π\\sqrt{\\frac{μ}{k}} を求める。',
        '③ 振幅・最長最短：重心からの振幅比は A_{1}:A_{2} = m_{2}:m_{1}、ばね最長・最短時は 2 球が同速度 V_{G}。'
      ]
    },
    pv_gas: {
      mission: {
        goal: '比熱比 γ を 1.40（二原子分子）に下げて、断熱曲線の傾きが単原子より緩やかになることを確認せよ',
        hint: 'gam を 1.40 付近（1.45 以下）へ調整します。',
        check: function (p) { return p.gam <= 1.45; },
        sol: { T: 2.2, v2: 3.0, gam: 1.4 }
      },
      template: [
        '① 状態方程式：各点の状態を PV = nRT で結び、未知の P, V, T をすべて表す。',
        '② 第1法則適用：Q = ΔU + W（ΔU = nC_{V}ΔT、定積 W = 0、定圧 W = PΔV、等温 ΔU = 0、断熱 Q = 0）。',
        '③ ポアソン確認：断熱変化では PV^{γ} = 一定（γ = C_{P}/C_{V}）により等温線より急勾配になる。'
      ]
    },
    doppler_wave: {
      mission: {
        goal: '音源速度 vs を音速 340 m/s 以上に上げて衝撃波（マッハコーン）を発生させよ',
        hint: 'vs を 340 以上へ動かすと波面が重なり合って円錐状の衝撃波が形成されます。',
        check: function (p) { return p.vs >= 340; },
        sol: { vs: 370, vo: 0, f0: 440 }
      },
      template: [
        '① 向きと符号：音が進む向き（音源 S → 観測者 O）を正と定め、v_{s}, v_{o} の符号を確定する。',
        '② 公式適用：f = \\frac{V − v_{o}}{V − v_{s}}f_{0} に代入する（近づくなら高く、遠ざかるなら低く）。',
        '③ 反射・風注意：壁反射は「壁が受けた f′ をそのまま再放射する 2 段階」、風速 w は音速を V ± w へ置換する。'
      ]
    },
    young_slit: {
      mission: {
        goal: 'スリット間隔 d を 0.15mm 以下に狭めて、干渉縞の明線間隔 Δx を大きく広げよ',
        hint: 'Δx = Lλ/d なので d を小さくするほど縞間隔は広くなります。',
        check: function (p) { return p.d <= 0.15; },
        sol: { lam: 580, d: 0.12, L: 1.2 }
      },
      template: [
        '① 光路差近似：d ≪ L より幾何学的な経路差を Δl ≈ d\\frac{x}{L} と近似する。',
        '② 干渉条件：明線は Δl = mλ、暗線は Δl = (m + \\frac{1}{2})λ（m = 0, ±1, ±2…）より明線間隔 Δx = \\frac{Lλ}{d}。',
        '③ 媒質・薄膜：屈折率 n の媒質中では光学距離 nΔl（波長 λ/n）に置き換え、固定端反射の半波長ズレを確認する。'
      ]
    },
    lens: {
      mission: {
        goal: '物体距離 a を焦点距離 f より内側（a < f）に入れて「正立虚像」を作り出せ',
        hint: 'f = 80 のまま a を 55 以下へ近づけると、同じ側に大きな正立虚像が現れます。',
        check: function (p) { return p.a < p.f - 5; },
        sol: { a: 50, f: 80, h: 42 }
      },
      template: [
        '① 符号規則：凸レンズは f > 0（凹は f < 0）、実像は b > 0、虚像は b < 0 と符号を定義する。',
        '② 写像公式：\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f} から像の位置 b を求め、倍率 m = |\\frac{b}{a}| を計算する。',
        '③ 作図検算：光軸平行線→焦点、中心通過→直進の 2 本で実像（倒立）・虚像（正立）の整合を確認する。'
      ]
    },
    heat_engine: {
      mission: {
        goal: '二原子分子（cv = 2.5）へ切り替えて、単原子より熱効率 e が低下することを確認せよ',
        hint: 'cv を 2.5 に合わせると内部エネルギー変化が増え、同じ仕事 W に対する吸熱 Q_in が増えます。',
        check: function (p) { return p.cv >= 2.4; },
        sol: { pr: 2.5, vr: 2.5, cv: 2.5 }
      },
      template: [
        '① 各過程収支：1周の各過程で ΔU, W, Q = ΔU + W を表にまとめ、吸熱（Q > 0）過程だけを抽出する。',
        '② 正味の仕事：時計回りループの面積から W_{net} = ΣW = Q_{in} − Q_{out} を求める（ΔU_{total} = 0）。',
        '③ 熱効率計算：e = \\frac{W_{net}}{Q_{in}} を計算し、必ず 0 < e < 1 に収まることを検算する。'
      ]
    },
    standing_wave: {
      mission: {
        goal: 'open = 1（閉管モード）へ切り替え、基本振動 m = 1（管長 L = λ/4）を表示せよ',
        hint: 'open を 1、m を 1 に合わせます。',
        check: function (p) { return Math.round(p.open) === 1 && Math.round(p.m) === 1; },
        sol: { m: 1, phase: 0.6, open: 1 }
      },
      template: [
        '① 境界条件：固定端・閉口端は「節」、自由端・開口端は「腹」と作図して管内の半波長（または 1/4 波長）数を数える。',
        '② 波長決定：弦・開管は L = m\\frac{λ}{2}、閉管は L = (2k−1)\\frac{λ}{4} から固有波長 λ を求める。',
        '③ 振動数計算：v = fλ より固有振動数 f = \\frac{v}{λ} を得る（開口端補正 ΔL があるときは L → L + ΔL）。'
      ]
    },
    refraction_prism: {
      mission: {
        goal: '入射角 th1 を臨界角（約 41.8°）以上へ上げて「全反射」を発生させよ',
        hint: 'n1 = 1.5, n2 = 1.0 のまま th1 を 45° 以上にすると透過光が消えて全反射します。',
        check: function (p) { return p.n1 > p.n2 && Math.sin(p.th1 * Math.PI / 180) >= (p.n2 / p.n1) + 0.01; },
        sol: { th1: 50, n1: 1.5, n2: 1.0 }
      },
      template: [
        '① スネルの法則：法線との角 θ_{1}, θ_{2} について n_{1}\\sin θ_{1} = n_{2}\\sin θ_{2} を立てる。',
        '② 臨界角条件：n_{1} > n_{2} で θ_{2} = 90° となる境界 \\sin θ_{c} = \\frac{n_{2}}{n_{1}} を求める。',
        '③ 全反射判定：\\sin θ_{1} ≥ \\frac{n_{2}}{n_{1}} のとき透過光は消滅し、入射角＝反射角で全反射する。'
      ]
    },
    lorentz_mag: {
      mission: {
        goal: '磁束密度 B を 2.0 T 以上に強めて、サイクロトロン回転半径 r = mv/(qB) を半分以下に絞れ',
        hint: 'B を 2.0 以上へ上げると粒子がタイトな円／らせんを描きます。',
        check: function (p) { return p.B >= 2.0; },
        sol: { v: 1.8, B: 2.2, vz: 0.6 }
      },
      template: [
        '① 運動方程式：磁場に垂直な成分についてローレンツ力が向心力となるので m\\frac{v_{⊥}^{2}}{r} = qv_{⊥}B。',
        '② 半径と周期：r = \\frac{mv_{⊥}}{qB}、周期 T = \\frac{2πr}{v_{⊥}} = \\frac{2πm}{qB}（速さ v に依らない）。',
        '③ らせん pitch：磁場に平行な成分 v_{∥} は等速のまま進み、1 回転の進み幅は p = v_{∥}T。'
      ]
    },
    rlc_ac: {
      mission: {
        goal: '共振周波数 f0 = 70 Hz へ動かし、電源周波数 f を f0 に一致させて共振電流を最大化せよ',
        hint: 'f0 と f を両方 70 Hz（差 2 Hz 以内）に合わせるとリアクタンスが打ち消し合います。',
        check: function (p) { return p.f0 >= 65 && Math.abs(p.f - p.f0) <= 2; },
        sol: { f: 70, R: 15, f0: 70 }
      },
      template: [
        '① リアクタンス：X_{L} = ωL（位相 +\\frac{π}{2}）、X_{C} = \\frac{1}{ωC}（位相 −\\frac{π}{2}）を並べる。',
        '② インピーダンス：直列合成 Z = \\sqrt{R^{2} + (ωL − \\frac{1}{ωC})^{2}} より実効電流 I_{e} = \\frac{V_{e}}{Z}。',
        '③ 共振条件：ωL = \\frac{1}{ωC} すなわち f_{0} = \\frac{1}{2π\\sqrt{LC}} で Z = R（最小）・電流最大になる。'
      ]
    },
    coulomb_field: {
      mission: {
        goal: '電荷 q2 を正（+1.0 以上）にして、同符号電荷の中点に電場 0 の鞍点を作れ',
        hint: 'q2 を +1.0 付近へ動かすと、2つの正の山が向き合い中央に平らな鞍点が現れます。',
        check: function (p) { return p.q2 >= 0.9; },
        sol: { q2: 1.0, d: 2.4, q1: 1.0 }
      },
      template: [
        '① 電場と電位：点電荷の電場はベクトル E = k\\frac{|q|}{r^{2}}、電位はスカラー和 V = \\sum k\\frac{q_{i}}{r_{i}}。',
        '② 勾配関係：E = −\\frac{dV}{dx} より電位が極値・鞍点になる場所で電場 E = 0。',
        '③ 仕事計算：電荷 q を移動させる外力の仕事は経路に依らず W = q(V_{後} − V_{前}) で求める。'
      ]
    },
    capacitor_dc: {
      mission: {
        goal: '時定数 τ = RC を 20 ms 以上に伸ばし、充電がゆっくり進む過渡応答を作れ',
        hint: 'R × C ≥ 20（例：R = 5kΩ, C = 5μF で τ = 25ms）にします。',
        check: function (p) { return p.R * p.C >= 20; },
        sol: { R: 5, C: 5, t: 12 }
      },
      template: [
        '① 回路方程式：キルヒホッフ第 2 法則 E = RI + \\frac{Q}{C}（I = \\frac{dQ}{dt}）を立てる。',
        '② 極限状態：t = 0（直後）は Q = 0 より V_{C} = 0（導線扱い・最大電流 E/R）、t → ∞ は I = 0（断線扱い・Q = CE）。',
        '③ 時定数確認：τ = RC で 63.2% 充電され、5τ でほぼ定常状態に達する。'
      ]
    },
    faraday_emi: {
      mission: {
        goal: '磁場 B を 2.0 T 以上に強めて、磁気ブレーキによる終端速度を大幅に落とせ',
        hint: 'B ≥ 2.0 に上げると制動力が B² 倍に強まり、終端速度 v_t が急減します。',
        check: function (p) { return p.B >= 2.0; },
        sol: { B: 2.0, v: 3, R: 1.5 }
      },
      template: [
        '① 起電力と電流：ファラデーの法則 V = vBl とオームの法則 I = \\frac{vBl}{R} を立てる（向きはレンツの法則）。',
        '② 運動方程式：制動力 F_{mag} = IBl = \\frac{B^{2}l^{2}}{R}v より ma = F_{ext} − \\frac{B^{2}l^{2}}{R}v。',
        '③ 終端速度・収支：a = 0 より v_{t} = \\frac{F_{ext}R}{B^{2}l^{2}}、外力の仕事率 F_{ext}v_{t} = RI^{2} で検算する。'
      ]
    },
    photoelectric_bohr: {
      mission: {
        goal: '振動数 ν を仕事関数 W に対応する限界振動数以下へ下げ、光電子の飛び出しを完全に止めよ',
        hint: 'nu を 4.0 以下（または W を 4.0 以上）にすると hν < W となり K_max = 0 になります。',
        check: function (p) { return 0.4136 * p.nu < p.W - 0.1; },
        sol: { nu: 4.0, W: 2.3, I: 1.5 }
      },
      template: [
        '① 光電方程式：アインシュタインの関係式 K_{max} = hν − W = eV_{0} を宣言する。',
        '② 限界条件：K_{max} = 0 となる限界振動数 ν_{0} = \\frac{W}{h}（限界波長 λ_{0} = \\frac{hc}{W}）を求める。',
        '③ 粒子性整理：K_{max} と阻止電圧 V_{0} は振動数 ν のみで決まり、光の強さ I は光電流（電子数）のみを増やす。'
      ]
    },
    cap_switch: {
      mission: {
        goal: 'スイッチ切替（sw = 1）かつ等容量（C₁ = C₂）にして、ちょうど 50% がジュール熱に変わる状態を作れ',
        hint: 'sw = 1 のまま c1 と c2 を同じ値（例：c1 = 3, c2 = 3）に揃えます。',
        check: function (p) { return Math.round(p.sw) === 1 && Math.abs(p.c1 - p.c2) <= 0.05; },
        sol: { c1: 3, c2: 3, sw: 1 }
      },
      template: [
        '① 孤立島宣言：切替後に電池から孤立した極板グループを囲み、総電荷保存 Q_{1} + Q_{2} = Q_{0} を立てる。',
        '② 電位統一：並列最終状態では共通電位差 V_{f} より C_{1}V_{f} + C_{2}V_{f} = Q_{0} を解く。',
        '③ 熱収支計算：電池の仕事 W_{bat} = ΔU + Q_{J}（孤立系なら W_{bat} = 0）より Q_{J} = U_{0} − U_{f} を求める。'
      ]
    },
    matrix: {
      mission: {
        goal: '行列式 det = ad − bc がちょうど 0（平面が1直線へ潰れる特異行列）になるよう調整せよ',
        hint: '例えば a = 1.0, b = 1.0, c = 1.0, d = 1.0 のように2列を平行にすると面積倍率が 0 になります。',
        check: function (p) { return Math.abs(p.a * p.d - p.b * p.c) <= 0.08; },
        sol: { a: 1.0, b: 1.0, c: 1.0, d: 1.0 }
      },
      template: [
        '① 行列式計算：det(A) = ad − bc を求め、面積倍率と逆行列の存在（det ≠ 0）を判定する。',
        '② 固有方程式：det(A − λI) = λ^{2} − (a+d)λ + (ad−bc) = 0 から固有値 λ を求める。',
        '③ 固有ベクトル：(A − λI)\\vec{v} = \\vec{0} を解き、対角化 A = PDP^{-1} へ繋げる。'
      ]
    },
    custom_plot: {
      mission: {
        goal: '係数 a を負（−1.0 以下）にしてグラフを上下反転させよ',
        hint: 'パラメータ a を −1.0 以下に動かします。',
        check: function (p) { return p.a <= -1.0; },
        sol: { a: -1.5, b: 1.2, c: 0 }
      },
      template: [
        '① 特徴抽出：定義域・対称性（偶奇関数）・漸近線・切片を最初にチェックする。',
        '② 増減と凹凸：f′(x) = 0 で極値、f″(x) = 0 で変曲点を調べ、増減表を作る。',
        '③ 挙動検証：パラメータ a, b, c を動かして平行移動・伸縮・臨界点の移動を確認する。'
      ]
    },
    quad_roots_loc: {
      mission: {
        goal: '頂点 k と軸 m を調整して、開区間 (p, p+4) の「外」へ解を1つ以上追い出せ（条件未達にせよ）',
        hint: 'デフォルトでは区間内に2解があります。例えば軸 m = 1.0, k = −2.2 にして f(p) ≤ 0 を作ってみましょう。',
        check: function (p) {
          const q = p.p + 4.0;
          const f = function (x) { return (x - p.m) * (x - p.m) + p.k; };
          return !(p.k < -0.01 && p.m > p.p && p.m < q && f(p.p) > 0 && f(q) > 0);
        },
        sol: { m: 1.0, k: -2.2, p: 0.0 }
      },
      template: [
        '① グラフ設定：f(x) = (x − m)^{2} + k と平方完成し、軸 x = m と下に凸の形状を確認する。',
        '② 3条件立式：区間 (p, q) 内に異なる2解 ⇔ D > 0 かつ p < m < q かつ f(p) > 0, f(q) > 0 を連立する。',
        '③ 共通範囲：3 つの不等式の共通部分（および端点解の例外有無）を数直線上で確定する。'
      ]
    },
    data_corr: {
      mission: {
        goal: '外れ値 (x₀, y₀) を動かして、相関係数 r を 0.30 以下まで崩壊させよ',
        hint: '外れ値を右下（x₀ = 9.0, y₀ = 1.2）または左上（x₀ = 1.2, y₀ = 9.0）へ大きく飛ばします。',
        check: function (p) {
          const basePts = [[2,2.2],[3,2.8],[3.5,3.8],[4.5,4.2],[5.2,5.4],[6,5.8],[6.8,7.0],[7.5,7.3]];
          const pts = basePts.map(function (pt, idx) {
            const dy = ((idx % 2 === 0 ? 1 : -1) * 0.45 * p.noise);
            return [pt[0], Math.max(0.5, Math.min(9.5, pt[1] + dy))];
          });
          pts.push([p.ox, p.oy]);
          let mx = 0, my = 0;
          pts.forEach(function (q) { mx += q[0]; my += q[1]; });
          mx /= pts.length; my /= pts.length;
          let sxx = 0, syy = 0, sxy = 0;
          pts.forEach(function (q) { sxx += (q[0] - mx) * (q[0] - mx); syy += (q[1] - my) * (q[1] - my); sxy += (q[0] - mx) * (q[1] - my); });
          return (sxy / Math.max(1e-6, Math.sqrt(sxx * syy))) <= 0.30;
        },
        sol: { ox: 9.0, oy: 1.2, noise: 0.7 }
      },
      template: [
        '① 平均・偏差：\\bar{x}, \\bar{y} を求め、各データの偏差 (x_{i} − \\bar{x}), (y_{i} − \\bar{y}) を並べる。',
        '② 共分散と分散：s_{xy} = \\frac{1}{n}\\sum (x_{i}−\\bar{x})(y_{i}−\\bar{y}) と s_{x}, s_{y} を算出する。',
        '③ 相関係数評価：r = \\frac{s_{xy}}{s_{x}s_{y}} を求め、−1 ≤ r ≤ 1 と外れ値・変換不変性を確認する。'
      ]
    },
    trig_synth: {
      mission: {
        goal: '係数 a, b を調整して合成振幅 r = √(a² + b²) を 3.0 以上にし、かつ検証角 θ で最大値（y ≈ +r）を捉えよ',
        hint: '例えば a = 2.4, b = 2.4（r ≈ 3.39, α = 45°）にして θ = 45° に合わせると θ + α = 90° で最大値になります。',
        check: function (p) {
          const r = Math.hypot(p.a, p.b);
          const rad = p.th * Math.PI / 180;
          const val = p.a * Math.sin(rad) + p.b * Math.cos(rad);
          return r >= 3.0 && Math.abs(val - r) <= 0.12;
        },
        sol: { a: 2.4, b: 2.4, th: 45 }
      },
      template: [
        '① 振幅と偏角：点 (a, b) から r = \\sqrt{a^{2}+b^{2}} と \\cosα = a/r, \\sinα = b/r を確定する。',
        '② 単一正弦波化：a\\sinθ + b\\cosθ = r\\sin(θ + α) と合成する。',
        '③ 角の範囲確認：定義域から θ + α の動く範囲を単位円上に図示し、最大・最小を読み取る。'
      ]
    },
    stat_ci_test: {
      mission: {
        goal: '標本サイズ n を 360 以上に増やして、95% 信頼区間の片側幅 E を ±0.055 以下まで絞り込め',
        hint: 'n を 400 に上げると 1/√n が半分になり、片側幅 E が ±0.048 程度まで縮みます。',
        check: function (p) {
          const half = 1.96 * Math.sqrt(p.phat * (1 - p.phat) / p.n);
          return p.n >= 360 && half <= 0.055;
        },
        sol: { phat: 0.60, n: 400, p0: 0.50 }
      },
      template: [
        '① 正規近似：標本比率 p̂ の標準誤差 SE = \\sqrt{p̂(1−p̂)/n}（検定時は p_{0} を代入）を計算する。',
        '② 信頼区間：95% 信頼区間 p̂ − 1.96 SE ≤ p ≤ p̂ + 1.96 SE を構成する。',
        '③ 検定判定：z = (p̂ − p_{0})/SE_{0} を求め、|z| ≥ 1.96 なら有意水準 5% で帰無仮説 H_{0} を棄却する。'
      ]
    },
    convex_ineq: {
      mission: {
        goal: 'mode = 1（ジョルダンの不等式）へ切り替え、評価点 x = 0.8 で (2/π)x ≤ sin x ≤ x を表示せよ',
        hint: 'mode を 1 に切り替え、評価点 x を 0.5〜1.2 の範囲に合わせます。',
        check: function (p) { return p.mode >= 0.5 && p.x >= 0.5 && p.x <= 1.2; },
        sol: { mode: 1, t: 0.0, x: 0.8 }
      },
      template: [
        '① 2階導関数：f″(x) を計算し、対象区間での符号（下に凸 f″ > 0 / 上に凸 f″ < 0）を確定する。',
        '② 接線・割線：凹凸から「曲線と接線」または「曲線と2点割線」の上下関係を不等式で書き下す。',
        '③ 厳密検証：必要なら差 g(x) の増減表を添え、等号成立条件を明記して結論づける。'
      ]
    },
    vert_circle: {
      mission: {
        goal: '最下点初速 v₀ を √(5gl) 以上へ引き上げ、小球を 1 周通過させよ',
        hint: 'l = 1.0 m のとき √(5gl) = 7.00 m/s です。v₀ を 7.2 m/s 以上に上げてみましょう。',
        check: function (p) { return p.v0 >= Math.sqrt(5 * 9.8 * p.l); },
        sol: { v0: 7.2, l: 1.0, th: 180 }
      },
      template: [
        '① エネルギー保存：\\frac{1}{2}mv^{2} + mgl(1 − \\cosθ) = \\frac{1}{2}mv_{0}^{2} から速さ v^{2} を求める。',
        '② 中心方向運動方程式：m\\frac{v^{2}}{l} = T + mg\\cosθ に v^{2} を代入し張力 T を θ の式で表す。',
        '③ 臨界条件：最高点通過は T(π) ≥ 0（v_{0} ≥ \\sqrt{5gl}）、糸がたるむ瞬間は T = 0 を解く。'
      ]
    },
    thin_film: {
      mission: {
        goal: '膜厚 d を調整して反射強度 I/I₀ を 95% 以上（強め合い明線：2nd/λ ≈ m + 1/2）にせよ',
        hint: 'n = 1.35, λ = 560 nm なら d = 310 nm 付近で 2nd/λ ≈ 1.50（強度 100%）になります。',
        check: function (p) {
          const inten = Math.pow(Math.sin(Math.PI * (2 * p.n * p.d) / p.lam), 2);
          return inten >= 0.95;
        },
        sol: { d: 310, n: 1.35, lam: 560 }
      },
      template: [
        '① 光路差算出：媒質内の往復距離に屈折率 n を掛けて光路差 Δ L = 2nd\\cos r を立てる。',
        '② 固定端カウント：屈折率「小→大」の反射回数を数え、奇数回なら位相 π 反転（明暗入れ替え）を適用する。',
        '③ 極限検算：d → 0 で明線か暗線かを確認し、2nd\\cos r = (m + \\frac{1}{2})λ（または mλ）を確定する。'
      ]
    },
    nonlinear_iv: {
      mission: {
        goal: '電源 E と抵抗 R を調整して、電球の消費電力 P = IV を 3.0 W 以上へ引き上げよ',
        hint: '例えば E = 11.0 V, R = 10 Ω にすると負荷直線が上がり消費電力が 3.5 W を超えます。',
        check: function (p) {
          const bulbI = function (v) { return p.nBulb * (0.22 * Math.sqrt(Math.max(0, v)) + 0.012 * v); };
          let lo = 0, hi = p.E;
          for (let k = 0; k < 30; k++) {
            const mid = 0.5 * (lo + hi);
            if (bulbI(mid) < (p.E - mid) / p.R) lo = mid; else hi = mid;
          }
          const Vop = 0.5 * (lo + hi);
          return Vop * bulbI(Vop) >= 3.0;
        },
        sol: { E: 11.0, R: 10, nBulb: 1 }
      },
      template: [
        '① 回路方程式：キルヒホッフ第2法則 E = V + RI を立て、I = −\\frac{1}{R}V + \\frac{E}{R} へ整理する。',
        '② 負荷直線作図：V 切片 (E, 0) と I 切片 (0, E/R) を結び、電球の I-V 特性曲線との交点を読み取る。',
        '③ 消費電力・接続：交点 (V_{op}, I_{op}) から P = V_{op}I_{op} を算出（並列なら曲線縦2倍・直列なら横2倍）。'
      ]
    },
    rl_transient: {
      mission: {
        goal: '経過時刻 t を十分大きくして、電流が定常値 I_∞ = E/R の 95% 以上に達する定常状態を確認せよ',
        hint: 'L = 1.0 H, R = 2.0 Ω なら τ = 0.5 s なので、t を 2.0 s 以上へ進めると定常状態になります。',
        check: function (p) {
          const tau = p.L / p.R;
          return (1 - Math.exp(-p.t / tau)) >= 0.95;
        },
        sol: { L: 1.0, R: 2.0, t: 2.5 }
      },
      template: [
        '① 投入直後 (t=0)：コイルは電流急変を妨げるため I = 0（断線扱い）、逆起電力 V_{L} = E と確定する。',
        '② 定常状態 (t→∞)：dI/dt = 0 より V_{L} = 0（導線扱い）、I_{∞} = E/R となる。',
        '③ 過渡応答・エネルギー：時定数 τ = L/R と磁気エネルギー U = \\frac{1}{2}LI^{2} を計算する。'
      ]
    },
    bohr_decay: {
      mission: {
        goal: 'mode = 1（半減期モード）へ切り替え、残存率 N/N₀ をちょうど 12.5%（半減期 3 回分）に合わせよ',
        hint: 'mode = 1 にして半減期 T = 2、経過時間 t = 6（t/T = 3）に設定します。',
        check: function (p) {
          return p.mode >= 0.5 && Math.abs(Math.pow(0.5, p.ni / p.nf) - 0.125) < 0.01;
        },
        sol: { mode: 1, ni: 6, nf: 2 }
      },
      template: [
        '① 量子・振動数条件：2π r = n\\frac{h}{mv} と hν = \\frac{hc}{λ} = E_{i} − E_{f} を連立する。',
        '② 準位と系列：E_{n} = −\\frac{13.6}{n^{2}} eV から ΔE > 0 を計算し、n_{f} = 1(紫外)/2(可視)/3(赤外) を判定する。',
        '③ 半減期計算：N(t) = N_{0}(\\frac{1}{2})^{t/T} で残存数と崩壊数 N_{0} − N(t) を区別して求める。'
      ]
    }
    ,tri_five_centers: {
      mission: '頂点 A を動かして鈍角三角形をつくり、外心 O と垂心 H が三角形の外部へ飛び出す状態にせよ（ax ≥ 2.5 かつ ay ≤ 1.8）。',
      check: function (p) { return p.ax >= 2.5 && p.ay <= 1.8; },
      hint: '頂点 A の x を 2.8、y を 1.5 付近に合わせよう。',
      template: [
        '【1行目】外心 O を始点にとり、|OA| = |OB| = |OC| = R と置く。',
        '【2行目】OH = OA + OB + OC とおくと内積 AH·BC = |OC|² − |OB|² = 0 より H は垂心。',
        '【3行目】OG = (OA+OB+OC)/3 より OH = 3OG となり O, G, H は同一直線上で OG:GH = 1:2。'
      ]
    },
    circle_theorems: {
      mission: 'モードを「2（方べきの定理）」に切り替え、PA·PB = PT² の関係を表示させよ。',
      check: function (p) { return p.mode >= 1.5; },
      hint: 'モードつまみを 2 に合わせよう。',
      template: [
        '【1行目】接線 PT と弦 TA のなす角は接弦定理より ∠PTA = ∠PBT。',
        '【2行目】∠P 共通より △PAT ∽ △PTB が成り立つ。',
        '【3行目】対応辺の比 PA : PT = PT : PB より方べきの定理 PA·PB = PT²。'
      ]
    },
    boxplot_stats: {
      mission: '外れ値の位置を 95 以上に動かし、平均値だけが中央値から大きく右へ離れる状態を作れ。',
      check: function (p) { return p.out >= 95; },
      hint: '外れ値の位置を 95〜100 に動かそう。',
      template: [
        '【1行目】データを昇順に並べ、第1四分位数 Q₁・中央値 Q₂・第3四分位数 Q₃ を特定する。',
        '【2行目】四分位範囲 IQR = Q₃ − Q₁ は中央 50% の散らばりを表し外れ値に強い。',
        '【3行目】右端に外れ値があると総和が増えるため平均値のみが大きく右へ引っ張られる。'
      ]
    },
    wave_long_trans: {
      mission: '時刻位相 t/T を 0.25 以上へ進めて、縦波の「密」と横波表示の「右下がりゼロ点」が連動移動することを確認せよ。',
      check: function (p) { return p.phase >= 0.25; },
      hint: '時刻位相 t/T を 0.25 以上へ動かそう。',
      template: [
        '【1行目】媒質の右向き変位を +y、左向き変位を −y へ 90° 倒して横波表示 y(x) を描く。',
        '【2行目】y = 0 かつ右下がり（dy/dx < 0）の点が最も密、右上がり（dy/dx > 0）が最も疎。',
        '【3行目】波形を進行方向へ微小平行移動し、密の点の媒質速度が進行方向最大と判定する。'
      ]
    },
    pipe_string_res: {
      mission: '振動モードを m = 2 に上げ、弦・開管が「2倍音」なのに対し閉管が「3倍音」へ跳ぶことを確認せよ。',
      check: function (p) { return Math.round(p.m) >= 2; },
      hint: '振動モード m を 2 以上に合わせよう。',
      template: [
        '【1行目】境界条件（固定端・閉端＝節、自由端・開端＝腹）から L と λ の関係式を立てる。',
        '【2行目】弦・開管は L = m(λ/2) より f_m = m·v/(2L)（全整数倍音）。',
        '【3行目】閉管は L = (2m−1)(λ/4) より f_m = (2m−1)·v/(4L)（奇数倍音のみ）。'
      ]
    },
    shm_three_types: {
      mission: '重力 g を 2.4 m/s² 以下（月面級）に下げ、ばねの周期は不変で単振り子だけが遅くなる状態を作れ。',
      check: function (p) { return p.g <= 2.4; },
      hint: '重力 g を 1.6〜2.4 に下げて 3 本の周期バーを比較しよう。',
      template: [
        '【1行目】つり合い位置を原点にとり、運動方程式 ma = −Kx から復元力定数 K を求める。',
        '【2行目】水平・鉛直ばねは K = k より T = 2π√(m/k)（重力 g に無関係）。',
        '【3行目】単振り子は K = mg/l より質量 m が約分され T = 2π√(l/g)（質量 m に無関係）。'
      ]
    }
,
    sets_logic: {
      goal: 'mode = 2 に合わせて「P = Q（必要十分条件）」の完全一致状態を作れ',
      check: function (p) { return Math.round(p.mode) === 2; },
      hint: '関係 mode を 2 へ動かすと P と Q が完全に重なり両向きの矢印が真になる。',
      template: [
        '【1行目】条件 p, q の真理集合 P, Q を数直線またはベン図で表す。',
        '【2行目】P ⊂ Q なら p は十分条件、Q ⊂ P なら p は必要条件、P = Q なら必要十分条件と判定。',
        '【3行目】偽の場合は「仮定 p を満たすが結論 q を満たさない」具体的な反例を 1 つ明記する。'
      ]
    },
    deriv_origin: {
      goal: '刻み幅 h を 0.06 以下まで縮めて、赤い割線を青い接線へ一致させよ',
      check: function (p) { return p.h <= 0.06; },
      hint: '副尺 h を左端（0.02 付近）へ寄せると平均変化率が微分係数 2ka と一致する。',
      template: [
        '【1行目】定義式 f′(a) = lim_{h→0} (f(a+h) − f(a))/h を立てる。',
        '【2行目】分子を展開・整理して h でくくり、分母の h を約分して 0/0 の不定形を解消する。',
        '【3行目】残った式で h → 0 をとり、接線の傾き f′(a) を確定する。'
      ]
    },
    integ_origin: {
      goal: '短冊幅 Δx を 0.08 以下へ縮め、ΔS/Δx と曲線高さ f(x) の一致を確認せよ',
      check: function (p) { return p.dx <= 0.08; },
      hint: 'Δx を 0.05〜0.08 まで小さくして左上の 2 つの数値を比べよう。',
      template: [
        '【1行目】面積関数 S(x) = ∫_{a}^{x} f(t)dt に対し、増分 ΔS を幅 Δx の短冊で上下から挟む。',
        '【2行目】Δx で割って Δx → 0 とすると S′(x) = f(x)（微積分学の基本定理）が成立する。',
        '【3行目】原始関数 F(x) を用いて ∫_{a}^{b} f(x)dx = F(b) − F(a) で面積を計算する。'
      ]
    },
    counting_pc: {
      goal: 'r = 3・mode = 1（組合せ C）にして、P と C が 3! = 6 倍開くことを確認せよ',
      check: function (p) { return Math.round(p.r) >= 3 && Math.round(p.mode) === 1; },
      hint: '選ぶ数 r を 3 以上、強調 mode を 1（組合せ）に合わせよう。',
      template: [
        '【1行目】「重複を許すか」と「順序を区別するか」の 2 条件を問題文から切り分ける。',
        '【2行目】重複OK・順ありは n^{r}、重複NG・順ありは _{n}P_{r} を用いる。',
        '【3行目】順序を区別しない場合は、r 個の並べ替え r! で割って _{n}C_{r} = _{n}P_{r}/r! とする。'
      ]
    },
    kinematics_vt: {
      goal: '加速度 a を負にして「途中で折り返す（v < 0 の負面積）」状態を作れ',
      check: function (p) { return p.a < 0 && (p.v0 + p.a * p.t) < 0; },
      hint: '加速度 a を −2 付近に下げ、時間 t を大きくして速度が 0 を下回る領域を作ろう。',
      template: [
        '【1行目】初速度の向きを正として v-t グラフ（切片 v_{0}、傾き a）を描く。',
        '【2行目】傾きより v = v_{0} + at、台形面積より x = v_{0}t + (1/2)at^{2} を立てる。',
        '【3行目】時間が不明な場合は v^{2} − v_{0}^{2} = 2ax を用い、折り返し時は v = 0 で区間を分ける。'
      ]
    },
    force_balance: {
      goal: '斜め上の力 F と角度 θ を上げ、垂直抗力 N = 0（床から浮く臨界）を達成せよ',
      check: function (p) { return (p.m * 9.8 - p.F * Math.sin(p.deg * Math.PI / 180)) <= 0.1; },
      hint: 'F を 22〜25 N、角度 θ を 60° 以上（または質量 m を小さく）して Fsinθ ≥ mg にしよう。',
      template: [
        '【1行目】注目物体に働く重力と接触力をすべて図示し、斜めの力 F を Fcosθ と Fsinθ へ分解する。',
        '【2行目】鉛直方向のつり合い N + Fsinθ = mg より N = mg − Fsinθ を求める。',
        '【3行目】離床条件は N = 0（Fsinθ ≥ mg）。つり合いと作用反作用は対象物体で区別する。'
      ]
    },
    work_energy: {
      goal: 'なす角 θ = 90° にして「力を加えても仕事 W = 0（ΔK = 0）」を確認せよ',
      check: function (p) { return p.deg >= 89; },
      hint: 'なす角 θ を 90° まで回して F-x 面積と ΔK ゲージが 0 になるのを確認しよう。',
      template: [
        '【1行目】移動方向と平行な力の成分 Fcosθ をとり、仕事 W = Fxcosθ（F-x 面積）を計算する。',
        '【2行目】運動エネルギー変化 ΔK = (1/2)mv^{2} − (1/2)mv_{0}^{2} = W_{全} を立式する。',
        '【3行目】直交力は W = 0、動摩擦力などは負の仕事 −μ′Nx としてエネルギー収支に入れる。'
      ]
    },
    ohm_kirchhoff: {
      goal: 'mode = 1（並列）に切替え、両抵抗の電圧 E が共通で電流が逆比分配になることを確認せよ',
      check: function (p) { return Math.round(p.mode) === 1; },
      hint: '接続 mode を 1（並列）にして 2 本の電位落差と電流 I₁, I₂ を見比べよう。',
      template: [
        '【1行目】電池の負極を 0 V とし、各点の電位を色分けして電位の高低マップを描く。',
        '【2行目】直列は電流共通で E = (R_{1}+R_{2})I、並列は電圧共通で I = E/R_{1} + E/R_{2} を立式する。',
        '【3行目】複雑な回路では分岐点の第 1 法則と閉回路の第 2 法則を連立して解く。'
      ]
    }
  };

  global.VERNIER_MISSIONS = DATA;

  const DRILLS = {
    quadratic: {
      q: 'y = (x − 2)² − 1 の閉区間 [0, 2] における最小値と最大値を求めよ。',
      ans: '最小値 −1 (x=2)、最大値 3 (x=0)',
      exp: '軸 x = 2 は区間の右端なので x = 2 で最小値 −1、最も遠い左端 x = 0 で最大値 (0−2)²−1 = 3。',
      params: { a: 1, p: 2.0, q: -1.0 }
    },
    normal_dist: {
      q: 'X 〜 N(50, 10²) のとき、x = 70 の標準化 Z 値と上位割合の目安は？',
      ans: 'Z = +2.0（上位約 2.3%）',
      exp: 'Z = (70 − 50)/10 = +2.0。標準正規分布で Z ≥ 2 の上側確率は約 2.3%。',
      params: { mu: 0, sig: 1, x: 2.0 }
    },
    trig_triangle: {
      q: 'a = 4, b = 4, C = 60° の三角形の辺 c と外接円半径 R は？',
      ans: 'c = 4、R = 4/√3',
      exp: '正三角形になるため c = 4。正弦定理 2R = 4/sin60° = 8/√3 より R = 4/√3。',
      params: { a: 4, b: 4, C: 60 }
    },
    prob_bayes: {
      q: '有病率 10%、感度 90%、偽陽性率 10% の検査で陽性だったとき、本当に病気の確率は？',
      ans: '50%（9/18）',
      exp: '真陽性 0.1×0.9 = 0.09、偽陽性 0.9×0.1 = 0.09。よって 0.09/(0.09+0.09) = 1/2 = 50%。',
      params: { prior: 0.10, sens: 0.90, fpr: 0.10 }
    },
    integer_euclid: {
      q: '1次不定方程式 7x + 5y = 1 の整数解を 1 組見つけよ。',
      ans: 'x = −2, y = 3（または x = 3, y = −4）',
      exp: '7×(−2) + 5×3 = −14 + 15 = 1。一般解は x = −2 + 5k, y = 3 − 7k。',
      params: { a: 7, b: 5, c: 1 }
    },
    quad_roots_loc: {
      q: 'x² − 4x + c = 0 が開区間 (0, 4) 内に異なる 2 解をもつ整数 c の範囲は？',
      ans: '0 < c < 4（整数なら c = 1, 2, 3）',
      exp: '軸 x = 2 は区間内。D/4 = 4 − c > 0 かつ f(0) = f(4) = c > 0 より 0 < c < 4。',
      params: { m: 2.0, k: -1.0, p: 0.0 }
    },
    data_corr: {
      q: '共分散 s_xy = 6、標準偏差 s_x = 3, s_y = 4 のとき相関係数 r は？',
      ans: 'r = 0.5',
      exp: 'r = s_xy / (s_x s_y) = 6 / (3 × 4) = 0.5。中程度の正の相関。',
      params: { ox: 5.0, oy: 5.0, noise: 1.0 }
    },
    cubic: {
      q: 'f(x) = x³ − 3x の極大値と極小値を求めよ。',
      ans: '極大値 2 (x=−1)、極小値 −2 (x=1)',
      exp: 'f′(x) = 3x² − 3 = 0 より x = ±1。代入して f(−1) = 2, f(1) = −2。',
      params: { a: 1, b: 0, c: -3 }
    },
    trig_circle: {
      q: '0 ≤ θ < 2π で sinθ = 1/2 を満たす角 θ をすべて求めよ。',
      ans: 'θ = π/6, 5π/6（30°, 150°）',
      exp: '単位円上で高さ y = 1/2 の水平線と交わる第1・第2象限の 2 点。',
      params: { deg: 30, freq: 1, amp: 1 }
    },
    circle_line: {
      q: '円 x² + y² = 5 と直線 y = 2x + k が接するときの k の値は？',
      ans: 'k = ±5',
      exp: '原点との距離 d = |k|/√(2²+1²) = |k|/√5 = √5 より |k| = 5。',
      params: { r: 2.2, m: 2.0, k: 2.2 }
    },
    exp_log: {
      q: 'log₂ 8 + log₂ (1/2) の値を暗算で求めよ。',
      ans: '2',
      exp: 'log₂ 8 = 3、log₂ (2⁻¹) = −1。和は 3 − 1 = 2。',
      params: { base: 2.0, x: 2.0 }
    },
    integral_area: {
      q: '放物線 y = x² − 2x と x 軸で囲まれる面積 S を 1/6 公式で求めよ。',
      ans: 'S = 4/3',
      exp: '交点は x = 0, 2。S = (1/6)×1×(2 − 0)³ = 8/6 = 4/3。',
      params: { a: 1, b: -2, c: 0 }
    },
    sequence_rec: {
      q: 'a₁ = 3, a_{n+1} = 2a_n − 1 の特性解 α と一般項 a_n は？',
      ans: 'α = 1、a_n = 2ⁿ + 1',
      exp: 'α = 2α − 1 ⇒ α = 1。a_{n+1} − 1 = 2(a_n − 1) より a_n − 1 = 2·2^{n−1} = 2ⁿ。',
      params: { p: 0.5, q: 1.0, a0: 3.0 }
    },
    linear_prog: {
      q: 'x ≥ 0, y ≥ 0, x + y ≤ 4 の領域で k = 2x + y の最大値は？',
      ans: '最大値 8（x = 4, y = 0）',
      exp: '端点 (0,0), (4,0), (0,4) を代入すると k = 0, 8, 4。よって (4,0) で最大 8。',
      params: { c1: 2.0, c2: 1.0, k: 4.0 }
    },
    locus_envelope: {
      q: '直線 y = 2tx − t² がすべての実数 t を動くとき、通過領域の境界放物線は？',
      ans: 'y ≤ x²（境界 y = x²）',
      exp: 't² − 2xt + y = 0 が実数 t をもつ条件 D/4 = x² − y ≥ 0 より y ≤ x²。',
      params: { t: 1.0, x0: 1.0 }
    },
    prob_markov: {
      q: 'A→B 確率 1/2、B→A 確率 1/2 のとき、定常確率 P_∞(A) と公比 r は？',
      ans: 'P_∞(A) = 1/2、公比 r = 0（1回で定常到達）',
      exp: 'r = 1 − 0.5 − 0.5 = 0、P_∞ = q/(p+q) = 0.5/1.0 = 0.5。',
      params: { p: 0.50, q: 0.50, n: 2 }
    },
    cubic_tangents: {
      q: 'y = x³ − 3x に点 (0, b) から接線がちょうど 3 本引ける b の条件は？',
      ans: 'b = 0 のみ（y 軸上は変曲点を通る境界のみ）',
      exp: '接点 t の方程式 2t³ + b = 0 は常に実数解 1 個。y 軸上からは変曲点以外 1 本しか引けない。',
      params: { a: 0.0, b: 0.0, t: 1.0 }
    },
    trig_synth: {
      q: 'y = sinθ + √3 cosθ（0 ≤ θ ≤ π）の最大値と最小値を求めよ。',
      ans: '最大値 2 (θ=π/6)、最小値 −√3 (θ=π)',
      exp: 'y = 2sin(θ + π/3)。π/3 ≤ θ + π/3 ≤ 4π/3 より最大 2、最小 2sin(4π/3) = −√3。',
      params: { a: 1.0, b: 1.7, th: 30 }
    },
    stat_ci_test: {
      q: 'n = 400 で p̂ = 0.50 のとき、95% 信頼区間の片側幅 E（1.96√(p̂(1−p̂)/n)）は？',
      ans: '±0.049（約 ±5%）',
      exp: '√(0.25/400) = 0.5/20 = 0.025。1.96 × 0.025 = 0.049。',
      params: { phat: 0.50, n: 400, p0: 0.50 }
    },
    vector_dot: {
      q: '|a| = 2, |b| = 3 でなす角 60° のとき、内積 a·b と |a − b|² は？',
      ans: 'a·b = 3、|a − b|² = 7',
      exp: 'a·b = 2×3×(1/2) = 3。|a−b|² = 4 − 2(3) + 9 = 7。',
      params: { ax: 2.0, bx: 1.5, by: 2.6 }
    },
    complex_rot: {
      q: '点 z = 1 + i を原点中心に +90° 回転した複素数 w は？',
      ans: 'w = −1 + i',
      exp: '90° 回転は i 倍。w = i(1 + i) = i + i² = −1 + i。',
      params: { r: 1.4, th: 45, rot: 90 }
    },
    limit_squeeze: {
      q: 'lim(x→0) (sin 3x) / x の値を求めよ。',
      ans: '3',
      exp: '3 × (sin 3x)/(3x) へ変形し、3x → 0 で (sin u)/u → 1 より 3×1 = 3。',
      params: { k: 3.0, x: 0.1 }
    },
    param_curve: {
      q: 'x = 2cos t, y = 2sin t で t = π/4 の点の接線の傾き dy/dx は？',
      ans: '−1',
      exp: 'dy/dx = (2cos t)/(−2sin t) = −1/tan(π/4) = −1。',
      params: { t: 0.78, a: 2.0, b: 2.0 }
    },
    volume_rot: {
      q: 'y = x（0 ≤ x ≤ 2）を x 軸周りに 1 回転させた円錐の体積 V は？',
      ans: 'V = 8π/3',
      exp: 'V = π ∫₀² x² dx = π [x³/3]₀² = 8π/3（底面積 4π × 高さ 2 ÷ 3 と一致）。',
      params: { a: 1.0, b: 2.0 }
    },
    conic_sections: {
      q: '楕円 x²/25 + y²/9 = 1 の焦点の座標と離心率 e は？',
      ans: '焦点 (±4, 0)、離心率 e = 4/5 = 0.8',
      exp: 'c = √(25 − 9) = 4。離心率 e = c/a = 4/5。',
      params: { e: 0.8, p: 2.0 }
    },
    space_vector: {
      q: '法線ベクトル n = (1, 1, 1) で点 (1, 0, 0) を通る平面の方程式は？',
      ans: 'x + y + z = 1',
      exp: '1(x − 1) + 1(y − 0) + 1(z − 0) = 0 より x + y + z = 1。',
      params: { nx: 1, ny: 1, nz: 1 }
    },
    complex_apollonius: {
      q: '|z − 0| = 2|z − 3| を満たす点 z の軌跡（アポロニウスの円）の直径の両端は？',
      ans: 'z = 2 と z = 6（中心 4、半径 2）',
      exp: '0 と 3 を 2:1 に内分する点 2、外分する点 6 が直径の両端。',
      params: { k: 2.0, ang: 45, d: 1.5 }
    },
    riemann_sum: {
      q: 'lim(n→∞) (1/n) Σ(k=1..n) (k/n)² を定積分へ変換して値を求めよ。',
      ans: '1/3',
      exp: '∫₀¹ x² dx = [x³/3]₀¹ = 1/3。',
      params: { n: 24, p: 2.0 }
    },
    convex_ineq: {
      q: '下に凸の不等式 eˣ ≥ 1 + x を用いて、e^{0.1} の下界を見積もれ。',
      ans: 'e^{0.1} ≥ 1.1',
      exp: 'x = 0.1 を代入して e^{0.1} ≥ 1 + 0.1 = 1.1（実測約 1.105）。',
      params: { mode: 0, t: 0.0, x: 0.1 }
    },
    projectile: {
      q: '初速 v₀ = 20 m/s、仰角 30°（g = 10 m/s²）の最高点到達時間 t と高さ H は？',
      ans: 't = 1.0 s、H = 5.0 m',
      exp: 'v_y0 = 20 sin30° = 10 m/s。t = 10/10 = 1 s、H = 10²/(2×10) = 5 m。',
      params: { v0: 20, deg: 30, g: 10 }
    },
    slope_friction: {
      q: '静止摩擦係数 μ = 1/√3 の斜面で物体が滑り始める臨界角 θ は？',
      ans: 'θ = 30°',
      exp: 'tanθ = μ = 1/√3 より θ = 30°。',
      params: { deg: 30, mu: 0.58 }
    },
    circular_motion: {
      q: '半径 r = 2 m を速さ v = 4 m/s で等速円運動する質量 1 kg の物体の向心力は？',
      ans: '8 N',
      exp: 'F = mv²/r = 1 × 4² / 2 = 8 N。',
      params: { r: 2.0, omega: 2.0 }
    },
    damping: {
      q: '自然角振動数 ω₀ = 2 rad/s のとき、臨界減衰（最短収束）となる減衰係数 γ は？',
      ans: 'γ = 2',
      exp: '臨界減衰条件 ζ = γ/ω₀ = 1 より γ = ω₀ = 2。',
      params: { w0: 2.0, zeta: 1.0 }
    },
    collision_e: {
      q: '同質量 m の球が速さ v₀ で静止球へ反発係数 e = 1 で正面衝突した後の 2 球の速度は？',
      ans: '衝突球 0、静止球 v₀（速度完全交換）',
      exp: 'v₁′ = (1−e)v₀/2 = 0、v₂′ = (1+e)v₀/2 = v₀。',
      params: { m1: 2.0, m2: 2.0, e: 1.0 }
    },
    rigid_torque: {
      q: '支点から左 2 m に 30 N のおもりがある棒を、右 3 m の力でつり合わせるには何 N 必要か？',
      ans: '20 N',
      exp: 'モーメントのつり合い 2 × 30 = 3 × F より F = 20 N。',
      params: { F: 20, r: 3.0, deg: 90 }
    },
    kepler_orbit: {
      q: '近日点距離 r₁ = 1、遠日点距離 r₂ = 3 の楕円軌道で、近日点速さは遠日点の何倍か？',
      ans: '3 倍',
      exp: '面積速度一定 r₁v₁ = r₂v₂ より v₁/v₂ = r₂/r₁ = 3/1 = 3 倍。',
      params: { e: 0.5, a: 2.0 }
    },
    inertial_force: {
      q: '加速度 a = g (= 9.8 m/s²) で水平加速する電車内の振り子が傾く角 θ は？',
      ans: 'θ = 45°',
      exp: 'tanθ = ma/mg = a/g = 1 より θ = 45°。',
      params: { a: 9.8, g: 9.8 }
    },
    moving_wedge: {
      q: '質量 m の球が速さ v₀ で同質量 m の静止台へ乗り上げ、最高点に達したときの共通速度 V は？',
      ans: 'V = v₀/2',
      exp: '水平運動量保存 mv₀ = (m + m)V より V = v₀/2。',
      params: { m: 1.0, M: 1.0, v0: 4.0 }
    },
    two_body_spring: {
      q: '質量 m と 3m をばねで繋いで重心系で振動させるとき、振幅の比 A₁ : A₂ は？',
      ans: '3 : 1（質量の逆比）',
      exp: 'm A₁ = 3m A₂ より A₁ : A₂ = 3 : 1。軽い方が大きく振れる。',
      params: { m1: 1.0, m2: 3.0, t: 1.0 }
    },
    vert_circle: {
      q: '長さ l = 1.0 m の糸（g = 9.8）で 1 周通過できる最下点初速の最小値は約何 m/s か？',
      ans: '√(5×9.8×1) = 7.0 m/s',
      exp: 'v₀ = √(5gl) = √49 = 7.0 m/s。',
      params: { v0: 7.0, l: 1.0, th: 180 }
    },
    pv_gas: {
      q: '定圧 P = 2.0×10⁵ Pa で体積が 1.0 L から 3.0 L へ膨張したときの気体の仕事 W は？',
      ans: '400 J',
      exp: 'W = PΔV = 2.0×10⁵ × (2.0×10⁻³) = 400 J。',
      params: { T: 2.0, v2: 3.0 }
    },
    doppler_wave: {
      q: '音速 V = 340 m/s、音源 680 Hz が速さ 170 m/s で近づくときの観測振動数 f′ は？',
      ans: '1360 Hz（2倍）',
      exp: 'f′ = 680 × 340 / (340 − 170) = 680 × 2 = 1360 Hz。',
      params: { vs: 0.5, f0: 1.0 }
    },
    young_slit: {
      q: 'ヤング実験でスリット間隔 d を 2 倍にし、スクリーン距離 L を 2 倍にすると明線間隔 Δx は？',
      ans: '変わらない（1倍）',
      exp: 'Δx = Lλ/d。分子・分母とも 2 倍なので約分されて不変。',
      params: { d: 2.0, L: 2.0, lam: 0.5 }
    },
    lens: {
      q: '焦点距離 f = 20 cm の凸レンズの前方 a = 60 cm に物体を置いたときの像の位置 b と倍率は？',
      ans: 'b = 30 cm（実像）、倍率 0.5 倍',
      exp: '1/60 + 1/b = 1/20 ⇒ 1/b = 2/60 = 1/30 ⇒ b = 30 cm、m = 30/60 = 0.5。',
      params: { a: 60, f: 20, h: 40 }
    },
    heat_engine: {
      q: '高温熱源から 500 J 吸収し、低温熱源へ 300 J 放出した熱機関の仕事 W と効率 e は？',
      ans: 'W = 200 J、効率 e = 40%（0.40）',
      exp: 'W = 500 − 300 = 200 J。e = W/Q_in = 200/500 = 0.40。',
      params: { th: 500, tc: 300 }
    },
    standing_wave: {
      q: '長さ L = 1.0 m の弦に腹が 2 個の定常波（2倍振動）ができたときの波長 λ は？',
      ans: 'λ = 1.0 m',
      exp: 'L = 2 × (λ/2) = λ より λ = 1.0 m。',
      params: { n: 2, L: 1.0 }
    },
    refraction_prism: {
      q: '屈折率 n = √2 のガラスから空気へ出るとき、全反射が始まる臨界角 θ_c は？',
      ans: 'θ_c = 45°',
      exp: 'sinθ_c = 1/n = 1/√2 より θ_c = 45°。',
      params: { n: 1.41, inc: 45 }
    },
    thin_film: {
      q: '屈折率 n = 1.5 の空気中薄膜に波長 λ = 600 nm が垂直入射し最小厚さで強め合う膜厚 d は？',
      ans: 'd = 100 nm',
      exp: 'm = 0 の明線条件 2nd = λ/2 ⇒ 2×1.5×d = 300 ⇒ d = 100 nm。',
      params: { d: 100, n: 1.50, lam: 600 }
    },
    lorentz_mag: {
      q: '一様磁場中で荷電粒子の速さ v を 2 倍にすると、円軌道半径 r と周期 T はどうなるか？',
      ans: '半径 r は 2 倍、周期 T は変わらない',
      exp: 'r = mv/qB ∝ v だが、T = 2πm/qB は v を含まない。',
      params: { v: 2.0, B: 1.0 }
    },
    rlc_ac: {
      q: 'L = 1 H, C = 1/4 F の RLC 直列回路の共振角周波数 ω₀ は？',
      ans: 'ω₀ = 2 rad/s',
      exp: 'ω₀ = 1/√(LC) = 1/√(1/4) = 2 rad/s。',
      params: { w: 2.0, R: 1.0 }
    },
    coulomb_field: {
      q: '点電荷 q からの距離 r を 3 倍にすると、電場の強さ E と電位 V はそれぞれ何倍になるか？',
      ans: '電場 E は 1/9 倍、電位 V は 1/3 倍',
      exp: 'E = kq/r² ∝ 1/r²、V = kq/r ∝ 1/r。',
      params: { q1: 2.0, q2: -2.0 }
    },
    capacitor_dc: {
      q: '電池に繋いだまま極板間距離 d を 2 倍にすると、電気容量 C と蓄電電荷 Q はどうなるか？',
      ans: 'C は 1/2 倍、Q も 1/2 倍',
      exp: 'C = εS/d が 1/2 倍。電池接続で V 一定なので Q = CV も 1/2 倍。',
      params: { d: 2.0, eps: 1.0 }
    },
    faraday_emi: {
      q: '磁束密度 B = 0.5 T、長さ l = 2 m の導体棒を速さ v = 4 m/s で動かした誘導起電力 V は？',
      ans: 'V = 4.0 V',
      exp: 'V = vBl = 4 × 0.5 × 2 = 4.0 V。',
      params: { v: 4.0, B: 0.5 }
    },
    photoelectric_bohr: {
      q: '仕事関数 W = 2.0 eV の金属にエネルギー 3.5 eV の光子を当てたときの最大運動エネルギー K_max は？',
      ans: 'K_max = 1.5 eV',
      exp: 'K_max = hν − W = 3.5 − 2.0 = 1.5 eV。',
      params: { f: 3.5, W: 2.0 }
    },
    cap_switch: {
      q: 'V₀ = 10 V 充電の C = 2 μF を未充電の 2 μF へ並列接続した後の電圧 V_f は？',
      ans: 'V_f = 5.0 V',
      exp: '電荷保存 2×10 = (2+2)V_f より V_f = 5.0 V（エネルギーの 50% が熱）。',
      params: { c1: 2, c2: 2, sw: 1 }
    },
    nonlinear_iv: {
      q: 'E = 6 V, R = 10 Ω のとき、I-V グラフに引く負荷直線の V 切片と I 切片は？',
      ans: 'V 切片 6 V、I 切片 0.6 A',
      exp: 'I = (6 − V)/10 より I = 0 で V = 6、V = 0 で I = 0.6 A。',
      params: { E: 6.0, R: 10, nBulb: 1 }
    },
    rl_transient: {
      q: 'L = 2.0 H, R = 4.0 Ω, E = 8.0 V の RL 回路の時定数 τ と定常電流 I_∞ は？',
      ans: 'τ = 0.5 s、I_∞ = 2.0 A',
      exp: 'τ = L/R = 2/4 = 0.5 s、I_∞ = E/R = 8/4 = 2.0 A。',
      params: { L: 2.0, R: 4.0, t: 0.5 }
    },
    bohr_decay: {
      q: '半減期 T = 2 年の物質が 6 年後に残っている割合は元の何 % か？',
      ans: '12.5%（1/8）',
      exp: '6 / 2 = 3 回半減するため (1/2)³ = 1/8 = 12.5%。',
      params: { mode: 1, ni: 6, nf: 2 }
    },
    matrix: {
      q: '行列 A = [[2, 1], [1, 2]] の行列式 det(A) と 2 つの固有値は？',
      ans: 'det(A) = 3、固有値 λ = 3, 1',
      exp: 'det = 4 − 1 = 3。固有方程式 λ² − 4λ + 3 = (λ−3)(λ−1) = 0。',
      params: { a: 2.0, b: 1.0, c: 1.0, d: 2.0 }
    },
    custom_plot: {
      q: 'y = 2 sin(2x) の振幅と周期を求めよ。',
      ans: '振幅 2、周期 π',
      exp: '振幅 |a| = 2、周期 2π/|b| = 2π/2 = π。',
      params: { a: 2.0, b: 2.0, c: 0 }
    }
    ,tri_five_centers: {
      q: '外心 O と重心 G の距離が OG = 3 のとき、重心 G と垂心 H の距離 GH はいくらか？',
      ans: 'GH = 6',
      exp: 'オイラー線上で OG : GH = 1 : 2 が常に成り立つため、GH = 2 × OG = 6。',
      params: { ax: 1.2, ay: 2.6, ex: 0 }
    },
    circle_theorems: {
      q: '円の外部の点 P から接線 PT と割線 PAB を引き、PA = 2, PB = 8 のとき接線 PT の長さは？',
      ans: 'PT = 4',
      exp: '方べきの定理 PT² = PA · PB = 2 × 8 = 16 より PT = 4。',
      params: { mode: 2, arc: 45, pos: 0 }
    },
    boxplot_stats: {
      q: 'データ {10, 12, 14, 16, 18, 20, 22, 100} の中央値と、Q₁=13, Q₃=21 のときの四分位範囲 IQR は？',
      ans: '中央値 17、IQR = 8',
      exp: '8 個のど真ん中 (16+18)/2 = 17。IQR = Q₃ − Q₁ = 21 − 13 = 8（外れ値 100 に影響されない）。',
      params: { out: 100, spread: 8, skew: 0 }
    },
    wave_long_trans: {
      q: '波長 λ = 4.0 m の縦波で、隣り合う「密」と「疎」の最短距離は何 m か？',
      ans: '2.0 m',
      exp: '密と密の間隔が 1 波長 λ = 4.0 m、そのちょうど中間に疎があるため最短距離は λ/2 = 2.0 m。',
      params: { phase: 0.0, amp: 0.6, k: 1.5 }
    },
    pipe_string_res: {
      q: '音速 v = 340 m/s、長さ L = 0.85 m の「開管」と「閉管」の基本振動数はそれぞれ何 Hz か？',
      ans: '開管 200 Hz、閉管 100 Hz',
      exp: '開管 f₁ = 340/(2×0.85) = 200 Hz、閉管 f₁ = 340/(4×0.85) = 100 Hz（ちょうど半分）。',
      params: { m: 1, L: 0.85, v: 340 }
    },
    shm_three_types: {
      q: '質量 m = 1 kg、ばね定数 k = 16 N/m の鉛直ばねを月面へ持って行ったときの周期 T は？（π のまま）',
      ans: 'T = π/2 秒',
      exp: '鉛直ばねの周期 T = 2π√(m/k) = 2π√(1/16) = π/2 秒。重力 g に無関係なので月面でも同じ。',
      params: { m: 1.0, k: 16, l: 1.0, g: 1.6, t: 0.4 }
    },
    sets_logic: {
      q: '実数 x について、「x > 3」は「x > 1」であるための何条件か？',
      ans: '十分条件だが必要条件でない',
      exp: 'x > 3 の集合は x > 1 の中にすっぽり入る（小 → 大）ため十分条件。逆の反例は x = 2。',
      params: { mode: 0, rP: 1.0, shift: 0.3 }
    },
    deriv_origin: {
      q: 'f(x) = 2x^{2} の x = 1 における微分係数 f′(1) を定義から求めよ。',
      ans: 'f′(1) = 4',
      exp: '\\frac{2(1+h)^{2}−2}{h} = \\frac{4h + 2h^{2}}{h} = 4 + 2h → 4（h → 0）。',
      params: { x0: 1.0, h: 0.02, k: 2.0 }
    },
    integ_origin: {
      q: '定積分 \\int_{0}^{2} 3x^{2}\\,dx の値を求めよ。',
      ans: '8',
      exp: '原始関数は F(x) = x^{3}（F′(x) = 3x^{2}）なので F(2) − F(0) = 2^{3} − 0 = 8。',
      params: { x: 2.0, dx: 0.05, p: 2 }
    },
    counting_pc: {
      q: '5 人の中から「委員 3 人（区別なし）」を選ぶ選び方は何通りか？',
      ans: '10 通り',
      exp: '順序を区別しないので _{5}C_{3} = \\frac{5×4×3}{3×2×1} = 10 通り（_{5}P_{3} = 60 を 3! = 6 で割る）。',
      params: { n: 5, r: 3, mode: 1 }
    },
    kinematics_vt: {
      q: '初速度 v_{0} = 2 m/s、加速度 a = 2 m/s² で 3 秒間進んだときの変位 x は何 m か？',
      ans: '15 m',
      exp: '長方形 v_{0}t = 2×3 = 6 m、三角形 \\frac{1}{2}at^{2} = 0.5×2×9 = 9 m。合計 15 m。',
      params: { v0: 2, a: 2, t: 3 }
    },
    force_balance: {
      q: '重さ mg = 20 N の物体を角度 30° 斜め上向きに F = 10 N で引くとき、垂直抗力 N は何 N か？',
      ans: '15 N',
      exp: '上向き成分 F\\sin 30° = 10×0.5 = 5 N だけ軽くなるため N = 20 − 5 = 15 N。',
      params: { F: 10, deg: 30, m: 2 }
    },
    work_energy: {
      q: '力 F = 8 N を移動方向と 60° の向きに加えて 5 m 動かしたとき、この力がした仕事 W は何 J か？',
      ans: '20 J',
      exp: 'W = Fx\\cos 60° = 8 × 5 × 0.5 = 20 J（そのまま運動エネルギー変化 ΔK になる）。',
      params: { F: 8, x: 5, deg: 60 }
    },
    ohm_kirchhoff: {
      q: '12 V の電源に 2 Ω と 4 Ω の抵抗を直列接続したとき、4 Ω の抵抗にかかる電圧は何 V か？',
      ans: '8 V',
      exp: '合成抵抗 R = 2 + 4 = 6 Ω より電流 I = 12/6 = 2 A。4 Ω の電圧降下は 4×2 = 8 V。',
      params: { E: 12, R1: 2, R2: 4, mode: 0 }
    }
  };

  global.VERNIER_DRILLS = DRILLS;
})(window);
