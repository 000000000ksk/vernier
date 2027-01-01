(function (global) {
  'use strict';
  const R = global.VERNIER_REGISTRY;
  if (!R || !R.registerQuiz) return;

  const EXTRA = {
    quadratic: [
      { cat: '高数I', q: '下に凸の2次関数 f(x) = (x−p)^{2} + q が閉区間 [0, 2] で最小値を軸 p でとる条件は？', choices: ['p < 0', '0 ≤ p ≤ 2', 'p > 2', 'p = 1 のみ'], ans: 1, exp: '軸が定義域の内部 0 ≤ p ≤ 2 にあるとき、頂点がそのまま最小値になる。', payload: { moduleId: 'quadratic', params: { a: 1, p: 1, q: -1 } } },
      { cat: '高数I', q: '2次関数 y = ax^{2} + bx + c の頂点の x 座標（軸）を表す式は？', choices: ['−\\frac{b}{a}', '−\\frac{b}{2a}', '\\frac{b}{2a}', '−\\frac{c}{2a}'], ans: 1, exp: '[[平方完成]]により a(x + \\frac{b}{2a})^{2} + q となるため、軸は x = −\\frac{b}{2a}。', payload: { moduleId: 'quadratic', params: { a: 1, p: 0.5, q: -1 } } }
    ],
    trig_triangle: [
      { cat: '高数I', q: '3辺 a, b, c が分かっているとき、角 C が鈍角（C > 90°）になる判定条件は？', choices: ['c^{2} < a^{2} + b^{2}', 'c^{2} = a^{2} + b^{2}', 'c^{2} > a^{2} + b^{2}', 'c = a + b'], ans: 2, exp: '[[余弦定理]]より \\cos C < 0 ⇔ c^{2} > a^{2} + b^{2} のとき鈍角三角形。', payload: { moduleId: 'trig_triangle', params: { a: 3, b: 2.5, Cdeg: 120 } } },
      { cat: '高数I', q: '面積 S と3辺の和 a+b+c から内接円の半径 r を求める式は？', choices: ['r = \\frac{S}{a+b+c}', 'r = \\frac{2S}{a+b+c}', 'r = \\frac{S}{2(a+b+c)}', 'r = \\frac{abc}{4S}'], ans: 1, exp: 'S = \\frac{1}{2}r(a+b+c) を r について解くと r = \\frac{2S}{a+b+c}。', payload: { moduleId: 'trig_triangle', params: { a: 3.2, b: 2.8, Cdeg: 60 } } }
    ],
    prob_bayes: [
      { cat: '高数A', q: '事前確率 P(A) が極めて小さい疾患検査で、感度が高くても陽性的中率が低くなる現象を何と呼ぶか？', choices: ['大数の法則', 'ベースレート錯誤', '中心極限定理', '背理法'], ans: 1, exp: '母数の大きい健常者から生じる偽陽性が真陽性を上回るため、事前確率の無視が誤診を生む。', payload: { moduleId: 'prob_bayes', params: { prior: 0.04, sens: 0.95, fpr: 0.08 } } }
    ],
    integer_euclid: [
      { cat: '高数A', q: '[[ユークリッドの互除法]]において、a を b で割った余りが r のとき常に成り立つ関係は？', choices: ['gcd(a, b) = gcd(a, r)', 'gcd(a, b) = gcd(b, r)', 'gcd(a, b) = r', 'gcd(a, b) = a − b'], ans: 1, exp: 'a = bq + r のとき公約数の集合が一致するため gcd(a, b) = gcd(b, r)。', payload: { moduleId: 'integer_euclid', params: { a: 18, b: 11, c: 3 } } },
      { cat: '高数A', q: '2つの自然数 a, b が「互いに素」であるとは何を意味するか？', choices: ['両方とも素数', 'gcd(a, b) = 1', 'lcm(a, b) = 1', 'a + b が偶数'], ans: 1, exp: '共通の正の約数が 1 のみである状態。このとき ax + by = 1 が必ず整数解をもつ。', payload: { moduleId: 'integer_euclid', params: { a: 18, b: 11, c: 1 } } }
    ],
    normal_dist: [
      { cat: '高数B', q: '平均 μ、[[標準偏差]] σ の値を確率変数 Z = \\frac{X−μ}{σ} へ変換する操作を何と呼ぶか？', choices: ['微分', '[[標準化]]', '平方完成', '逆変換'], ans: 1, exp: '平均 0・分散 1 の標準正規分布 N(0, 1) へ揃える操作が標準化。', payload: { moduleId: 'normal_dist', params: { mu: 0, sig: 1, x: 1.5 } } },
      { cat: '高数B', q: '正規分布で区間 [μ−2σ, μ+2σ] にデータが含まれる割合は約何％か？', choices: ['約 68%', '約 80%', '約 95%', '約 99.7%'], ans: 2, exp: '68-95-99.7 則により ±2σ 区間は全体の約 95.4% を占める。', payload: { moduleId: 'normal_dist', params: { mu: 0, sig: 1, x: 2 } } }
    ],
    cubic: [
      { cat: '高数II', q: '3次関数の[[導関数]] f′(x) が重解（D = 0）をもつとき、元の3次関数はどうなるか？', choices: ['極大と極小が一致する', '極値をもたず単調増加（または単調減少）', '必ず2つの極値をもつ', '原点対称になる'], ans: 1, exp: '重解の前後で f′(x) の符号が変わらないため極値にはならない（停留点・変曲点）。', payload: { moduleId: 'cubic', params: { a: 1, b: 0, c: 0 } } },
      { cat: '高数II', q: '3次関数 y = f(x) のグラフは、どの点に関して点対称であるか？', choices: ['原点', '極大点', '[[変曲点]]', 'y 切片'], ans: 2, exp: 'f″(x) = 0 となる変曲点（3次では必ず1点）に関して常に点対称。', payload: { moduleId: 'cubic', params: { a: 1, b: -3, c: 0 } } }
    ],
    trig_circle: [
      { cat: '高数II', q: '[[弧度法]]で 180° に相当するラジアン角はどれか？', choices: ['\\frac{π}{2}', 'π', '2π', '1'], ans: 1, exp: '半円の弧長÷半径 = π。よって 180° = π rad。', payload: { moduleId: 'trig_circle', params: { A: 1, w: 1, phi: 0 } } },
      { cat: '高数II', q: 'y = A\\sin(ωx + φ) で最大値・最小値の差（ピーク・トゥ・ピーク）は？', choices: ['A', '2A', 'A^{2}', 'ωA'], ans: 1, exp: 'sin の値域は [−1, 1] なので +A から −A までの幅は 2A。', payload: { moduleId: 'trig_circle', params: { A: 1.5, w: 2, phi: 0 } } }
    ],
    circle_line: [
      { cat: '高数II', q: '半径 r の円と距離 d だけ離れた直線が「異なる2点で交わる」条件は？', choices: ['d < r', 'd = r', 'd > r', 'd = 2r'], ans: 0, exp: '[[点と直線の距離]] d が半径 r より短ければ直線は円の内部を貫く。', payload: { moduleId: 'circle_line', params: { r: 2, m: 0.5, k: 1.0 } } },
      { cat: '高数II', q: '半径 r の円と距離 d（d < r）の直線が切り取る弦の長さ L は？', choices: ['\\sqrt{r^{2} - d^{2}}', '2\\sqrt{r^{2} - d^{2}}', '2(r - d)', 'r^{2} - d^{2}'], ans: 1, exp: '三平方の定理で弦の半分が \\sqrt{r^{2} - d^{2}} なので、全長はその2倍。', payload: { moduleId: 'circle_line', params: { r: 2.2, m: 0.5, k: 1.2 } } }
    ],
    exp_log: [
      { cat: '高数II', q: '底 a が 0 < a < 1 のとき、対数関数 y = \\log_{a} x の増減は？', choices: ['単調増加', '単調減少', '一定', '周期関数'], ans: 1, exp: '底が 1 未満では真数が大きいほど値が小さくなるため、不等式を解く際は向きが逆転する。', payload: { moduleId: 'exp_log', params: { a: 0.5 } } },
      { cat: '高数II', q: '指数関数 y = a^{x}（a > 0, a ≠ 1）が底の値に関わらず必ず通る定点は？', choices: ['(0, 0)', '(1, 0)', '(0, 1)', '(1, 1)'], ans: 2, exp: 'a^{0} = 1 なので、どんな正の底でも常に y 切片 (0, 1) を通る。', payload: { moduleId: 'exp_log', params: { a: 2 } } }
    ],
    integral_area: [
      { cat: '高数II', q: '[[1/6公式]] S = \\frac{|a|}{6}(β−α)^{3} で、交点間の幅 (β−α) を2倍にすると面積 S は何倍になるか？', choices: ['2倍', '4倍', '6倍', '8倍'], ans: 3, exp: '幅の3乗に比例するため 2^{3} = 8倍に広がる。', payload: { moduleId: 'integral_area', params: { a: 1, m: 0.5, k: 1.5 } } }
    ],
    sequence_rec: [
      { cat: '高数B', q: '漸化式 a_{n+1} = pa_{n} + q が発散（振動含む）するのは公比 p がどんな範囲のときか？', choices: ['|p| < 1', '|p| > 1', 'p = 0', '0 < p < 1'], ans: 1, exp: '特性解 α からのずれが毎項 p 倍されるため、|p| > 1 だと指数的に遠ざかる。', payload: { moduleId: 'sequence_rec', params: { p: 1.3, q: -0.5, a1: 2.0 } } }
    ],
    linear_prog: [
      { cat: '高数II', q: '直線 y = −\\frac{1}{m}x + \\frac{k}{m} において、k を最大にする操作はグラフ上で何を最大にすることか？', choices: ['傾き', 'y 切片', '原点からの距離', 'x 切片の符号'], ans: 1, exp: 'm > 0 のとき y 切片 \\frac{k}{m} が最大の場所＝k が最大の場所。', payload: { moduleId: 'linear_prog', params: { k: 5, m: 1, lim: 6 } } }
    ],
    locus_envelope: [
      { cat: '高数II', q: '逆像法で「点 (x, y) が通過領域に含まれる」条件は、パラメータ t の方程式が何をもつことか？', choices: ['虚数解', '条件を満たす実数解', '整数解', '常に重解'], ans: 1, exp: 'その点を通過する時刻 t が実在すること ⇔ t の実数解の存在。', payload: { moduleId: 'locus_envelope', params: { t: 1.0, a: 0.5, n: 20 } } }
    ],
    vector_dot: [
      { cat: '高数C', q: '2つのベクトル \\vec{a}, \\vec{b} の[[内積]]が負（\\vec{a}·\\vec{b} < 0）のとき、なす角 θ の範囲は？', choices: ['0° ≤ θ < 90°', 'θ = 90°', '90° < θ ≤ 180°', 'θ = 0°'], ans: 2, exp: '\\cos θ < 0 となるため2つのベクトルは鈍角をなす。', payload: { moduleId: 'vector_dot', params: { ax: 2.5, blen: 2.2, deg: 130 } } },
      { cat: '高数C', q: '\\vec{a} 上への \\vec{b} の[[正射影]]の長さを表す式は？', choices: ['|\\vec{b}|\\sin θ', '|\\vec{b}|\\cos θ', '|\\vec{a}|\\cos θ', '|\\vec{a}||\\vec{b}|'], ans: 1, exp: '影の符号付き長さは |\\vec{b}|\\cos θ = \\frac{\\vec{a}·\\vec{b}}{|\\vec{a}|}。', payload: { moduleId: 'vector_dot', params: { ax: 2.5, blen: 2.2, deg: 45 } } }
    ],
    complex_rot: [
      { cat: '高数C', q: 'ド・モアブルの定理 (\\cos θ + i\\sin θ)^{n} に等しい式は？', choices: ['\\cos(θ^{n}) + i\\sin(θ^{n})', '\\cos(nθ) + i\\sin(nθ)', 'n(\\cos θ + i\\sin θ)', '\\cos θ + in\\sin θ'], ans: 1, exp: 'n 乗すると偏角が n 倍に回転する。', payload: { moduleId: 'complex_rot', params: { r: 1, deg: 45, n: 3 } } }
    ],
    limit_squeeze: [
      { cat: '高数III', q: '極限 \\lim_{x→0} x\\sin(\\frac{1}{x}) の値はどれか？', choices: ['1', '0', '−1', '振動して存在しない'], ans: 1, exp: '−|x| ≤ x\\sin(\\frac{1}{x}) ≤ |x| により[[はさみうちの原理]]から 0 へ収束。', payload: { moduleId: 'limit_squeeze', params: { x: 0.2, w: 4, mode: 1 } } }
    ],
    param_curve: [
      { cat: '高数III', q: '半径 r の円が作るサイクロイド 1 アーチ分の曲線の長さは？', choices: ['2πr', '4r', '8r', '3πr^{2}'], ans: 2, exp: '速さ 2r\\sin(t/2) を 0 から 2π まで積分すると 8r。', payload: { moduleId: 'param_curve', params: { t: 3.14, r: 1.0, k: 0 } } }
    ],
    volume_rot: [
      { cat: '高数III', q: '2曲線 y = f(x) と y = g(x)（f ≥ g ≥ 0）で囲まれた領域を x 軸回転させた体積の被積分関数は？', choices: ['π(f − g)^{2}', 'π(f^{2} − g^{2})', 'π(f^{2} + g^{2})', '2π(f − g)'], ans: 1, exp: '外側の円盤面積から内側の円盤面積を引くので π(f^{2} − g^{2})。', payload: { moduleId: 'volume_rot', params: { a: 1.1, b: 3.0, n: 18 } } }
    ],
    conic_sections: [
      { cat: '高数C', q: '[[離心率]] e が 0 < e < 1 のとき、2次曲線はどれになるか？', choices: ['円', '楕円', '放物線', '双曲線'], ans: 1, exp: 'e = 0 で円、0 < e < 1 で楕円、e = 1 で放物線、e > 1 で双曲線。', payload: { moduleId: 'conic_sections', params: { e: 0.65, p: 1.8, deg: 45 } } },
      { cat: '高数C', q: '[[離心率]] e > 1 のとき、2次曲線はどれになるか？', choices: ['円', '楕円', '放物線', '双曲線'], ans: 3, exp: '焦点距離が準線距離より常に大きい軌跡は双曲線。', payload: { moduleId: 'conic_sections', params: { e: 1.45, p: 1.8, deg: 120 } } }
    ],
    space_vector: [
      { cat: '高数C', q: '点 (x_{0}, y_{0}, z_{0}) から平面 ax + by + cz = d までの最短距離公式の分母は？', choices: ['a + b + c', '\\sqrt{a^{2}+b^{2}+c^{2}}', 'a^{2}+b^{2}+c^{2}', '|abc|'], ans: 1, exp: '[[法線ベクトル]] \\vec{n} = (a, b, c) の大きさで割る。', payload: { moduleId: 'space_vector', params: { nx: 0.5, ny: 0.4, d: 0.5 } } }
    ],
    projectile: [
      { cat: '高物・力学', q: '斜方投射の最高点において、物体の速度について正しいものは？', choices: ['速度が完全に 0', '鉛直成分のみ 0（水平成分は一定）', '水平成分のみ 0', '加速度が 0'], ans: 1, exp: '最高点でも水平方向は等速 v_{0}\\cos θ で進み、重力加速度 g は下向きにはたらき続ける。', payload: { moduleId: 'projectile', params: { v0: 20, deg: 45, g: 9.8 } } },
      { cat: '高物・力学', q: '同じ初速度で投げたとき、仰角 30° と同じ[[水平到達距離]]になる別の仰角は？', choices: ['45°', '60°', '75°', '90°'], ans: 1, exp: '\\sin(2·30°) = \\sin(2·60°) = \\sin 60° より余角（和が 90°）で距離が一致する。', payload: { moduleId: 'projectile', params: { v0: 20, deg: 60, g: 9.8 } } }
    ],
    slope_friction: [
      { cat: '高物・力学', q: '粗い斜面上で物体が静止しているとき、静止摩擦力 f の大きさは？', choices: ['常に μmg\\cos θ', 'mg\\sin θ（つり合いの値）', 'mg\\cos θ', '0'], ans: 1, exp: '[[最大静止摩擦力]] μmg\\cos θ は「滑り出す直前の限界値」であり、静止中は斜面成分 mg\\sin θ とつり合う。', payload: { moduleId: 'slope_friction', params: { deg: 20, mu: 0.6, m: 2 } } }
    ],
    circular_motion: [
      { cat: '高物・力学', q: '等速円運動において、速度ベクトルと加速度（[[向心力]]）ベクトルのなす角は？', choices: ['0°（平行）', '45°', '90°（直交）', '180°（逆向き）'], ans: 2, exp: '加速度は常に円の中心向きで、接線方向の速度と常に 90° で直交するため速さが変わらない。', payload: { moduleId: 'circular_motion', params: { r: 2, w: 2 } } }
    ],
    damping: [
      { cat: '高物・振動', q: '[[減衰比]] ζ が ζ < 1 のとき、減衰振動はどのような振る舞いをするか？', choices: ['振幅が減りながら振動して収束（不足減衰）', '振動せず最も速く収束', '振動せず遅く収束', '振幅が発散する'], ans: 0, exp: '0 < ζ < 1 が不足減衰、ζ = 1 が[[臨界減衰]]、ζ > 1 が過減衰。', payload: { moduleId: 'damping', params: { zeta: 0.35, w0: 2, x0: 1.5 } } }
    ],
    collision_e: [
      { cat: '高物・力学', q: '同じ質量（m_{1} = m_{2}）の2球が弾性衝突（e = 1）したとき、衝突後はどうなるか？', choices: ['合体して半分の速さで進む', '2球の速度が完全に入れ替わる', '両方停止する', '2倍の速さになる'], ans: 1, exp: '運動量保存則と e = 1 から v_{1}′ = v_{2}, v_{2}′ = v_{1} となり完全な速度交換が起きる。', payload: { moduleId: 'collision_e', params: { m1: 2, v1: 4, e: 1.0 } } },
      { cat: '高物・力学', q: '[[反発係数]] e = 0 の衝突（完全非弾性衝突）の直後の状態は？', choices: ['完全な速度交換', '2体が一体となって同じ速度で動く', 'エネルギー完全保存', '両方静止する'], ans: 1, exp: '相対速度が 0（v_{1}′ = v_{2}′）になり合体する。', payload: { moduleId: 'collision_e', params: { m1: 2, v1: 4, e: 0.0 } } }
    ],
    rigid_torque: [
      { cat: '高物・力学', q: '静止摩擦係数 μ、底面半幅 b の物体を高さ h で水平に押すとき、「滑るより先に倒れる」条件は？', choices: ['μ < \\frac{b}{h}', 'μ > \\frac{b}{h}', 'μ = 0', 'h = 0'], ans: 1, exp: '転倒臨界力 \\frac{b}{h}mg が最大静止摩擦力 μmg より小さければ先倒れする。', payload: { moduleId: 'rigid_torque', params: { F: 6.5, h: 2.0, mu: 0.8 } } }
    ],
    kepler_orbit: [
      { cat: '高物・力学', q: 'ケプラーの第3法則において、公転周期 T と軌道長半径 a の関係は？', choices: ['\\frac{T}{a} = 一定', '\\frac{T^{2}}{a^{3}} = 一定', '\\frac{T^{3}}{a^{2}} = 一定', 'Ta = 一定'], ans: 1, exp: '調和の法則より T^{2} は a^{3} に比例する。', payload: { moduleId: 'kepler_orbit', params: { e: 0.5, deg: 40, a: 2.2 } } }
    ],
    pv_gas: [
      { cat: '高物・熱', q: '気体が外部へする仕事 W は、P-V 図上の何に対応するか？', choices: ['グラフの傾き', '曲線の下の面積', 'y 切片', '温度 T の値'], ans: 1, exp: 'W = \\int P dV より、膨張時は正の面積、圧縮時は負の面積になる。', payload: { moduleId: 'pv_gas', params: { T: 2.2, v2: 3, gam: 1.67 } } },
      { cat: '高物・熱', q: '理想気体の[[断熱変化]]（Q = 0）で気体が膨張（W > 0）すると、内部エネルギーと温度はどうなる？', choices: ['上昇する', '変わらない', '低下する', '2倍になる'], ans: 2, exp: 'Q = ΔU + W = 0 より ΔU = −W < 0 となり温度が下がる。', payload: { moduleId: 'pv_gas', params: { T: 2.2, v2: 3, gam: 1.67 } } }
    ],
    heat_engine: [
      { cat: '高物・熱', q: '熱機関の P-V 図において、閉ループを「反時計回り」に1周すると正味の仕事 W は？', choices: ['W > 0（熱機関）', 'W < 0（冷凍機・ヒートポンプ）', 'W = 0', '無限大'], ans: 1, exp: '圧縮時の仕事が膨張時を上回るため外部から仕事をされる冷凍サイクルになる。', payload: { moduleId: 'heat_engine', params: { pr: 2.5, vr: 2.5, cv: 1.5 } } }
    ],
    doppler_wave: [
      { cat: '高物・波動', q: '[[ドップラー効果]]で、観測者が静止した音源へ近づくとき、変化するのは音速か波長か？', choices: ['波長が縮む', '見かけの相対音速が大きくなる', 'どちらも変わらない', '振動数が下がる'], ans: 1, exp: '音源が動くときは「波長」、観測者が動くときは「相対速度 V + v_{o}」が変わる。', payload: { moduleId: 'doppler_wave', params: { vs: 0, vo: 0.4, f0: 440 } } }
    ],
    young_slit: [
      { cat: '高物・波動', q: 'ヤングの実験で赤い光（長波長）を青い光（短波長）に変えると、明線間隔 Δx = \\frac{Lλ}{d} は？', choices: ['広がる', '狭くなる', '変わらない', '消える'], ans: 1, exp: '明線間隔は波長 λ に比例するため、短波長の青色光では縞模様が細かくなる。', payload: { moduleId: 'young_slit', params: { d: 0.5, lam: 450, L: 1.5 } } }
    ],
    standing_wave: [
      { cat: '高物・波動', q: '一端を閉じた「閉管」で共鳴できる倍振動の倍率の並びは？', choices: ['1, 2, 3, 4倍', '1, 3, 5, 7倍（奇数倍）', '2, 4, 6, 8倍（偶数倍）', '基本振動のみ'], ans: 1, exp: '一端が節・他端が腹という境界条件を満たすのは奇数倍振動のみ。', payload: { moduleId: 'standing_wave', params: { m: 2, phase: 0.4, open: 1 } } }
    ],
    refraction_prism: [
      { cat: '高物・光学', q: '屈折率 n_{1} の媒質から空気（n_{2}=1）へ出る[[全反射]]の臨界角 θ_{c} の条件は？', choices: ['\\sin θ_{c} = n_{1}', '\\sin θ_{c} = \\frac{1}{n_{1}}', '\\cos θ_{c} = \\frac{1}{n_{1}}', '\\tan θ_{c} = n_{1}'], ans: 1, exp: 'n_{1}\\sin θ_{c} = 1·\\sin 90° = 1 より \\sin θ_{c} = \\frac{1}{n_{1}}。', payload: { moduleId: 'refraction_prism', params: { th1: 42, n1: 1.5, n2: 1.0 } } }
    ],
    lens: [
      { cat: '高物・光学', q: '凸レンズの物体距離 a がちょうど a = 2f のとき、実像の大きさ（倍率）は？', choices: ['縮小（0.5倍）', '等倍（1倍）', '拡大（2倍）', '像ができない'], ans: 1, exp: 'b = 2f となり倍率 |b/a| = 1 の倒立等倍実像が反対側 2f にできる。', payload: { moduleId: 'lens', params: { a: 160, f: 80, h: 42 } } },
      { cat: '高物・光学', q: '凸レンズで a = f（焦点上）に物体を置いたとき、像はどこにできるか？', choices: ['レンズ中心', '2f の位置', '無限遠（平行光線となり結像しない）', 'f の半分'], ans: 2, exp: '写像公式の分母 a − f = 0 となり光線が平行に出射するため像が結ばない。', payload: { moduleId: 'lens', params: { a: 80, f: 80, h: 42 } } }
    ],
    coulomb_field: [
      { cat: '高物・電磁', q: '電気双極子（+q と −q）のちょうど中点における電位 V と電場 E は？', choices: ['V = 0 かつ E = 0', 'V = 0 だが E ≠ 0', 'V ≠ 0 だが E = 0', 'どちらも無限大'], ans: 1, exp: '正負の電位は相殺して V = 0 になるが、電場は同じ向きに強め合うため E ≠ 0。', payload: { moduleId: 'coulomb_field', params: { q1: 1.0, q2: -1.0, d: 2.4 } } }
    ],
    capacitor_dc: [
      { cat: '高物・電磁', q: '電池から「切り離した」コンデンサーの極板間に誘電体を差し込むと、不変の量は？', choices: ['静電容量 C', '電圧 V', '蓄えられた電気量 Q', '静電エネルギー U'], ans: 2, exp: '孤立した極板は電荷の逃げ道がないため電気量 Q が厳密に保存される。', payload: { moduleId: 'capacitor_dc', params: { R: 4.0, C: 6.0, t: 12 } } },
      { cat: '高物・電磁', q: 'RC 充電回路で時刻 t = τ（[[時定数]]）が経過したとき、充電率は最終値の約何％か？', choices: ['約 36.8%', '約 50.0%', '約 63.2%', '約 99.3%'], ans: 2, exp: '1 − e^{−1} ≈ 0.632（63.2%）まで充電される。', payload: { moduleId: 'capacitor_dc', params: { R: 4.0, C: 3.0, t: 12 } } }
    ],
    lorentz_mag: [
      { cat: '高物・電磁', q: '一様磁場中の[[ローレンツ力]]が荷電粒子にする仕事は常にいくらか？', choices: ['qvB', '0（常に速度と直交）', '\\frac{1}{2}mv^{2}', 'qE'], ans: 1, exp: 'ローレンツ力は常に進行方向（速度ベクトル）と垂直なので運動エネルギーを変えない。', payload: { moduleId: 'lorentz_mag', params: { v: 1.8, B: 1, vz: 0.6 } } }
    ],
    faraday_emi: [
      { cat: '高物・電磁', q: '導体棒レールで終端速度 v_{t} に達したとき、棒の加速度は？', choices: ['一定で正', '一定で負', '0（外力と電磁力がつり合う）', 'v に比例して増加'], ans: 2, exp: 'F_{ext} = \\frac{B^{2}l^{2}}{R}v_{t} で合力 0 となり等速運動する。', payload: { moduleId: 'faraday_emi', params: { B: 1.2, v: 4.2, R: 1.5 } } }
    ],
    rlc_ac: [
      { cat: '高物・電磁', q: 'RLC 直列回路の[[共振周波数]] f_{0} において、電圧と電流の位相差は？', choices: ['90° 進む', '90° 遅れる', '0°（同位相）', '180° 逆位相'], ans: 2, exp: 'X_{L} = X_{C} でリアクタンスが完全に打ち消し合い、純抵抗回路と同位相になる。', payload: { moduleId: 'rlc_ac', params: { f: 50, R: 15, f0: 50 } } }
    ],
    photoelectric_bohr: [
      { cat: '高物・原子', q: '[[光電効果]]が起きているとき（ν > ν₀）、光の強さ I を2倍にすると何が2倍になる？', choices: ['光電子の最大運動エネルギー', '阻止電圧', '単位時間あたりの放出電子数（光電流）', '仕事関数'], ans: 2, exp: '光の強さは光子1個のエネルギーではなく「光子の個数」に対応する。', payload: { moduleId: 'photoelectric_bohr', params: { nu: 8.5, W: 2.3, I: 2.5 } } }
    ],
    matrix: [
      { cat: '大1線形', q: '2×2 行列 A の[[固有ベクトル]] \\vec{v} が満たす定義式は？（λ は[[固有値]]）', choices: ['A\\vec{v} = λ\\vec{v}', 'A\\vec{v} = \\vec{0}', 'A\\vec{v} = \\frac{1}{λ}\\vec{v}', 'A + λ\\vec{v} = \\vec{0}'], ans: 0, exp: '変換 A を掛けても向きが変わらず定数 λ 倍の伸縮だけになる非零ベクトルが固有ベクトル。', payload: { moduleId: 'matrix', params: { a: 2, b: 1, c: 1, d: 2 } } },
      { cat: '大1線形', q: '2×2 行列 A の[[行列式]] det A = −1 のとき、線形変換は図形に何をするか？', choices: ['面積を保存して向き（裏表）を反転', '面積を 0 に潰す', '面積を2倍にする', '何もしない'], ans: 0, exp: '|det A| = 1 で面積保存、符号が負なので鏡映を含む反転変換。', payload: { moduleId: 'matrix', params: { a: 1, b: 0, c: 0, d: -1 } } }
    ],
    custom_plot: [
      { cat: '自由解析', q: '関数 y = a\\sin(bx) + c で、波の周期を「半分」にする操作はどれか？', choices: ['a を2倍', 'b を2倍', 'c を2倍', 'a を半分'], ans: 1, exp: '周期 T = \\frac{2π}{|b|} なので、角周波数 b を2倍にすると周期は半分になる。', payload: { moduleId: 'custom_plot', expr: 'a*sin(b*x)+c', params: { a: 1.5, b: 2.4, c: 0 } } }
    ],
    prob_markov: [
      { cat: '高数B', q: '2状態 A, B を A→B 確率 p、B→A 確率 q で遷移するとき、n → ∞ での状態 A の定常確率はどれか？', choices: ['p/(p+q)', 'q/(p+q)', '1−p−q', 'pq'], ans: 1, exp: '平衡条件 pα = q(1−α) より α = \\frac{q}{p+q}。', payload: { moduleId: 'prob_markov', params: { p: 0.3, q: 0.4, n: 18 } } },
      { cat: '高数B', q: '確率漸化式 P_{n+1} = (1−p−q)P_{n} + q が「交互に振動しながら収束」する条件はどれか？', choices: ['p + q < 1', 'p + q = 1', 'p + q > 1', 'p = q'], ans: 2, exp: '公比 r = 1−p−q < 0 すなわち p + q > 1 のとき符号が交互に反転しながら収束する。', payload: { moduleId: 'prob_markov', params: { p: 0.8, q: 0.7, n: 5 } } },
      { cat: '高数B', q: '確率漸化式で 2 状態しかないとき、状態 B の確率 Q_{n} を消去する最も確実な関係式は？', choices: ['Q_{n} = 1 − P_{n}', 'Q_{n} = P_{n}/2', 'Q_{n} = pP_{n}', 'Q_{n} = 1/n'], ans: 0, exp: '排反な全事象の和 P_{n} + Q_{n} = 1 から Q_{n} = 1 − P_{n} を代入して 1 変数化する。', payload: { moduleId: 'prob_markov', params: { p: 0.3, q: 0.4, n: 6 } } }
    ],
    cubic_tangents: [
      { cat: '高数II', q: '点 (a, b) から 3次曲線 y = x^{3} − 3x に引ける接線の本数が切り替わる 2 本の境界線は？', choices: ['x軸とy軸', '曲線自身と変曲点の接線', '極大値と極小値の水平線', 'y=x と y=−x'], ans: 1, exp: 't の3次方程式の極値積 h(0)·h(a) = 0 から、曲線自身と変曲点の接線 y = −3x が境界になる。', payload: { moduleId: 'cubic_tangents', params: { a: 1.0, b: -3.0, k: 1.0 } } },
      { cat: '高数II', q: '3次曲線 y = x^{3} − 3x の「変曲点 (0, 0) 上」から引ける接線は何本か？', choices: ['0本', '1本', '2本', '3本'], ans: 1, exp: '変曲点上では接点の方程式が t^{3} = 0（3重解）となるため接線は 1 本のみ。', payload: { moduleId: 'cubic_tangents', params: { a: 0, b: 0, k: 1.0 } } }
    ],
    complex_apollonius: [
      { cat: '高数C', q: '複素数平面で |z − α| = k|z − β| (k > 0) が「直線（垂直二等分線）」になるのはいつか？', choices: ['k = 0', 'k = 1', 'k = 2', 'すべての k'], ans: 1, exp: 'k = 1 のとき両辺2乗で z\\bar{z} が消え、線分 αβ の垂直二等分線になる。', payload: { moduleId: 'complex_apollonius', params: { k: 1.0, ang: 45, d: 1.4 } } },
      { cat: '高数C', q: 'アポロニウスの円 |z − α| = 2|z − β| の直径の両端はどこか？', choices: ['α と β', 'αβの中点と原点', 'αβの 2:1 内分点と外分点', 'αβの 1:2 内分点と外分点'], ans: 2, exp: '距離比 2:1 を満たす実軸上の2点（2:1 内分点と外分点）が直径の両端になる。', payload: { moduleId: 'complex_apollonius', params: { k: 2.0, ang: 50, d: 1.4 } } },
      { cat: '高数C', q: '|z + d| = k|z − d| で k > 1 のとき、円の中心は α = −d と β = +d のどちら側に寄るか？', choices: ['α = −d 側', 'β = +d 側', '常に原点', '虚軸上'], ans: 1, exp: '|z−α| > |z−β| なので β に近い側へ円が寄る。', payload: { moduleId: 'complex_apollonius', params: { k: 1.8, ang: 50, d: 1.4 } } }
    ],
    riemann_sum: [
      { cat: '高数III', q: '極限 \\lim_{n→∞} \\frac{1}{n}\\sum_{k=1}^{n} (\\frac{k}{n})^{2} の値はどれか？', choices: ['1/2', '1/3', '1/4', '1'], ans: 1, exp: '区分求積法により ∫_{0}^{1} x^{2} dx = \\frac{1}{3} に等しい。', payload: { moduleId: 'riemann_sum', params: { n: 36, p: 2.0, mode: 2 } } },
      { cat: '高数III', q: '単調増加関数 f(x) (0 ≤ x ≤ 1) に対し、右端和 S_{hi} と左端和 S_{lo} の差 S_{hi} − S_{lo} はどれか？', choices: ['0', '(f(1)−f(0))/n', 'f(1)/n²', '1/2'], ans: 1, exp: 'k = 1..n−1 の項が相殺し、差は \\frac{f(1)−f(0)}{n} のみ残る。', payload: { moduleId: 'riemann_sum', params: { n: 10, p: 2.0, mode: 2 } } }
    ],
    inertial_force: [
      { cat: '高物・力学', q: '右向きに加速度 a で加速する台車内の単振り子が静止して傾く角度 θ の条件は？', choices: ['sin θ = a/g', 'cos θ = a/g', 'tan θ = a/g', 'tan θ = g/a'], ans: 2, exp: '重力 mg と左向き慣性力 ma のつり合いより tan θ = a/g。', payload: { moduleId: 'inertial_force', params: { a: 4.9, l: 2.0, frame: 0 } } },
      { cat: '高物・力学', q: '水平加速度 a の台車内での単振り子の周期 T は、静止時と比べてどうなるか？', choices: ['長くなる', '短くなる', '変わらない', '振動しなくなる'], ans: 1, exp: '見かけの重力 g′ = \\sqrt{g^{2}+a^{2}} > g になるため、周期 T = 2π\\sqrt{l/g′} は短くなる。', payload: { moduleId: 'inertial_force', params: { a: 6.0, l: 2.0, frame: 0 } } },
      { cat: '高物・力学', q: '右へ進みながら急ブレーキ（左向き加速）をかけたとき、台車内の振り子はどちらへ傾くか？', choices: ['右（進行方向）', '左（後ろ）', '真下のまま', '真上'], ans: 0, exp: '加速度と逆向き＝進行方向（右）へ慣性力が働くため前へ傾く。', payload: { moduleId: 'inertial_force', params: { a: -6.0, l: 2.0, frame: 0 } } }
    ],
    moving_wedge: [
      { cat: '高物・力学', q: 'なめらかな床の上の動く台へ小物体が登り、最高点に達した瞬間の条件はどれか？', choices: ['小物体の速度が 0', '台の速度が 0', '小物体と台の水平速度が等しい', '重力加速度が 0'], ans: 2, exp: '台に対する相対速度が 0 ＝ 地上から見た2体の水平速度が一致する。', payload: { moduleId: 'moving_wedge', params: { M: 3.0, v0: 5.0, prog: 0.5 } } },
      { cat: '高物・力学', q: '質量 m の小物体が同じ質量 M = m の動く台へ初速 v_{0} で登るとき、最高点 h_{max} は固定台の何倍か？', choices: ['1倍', '1/2倍', '1/4倍', '2倍'], ans: 1, exp: 'h_{max} = \\frac{M}{m+M}\\frac{v_{0}^{2}}{2g} なので M = m ではちょうど 1/2 倍になる。', payload: { moduleId: 'moving_wedge', params: { M: 1.0, v0: 5.0, prog: 0.5 } } }
    ],
    two_body_spring: [
      { cat: '高物・力学', q: '質量 m_{1}, m_{2} の2球をばね定数 k で繋いだ自由単振動の周期 T に現れる換算質量 μ は？', choices: ['m₁ + m₂', '(m₁ + m₂)/2', 'm₁m₂/(m₁+m₂)', '√(m₁m₂)'], ans: 2, exp: '相対運動方程式より \\frac{1}{μ} = \\frac{1}{m_{1}} + \\frac{1}{m_{2}} すなわち μ = \\frac{m_{1}m_{2}}{m_{1}+m_{2}}。', payload: { moduleId: 'two_body_spring', params: { m1: 1.0, m2: 2.0, t: 1.4 } } },
      { cat: '高物・力学', q: '2物体ばね単振動で重心から見た振幅比 A_{1} : A_{2} はどうなるか？', choices: ['m₁ : m₂', 'm₂ : m₁', '1 : 1', 'm₁² : m₂²'], ans: 1, exp: '重心不動より m_{1}A_{1} = m_{2}A_{2} なので質量の逆比 m_{2} : m_{1} になる。', payload: { moduleId: 'two_body_spring', params: { m1: 1.0, m2: 3.0, t: 1.4 } } }
    ],
    cap_switch: [
      { cat: '高物・電磁気', q: '電圧 V_{0} で充電した容量 C のコンデンサーを、未充電の同容量 C へ並列接続した後の電圧 V_{f} は？', choices: ['V₀', 'V₀/2', 'V₀/4', '2V₀'], ans: 1, exp: '孤立導体の電荷保存 CV_{0} = (C+C)V_{f} より V_{f} = V_{0}/2。', payload: { moduleId: 'cap_switch', params: { c1: 3, c2: 3, sw: 1 } } },
      { cat: '高物・電磁気', q: '上の等容量 C → C のスイッチ切替で、元の静電エネルギー U_{0} のうちジュール熱に変わる割合は？', choices: ['0%', '25%', '50%', '75%'], ans: 2, exp: 'U_{f} = \\frac{1}{2}(2C)(V_{0}/2)^{2} = \\frac{1}{2}U_{0} なので残りの 50% が熱になる。', payload: { moduleId: 'cap_switch', params: { c1: 3, c2: 3, sw: 1 } } },
      { cat: '高物・電磁気', q: '電池を切り離したコンデンサー切替で、導線の抵抗 R を 10 倍にすると発生するジュール熱の総量は？', choices: ['10倍になる', '1/10倍になる', '変わらない', '0になる'], ans: 2, exp: '熱の総量は前後のエネルギー差 U_{0} − U_{f} のみで決まり、抵抗値 R には依存しない（時間だけ長くなる）。', payload: { moduleId: 'cap_switch', params: { c1: 2, c2: 4, sw: 1 } } }
    ],
    quad_roots_loc: [
      { cat: '高数I', q: '下に凸の2次関数 f(x) = 0 が開区間 (0, 4) 内に「ちょうど 1 つの解」をもつための十分条件はどれか？', choices: ['f(0)f(4) < 0', 'f(0)f(4) > 0', 'D = 0', '軸 = 2'], ans: 0, exp: '端点の符号が異なれば中間値の定理により開区間 (0, 4) 内に必ずちょうど 1 解が存在する。', payload: { moduleId: 'quad_roots_loc', params: { m: 1.0, k: -2.2, p: 0.0 } } },
      { cat: '高数I', q: '解の配置で「2解とも 1 より大きい」条件を立てるとき、端点 f(1) > 0 と D > 0 に加えて必須となる3つ目の条件は？', choices: ['f(0) > 0', '軸 > 1', '軸 < 1', 'f(1) < 0'], ans: 1, exp: '軸 > 1 を入れないと「2解とも 1 より小さい」ケースを排除できない。', payload: { moduleId: 'quad_roots_loc', params: { m: 2.5, k: -1.0, p: 1.0 } } }
    ],
    data_corr: [
      { cat: '高数I', q: '散布図の全点が一直線 y = −2x + 5 上に並んでいるとき、相関係数 r の値は？', choices: ['−2', '−1', '0', '1'], ans: 1, exp: '傾きの大きさに関わらず、負の傾きの一直線上に並ぶとき相関係数は厳密に r = −1。', payload: { moduleId: 'data_corr', params: { ox: 1.2, oy: 9.0, noise: 0.6 } } },
      { cat: '高数I', q: '強い正の相関（r ≈ 0.9）があるデータ群の「右下（x が大きく y が小さい）」に外れ値を 1 点追加すると、r はどうなるか？', choices: ['ほぼ変わらない', 'さらに 1 に近づく', '大きく低下する', '必ず 0 になる'], ans: 2, exp: '重心から見て第4象限の遠方にある点は巨大な負の偏差積を生み、共分散と r を大きく引き下げる。', payload: { moduleId: 'data_corr', params: { ox: 9.0, oy: 1.2, noise: 0.6 } } }
    ],
    trig_synth: [
      { cat: '高数II', q: 'y = 3 sinθ + 4 cosθ（θ は全実数）の最大値と最小値は？', choices: ['最大 7, 最小 −7', '最大 5, 最小 −5', '最大 4, 最小 −4', '最大 25, 最小 −25'], ans: 1, exp: '合成振幅 r = √(3² + 4²) = 5 なので最大値 5、最小値 −5。', payload: { moduleId: 'trig_synth', params: { a: 1.5, b: 2.0, th: 35 } } },
      { cat: '高数II', q: 'sinθ + cosθ を r sin(θ + α) に合成したとき、r と α は？', choices: ['r = √2, α = π/4', 'r = 2, α = π/4', 'r = √2, α = π/3', 'r = 1, α = π/2'], ans: 0, exp: '点 (1, 1) の原点距離は √2、偏角は 45° = π/4。', payload: { moduleId: 'trig_synth', params: { a: 1.0, b: 1.0, th: 45 } } }
    ],
    stat_ci_test: [
      { cat: '高数B', q: '標本サイズ n = 100、標本比率 p̂ = 0.50 のとき、95% 信頼区間の片側幅 E = 1.96√(p̂(1−p̂)/n) に最も近い値は？', choices: ['±0.010', '±0.049', '±0.098', '±0.196'], ans: 2, exp: '√(0.25/100) = 0.05 より 1.96 × 0.05 = 0.098。', payload: { moduleId: 'stat_ci_test', params: { phat: 0.50, n: 100, p0: 0.50 } } },
      { cat: '高数B', q: '両側有意水準 5% の仮説検定で |z| = 1.40 < 1.96 となったときの正しい結論は？', choices: ['帰無仮説 H₀ が正しいと証明された', '帰無仮説 H₀ を棄却する', '5% 水準では H₀ を棄却できない（有意差なし）', '標本比率が誤っている'], ans: 2, exp: '棄却域に入らなかった場合は「棄却する十分な証拠がない」と結論し、H₀ の正しさを断定してはならない。', payload: { moduleId: 'stat_ci_test', params: { phat: 0.56, n: 100, p0: 0.50 } } }
    ],
    convex_ineq: [
      { cat: '高数III', q: '関数 f(x) = eˣ がすべての実数 x で eˣ ≥ 1 + x を満たす幾何学的な理由は？', choices: ['eˣ が上に凸だから', 'eˣ が下に凸で y = 1 + x が x = 0 の接線だから', 'eˣ が単調減少だから', 'y = 1 + x が漸近線だから'], ans: 1, exp: '(eˣ)″ = eˣ > 0 より下に凸であり、曲線は x = 0 における接線 y = 1 + x の常に上側にある。', payload: { moduleId: 'convex_ineq', params: { mode: 0, t: 0.0, x: 0.8 } } },
      { cat: '高数III', q: 'x > 0 で対数関数 y = log x が上に凸（f″(x) = −1/x² < 0）であることから直ちに従う接線不等式は？', choices: ['log x ≥ x − 1', 'log x ≤ x − 1', 'log x ≥ x', 'log x ≤ 1/x'], ans: 1, exp: 'x = 1 における接線 y = x − 1 より上に凸の曲線は常に下側にあるため log x ≤ x − 1。', payload: { moduleId: 'convex_ineq', params: { mode: 1, t: 0.0, x: 0.8 } } }
    ],
    vert_circle: [
      { cat: '高物・力学', q: '糸ではなく「軽い剛体棒」の先に小球をつけて鉛直面内を 1 周させるとき、最下点初速 v₀ の最小条件は？', choices: ['v₀ > √(2gl)', 'v₀ > √(4gl)', 'v₀ ≥ √(5gl)', 'v₀ ≥ √(gl)'], ans: 1, exp: '剛体棒はたるまないため最高点で速さ v > 0 であれば通過でき、v₀² > 4gl が条件になる。', payload: { moduleId: 'vert_circle', params: { v0: 6.4, l: 1.0, th: 180 } } },
      { cat: '高物・力学', q: '√(2gl) < v₀ < √(5gl) のとき、上半円で糸がたるんだ直後の小球の運動は？', choices: ['真下に自由落下する', 'その点の接線速度を初速度とする斜方投射（放物運動）', '円軌道を逆走して戻る', '静止する'], ans: 1, exp: 'T = 0 になった瞬間も接線速度 v ≠ 0 が残っており、以降は重力のみを受ける放物運動へ移行する。', payload: { moduleId: 'vert_circle', params: { v0: 6.0, l: 1.0, th: 120 } } }
    ],
    thin_film: [
      { cat: '高物・波動', q: '空気 (n=1.0) → 反射防止膜 (n=1.3) → ガラス (n=1.5) のように屈折率が単調増加するとき、反射光の位相ずれの差は？', choices: ['0（両面とも固定端反射で相殺）', 'π（片面だけ固定端反射）', 'π/2', '3π/2'], ans: 0, exp: '上面 (1.0→1.3) と下面 (1.3→1.5) の両方で位相 π がずれるため、2 光線間の位相差は 0 となる。', payload: { moduleId: 'thin_film', params: { d: 210, n: 1.35, lam: 560 } } },
      { cat: '高物・波動', q: 'くさび形空気層の接点（厚さ d = 0）を上から反射光で観察すると、明るく見えるか暗く見えるか？', choices: ['明るく見える', '暗く見える', '虹色に見える', '波長によって変わる'], ans: 1, exp: '下面ガラスでのみ固定端反射（位相 π ずれ）が起きるため、光路差 0 の接点では必ず打ち消し合って暗線になる。', payload: { moduleId: 'thin_film', params: { d: 100, n: 1.35, lam: 560 } } }
    ],
    nonlinear_iv: [
      { cat: '高物・電磁気', q: '同じ非線形電球 2 個を「並列」に繋いだ合成素子の I-V 特性曲線は、1 個の曲線をどう変形したものか？', choices: ['横 (V) 方向に 2 倍', '縦 (I) 方向に 2 倍', '横 (V) 方向に 1/2 倍', '変わらない'], ans: 1, exp: '並列接続では同じ電圧 V に対して 2 個分の電流 2I が流れるため、縦 (I) 方向に 2 倍する。', payload: { moduleId: 'nonlinear_iv', params: { E: 8.0, R: 15, nBulb: 2 } } },
      { cat: '高物・電磁気', q: 'I-V 特性曲線と負荷直線の交点 (V_op, I_op) から、電球の消費電力 P を図形的に表すものは？', choices: ['負荷直線の傾き', '原点と交点を対角とする長方形の面積', 'I-V 曲線の接線の傾き', 'V 切片の値'], ans: 1, exp: '消費電力 P = V_op · I_op は I-V グラフ上の長方形の面積に一致する。', payload: { moduleId: 'nonlinear_iv', params: { E: 11.0, R: 10, nBulb: 1 } } }
    ],
    rl_transient: [
      { cat: '高物・電磁気', q: 'RL 直列回路で抵抗 R を一定のままコイルの自己インダクタンス L を 2 倍にすると、時定数 τ = L/R はどうなるか？', choices: ['1/2 倍（速く立ち上がる）', '2 倍（ゆっくり立ち上がる）', '4 倍', '変わらない'], ans: 1, exp: 'τ = L/R は L に比例するため、L を 2 倍にすると電流の立ち上がりも 2 倍ゆっくりになる。', payload: { moduleId: 'rl_transient', params: { L: 2.0, R: 2.0, t: 1.0 } } },
      { cat: '高物・電磁気', q: '十分時間が経って定常電流 I = E/R が流れているコイルに蓄えられている磁気エネルギー U は？', choices: ['LI', 'LI²', '(1/2)LI²', '(1/2)L²I'], ans: 2, exp: 'コイルの磁気エネルギーは U = (1/2)LI² で与えられる。', payload: { moduleId: 'rl_transient', params: { L: 1.0, R: 2.0, t: 3.5 } } }
    ],
    bohr_decay: [
      { cat: '高物・原子', q: '水素原子の電子が n = 3 から n = 2 へ遷移して放出する光子の系列はどれか？', choices: ['ライマン系列（紫外線）', 'バルマー系列（可視光）', 'パッシェン系列（赤外線）', 'X線'], ans: 1, exp: 'n_f = 2 への遷移はバルマー系列であり、n=3→2 は赤い可視光（約 656 nm）を放つ。', payload: { moduleId: 'bohr_decay', params: { mode: 0, ni: 3, nf: 2 } } },
      { cat: '高物・原子', q: '水素原子の基底状態 (n=1, −13.6 eV) の電子を電離 (0 eV) させるのに必要な最小エネルギーは？', choices: ['1.51 eV', '3.40 eV', '10.2 eV', '13.6 eV'], ans: 3, exp: 'E_∞ − E_1 = 0 − (−13.6) = 13.6 eV。', payload: { moduleId: 'bohr_decay', params: { mode: 0, ni: 6, nf: 1 } } }
    ]

    ,tri_five_centers: [
      { cat: '高数A・図形', q: '三角形の 3 辺すべてから等距離にある点（内接円の中心）はどれか？', choices: ['重心 G', '外心 O', '内心 I', '垂心 H'], ans: 2, exp: '3 辺から等距離（内角二等分線の交点）が内心 I。3 頂点から等距離が外心 O。', payload: { moduleId: 'tri_five_centers', params: { ax: 0.8, ay: 2.8, ex: 0 } } }
    ],
    circle_theorems: [
      { cat: '高数A・図形', q: '円の内部の点 P で 2 本の弦 AB, CD が交わり、PA = 3, PB = 8, PC = 4 のとき PD の長さは？', choices: ['4', '5', '6', '7'], ans: 2, exp: '方べきの定理 PA·PB = PC·PD より 3×8 = 4×PD ⇒ PD = 6。', payload: { moduleId: 'circle_theorems', params: { mode: 2, arc: 45, pos: 0 } } }
    ],
    boxplot_stats: [
      { cat: '高数I・データ', q: '100 人のテスト結果の箱ひげ図で、第1四分位数 Q₁ から第3四分位数 Q₃ の間（箱の中）に含まれる人数はおおよそ何人か？', choices: ['約 25 人', '約 50 人', '約 75 人', '箱の長さによって変わる'], ans: 1, exp: '箱の長さにかかわらず、Q₁〜Q₃ の間には常に中央の約 50%（約 50 人）が含まれる。', payload: { moduleId: 'boxplot_stats', params: { out: 90, spread: 8, skew: 0 } } }
    ],
    wave_long_trans: [
      { cat: '高物・波動', q: '縦波の横波表示 y(x) において、「最も疎（希薄）」になる位置はグラフ上のどの点か？', choices: ['山の頂点 (y = +A)', '谷の底 (y = −A)', '右下がりに x 軸を横切る点', '右上がりに x 軸を横切る点'], ans: 3, exp: '右上がりゼロ点では左側が左向き(−y)、右側が右向き(+y)に離れていくため最も疎になる。', payload: { moduleId: 'wave_long_trans', params: { phase: 0.0, amp: 0.6, k: 1.5 } } }
    ],
    pipe_string_res: [
      { cat: '高物・波動', q: '長さ L の弦・開管・閉管のうち、基本振動の波長が λ₁ = 4L になるのはどれか？', choices: ['弦のみ', '開管のみ', '閉管のみ', '開管と閉管の両方'], ans: 2, exp: '弦と開管は L = λ₁/2（λ₁ = 2L）。閉管だけが L = λ₁/4（λ₁ = 4L）。', payload: { moduleId: 'pipe_string_res', params: { m: 1, L: 1.0, v: 340 } } }
    ],
    shm_three_types: [
      { cat: '高物・力学', q: 'ばね定数 k のばねに質量 m のおもりをつけて単振動させるとき、振幅を 2 倍にすると周期 T は何倍になるか？', choices: ['1/2 倍', '1 倍（変わらない）', '√2 倍', '2 倍'], ans: 1, exp: '単振動の周期 T = 2π√(m/k) は振幅 A に依存しない（単振動の等時性）。', payload: { moduleId: 'shm_three_types', params: { m: 1.0, k: 16, l: 1.0, g: 9.8, t: 0.4 } } }
    ]

  };

  const V180_ADD = {
    prob_bayes: {
      cat: '高数A',
      q: '[[ベイズの定理]]で、検査の感度 P(B|A) を変えずに偽陽性率 P(B|\\bar{A}) を小さくすると、陽性的中率 P(A|B) はどうなるか？',
      choices: ['高くなる', '低くなる', '変わらない', '必ず 1 になる'],
      ans: 0,
      exp: '分母の偽陽性 P(B|\\bar{A})P(\\bar{A}) が減るため、陽性全体の中で真陽性が占める割合 P(A|B) は高くなる。',
      payload: { moduleId: 'prob_bayes', params: { prior: 0.1, sens: 0.95, fpr: 0.02 } }
    },
    integral_area: {
      cat: '高数II',
      q: '放物線 y = ax^{2} と直線 y = mx + k の交点の x 座標を α, β とするとき、傾き m を変えても (β − α) が同じなら囲まれる面積 S はどうなるか？',
      choices: ['傾き m が大きいほど広くなる', '傾き m が大きいほど狭くなる', '変わらない', 'a の符号が反転する'],
      ans: 2,
      exp: '[[1/6公式]] S = \\frac{|a|}{6}(β−α)^{3} には傾き m が現れない（せん断変形で面積不変）。',
      payload: { moduleId: 'integral_area', params: { a: 1, m: 1.0, k: 1.5 } }
    },
    sequence_rec: {
      cat: '高数B',
      q: '漸化式 a_{n+1} = pa_{n} + q（p ≠ 1）で特性方程式 α = pα + q の解 α を用いると、数列 {a_{n} − α} はどんな数列になるか？',
      choices: ['公差 p の等差数列', '公比 p の等比数列', '公比 q の等比数列', '常に定数数列'],
      ans: 1,
      exp: 'a_{n+1} − α = p(a_{n} − α) と変形できるため、初項 a_{1} − α、公比 p の等比数列になる。',
      payload: { moduleId: 'sequence_rec', params: { p: 0.6, q: 1, a1: 0.2 } }
    },
    linear_prog: {
      cat: '高数II',
      q: '[[線形計画法]]で目的関数 k = ax + by の直線群が、実行可能領域の 1 辺と完全に平行になったとき、最大値をとる点はいくつあるか？',
      choices: ['必ず 1 点のみ', 'その辺上のすべての点（無数）', '最大値は存在しない', '必ず原点'],
      ans: 1,
      exp: '直線が領域の辺と重なると、両端点だけでなくその線分上のすべての点で同じ最大値 k をとる。',
      payload: { moduleId: 'linear_prog', params: { k: 6, m: 1, lim: 6 } }
    },
    locus_envelope: {
      cat: '高数II',
      q: '直線群 y = 2tx − t^{2}（t は全実数）が通過する領域は、放物線 y = x^{2} に対してどちら側か？',
      choices: ['上側（y ≥ x^{2}）', '下側（y ≤ x^{2}）', '放物線上のみ（y = x^{2}）', '全平面'],
      ans: 1,
      exp: 't^{2} − 2xt + y = 0 が実数解をもつ条件は D/4 = x^{2} − y ≥ 0 ⇔ y ≤ x^{2}（放物線の下側と境界）。',
      payload: { moduleId: 'locus_envelope', params: { t: 1, a: 0.5, n: 18 } }
    },
    cubic_tangents: {
      cat: '高数II',
      q: '3次曲線 y = x^{3} − 3x の外側の点 (a, b) から接線を引いたとき、引ける接線の本数として「あり得ない」のはどれか？',
      choices: ['1 本', '2 本', '3 本', '4 本'],
      ans: 3,
      exp: '接点 t の方程式は 3 次方程式になるため、実数解（接線）は最大でも 3 本までしか引けない。',
      payload: { moduleId: 'cubic_tangents', params: { a: 1.2, b: 0.5, k: 1 } }
    },
    complex_rot: {
      cat: '高数C',
      q: '複素数平面上で、点 z を原点中心に −90°（時計回りに 90°）回転させる掛け算はどれか？',
      choices: ['z に i を掛ける', 'z に −i を掛ける', 'z に −1 を掛ける', 'z の共役 \\bar{z} をとる'],
      ans: 1,
      exp: '−i = \\cos(−90°) + i\\sin(−90°) なので、−i を掛けると偏角が −90° 回転する。',
      payload: { moduleId: 'complex_rot', params: { r: 1, deg: -90, n: 4 } }
    },
    limit_squeeze: {
      cat: '高数III',
      q: '極限 \\lim_{x→0} \\frac{\\sin(3x)}{x} の値はどれか？',
      choices: ['\\frac{1}{3}', '1', '3', '0'],
      ans: 2,
      exp: '\\frac{\\sin(3x)}{3x} × 3 と変形すると、3x → 0 で 1 × 3 = 3 へ収束する。',
      payload: { moduleId: 'limit_squeeze', params: { x: 0.4, w: 3, mode: 0 } }
    },
    param_curve: {
      cat: '高数III',
      q: '[[媒介変数]]表示 x = \\cos t, y = \\sin t で t が 0 から π まで動くとき、点 (x, y) が描く図形は？',
      choices: ['単位円の全周', '単位円の上半円（y ≥ 0）', '単位円の右半円（x ≥ 0）', '放物線の一部'],
      ans: 1,
      exp: '0 ≤ t ≤ π で y = \\sin t ≥ 0、x = \\cos t は 1 から −1 へ動くため上半円を描く。',
      payload: { moduleId: 'param_curve', params: { t: 1.57, r: 1, k: 0 } }
    },
    volume_rot: {
      cat: '高数III',
      q: '回転体の体積公式 V = π ∫_{a}^{b} {f(x)}^{2} dx の被積分関数 π{f(x)}^{2} は幾何学的に何を表すか？',
      choices: ['回転軸からの距離', 'x における円盤断面の面積', '曲線の弧長', '側面の円周の長さ'],
      ans: 1,
      exp: '半径 f(x) の薄い円盤の断面積 π{f(x)}^{2} を厚さ dx で積み上げたものが[[回転体の体積]]。',
      payload: { moduleId: 'volume_rot', params: { a: 1.1, b: 3, n: 18 } }
    },
    space_vector: {
      cat: '高数C',
      q: '空間内の 2 つの平面 ax + by + cz = d_{1} と ax + by + cz = d_{2}（d_{1} ≠ d_{2}）の位置関係は？',
      choices: ['1 直線で直交する', '平行で交わらない', '1 点のみで交わる', '常に一致する'],
      ans: 1,
      exp: '両平面の[[法線ベクトル]] (a, b, c) が一致し定数項が異なるため、互いに平行な 2 平面になる。',
      payload: { moduleId: 'space_vector', params: { nx: 0.5, ny: 0.4, d: 1.0 } }
    },
    riemann_sum: {
      cat: '高数III',
      q: '[[区分求積法]] \\lim_{n→∞} \\frac{1}{n}\\sum_{k=1}^{n} f(\\frac{k}{n}) = ∫_{0}^{1} f(x) dx で、\\frac{1}{n} は長方形の何に対応するか？',
      choices: ['長方形の高さ', '長方形 1 本の横幅 Δx', '長方形の対角線', '積分区間の上端'],
      ans: 1,
      exp: '区間 [0, 1] を n 等分した 1 本の短冊の横幅が \\frac{1}{n}（= Δx）、高さが f(\\frac{k}{n})。',
      payload: { moduleId: 'riemann_sum', params: { n: 20, p: 2, mode: 2 } }
    },
    slope_friction: {
      cat: '高物・力学',
      q: '静止摩擦係数 μ の粗い斜面上で物体が滑り出す臨界角 θ は、物体の質量 m を 2 倍にするとどうなるか？',
      choices: ['2 倍になる', '半分になる', '変わらない（tan θ = μ）', '\\sqrt{2} 倍になる'],
      ans: 2,
      exp: 'mg\\sin θ = μmg\\cos θ の両辺から質量 m が約分されるため、滑り出す角度は質量に無関係。',
      payload: { moduleId: 'slope_friction', params: { deg: 31, mu: 0.6, m: 4 } }
    },
    circular_motion: {
      cat: '高物・力学',
      q: '半径 r の円軌道で等速円運動するとき、角速度 ω を 2 倍にすると[[向心力]]の大きさは何倍になるか？',
      choices: ['2 倍', '4 倍', '半分', '変わらない'],
      ans: 1,
      exp: 'F = mrω^{2} より、向心力は角速度 ω の 2 乗に比例するため 2^{2} = 4 倍になる。',
      payload: { moduleId: 'circular_motion', params: { r: 1.8, w: 3.0, deg: 45 } }
    },
    damping: {
      cat: '高物・力学',
      q: '[[減衰比]] ζ が ζ > 1（過減衰）のとき、変位 x(t) は平衡点へどのように戻るか？',
      choices: ['振動しながら発散する', '振動せずにゆっくり平衡点へ近づく', '一定振幅で単振動し続ける', '臨界減衰より速く収束する'],
      ans: 1,
      exp: '抵抗が強すぎる過減衰（ζ > 1）では一度も振動せず、臨界減衰（ζ = 1）より遅く平衡点へ戻る。',
      payload: { moduleId: 'damping', params: { zeta: 1.6, w0: 2, x0: 1.5 } }
    },
    rigid_torque: {
      cat: '高物・力学',
      q: '剛体が静止し続けるためのつり合い条件として正しい組み合わせはどれか？',
      choices: ['力の合力のみが 0', '力のモーメントの和のみが 0', '力の合力が 0 かつ任意の点まわりのモーメントの和が 0', '重心の速さが一定であればよい'],
      ans: 2,
      exp: '並進しない条件（合力 = 0）と回転しない条件（モーメントの和 = 0）の両方が必要。',
      payload: { moduleId: 'rigid_torque', params: { F: 4, h: 2, mu: 0.55 } }
    },
    kepler_orbit: {
      cat: '高物・力学',
      q: '楕円軌道の離心率 e を 0 に近づけると、惑星の軌道はどんな形に近づくか？',
      choices: ['放物線', '直線', '真円（等速円運動）', '双曲線'],
      ans: 2,
      exp: '離心率 e = 0 のとき焦点が中心と一致し、軌道は真円（公転速度一定の等速円運動）になる。',
      payload: { moduleId: 'kepler_orbit', params: { e: 0.0, deg: 40, a: 2.2 } }
    },
    moving_wedge: {
      cat: '高物・力学',
      q: 'なめらかな床の上の動く台へ小物体が登るとき、全過程を通して保存される物理量の組み合わせは？',
      choices: ['水平方向の運動量と力学的エネルギー', '鉛直方向の運動量のみ', '小物体の運動エネルギーのみ', '台の運動量のみ'],
      ans: 0,
      exp: '水平方向に外力がなく摩擦もないため、系全体の水平運動量と力学的エネルギーがともに保存される。',
      payload: { moduleId: 'moving_wedge', params: { M: 3, v0: 5, prog: 0.5 } }
    },
    two_body_spring: {
      cat: '高物・力学',
      q: 'なめらかな水平面上で 2 物体をばねで繋いで放したとき、系全体の重心はどのように運動するか？',
      choices: ['2 物体と同じ周期で単振動する', '初速度のまま等速直線運動（静止なら静止）を続ける', '重い物体の方へ加速する', '軽い物体の方へ加速する'],
      ans: 1,
      exp: 'ばねの弾性力は内力のみであり水平方向の外力が 0 のため、重心の速度は変化しない。',
      payload: { moduleId: 'two_body_spring', params: { m1: 1, m2: 2, t: 1.4 } }
    },
    doppler_wave: {
      cat: '高物・波動',
      q: '音源が静止した観測者から速さ v_{s} で遠ざかるとき、観測者の手前に届く音波の波長 λ′ は元の波長 λ よりどうなるか？',
      choices: ['短くなる', '長くなる（\\frac{V+v_{s}}{f_{0}}）', '変わらない', '0 になる'],
      ans: 1,
      exp: '音源が後ろへ逃げながら波を出すため、波と波の間隔（波長）が V + v_{s} に引き伸ばされて音が低くなる。',
      payload: { moduleId: 'doppler_wave', params: { vs: 140, vo: 0, f0: 440 } }
    },
    young_slit: {
      cat: '高物・波動',
      q: 'ヤングの干渉実験装置全体を屈折率 n の水中に沈めると、スクリーン上の明線間隔 Δx は空気中の何倍になるか？',
      choices: ['n 倍', '\\frac{1}{n} 倍', '変わらない', 'n^{2} 倍'],
      ans: 1,
      exp: '水中では光の波長が \\frac{λ}{n} に縮むため、Δx = \\frac{Lλ}{d} も \\frac{1}{n} 倍に狭くなる。',
      payload: { moduleId: 'young_slit', params: { lam: 440, d: 0.25, L: 1.2 } }
    },
    heat_engine: {
      cat: '高物・熱',
      q: '熱機関が 1 サイクル（閉ループ）を一周して元の状態へ戻ったとき、気体の内部エネルギー変化 ΔU はいくらか？',
      choices: ['正味の仕事 W に等しい', '吸収熱量 Q_{in} に等しい', '0', '常に負'],
      ans: 2,
      exp: '内部エネルギーは状態量（温度のみの関数）なので、元の状態へ戻れば ΔU = 0 となり Q_{in} − Q_{out} = W。',
      payload: { moduleId: 'heat_engine', params: { pr: 2.5, vr: 2.5, cv: 1.5 } }
    },
    standing_wave: {
      cat: '高物・波動',
      q: '[[定常波]]で「節」の位置にある媒質は、時間が経つとどのように動くか？',
      choices: ['最大振幅 2A で上下に振動する', '常に変位 0 で動かない', '隣りの腹へ向かって移動する', '元の振幅 A で振動する'],
      ans: 1,
      exp: '入射波と反射波が常に逆位相で打ち消し合うため、節ではどの時刻も変位 0 のまま静止する。',
      payload: { moduleId: 'standing_wave', params: { m: 3, phase: 0.6, open: 0 } }
    },
    refraction_prism: {
      cat: '高物・波動',
      q: '白色光をガラスプリズムに通したとき、赤色光と紫色光のうち大きく屈折する（屈折率が大きい）のはどちらか？',
      choices: ['赤色光（長波長）', '紫色光（短波長）', 'どちらも同じ角度で曲がる', 'プリズムの厚さで逆転する'],
      ans: 1,
      exp: '光の分散により、波長の短い紫色光ほどガラスに対する屈折率が大きく、より強く曲がる。',
      payload: { moduleId: 'refraction_prism', params: { th1: 42, n1: 1.6, n2: 1.0 } }
    },
    lorentz_mag: {
      cat: '高物・電磁気',
      q: '一様磁場 B に垂直に入射した荷電粒子 (m, q) の円軌道半径 r = \\frac{mv}{qB} は、速さ v を 2 倍にするとどうなるか？',
      choices: ['半分になる', '2 倍になる', '4 倍になる', '変わらない'],
      ans: 1,
      exp: 'r = \\frac{mv}{qB} より半径は速さ v に比例して 2 倍になる（一方、周期 T = \\frac{2πm}{qB} は v に無関係）。',
      payload: { moduleId: 'lorentz_mag', params: { v: 2.6, B: 1.0, vz: 0.4 } }
    },
    rlc_ac: {
      cat: '高物・電磁気',
      q: 'RLC 直列交流回路の合成インピーダンス Z の正しい式はどれか？',
      choices: ['R + X_{L} + X_{C}', '\\sqrt{R^{2} + (X_{L} − X_{C})^{2}}', '\\sqrt{R^{2} + X_{L}^{2} + X_{C}^{2}}', 'R + |X_{L} − X_{C}|'],
      ans: 1,
      exp: 'X_{L} と X_{C} は互いに 180° 逆位相で打ち消し合い、R とは 90° 直交するため三平方の定理で合成する。',
      payload: { moduleId: 'rlc_ac', params: { f: 50, R: 15, f0: 50 } }
    },
    coulomb_field: {
      cat: '高物・電磁気',
      q: '点電荷 q から距離 r だけ離れた点の電場の強さ E と電位 V の距離依存性の組み合わせは？',
      choices: ['E ∝ \\frac{1}{r}, V ∝ \\frac{1}{r}', 'E ∝ \\frac{1}{r^{2}}, V ∝ \\frac{1}{r}', 'E ∝ \\frac{1}{r}, V ∝ \\frac{1}{r^{2}}', 'E ∝ \\frac{1}{r^{2}}, V ∝ \\frac{1}{r^{2}}'],
      ans: 1,
      exp: 'クーロンの法則より電場は逆2乗（E = k\\frac{|q|}{r^{2}}）、それを積分した電位は逆1乗（V = k\\frac{q}{r}）。',
      payload: { moduleId: 'coulomb_field', params: { q2: -1, d: 2.4, q1: 1 } }
    },
    faraday_emi: {
      cat: '高物・電磁気',
      q: '導体棒を磁場中で動かすとき、回路に流れる誘導電流の向きを決める「磁束の変化を妨げる向き」の法則を何というか？',
      choices: ['オームの法則', 'レンツの法則', 'クーロンの法則', 'キルヒホッフの法則'],
      ans: 1,
      exp: '貫く磁束が増えれば減らす向き、減れば補う向きに誘導電流が生じるというエネルギー保存の現れがレンツの法則。',
      payload: { moduleId: 'faraday_emi', params: { B: 1.2, v: 4.0, R: 1.5 } }
    },
    photoelectric_bohr: {
      cat: '高物・原子',
      q: '[[光電効果]]で飛び出す光電子の最大運動エネルギー K_{max} = hν − W を大きくするために増やすべき量はどれか？',
      choices: ['光の強さ（明るさ）I', '光の振動数 ν', '照射する時間', '金属板の面積'],
      ans: 1,
      exp: '光子 1 個のエネルギーは hν のみで決まるため、K_{max} を上げるには振動数 ν を大きくする（波長を短くする）。',
      payload: { moduleId: 'photoelectric_bohr', params: { nu: 9.5, W: 2.3, I: 1.5 } }
    },
    custom_plot: {
      cat: '大学・自由',
      q: '関数 y = a\\sin(bx) + c において、波の振れ幅（振幅）を 2 倍にする操作はどれか？',
      choices: ['a を 2 倍にする', 'b を 2 倍にする', 'c を 2 倍にする', 'c に +2 を足す'],
      ans: 0,
      exp: 'sin の前に掛かる係数 |a| が振幅、b が角周波数（周期の逆数に比例）、c が上下の平行移動を決める。',
      payload: { moduleId: 'custom_plot', params: { a: 2.4, b: 1.2, c: 0 } }
    }
  };
  Object.keys(V180_ADD).forEach(function (k) {
    if (!EXTRA[k]) EXTRA[k] = [];
    EXTRA[k].push(V180_ADD[k]);
  });

  const V190_BRIDGE = {
    sets_logic: [
      { cat: '高数I・集合', q: '命題「p ⇒ q」と真偽が常に必ず一致する命題はどれか？', choices: ['逆（q ⇒ p）', '裏（\\bar{p} ⇒ \\bar{q}）', '対偶（\\bar{q} ⇒ \\bar{p}）', '否定（p かつ \\bar{q}）'], ans: 2, exp: 'ベン図で P ⊂ Q と補集合 \\bar{Q} ⊂ \\bar{P} は完全に同値なため、元の命題と対偶は常に真偽が一致する。', payload: { moduleId: 'sets_logic', params: { mode: 0, rP: 1.0, shift: 0.3 } } },
      { cat: '高数I・集合', q: '実数 x について、「x^{2} = 9」は「x = 3」であるための何条件か？', choices: ['十分条件だが必要条件でない', '必要条件だが十分条件でない', '必要十分条件', 'どちらでもない'], ans: 1, exp: '{−3, 3} ⊃ {3}（大きい集合 → 必要条件）。x = 3 なら x^{2} = 9 は真だが、逆は x = −3 が反例。', payload: { moduleId: 'sets_logic', params: { mode: 1, rP: 1.5, shift: 0.3 } } }
    ],
    deriv_origin: [
      { cat: '高数II・微分', q: 'f(x) = kx^{2} 上の 2 点 x = a, a+h を結ぶ割線の傾き（平均変化率）はどれか？', choices: ['2ka', 'k(2a + h)', 'kh', 'ka^{2}'], ans: 1, exp: '\\frac{k(a+h)^{2}−ka^{2}}{h} = k(2a + h)。ここで h → 0 とすると接線の傾き 2ka になる。', payload: { moduleId: 'deriv_origin', params: { x0: 1.0, h: 1.0, k: 1.0 } } },
      { cat: '高数II・微分', q: '曲線 y = f(x) 上の点 (a, f(a)) における接線が x 軸と平行（水平）になるときの条件は？', choices: ['f(a) = 0', 'f′(a) = 0', 'f′(a) = 1', 'a = 0'], ans: 1, exp: '接線の傾きが f′(a) なので、水平（傾き 0）になる条件は f′(a) = 0。これが極値候補の出発点。', payload: { moduleId: 'deriv_origin', params: { x0: 0, h: 0.02, k: 1.0 } } }
    ],
    integ_origin: [
      { cat: '高数II・積分', q: '曲線 y = f(t)（f(t) ≥ 0）の下の面積関数 S(x) について、微小区間 Δx で増える面積 ΔS の近似式は？', choices: ['ΔS ≈ f′(x)·Δx', 'ΔS ≈ f(x)·Δx', 'ΔS ≈ f(x)/Δx', 'ΔS ≈ (Δx)^{2}'], ans: 1, exp: '幅 Δx × 高さ f(x) の極細長方形の面積になるため、ΔS/Δx → f(x) すなわち S′(x) = f(x)。', payload: { moduleId: 'integ_origin', params: { x: 2.0, dx: 0.1, p: 2 } } },
      { cat: '高数II・積分', q: 'x 軸より下側にある曲線 y = f(x)（a ≤ x ≤ b で f(x) ≤ 0）と x 軸が囲む図形の面積 S の式は？', choices: ['\\int_{a}^{b} f(x)\\,dx', '-\\int_{a}^{b} f(x)\\,dx', '\\int_{a}^{b} {f(x)}^{2}\\,dx', '0'], ans: 1, exp: 'f(x) ≤ 0 の区間では定積分が負の値になるため、図形の面積はマイナスを付けて正にする。', payload: { moduleId: 'integ_origin', params: { x: 2.0, dx: 0.2, p: 1 } } }
    ],
    counting_pc: [
      { cat: '高数A・場合の数', q: '0〜9 の数字を重複を許して 4 桁の暗証番号（先頭 0 も可）を作るとき、総数はどの公式で求まるか？', choices: ['_{10}P_{4}', '_{10}C_{4}', '10^{4}', '4^{10}'], ans: 2, exp: '各桁で毎回 10 通りすべて選べる（重複あり・順序あり）ため重複順列 10^{4} = 10000 通り。', payload: { moduleId: 'counting_pc', params: { n: 4, r: 2, mode: 2 } } },
      { cat: '高数A・場合の数', q: 'n 個から r 個を選ぶ組合せ _{n}C_{r} と常に等しい値はどれか？', choices: ['_{n}C_{n-r}', '_{r}C_{n}', '_{n}P_{n-r}', 'n − r'], ans: 0, exp: '「選ぶ r 個を決めること」と「残す n−r 個を決めること」は 1 対 1 対応するため _{n}C_{r} = _{n}C_{n-r}。', payload: { moduleId: 'counting_pc', params: { n: 5, r: 3, mode: 1 } } }
    ],
    kinematics_vt: [
      { cat: '高物・力学', q: '初速度 v_{0}、加速度 a で時間 t 進んだときの変位 x = v_{0}t + \\frac{1}{2}at^{2} の第 2 項 \\frac{1}{2}at^{2} は v-t グラフのどの図形の面積か？', choices: ['下の長方形', '上の直角三角形', 'グラフ全体の外接長方形', '円弧'], ans: 1, exp: '底辺 t・高さ (v − v_{0}) = at の直角三角形の面積 \\frac{1}{2}·t·(at) = \\frac{1}{2}at^{2} に対応する。', payload: { moduleId: 'kinematics_vt', params: { v0: 2, a: 2, t: 3 } } },
      { cat: '高物・力学', q: '等加速度運動で時間 t を含まない関係式（第 3 公式）はどれか？', choices: ['v = v_{0} + at', 'x = v_{0}t + \\frac{1}{2}at^{2}', 'v^{2} - v_{0}^{2} = 2ax', 'v - v_{0} = 2ax'], ans: 2, exp: 'v = v_{0} + at と x = \\frac{v_{0}+v}{2}t から t を消去すると v^{2} − v_{0}^{2} = 2ax が得られる。', payload: { moduleId: 'kinematics_vt', params: { v0: 4, a: -2, t: 2 } } }
    ],
    force_balance: [
      { cat: '高物・力学', q: '床の上の物体に働く「重力（地球が物体を引く力）」の反作用はどれか？', choices: ['床が物体を押す垂直抗力', '物体が床を押す力', '物体が地球を引く万有引力', '摩擦力'], ans: 2, exp: '作用・反作用は主語と目的語を入れ替えたペア。「地球が物体を引く」の反作用は「物体が地球を引く」。', payload: { moduleId: 'force_balance', params: { F: 12, deg: 35, m: 2 } } },
      { cat: '高物・力学', q: '床の物体を斜め上向き（角 θ）に力 F で引き、F\\sin θ が重力 mg に等しくなった瞬間の垂直抗力 N は？', choices: ['mg', '2mg', '0（床から離れる臨界）', 'mg\\cos θ'], ans: 2, exp: 'N = mg − F\\sin θ = 0 となり、物体が床から浮き上がる直前の臨界状態になる。', payload: { moduleId: 'force_balance', params: { F: 24, deg: 60, m: 2 } } }
    ],
    work_energy: [
      { cat: '高物・力学', q: '質量 m の物体の速さ v を 2 倍にすると、運動エネルギー K = \\frac{1}{2}mv^{2} は何倍になるか？', choices: ['2 倍', '4 倍', '\\sqrt{2} 倍', '半分'], ans: 1, exp: '運動エネルギーは速さの 2 乗に比例するため、速さ 2 倍で 4 倍（ブレーキ距離も 4 倍）になる。', payload: { moduleId: 'work_energy', params: { F: 6, x: 4, deg: 0 } } },
      { cat: '高物・力学', q: '物体が右へ距離 x だけ滑るとき、左向きに働く一定の動摩擦力 f′ が物体にする仕事は？', choices: ['+f′x', '−f′x', '0', '\\frac{1}{2}f′x'], ans: 1, exp: '移動方向と 180° 逆向き（cos 180° = −1）なので負の仕事 −f′x をし、運動エネルギーを熱へ変える。', payload: { moduleId: 'work_energy', params: { F: 6, x: 3, deg: 30 } } }
    ],
    ohm_kirchhoff: [
      { cat: '高物・電磁気', q: '抵抗 R_{1}, R_{2} を並列接続したとき、各抵抗に流れる電流の比 I_{1} : I_{2} はどうなるか？', choices: ['R_{1} : R_{2}', 'R_{2} : R_{1}（逆比）', '常に 1 : 1', 'R_{1}^{2} : R_{2}^{2}'], ans: 1, exp: '並列では電圧 E が共通なので I = E/R。抵抗が小さい枝ほど電流が多く流れる（逆比 R_{2} : R_{1}）。', payload: { moduleId: 'ohm_kirchhoff', params: { E: 12, R1: 2, R2: 4, mode: 1 } } },
      { cat: '高物・電磁気', q: 'キルヒホッフの第 2 法則が表している物理的な意味はどれか？', choices: ['分岐点で電流の総和が保存される', '閉回路を 1 周すると電位の上昇と降下の和が釣り合い元の電位に戻る', '電力は電圧の 2 乗に反比例する', '抵抗は温度で変わらない'], ans: 1, exp: '電位（高さ）の保存則。電池で上がった電位の和と抵抗で下がった電位の和は 1 周で必ず等しい。', payload: { moduleId: 'ohm_kirchhoff', params: { E: 12, R1: 2, R2: 4, mode: 0 } } }
    ]
  };
  Object.keys(V190_BRIDGE).forEach(function (k) {
    if (!EXTRA[k]) EXTRA[k] = [];
    V190_BRIDGE[k].forEach(function (it) { EXTRA[k].push(it); });
  });

  Object.keys(EXTRA).forEach(function (modId) {
    const items = EXTRA[modId].map(function (it, idx) {
      return Object.assign({}, it, { qid: modId + '_ex_' + idx });
    });
    R.registerQuiz(modId, items);
  });
})(window);
