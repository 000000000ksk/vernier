(function (global) {
  'use strict';

  function escHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderMath(raw) {
    if (!raw) return '';
    let s = escHtml(raw);

    // 0. Common LaTeX symbols & spacing
    s = s
      .replace(/\\left\(/g, '(')
      .replace(/\\right\)/g, ')')
      .replace(/\\left\|/g, '|')
      .replace(/\\right\|/g, '|')
      .replace(/\\left\[/g, '[')
      .replace(/\\right\]/g, ']')
      .replace(/\\sim(?![a-zA-Z])/g, '〜')
      .replace(/\\neq(?![a-zA-Z])/g, '≠')
      .replace(/\\ge(?![a-zA-Z])/g, '≥')
      .replace(/\\gcd(?![a-zA-Z])/g, 'gcd')
      .replace(/\\infty(?![a-zA-Z])/g, '∞')
      .replace(/\\hat\{([^{}]+)\}/g, '$1̂')
      .replace(/\\,/g, '&thinsp;')
      .replace(/\\subset(?![a-zA-Z])/g, '⊂')
      .replace(/\\times(?![a-zA-Z])/g, '×')
      .replace(/\\cdots(?![a-zA-Z])/g, '…')
      .replace(/\\quad/g, '&ensp;&ensp;')
      .replace(/\\iff/g, '⇔')
      .replace(/\\Rightarrow/g, '⇒')
      .replace(/\\to/g, '→')
      .replace(/\\det\b/g, 'det')
      .replace(/\\leftrightarrow/g, '↔')
      .replace(/\\le\b/g, '≤')
      .replace(/\\int(?![a-zA-Z])/g, '∫')
      .replace(/\\(cos|sin|tan|log)(?![a-zA-Z])/g, '$1')
      .replace(/\\\{/g, '{')
      .replace(/\\\}/g, '}')
      .replace(/\\parallel(?![a-zA-Z])/g, '∥')
      .replace(/\\approx(?![a-zA-Z])/g, '≈')
      .replace(/\\perp(?![a-zA-Z])/g, '⊥')
      .replace(/\\in(?![a-zA-Z])/g, '∈')
      .replace(/\s*\\cap(?![a-zA-Z])\s*/g, '∩')
      .replace(/\s*\\cup(?![a-zA-Z])\s*/g, '∪')
      .replace(/\\cdot(?![a-zA-Z])/g, '·')
      .replace(/\\sum(?![a-zA-Z])/g, 'Σ')
      .replace(/\\lim(?![a-zA-Z])/g, 'lim')
      .replace(/\\bar\{([^{}]+)\}/g, '<span style="text-decoration:overline">$1</span>')
      .replace(/\\ /g, '&nbsp;');

    // 0b. Normalize ASCII prime/double-prime on function symbols (f'(x) -> f′(x), f"(x) -> f″(x))
    s = s.replace(/([fygF])"(?=\(|\s|>|<|=|$)/g, '$1″');
    s = s.replace(/([fygF])'(?=\(|\s|>|<|=|$)/g, '$1′');

    // Run 2 passes to support nested \sqrt{\frac{...}{...}} and \frac{...}{\sqrt{...}}
    for (let pass = 0; pass < 2; pass++) {
      // 1. Superscripts & Subscripts: ^{...} / _{...} and clean single-char ^x / _n (before tags)
      s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
      s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
      if (pass === 0) {
        s = s.replace(/([a-zA-Z0-9\)\|\u0370-\u03FF])\^([a-zA-Z0-9\u0370-\u03FF])(?![a-zA-Z0-9])/g, '$1<sup>$2</sup>');
        s = s.replace(/([a-zA-Z\u0370-\u03FF])_([a-zA-Z0-9])(?![a-zA-Z0-9_])/g, '$1<sub>$2</sub>');
      }

      // 2. Vectors: \vec{x}
      s = s.replace(/\\vec\{([^{}]+)\}/g, function (_, body) {
        return '<span class="m-vec">' + body + '</span>';
      });

      // 3. Fractions: \frac{num}{den}
      s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, function (_, num, den) {
        return '<span class="m-frac"><span class="num">' + num + '</span><span class="den">' + den + '</span></span>';
      });

      // 4. Square roots: \sqrt{body}
      s = s.replace(/\\sqrt\{([^{}]+)\}/g, function (_, body) {
        return '<span class="m-sqrt"><span class="rad">√</span><span class="body">' + body + '</span></span>';
      });
    }

    // 5. Inline glossary terms: [[key|label]] or [[key]]
    s = s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (_, key, label) {
      const k = key.trim();
      const text = (label || key).trim();
      return '<button type="button" class="term-link" data-term="' + k + '">' + text + '</button>';
    });

    return s;
  }

  global.VernierMath = {
    render: renderMath
  };
})(window);
