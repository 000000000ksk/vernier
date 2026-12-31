(function (global) {
  'use strict';

  const cam = { mode: '2d', yaw: 0, pitch: 0, zoom: 1.0, panX: 0, panY: 0, tween: null };

  function makeProjector(W, H, baseScale, originXRatio, originYRatio) {
    const ox = W * originXRatio + cam.panX;
    const oy = H * originYRatio + cam.panY;
    const sc = baseScale * cam.zoom;
    const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
    const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    const is3D = cam.mode === '3d' || Math.abs(cam.yaw) > 0.005 || Math.abs(cam.pitch) > 0.005;

    function project(x, y, z) {
      const zz = z || 0;
      if (!is3D) return { x: ox + x * sc, y: oy - y * sc, depth: zz };
      const x1 = x * cy + zz * sy;
      const z1 = -x * sy + zz * cy;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const zNorm = baseScale < 0.05 ? (z2 / 40) : z2;
      const pFactor = 1 / (1 - Math.max(-6, Math.min(6, zNorm)) * 0.042);
      return { x: ox + x1 * sc * pFactor, y: oy - y2 * sc * pFactor, depth: z2, scale: sc * pFactor };
    }

    function unproject2D(sx, sy) {
      return { x: (sx - ox) / sc, y: (oy - sy) / sc };
    }

    return { ox: ox, oy: oy, sc: sc, scale: sc, is3D: is3D, project: project, unproject2D: unproject2D };
  }

  function animateCamera(target) {
    cam.tween = {
      start: performance.now(), duration: 340,
      from: { yaw: cam.yaw, pitch: cam.pitch, zoom: cam.zoom, panX: cam.panX, panY: cam.panY },
      to: {
        yaw: target.yaw !== undefined ? target.yaw : cam.yaw,
        pitch: target.pitch !== undefined ? target.pitch : cam.pitch,
        zoom: target.zoom !== undefined ? target.zoom : cam.zoom,
        panX: target.panX !== undefined ? target.panX : cam.panX,
        panY: target.panY !== undefined ? target.panY : cam.panY
      }
    };
  }

  function drawSpaceAxes3D(ctx, proj, rangeX, rangeY, rangeZ, labels, pal) {
    const rx = Array.isArray(rangeX) ? rangeX : [-rangeX, rangeX];
    const ry = Array.isArray(rangeY) ? rangeY : [-rangeY, rangeY];
    const rz = Array.isArray(rangeZ) ? rangeZ : [-rangeZ, rangeZ];
    const lx = Array.isArray(labels) ? (labels[0] || 'x') : ((labels && labels.x) || 'x');
    const ly = Array.isArray(labels) ? (labels[1] || 'y') : ((labels && labels.y) || 'y');
    const lz = Array.isArray(labels) ? (labels[2] || 'z') : ((labels && labels.z) || 'z');
    const spanX = rx[1] - rx[0];
    const spanZ = rz[1] - rz[0];
    const stepX = spanX > 40 ? Math.round(spanX / 10) : 1;
    const stepZ = spanZ > 40 ? Math.round(spanZ / 6) : 1;

    ctx.save();
    ctx.strokeStyle = pal.gridMinor;
    ctx.lineWidth = 1;
    for (let i = rx[0]; i <= rx[1] + 1e-6; i += stepX) {
      const a = proj.project(i, 0, rz[0]), b = proj.project(i, 0, rz[1]);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    for (let k = rz[0]; k <= rz[1] + 1e-6; k += stepZ) {
      const a = proj.project(rx[0], 0, k), b = proj.project(rx[1], 0, k);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    const drawAxis = function (p1, p2, lbl, color) {
      const a = proj.project(p1[0], p1[1], p1[2]), b = proj.project(p2[0], p2[1], p2[2]);
      ctx.strokeStyle = color; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.fillStyle = color; ctx.font = '700 11px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(lbl, b.x + (b.x - a.x >= 0 ? 12 : -12), b.y + (b.y - a.y >= 0 ? 10 : -10));
    };
    drawAxis([rx[0], 0, 0], [rx[1], 0, 0], lx, pal.inkSoft);
    drawAxis([0, ry[0], 0], [0, ry[1], 0], ly, pal.inkSoft);
    drawAxis([0, 0, rz[0]], [0, 0, rz[1]], lz, pal.amber);
    ctx.restore();
  }

  function drawCartesianGrid(ctx, W, H, ox, oy, scale, pal) {
    ctx.save();
    const minorStep = scale * 0.5;
    if (minorStep >= 10) {
      ctx.strokeStyle = pal.gridMinor; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = ((ox % minorStep) + minorStep) % minorStep; x < W; x += minorStep) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (let y = ((oy % minorStep) + minorStep) % minorStep; y < H; y += minorStep) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
    }
    ctx.strokeStyle = pal.gridMajor; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = ((ox % scale) + scale) % scale; x < W; x += scale) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (let y = ((oy % scale) + scale) % scale; y < H; y += scale) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();

    ctx.strokeStyle = pal.inkSoft; ctx.lineWidth = 1.5; ctx.beginPath();
    ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, H); ctx.stroke();

    ctx.fillStyle = pal.inkMuted; ctx.font = '10px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    const stepX = scale < 26 ? 2 : 1;
    for (let u = Math.floor(-ox / scale); u <= Math.ceil((W - ox) / scale); u++) {
      if (u === 0 || u % stepX !== 0) continue;
      const px = ox + u * scale;
      ctx.beginPath(); ctx.moveTo(px, oy - 3); ctx.lineTo(px, oy + 3); ctx.stroke();
      ctx.fillText(String(u), px, oy + 5);
    }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    const stepY = scale < 26 ? 2 : 1;
    for (let u = Math.floor(-(H - oy) / scale); u <= Math.ceil(oy / scale); u++) {
      if (u === 0 || u % stepY !== 0) continue;
      const py = oy - u * scale;
      ctx.beginPath(); ctx.moveTo(ox - 3, py); ctx.lineTo(ox + 3, py); ctx.stroke();
      ctx.fillText(String(u), ox - 6, py);
    }
    ctx.restore();
  }

  function drawHandle(ctx, x, y, color, label, pal) {
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.globalAlpha = 0.16; ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = pal.bg; ctx.fill();
    ctx.lineWidth = 2.3; ctx.strokeStyle = color; ctx.stroke();
    if (label) {
      ctx.font = '600 11px ui-monospace, Menlo, monospace'; ctx.fillStyle = color;
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText(label, x + 10, y - 6);
    }
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width, dashed) {
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width || 2.2;
    if (dashed) ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.setLineDash([]);
    const ang = Math.atan2(y2 - y1, x2 - x1), len = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(ang - 0.38), y2 - len * Math.sin(ang - 0.38));
    ctx.lineTo(x2 - len * Math.cos(ang + 0.38), y2 - len * Math.sin(ang + 0.38));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawDragCrosshair(ctx, x, y, text, pal, canvasW) {
    const cy = Math.max(26, y - 42);
    ctx.save();
    ctx.strokeStyle = pal.vermilion; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, cy + 12); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '700 11px ui-monospace, Menlo, monospace';
    const tw = ctx.measureText(text).width + 14;
    const bx = Math.max(8, Math.min(canvasW - tw - 8, x - tw / 2));
    ctx.fillStyle = pal.vermilion; ctx.fillRect(bx, cy - 11, tw, 22);
    ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + tw / 2, cy);
    ctx.restore();
  }

  function fmtNum(v, digits) {
    if (!Number.isFinite(v)) return '∞';
    const d = digits !== undefined ? digits : 2;
    return (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d);
  }

  function hl(key, text, activeKey, colorClass) {
    const cc = colorClass === 'cyan' ? 'c-cyan' : (colorClass === 'amber' ? 'c-amber' : (colorClass || ''));
    const cls = ['var-hl', cc, activeKey === key ? 'is-active' : ''].filter(Boolean).join(' ');
    return '<span class="' + cls + '">' + text + '</span>';
  }

  global.VernierSpace = {
    cam: cam,
    makeProjector: makeProjector,
    animateCamera: animateCamera,
    drawSpaceAxes3D: drawSpaceAxes3D,
    drawCartesianGrid: drawCartesianGrid,
    drawHandle: drawHandle,
    drawArrow: drawArrow,
    drawDragCrosshair: drawDragCrosshair,
    fmtNum: fmtNum,
    hl: hl
  };
  const _sims = [];
  const _docs = {};
  const _tags = {};
  const _quizzes = [];

  function addTags(id, tags) {
    if (!id || !Array.isArray(tags)) return;
    if (!_tags[id]) _tags[id] = [];
    tags.forEach(function (t) {
      if (t && _tags[id].indexOf(t) === -1) _tags[id].push(t);
    });
  }

  function addQuizzes(id, items) {
    if (!id || !Array.isArray(items)) return;
    items.forEach(function (item, idx) {
      const qid = item.qid || (id + '_' + idx);
      if (_quizzes.some(function (q) { return q.qid === qid; })) return;
      _quizzes.push(Object.assign({}, item, { qid: qid, moduleId: id }));
    });
  }

  global.VERNIER_REGISTRY = {
    registerSim: function (sim) {
      if (!sim || !sim.id) return;
      const idx = _sims.findIndex(function (s) { return s.id === sim.id; });
      if (idx >= 0) _sims[idx] = sim; else _sims.push(sim);
    },
    registerDoc: function (id, doc) {
      if (!id || !doc) return;
      _docs[id] = doc;
      if (doc.tags) addTags(id, doc.tags);
      if (doc.quizzes) addQuizzes(id, doc.quizzes);
    },
    registerTags: addTags,
    registerQuiz: addQuizzes,
    buildCartridges: function () {
      return _sims.map(function (sim) {
        const d = _docs[sim.id] || {};
        return Object.assign({}, sim, {
          tags: (_tags[sim.id] || []).slice(),
          guide: d.guide || sim.guide || { pattern: '', triggers: [], steps: [] },
          lesson: d.lesson || sim.lesson || { basics: [], essence: '', pitfalls: [], apply: [] }
        });
      });
    },
    getQuizzes: function () {
      return _quizzes.map(function (q) {
        const sim = _sims.find(function (s) { return s.id === q.moduleId; });
        return Object.assign({}, q, {
          subject: q.subject || (sim ? sim.subject : 'uni'),
          cat: q.cat || (sim ? sim.tag : '数理')
        });
      });
    }
  };
  global.VERNIER_CARTRIDGES = global.VERNIER_CARTRIDGES || [];
})(window);
