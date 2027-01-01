(function (global) {
  'use strict';

  const S = global.VernierSpace;
  const R = global.VERNIER_REGISTRY;
  const fmtNum = S.fmtNum;
  const hl = S.hl;

  // Safe, zero-eval recursive-descent math expression parser
  function tokenize(src) {
    const s = String(src || '')
      .replace(/\s+/g, '')
      .replace(/−/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi');
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        let j = i;
        while (j < s.length && ((s[j] >= '0' && s[j] <= '9') || s[j] === '.')) j++;
        tokens.push({ t: 'num', v: parseFloat(s.slice(i, j)) });
        i = j;
      } else if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        let j = i;
        while (j < s.length && ((s[j] >= 'a' && s[j] <= 'z') || (s[j] >= 'A' && s[j] <= 'Z'))) j++;
        tokens.push({ t: 'id', v: s.slice(i, j).toLowerCase() });
        i = j;
      } else if ('+-*/^()'.indexOf(ch) !== -1) {
        tokens.push({ t: 'op', v: ch });
        i++;
      } else {
        i++;
      }
    }
    // Insert implicit multiplication: num/id/`)` followed by id/`(`
    const out = [];
    const funcs = { sin: 1, cos: 1, tan: 1, sqrt: 1, abs: 1, exp: 1, ln: 1, log: 1 };
    for (let k = 0; k < tokens.length; k++) {
      const cur = tokens[k];
      out.push(cur);
      if (k + 1 < tokens.length) {
        const nxt = tokens[k + 1];
        const curEndsVal = cur.t === 'num' || (cur.t === 'op' && cur.v === ')') || (cur.t === 'id' && !funcs[cur.v]);
        const nxtStartsVal = nxt.t === 'id' || (nxt.t === 'op' && nxt.v === '(');
        if (curEndsVal && nxtStartsVal) out.push({ t: 'op', v: '*' });
      }
    }
    return out;
  }

  function compileExpr(raw) {
    const cleaned = String(raw || '').replace(/^\s*y\s*=\s*/i, '').trim() || 'a*sin(b*x)+c';
    const tokens = tokenize(cleaned);
    let pos = 0;
    const peek = function () { return tokens[pos]; };
    const consume = function () { return tokens[pos++]; };

    function parseAdd() {
      let node = parseMul();
      while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = consume().v;
        const right = parseMul();
        const left = node;
        node = op === '+' ? function (env) { return left(env) + right(env); } : function (env) { return left(env) - right(env); };
      }
      return node;
    }

    function parseMul() {
      let node = parsePow();
      while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/')) {
        const op = consume().v;
        const right = parsePow();
        const left = node;
        node = op === '*' ? function (env) { return left(env) * right(env); } : function (env) { return left(env) / right(env); };
      }
      return node;
    }

    function parsePow() {
      let base = parseUnary();
      if (peek() && peek().t === 'op' && peek().v === '^') {
        consume();
        const exp = parsePow();
        return function (env) { return Math.pow(base(env), exp(env)); };
      }
      return base;
    }

    function parseUnary() {
      if (peek() && peek().t === 'op' && peek().v === '-') {
        consume();
        const inner = parseUnary();
        return function (env) { return -inner(env); };
      }
      if (peek() && peek().t === 'op' && peek().v === '+') {
        consume();
        return parseUnary();
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const tk = peek();
      if (!tk) return function () { return NaN; };
      if (tk.t === 'num') {
        consume();
        return function () { return tk.v; };
      }
      if (tk.t === 'op' && tk.v === '(') {
        consume();
        const inner = parseAdd();
        if (peek() && peek().t === 'op' && peek().v === ')') consume();
        return inner;
      }
      if (tk.t === 'id') {
        consume();
        const name = tk.v;
        if (peek() && peek().t === 'op' && peek().v === '(') {
          consume();
          const arg = parseAdd();
          if (peek() && peek().t === 'op' && peek().v === ')') consume();
          const fnMap = {
            sin: Math.sin, cos: Math.cos, tan: Math.tan,
            sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp,
            ln: Math.log, log: function (v) { return Math.log(v) / Math.LN10; }
          };
          const f = fnMap[name];
          return f ? function (env) { return f(arg(env)); } : function () { return NaN; };
        }
        if (name === 'pi') return function () { return Math.PI; };
        if (name === 'e') return function () { return Math.E; };
        return function (env) { return env[name] !== undefined ? env[name] : NaN; };
      }
      consume();
      return function () { return NaN; };
    }

    const fn = parseAdd();
    return { expr: cleaned, evalAt: fn };
  }

  let activeCompiled = compileExpr('a*sin(b*x)+c');

  global.VernierExpr = {
    compile: compileExpr,
    setCustomExpr: function (exprStr) {
      activeCompiled = compileExpr(exprStr);
      return activeCompiled.expr;
    },
    getCustomExpr: function () {
      return activeCompiled.expr;
    }
  };

  const CUSTOM_PLOT = {
    id: 'custom_plot',
    subject: 'uni',
    subjectLabel: '自由解析',
    field: '汎用数式プロッター',
    tag: '自由式',
    title: '汎用数式プロッター f(x; a,b,c)',
    subtitle: '任意の数式 y = f(x) を副尺 a, b, c でリアルタイム変形',
    hint: '上部カメラ／式入力ボタンから任意の数式 y = f(x) を投入できます',
    params: [
      { key: 'a', label: '係数 a', min: -3, max: 3, step: 0.05, def: 1.5, unit: '', color: 'vermilion' },
      { key: 'b', label: '係数 b', min: -3, max: 3, step: 0.05, def: 1.2, unit: '', color: 'cyan' },
      { key: 'c', label: '係数 c', min: -3, max: 3, step: 0.05, def: 0, unit: '', color: 'amber' }
    ],
    snaps: { a: [-1, 0, 1], b: [-1, 0, 1], c: [0] },
    critical: function (p) {
      const y0 = activeCompiled.evalAt({ x: 0, a: p.a, b: p.b, c: p.c });
      return { label: 'y(0) = ' + (Number.isFinite(y0) ? fmtNum(y0, 2) : '未定義') + '（3Dで係数 a の曲面展開）', type: 'info' };
    },
    equation: function (p, ak) {
      return 'y = ' + activeCompiled.expr + '　[a=' + hl('a', fmtNum(p.a, 2), ak) +
        ', b=' + hl('b', fmtNum(p.b, 2), ak, 'cyan') + ', c=' + hl('c', fmtNum(p.c, 2), ak, 'amber') + ']';
    },
    draw: function (ctx, W, H, p, pal) {
      const is3D = S.cam.mode === '3d';
      const baseScale = Math.min(W, H) * 0.125;
      const proj = S.makeProjector(W, H, baseScale, 0.5, 0.52);

      if (is3D) {
        S.drawSpaceAxes3D(ctx, proj, [-4, 4], [-4, 4], [-2.5, 2.5], ['x', 'y', '係数 a'], pal);
        ctx.save();
        for (let az = -2; az <= 2.01; az += 0.5) {
          ctx.beginPath();
          let st = false;
          for (let x = -4; x <= 4; x += 0.14) {
            const y = activeCompiled.evalAt({ x: x, a: az, b: p.b, c: p.c });
            if (!Number.isFinite(y) || Math.abs(y) > 6) { st = false; continue; }
            const pt = proj.project(x, y, az);
            if (!st) { ctx.moveTo(pt.x, pt.y); st = true; } else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = pal.cyanSoft; ctx.lineWidth = 1.1; ctx.stroke();
        }
        ctx.restore();
      } else {
        S.drawCartesianGrid(ctx, W, H, proj.ox, proj.oy, proj.scale, pal);
      }

      const zP = is3D ? p.a : 0;
      ctx.save();
      ctx.beginPath();
      let started = false;
      let prevY = 0;
      for (let x = -5; x <= 5; x += 0.04) {
        const y = activeCompiled.evalAt({ x: x, a: p.a, b: p.b, c: p.c });
        if (!Number.isFinite(y) || Math.abs(y) > 12 || (started && Math.abs(y - prevY) > 6)) {
          started = false;
          continue;
        }
        const pt = proj.project(x, y, zP);
        if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y);
        prevY = y;
      }
      ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 2.8; ctx.stroke();

      // y-intercept dot
      const y0 = activeCompiled.evalAt({ x: 0, a: p.a, b: p.b, c: p.c });
      if (Number.isFinite(y0) && Math.abs(y0) <= 6) {
        const p0 = proj.project(0, y0, zP);
        ctx.fillStyle = pal.amber; ctx.beginPath(); ctx.arc(p0.x, p0.y, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    },
    drag: null
  };

  R.registerSim(CUSTOM_PLOT);
  R.registerDoc('custom_plot', {
    guide: {
      pattern: '任意の数式 y = f(x; a, b, c) を入力またはカメラ読取し、係数 a, b, c を副尺で動かしてグラフの変化を観察せよ。',
      triggers: [
        { label: '減衰波 exp(-0.4x)cos(2x)', params: { a: 1.8, b: 2.2, c: 0 } },
        { label: '標準 (a=1.5, b=1.2, c=0)', params: { a: 1.5, b: 1.2, c: 0 } },
        { label: '反転 (a=−1.5)', params: { a: -1.5, b: 1.2, c: 0 } }
      ],
      steps: [
        '上部の「カメラ／式入力」ボタンから `a*sin(b*x)+c`、`a*(x-b)^2+c`、`1/(x-b)+c` などの自由式を入力する。',
        '使用可能な関数は `sin, cos, tan, sqrt, abs, exp, ln, log`、定数は `pi, e`、パラメータは `a, b, c`。',
        '3Dモードへ切り替えると、パラメータ a を奥行き軸にとった曲面ファミリーをそのまま立体回転できる。'
      ]
    },
    lesson: {
      basics: [
        { sym: '対応記号', text: '`+ - * / ^` と暗黙の掛け算 (`2x`, `a(x-b)^2`) に対応。eval を使わない安全な構文解析器で動作。' },
        { sym: '写真・OCR連携', text: 'カメラ／写真から読み取った数式が既存単元に当てはまらない場合も、自動的にこの自由プロッターへ展開される。' },
          { sym: '利用可能な関数', text: 'sin, cos, tan, exp, log, sqrt, abs と定数 pi, e を自由に組み合わせて即座にグラフ化できる。' }
      ],
      essence: '教科書に載っていない複雑な合成関数（例：`a*exp(-0.3*x)*sin(b*x)+c` や分数関数 `a/(x-b)+c`）でも、係数 a, b, c を副尺ダイヤルへ割り当てることで「どの係数がグラフのどこを変形させるか」を手触りで実験できます。',
      proof: {
        title: '図解ガイド：入力数式から3D曲面スライスへの変換フロー',
        svg: '<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">' +
          '<g data-hl="parse">' +
          '<rect x="14" y="34" width="84" height="48" rx="4" fill="rgba(11,122,158,0.14)" stroke="#0B7A9E" stroke-width="1.6"/>' +
          '<text x="56" y="55" text-anchor="middle" font-family="monospace" font-size="10" fill="#0B7A9E" font-weight="700">y = f(x)</text>' +
          '<text x="56" y="70" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#5A6370">安全構文木</text>' +
          '</g>' +
          '<g data-hl="bind">' +
          '<rect x="118" y="34" width="84" height="48" rx="4" fill="rgba(184,123,24,0.16)" stroke="#B87B18" stroke-width="1.6"/>' +
          '<text x="160" y="55" text-anchor="middle" font-family="monospace" font-size="10" fill="#B87B18" font-weight="700">a, b, c</text>' +
          '<text x="160" y="70" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#5A6370">副尺バインド</text>' +
          '</g>' +
          '<g data-hl="proj">' +
          '<rect x="222" y="34" width="84" height="48" rx="4" fill="rgba(214,69,39,0.16)" stroke="#D64527" stroke-width="1.6"/>' +
          '<text x="264" y="55" text-anchor="middle" font-family="monospace" font-size="10" fill="#D64527" font-weight="700">2D / 3D</text>' +
          '<text x="264" y="70" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#5A6370">60fps 投影</text>' +
          '</g>' +
          '</svg>',
        steps: [
          { label: '1. 安全な構文解析', hl: ['parse'], math: 'f(x; a,b,c)', note: '文字列をトークン分解して数式木へ変換するため、オフラインでも高速・安全に評価できる。' },
          { label: '2. 副尺と自動接続', hl: ['bind'], math: 'a, b, c \\in [-3, 3]', note: '式の中に登場する a, b, c をそのまま精密副尺トラックへ接続する。' },
          { label: '3. 2D/3Dリアルタイム描画', hl: ['proj'], math: '(x, \\ f(x), \\ a)', note: '不連続点（漸近線など）を自動スキップしながら、3Dでは係数 a を奥行きに展開する。' }
        ]
      },
      pitfalls: [
        { ng: '× べき乗を `x**2` のように書いてしまう', ok: '○ べき乗はハット記号 `^`（例：`x^2`、`a*(x-b)^2+c`）を使用する。' },
          { ng: '× 三角関数の引数に度数法（例：`sin(90)`）を入れて 1 になると思ってしまう', ok: '○ 数学関数はすべて[[弧度法]]（ラジアン）で計算されるため、90° は `pi/2` と入力する。' }
      ],
      apply: [
        { title: '応用：係数を 0 に近づけたときの退化観察', desc: 'a = 0 へスナップさせると定数関数 y = c へ退化する様子が確認できる。', action: '盤面へ反映 (a=1.5)', params: { a: 1.5, b: 1.2, c: 0 } },
          { title: '応用：係数 b = 2.4 で周期を半分に圧縮する実験', desc: 'b を 1.2 から 2.4 へ 2 倍にすると、横方向へ波がギュッと縮む様子がリアルタイムに確認できる。', action: '盤面へ反映 (b=2.4)', params: { a: 1.5, b: 2.4, c: 0 } }
      ]
    }
  });

  R.registerTags('custom_plot', ['自由式', 'グラフ変形', 'パラメータ解析', 'カメラOCR']);

  R.registerQuiz('custom_plot', [
    {
      cat: '自由解析',
      q: '関数 y = a sin(bx) + c において、グラフを上下方向へ平行移動させるパラメータはどれか？',
      choices: ['係数 a（振幅）', '係数 b（角周波数）', '定数 c（縦シフト）', '変数 x'],
      ans: 2,
      exp: 'a は縦の伸縮（振幅）、b は横の伸縮（周期）、c が全体の縦方向平行移動を担う。',
      payload: { moduleId: 'custom_plot', expr: 'a*sin(b*x)+c', params: { a: 1.5, b: 1.2, c: 1.0 } }
    }
  ]);

})(window);
