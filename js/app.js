/* ==========================================================================
   千里赴滇 · 冬日护鸥旅行日志
   Studio-Crafted Scrollytelling Engine (Part I + Part II):
   - Aerodynamic 3-Frame Equal-Power Crossfade + Natural "Flap-Flap-Glide" Gull
   - Die-Cut Torn-Paper Collage Stickers (Feather+Band, Unfurling Wing, Camellia)
   - Antique Brass Geomagnetic Compass & Torn-Paper Curtain Unfold Climax
   - Bookmark Index Drawer, Museum Print Lightbox, 3D Specular Polaroid Deck & 5-Stamp Decoder
   ========================================================================== */

(function () {
  'use strict';

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  if (window.location.hash) {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (_) {}
  }

  const cfg = window.GULL_CONFIG;
  const sfx = window.tactileSound;

  /* ------------------------------------------------------------------------
     1. Climate Palettes & Route Waypoints (Mapped to Part I Journey Fraction)
     ------------------------------------------------------------------------ */
  const CLIMATES = [
    { at: 0.00, bg: [244, 225, 195], dot: '#D94B2B', place: '大观公园 · 序',   lat: 53.55, dist: 0 },
    { at: 0.14, bg: [232, 239, 243], dot: '#2B526B', place: '西伯利亚 · 启程', lat: 53.55, dist: 120 },
    { at: 0.42, bg: [239, 226, 203], dot: '#C27E35', place: '乌梁素海 · 穿越', lat: 40.95, dist: 1400 },
    { at: 0.68, bg: [227, 236, 232], dot: '#2D6A5F', place: '黄河谷地 · 循河', lat: 38.48, dist: 1820 },
    { at: 0.94, bg: [245, 230, 206], dot: '#D94B2B', place: '大观公园 · 抵达', lat: 25.02, dist: 3420 }
  ];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, min = 0, max = 1) {
    return Math.max(min, Math.min(max, v));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function sampleClimate(progress) {
    const p = clamp(progress, 0, 1);
    let a = CLIMATES[0];
    let b = CLIMATES[CLIMATES.length - 1];
    for (let i = 0; i < CLIMATES.length - 1; i++) {
      if (p >= CLIMATES[i].at && p <= CLIMATES[i + 1].at) {
        a = CLIMATES[i];
        b = CLIMATES[i + 1];
        break;
      }
    }
    const span = Math.max(0.001, b.at - a.at);
    const t = clamp((p - a.at) / span);
    const rgb = [
      Math.round(lerp(a.bg[0], b.bg[0], t)),
      Math.round(lerp(a.bg[1], b.bg[1], t)),
      Math.round(lerp(a.bg[2], b.bg[2], t))
    ];
    return {
      rgbStr: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`,
      lat: lerp(a.lat, b.lat, t),
      dist: Math.round(lerp(a.dist, b.dist, t)),
      place: t < 0.5 ? a.place : b.place,
      dot: t < 0.5 ? a.dot : b.dot
    };
  }

  /* ------------------------------------------------------------------------
     2. Morphing Ambient Climate Weather + Shedding Feathers Canvas
     ------------------------------------------------------------------------ */
  class ClimateWeatherCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.bursts = [];
      this.shedFeathers = [];
      this.resize();
      this.seed();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      const isNarrow = window.innerWidth <= 540;
      const dpr = isNarrow ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.canvas.getBoundingClientRect();
      this.w = rect.width || 420;
      this.h = rect.height || 800;
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    seed() {
      this.particles = [];
      const count = window.innerWidth <= 540 ? 20 : 30;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          r: 2.2 + Math.random() * 3.4,
          speed: 0.34 + Math.random() * 0.68,
          phase: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.025,
          rot: Math.random() * Math.PI * 2,
          alpha: 0.42 + Math.random() * 0.44,
          kind: i % 3
        });
      }
    }

    spawnShedFeather(x, y) {
      if (this.shedFeathers.length > 6) return;
      this.shedFeathers.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.35,
        vy: 0.16 + Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2,
        size: 16 + Math.random() * 6,
        life: 0,
        maxLife: 240 + Math.random() * 60
      });
    }

    burstCelebration(x, y, count = 32) {
      const colors = ['#D94B2B', '#235678', '#DF9536', '#FFFDF8', '#6BA3C4'];
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const spd = 2.0 + Math.random() * 5.0;
        this.bursts.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 2.4,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.18,
          size: 4 + Math.random() * 5.5,
          color: colors[i % colors.length],
          feather: i % 4 === 0,
          life: 0,
          maxLife: 58 + Math.random() * 30
        });
      }
    }

    // Crisp 6-point Siberia frost snowflake & frosty snow puff (clearly legible on pale cotton paper!)
    drawSnowflake(ctx, size, alpha, crystalline) {
      ctx.save();
      ctx.globalAlpha = alpha;
      if (crystalline) {
        // Subtle frosty blue-grey halo so white crystal reads vividly on pale Siberia paper
        ctx.strokeStyle = 'rgba(84, 126, 158, 0.48)';
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        for (let a = 0; a < 3; a++) {
          const ang = (a * Math.PI) / 3;
          const dx = Math.cos(ang) * size;
          const dy = Math.sin(ang) * size;
          ctx.beginPath();
          ctx.moveTo(-dx, -dy);
          ctx.lineTo(dx, dy);
          ctx.stroke();
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.15;
        for (let a = 0; a < 3; a++) {
          const ang = (a * Math.PI) / 3;
          const dx = Math.cos(ang) * size;
          const dy = Math.sin(ang) * size;
          ctx.beginPath();
          ctx.moveTo(-dx, -dy);
          ctx.lineTo(dx, dy);
          ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(1.2, size * 0.24), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(110, 148, 178, 0.28)';
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.62, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.46, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Autumn golden reed plume & curved steppe grass blade matching Stop 02 Wuliangsuhai artwork!
    drawSteppeGrass(ctx, size, alpha, kind) {
      ctx.save();
      ctx.globalAlpha = alpha;
      if (kind === 0) {
        // Fluffy golden-ochre reed plume head (芦苇穗)
        ctx.strokeStyle = '#B97828';
        ctx.lineWidth = 1.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-size * 1.15, size * 0.18);
        ctx.quadraticCurveTo(0, -size * 0.22, size * 1.1, -size * 0.05);
        ctx.stroke();

        // Warm creamy-gold plume tufts fanning off the stalk
        ctx.fillStyle = 'rgba(235, 192, 118, 0.88)';
        ctx.strokeStyle = 'rgba(176, 114, 38, 0.55)';
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(-size * 0.45, 0);
        ctx.quadraticCurveTo(size * 0.25, -size * 0.62, size * 1.15, -size * 0.12);
        ctx.quadraticCurveTo(size * 0.35, size * 0.48, -size * 0.45, 0);
        ctx.fill();
        ctx.stroke();

        // Delicate seed wisps
        ctx.strokeStyle = 'rgba(255, 246, 224, 0.85)';
        ctx.lineWidth = 0.7;
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.moveTo(size * (0.1 + k * 0.26), -size * 0.05);
          ctx.lineTo(size * (0.45 + k * 0.24), -size * 0.36);
          ctx.stroke();
        }
      } else {
        // Curved autumn ochre steppe grass blade (枯金草叶)
        ctx.fillStyle = kind === 1 ? 'rgba(212, 146, 62, 0.82)' : 'rgba(182, 120, 44, 0.76)';
        ctx.strokeStyle = 'rgba(136, 84, 24, 0.42)';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(-size * 1.3, size * 0.18);
        ctx.quadraticCurveTo(0, -size * 0.46, size * 1.35, size * 0.06);
        ctx.quadraticCurveTo(0, -size * 0.12, -size * 1.3, size * 0.18);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // Hand-painted autumn golden ginkgo/poplar leaf & slender sage riverbank willow leaf for Stop 03 (Yellow River Corridor)
    drawRiverLeaf(ctx, size, alpha, kind, tiltFlip = 1) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.scale(1, 0.7 + Math.abs(tiltFlip) * 0.3);

      if (kind === 0) {
        // Fan-shaped golden autumn ginkgo/poplar leaf matching the bright yellow riverside trees in Stop 03!
        const R = size * 1.05;
        // Soft warm contact shadow
        ctx.fillStyle = 'rgba(72, 54, 24, 0.12)';
        ctx.beginPath();
        ctx.moveTo(1.2, R * 0.65 + 2.2);
        ctx.bezierCurveTo(-R * 1.05, R * 0.05 + 2.2, -R * 0.85, -R * 0.88 + 2.2, 1.2, -R * 0.68 + 2.2);
        ctx.bezierCurveTo(R * 0.85, -R * 0.88 + 2.2, R * 1.05, R * 0.05 + 2.2, 1.2, R * 0.65 + 2.2);
        ctx.fill();

        const g = ctx.createLinearGradient(0, R * 0.65, 0, -R * 0.85);
        g.addColorStop(0, '#D48A28');
        g.addColorStop(0.55, '#F0B844');
        g.addColorStop(1, '#FCE08B');
        ctx.fillStyle = g;
        ctx.strokeStyle = 'rgba(154, 96, 22, 0.42)';
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(0, R * 0.62);
        ctx.bezierCurveTo(-R * 1.08, R * 0.04, -R * 0.88, -R * 0.9, -R * 0.14, -R * 0.76);
        ctx.lineTo(0, -R * 0.48); // Signature ginkgo center notch
        ctx.lineTo(R * 0.14, -R * 0.76);
        ctx.bezierCurveTo(R * 0.88, -R * 0.9, R * 1.08, R * 0.04, 0, R * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Delicate leaf petiole & fan veins
        ctx.strokeStyle = 'rgba(154, 96, 22, 0.58)';
        ctx.lineWidth = 0.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, R * 1.05);
        ctx.lineTo(0, R * 0.56);
        ctx.moveTo(0, R * 0.52);
        ctx.lineTo(-R * 0.42, -R * 0.35);
        ctx.moveTo(0, R * 0.52);
        ctx.lineTo(R * 0.42, -R * 0.35);
        ctx.stroke();
      } else if (kind === 1) {
        // Slender sage-teal riverside willow / valley leaf
        const L = size * 1.25;
        const W = size * 0.38;
        ctx.fillStyle = 'rgba(42, 76, 68, 0.11)';
        ctx.beginPath();
        ctx.moveTo(-L + 1, 2);
        ctx.quadraticCurveTo(0, -W + 2, L + 1, 2);
        ctx.quadraticCurveTo(0, W + 2, -L + 1, 2);
        ctx.fill();

        const g = ctx.createLinearGradient(-L, 0, L, 0);
        g.addColorStop(0, '#5E9282');
        g.addColorStop(0.6, '#87B59E');
        g.addColorStop(1, '#B8D4BE');
        ctx.fillStyle = g;
        ctx.strokeStyle = 'rgba(54, 94, 82, 0.38)';
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(-L, 0.8);
        ctx.quadraticCurveTo(0, -W * 1.15, L, -0.5);
        ctx.quadraticCurveTo(0, W * 0.95, -L, 0.8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(235, 246, 238, 0.72)';
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(-L * 1.12, 1.1);
        ctx.quadraticCurveTo(0, -0.8, L * 0.88, -0.4);
        ctx.stroke();
      } else {
        // Subtle 4-point Cry4 sky-blue magnetic light glint (nods gently to biological compass!)
        const S = size * 0.55;
        ctx.fillStyle = 'rgba(72, 146, 188, 0.55)';
        ctx.beginPath();
        ctx.moveTo(0, -S);
        ctx.quadraticCurveTo(S * 0.16, -S * 0.16, S, 0);
        ctx.quadraticCurveTo(S * 0.16, S * 0.16, 0, S);
        ctx.quadraticCurveTo(-S * 0.16, S * 0.16, -S, 0);
        ctx.quadraticCurveTo(-S * 0.16, -S * 0.16, 0, -S);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Soft cupped Yunnan crimson camellia petal for Stop 04 (Kunming Daguan Park)
    drawCamelliaPetal(ctx, size, alpha, tiltFlip = 1) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.scale(1, 0.72 + Math.abs(tiltFlip) * 0.28);
      const R = size * 0.92;
      const g = ctx.createRadialGradient(-R * 0.2, -R * 0.2, R * 0.1, 0, 0, R);
      g.addColorStop(0, '#F58466');
      g.addColorStop(0.65, '#DC5236');
      g.addColorStop(1, '#B8361E');
      ctx.fillStyle = g;
      ctx.strokeStyle = 'rgba(255, 244, 232, 0.55)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(0, R * 0.72);
      ctx.bezierCurveTo(-R * 0.95, R * 0.35, -R * 0.88, -R * 0.78, -R * 0.12, -R * 0.75);
      ctx.quadraticCurveTo(0, -R * 0.58, R * 0.12, -R * 0.75);
      ctx.bezierCurveTo(R * 0.88, -R * 0.78, R * 0.95, R * 0.35, 0, R * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Graceful, large, unmistakably airy white gull feather with natural V-notched barbs & slender quill (zero bug-like silhouette!)
    drawFeather(ctx, halfLen, alpha, tiltFlip = 1) {
      ctx.save();
      ctx.globalAlpha = alpha;
      // Subtle 3D tumbling perspective squash as the feather rocks through the air
      ctx.scale(1, 0.72 + Math.abs(tiltFlip) * 0.28);

      const L = halfLen; // total feather length = ~2.35 * L (e.g. 30px - 46px!)
      const W = L * 0.34;

      // Soft diffused paper-float shadow underneath
      ctx.save();
      ctx.translate(1.5, 3.2);
      ctx.fillStyle = 'rgba(88, 70, 48, 0.11)';
      ctx.beginPath();
      ctx.moveTo(-L * 0.72, 0.5);
      ctx.bezierCurveTo(-L * 0.35, -W * 1.05, L * 0.48, -W * 0.95, L, -W * 0.08);
      ctx.bezierCurveTo(L * 0.52, W * 0.85, -L * 0.28, W * 0.9, -L * 0.72, 0.5);
      ctx.fill();
      ctx.restore();

      // Soft snowy-white to pale-pearl gradient along the feather vane
      const vaneGrad = ctx.createLinearGradient(-L * 0.8, 0, L, 0);
      vaneGrad.addColorStop(0, 'rgba(255, 253, 248, 0.82)');
      vaneGrad.addColorStop(0.55, 'rgba(255, 254, 251, 0.97)');
      vaneGrad.addColorStop(0.86, 'rgba(241, 244, 247, 0.95)');
      vaneGrad.addColorStop(1, 'rgba(206, 214, 222, 0.88)');

      // Upper & lower scalloped feather vane with authentic natural barb notches (V-splits!)
      ctx.fillStyle = vaneGrad;
      ctx.strokeStyle = 'rgba(156, 146, 132, 0.24)';
      ctx.lineWidth = 0.7;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      // Start at fluffy base near quill
      ctx.moveTo(-L * 0.76, 0.6);
      // Upper vane edge with 2 delicate organic V-notches between feather barbs
      ctx.quadraticCurveTo(-L * 0.52, -W * 0.92, -L * 0.18, -W * 1.02);
      ctx.lineTo(-L * 0.25, -W * 0.48); // Notch 1 inward
      ctx.lineTo(-L * 0.06, -W * 1.04); // Notch 1 outward
      ctx.quadraticCurveTo(L * 0.24, -W * 1.02, L * 0.44, -W * 0.84);
      ctx.lineTo(L * 0.34, -W * 0.44); // Notch 2 inward
      ctx.lineTo(L * 0.54, -W * 0.76); // Notch 2 outward
      // Rounded soft feathery tip
      ctx.quadraticCurveTo(L * 0.88, -W * 0.52, L, -W * 0.08);
      ctx.quadraticCurveTo(L * 0.86, W * 0.42, L * 0.5, W * 0.74);
      // Lower vane edge with 1 delicate barb notch
      ctx.lineTo(L * 0.38, W * 0.36);
      ctx.lineTo(L * 0.28, W * 0.82);
      ctx.quadraticCurveTo(-L * 0.18, W * 0.96, -L * 0.55, W * 0.62);
      ctx.quadraticCurveTo(-L * 0.7, W * 0.32, -L * 0.76, 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Delicate translucent barb lines radiating gently along the vane
      ctx.strokeStyle = 'rgba(176, 168, 156, 0.22)';
      ctx.lineWidth = 0.55;
      for (let b = -3; b <= 4; b++) {
        const bx = b * L * 0.16;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + L * 0.15, -W * 0.68);
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + L * 0.14, W * 0.58);
        ctx.stroke();
      }

      // Slender curved ivory-champagne central quill shaft (calamus + rachis)
      ctx.strokeStyle = 'rgba(196, 182, 158, 0.78)';
      ctx.lineWidth = 1.05;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-L * 1.18, L * 0.09);
      ctx.quadraticCurveTo(-L * 0.15, -L * 0.05, L * 0.9, -L * 0.06);
      ctx.stroke();

      // Fine bright inner highlight on the quill
      ctx.strokeStyle = 'rgba(255, 254, 250, 0.85)';
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.moveTo(-L * 1.12, L * 0.07);
      ctx.quadraticCurveTo(-L * 0.15, -L * 0.07, L * 0.82, -L * 0.07);
      ctx.stroke();

      ctx.restore();
    }

    render(climate, scrollVelocity) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      const isSnow = climate === 'baikal';
      const isSteppe = climate === 'steppe';
      const isRiver = climate === 'river';
      const isKunming = climate === 'kunming';
      const isFeatherChapter = climate === 'guide' || climate === 'feed' || climate === 'cert';
      const desiredCount = isSnow ? 26 : isSteppe ? 14 : isRiver ? 13 : isFeatherChapter ? 8 : isKunming ? 11 : 10;
      const activeCount = Math.min(this.particles.length, desiredCount);

      // Ambient per-chapter poetic weather particles
      for (let i = 0; i < activeCount; i++) {
        const p = this.particles[i];
        if (!p) continue;
        p.phase += isSnow ? 0.013 : isFeatherChapter ? 0.011 : isRiver ? 0.012 : 0.012;
        p.rot += p.spin * 0.65;

        if (isSnow) {
          // Gentle, serene Siberia snow flurries swaying slowly downward
          p.x += Math.sin(p.phase) * 0.38 - 0.12;
          p.y += p.speed * 0.52 - scrollVelocity * 0.025;
        } else if (isSteppe) {
          // Autumn steppe reed plumes & grass blades gliding gently on the breeze
          p.x += p.speed * 0.72 + Math.cos(p.phase) * 0.24;
          p.y += 0.16 + Math.sin(p.phase * 1.1) * 0.32 - scrollVelocity * 0.02;
        } else if (isFeatherChapter) {
          // Ultra-slow dreamy weightless white feathers drifting across Part II, III & IV
          p.x += Math.sin(p.phase) * 0.44 + 0.04;
          p.y += 0.11 + p.speed * 0.15 + Math.cos(p.phase * 2) * 0.05 - scrollVelocity * 0.015;
        } else if (isRiver) {
          // Golden autumn riverbank ginkgo/poplar leaves & willow leaves gliding slowly down the river breeze
          p.x += Math.sin(p.phase) * 0.48 + 0.14;
          p.y += 0.14 + p.speed * 0.21 + Math.cos(p.phase * 1.8) * 0.06 - scrollVelocity * 0.018;
        } else if (isKunming) {
          p.x += 0.12 + Math.sin(p.phase) * 0.4;
          p.y += 0.12 + p.speed * 0.16 - scrollVelocity * 0.015;
        } else {
          // Hero cover: very restrained warm sunlit motes
          p.x += Math.sin(p.phase) * 0.18;
          p.y -= p.speed * 0.12;
        }

        if (p.y > this.h + 44) p.y = -36;
        if (p.y < -44) p.y = this.h + 36;
        if (p.x > this.w + 44) p.x = -36;
        if (p.x < -44) p.x = this.w + 36;

        ctx.save();
        if (isSnow) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          this.drawSnowflake(ctx, p.r * 1.55, Math.min(0.95, p.alpha * 1.05), p.kind !== 2);
        } else if (isSteppe) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot + Math.sin(p.phase) * 0.35);
          this.drawSteppeGrass(ctx, p.r * 3.1, Math.min(0.88, p.alpha * 0.94), p.kind);
        } else if (isRiver) {
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.cos(p.phase) * 0.55 + p.rot * 0.45);
          // 60% golden autumn leaves, 25% sage willow leaves, 15% soft blue Cry4 light glints
          const leafKind = i % 6 === 5 ? 2 : i % 3 === 1 ? 1 : 0;
          this.drawRiverLeaf(ctx, 8.2 + p.r * 1.55, Math.min(0.88, p.alpha * 0.96), leafKind, Math.sin(p.phase * 0.9));
        } else if (isFeatherChapter) {
          ctx.translate(p.x, p.y);
          // Pendulum tilt follows horizontal swing cleanly like a real drifting feather!
          const swingTilt = Math.cos(p.phase) * 0.42 + (p.kind === 1 ? 0.22 : -0.18);
          ctx.rotate(swingTilt);
          this.drawFeather(ctx, 13.5 + p.r * 1.85, Math.min(0.9, p.alpha * 0.96), Math.sin(p.phase * 0.85));
        } else if (isKunming) {
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.cos(p.phase) * 0.45 + (i % 3 === 0 ? p.rot * 0.4 : 0));
          if (i % 3 === 0) {
            this.drawCamelliaPetal(ctx, 6.8 + p.r * 1.15, Math.min(0.84, p.alpha * 0.92), Math.sin(p.phase * 0.85));
          } else if (i % 3 === 1) {
            this.drawFeather(ctx, 12.5 + p.r * 1.65, p.alpha * 0.86, Math.sin(p.phase * 0.8));
          } else {
            this.drawRiverLeaf(ctx, 7.2 + p.r * 1.2, Math.min(0.82, p.alpha * 0.88), 0, Math.sin(p.phase * 0.85));
          }
        } else {
          ctx.globalAlpha = p.alpha * 0.35;
          ctx.fillStyle = '#E2A44D';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.62, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Gently drifting feathers shed from the soaring gull's wingtip
      for (let i = this.shedFeathers.length - 1; i >= 0; i--) {
        const f = this.shedFeathers[i];
        f.life++;
        f.phase += 0.032;
        f.x += f.vx + Math.sin(f.phase) * 0.46;
        f.y += f.vy - scrollVelocity * 0.03;
        const alpha = Math.max(0, 1 - f.life / f.maxLife) * 0.86;
        if (f.life >= f.maxLife) {
          this.shedFeathers.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(Math.cos(f.phase) * 0.42);
        this.drawFeather(ctx, f.size, alpha, Math.sin(f.phase * 0.85));
        ctx.restore();
      }

      // Celebratory paper confetti bursts
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const b = this.bursts[i];
        b.life++;
        b.vx *= 0.98;
        b.vy = b.vy * 0.98 + 0.12;
        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vrot;
        const alpha = Math.max(0, 1 - b.life / b.maxLife);
        if (b.life >= b.maxLife) {
          this.bursts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        if (b.feather) {
          this.drawFeather(ctx, b.size * 1.4, alpha);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = b.color;
          ctx.fillRect(-b.size * 0.5, -b.size * 0.35, b.size, b.size * 0.7);
        }
        ctx.restore();
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. DOM References
     ------------------------------------------------------------------------ */
  const stageEl = document.getElementById('journalStage');
  const hudEl = document.getElementById('hudHairline');
  const hudPlaceEl = document.getElementById('hudPlace');
  const hudLatEl = document.getElementById('hudLat');
  const hudDistEl = document.getElementById('hudDist');
  const hudDotEl = document.getElementById('hudClimateDot');
  const hudBookmarkBtn = document.getElementById('hudBookmarkBtn');
  const bookmarkDrawer = document.getElementById('bookmarkDrawer');
  const bookmarkStampCount = document.getElementById('bookmarkStampCount');
  const bookmarkItems = document.querySelectorAll('.bookmark-item');

  const railEl = document.getElementById('progressRail');
  const railFillEl = document.getElementById('railFill');
  const railNodes = document.querySelectorAll('.rail-node');
  const latRulerEl = document.getElementById('latitudeRuler');
  const ambientSlides = document.querySelectorAll('.ambient-slide');

  const heroScene = document.getElementById('sceneHero');
  const heroTop = document.getElementById('heroEditorialTop');
  const heroCue = document.getElementById('heroScrollCue');

  // Shared manual-mute state so envelope unseal & audio buttons stay 100% in sync
  let userMutedManually = false;
  // Blocks premature envelope unsealing while opening preloader finishes decoding the 14 stickers
  let entryLoading = true;

  // On-demand certificate Daguan Pavilion artwork preloader (0 bytes on first load, 100% crisp on Part IV cert!)
  let certArtworkImg = null;
  let certArtworkPromise = null;
  function ensureCertArtworkLoaded() {
    if (certArtworkImg && certArtworkImg.complete && certArtworkImg.naturalWidth > 0) {
      return Promise.resolve(certArtworkImg);
    }
    if (certArtworkPromise) return certArtworkPromise;
    certArtworkPromise = new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        if (ok && img.naturalWidth > 0) certArtworkImg = img;
        resolve(certArtworkImg);
      };
      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      img.src = 'assets/images/hero-cover.jpg';
      if (img.complete && img.naturalWidth > 0) finish(true);
      setTimeout(() => finish(Boolean(img.complete && img.naturalWidth > 0)), 2200);
    });
    return certArtworkPromise;
  }

  const journeyWrap = document.getElementById('journeySpineWrap');
  const spineActivePath = document.getElementById('spineActivePath');
  const gullLayer = document.getElementById('gullFlightLayer');
  const soaringGull = document.getElementById('soaringGull');
  const gullFrameStack = document.getElementById('gullFrameStack');
  const gullFrameUp = document.getElementById('gullFrameUp');
  const gullFrameMid = document.getElementById('gullFrameMid');
  const gullFrameDown = document.getElementById('gullFrameDown');
  const liveTrailPath = document.getElementById('liveTrailPath');

  const wingWidget = document.getElementById('wingspanWidget');
  const wingSpecimenImg = document.getElementById('wingSpecimenImg');
  const roughRulerSvg = document.getElementById('roughRulerSvg');
  const wingRulerLine = document.getElementById('wingRulerLine');
  const metricWingspan = document.getElementById('metricWingspan');
  const metricDaily = document.getElementById('metricDaily');
  const wingReadout = document.getElementById('wingProgressReadout');

  const compassWidget = document.getElementById('compassWidget');
  const compassNeedle = document.getElementById('compassNeedle');
  const compassDeg = document.getElementById('compassDeg');

  const climaxWrap = document.getElementById('climaxCurtainWrap');
  const dioramaFrame = document.getElementById('dioramaFrame');
  const dioGlow = document.getElementById('dioGlow');
  const dioSun = document.getElementById('dioSun');
  const dioCloudL = document.getElementById('dioCloudL');
  const dioCloudR = document.getElementById('dioCloudR');
  const dioMountains = document.getElementById('dioMountains');
  const dioPavilion = document.getElementById('dioPavilion');
  const dioWavesBack = document.getElementById('dioWavesBack');
  const dioWavesFront = document.getElementById('dioWavesFront');
  const dioBoat = document.getElementById('dioBoat');
  const dioGullSide = document.getElementById('dioGullSide');
  const dioGullLead = document.getElementById('dioGullLead');
  const dioGinkgo = document.getElementById('dioGinkgo');
  const dioCamellia = document.getElementById('dioCamellia');
  let dioTiltX = 0;
  let dioTiltY = 0;
  let dioTargetX = 0;
  let dioTargetY = 0;

  const guideSection = document.getElementById('chapter-guide');
  const feedSection = document.getElementById('chapter-feed');
  const certSection = document.getElementById('chapter-cert');
  const parallaxItems = document.querySelectorAll('.parallax-item');
  const stopScenes = document.querySelectorAll('.stop-scene');

  const weather = new ClimateWeatherCanvas(document.getElementById('weatherCanvas'));

  const spineLen = spineActivePath.getTotalLength();
  spineActivePath.style.strokeDasharray = `${spineLen} ${spineLen}`;
  spineActivePath.style.strokeDashoffset = `${spineLen}`;

  // Scroll & Aerodynamic Flap-Flap-Glide Physics State
  let targetY = window.scrollY || 0;
  let smoothY = targetY;
  let flapEnergy = 0;         // Boosted by scroll velocity; decays gently to trigger glide
  let beatActive = false;     // Currently executing a single aerodynamic wingbeat (0 -> 1)
  let beatProgress = 0;       // 0..1 within one wingbeat
  let idleGlideTimer = 1.6;   // Seconds until occasional relaxed wingbeat during rest
  let thermalTime = 0;        // Continuous ambient thermal glide clock
  let wingPosSmoothed = 0;    // Smoothed [-1..+1]: +1=Up, 0=Level Glide, -1=Down
  let featherCooldown = 0;
  let lastGullX = 72;
  let lastGullY = 24;
  const trailPoints = [];

  // Visited chapters tracking for Bookmark Drawer
  const visitedChapters = new Set(['stop-baikal']);

  // Curtain state shared with scroll auto-peek
  let userDraggedCurtain = false;
  let setCurtainSplitFn = null;
  let resetWheelScrollFn = null;

  function scrollToHomeTop() {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch (_) {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    targetY = 0;
    smoothY = 0;
    if (resetWheelScrollFn) resetWheelScrollFn();
    const heroStage = document.getElementById('heroCollageStage');
    if (heroStage) heroStage.style.transform = 'translate3d(0, 0, 0)';
    if (heroTop) {
      heroTop.style.transform = 'translate3d(0, 0, 0)';
      heroTop.style.opacity = '1';
    }
    if (heroCue) heroCue.style.opacity = '1';
    hudEl?.classList.remove('visible');
    railEl?.classList.remove('visible');
    latRulerEl?.classList.remove('visible');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('editorialToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  /* ------------------------------------------------------------------------
     4. Aerodynamic Wingbeat Curve (Real Seagull Kinematics!)
        Asymmetric beat: 0..0.24 smooth rise to Up (+1),
        0.24..0.58 brisk power downstroke to Down (-1),
        0.58..1.00 buoyant recovery back to Level Glide (0)
     ------------------------------------------------------------------------ */
  function evaluateWingbeat(t) {
    if (t < 0.24) {
      // Smooth lift from level (0) to high upstroke (+1)
      const u = smoothstep(0, 0.24, t);
      return u;
    } else if (t < 0.58) {
      // Crisp power downstroke (+1 -> -1)
      const u = smoothstep(0.24, 0.58, t);
      return 1 - 2 * u;
    } else {
      // Buoyant gliding recovery (-1 -> 0)
      const u = smoothstep(0.58, 1.0, t);
      return -1 + u;
    }
  }

  function applyThreeFrameWingBlend(wingPos) {
    // Equal-power crossfade keeps pixel-locked gull body ~94-100% solid with silky wing sweep!
    const clamped = clamp(wingPos, -1, 1);
    let opUp = 0;
    let opMid = 1;
    let opDown = 0;

    if (clamped >= 0) {
      const m = smoothstep(0.05, 0.95, clamped);
      opUp = Math.sqrt(m);
      opMid = Math.sqrt(1 - m);
    } else {
      const m = smoothstep(0.05, 0.95, -clamped);
      opDown = Math.sqrt(m);
      opMid = Math.sqrt(1 - m);
    }

    if (gullFrameUp) gullFrameUp.style.opacity = opUp.toFixed(3);
    if (gullFrameMid) gullFrameMid.style.opacity = opMid.toFixed(3);
    if (gullFrameDown) gullFrameDown.style.opacity = opDown.toFixed(3);
  }

  /* ------------------------------------------------------------------------
     5. Observers (Text Reveals, Brush Highlights, Postmark Stamps)
     ------------------------------------------------------------------------ */
  function initObservers() {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -36px 0px' }
    );
    document.querySelectorAll('.reveal-up, .scroll-widget').forEach((el) => revealObs.observe(el));

    const stampObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.classList.contains('stamped')) {
            entry.target.classList.add('stamped');
            sfx.playStamp();
          }
        });
      },
      { threshold: 0.45 }
    );
    document.querySelectorAll('[data-stamp-trigger]').forEach((el) => stampObs.observe(el));
  }

  function getElementProgress(el) {
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    return clamp((vh - rect.top) / (vh + rect.height));
  }

  /* ------------------------------------------------------------------------
     6. Museum Print Lightbox & Clickable Tactile Stickers / Postmarks
     ------------------------------------------------------------------------ */
  function initArtInteractions() {
    const lightbox = document.getElementById('artLightbox');
    const lbImg = document.getElementById('lightboxImg');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbMeta = document.getElementById('lightboxMeta');
    const lbNote = document.getElementById('lightboxNote');
    const lbClose = document.getElementById('lightboxCloseBtn');
    const lbBackdrop = document.getElementById('lightboxBackdrop');

    function openLightbox(plate) {
      const src = plate.dataset.artSrc;
      if (!src) return;
      lbImg.src = src;
      lbImg.alt = plate.dataset.artTitle || '';
      lbTitle.textContent = plate.dataset.artTitle || '';
      lbMeta.textContent = plate.dataset.artMeta || '';
      lbNote.textContent = plate.dataset.artNote || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      sfx.playPaperTear(0.16);
    }

    function closeLightbox() {
      if (!lightbox.classList.contains('open')) return;
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      sfx.playTick();
    }

    document.querySelectorAll('.inspectable-plate').forEach((plate) => {
      plate.addEventListener('click', (e) => {
        // Don't open lightbox when clicking the interactive postmark stamp itself
        if (e.target.closest('.ink-postmark, .arrival-seal')) return;
        openLightbox(plate);
      });
    });

    lbClose?.addEventListener('click', closeLightbox);
    lbBackdrop?.addEventListener('click', closeLightbox);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });

    // Clickable Vintage Postmarks (Re-stamp bounce + ink puff!)
    document.querySelectorAll('.ink-postmark, .arrival-seal').forEach((stamp) => {
      stamp.addEventListener('click', (e) => {
        e.stopPropagation();
        stamp.classList.remove('restamp');
        void stamp.offsetWidth;
        stamp.classList.add('restamp');
        sfx.playStamp();
        const rect = stamp.getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.burstCelebration(
          rect.left - stageRect.left + rect.width / 2,
          rect.top + rect.height / 2,
          12
        );
      });
    });

    // Interactive 2.5D Paper-Theater Pointer Parallax & Clickable Hero Cutout Wiggle!
    const collagePieces = Array.from(document.querySelectorAll('#heroCollageStage .collage-piece'));
    if (heroScene) {
      heroScene.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || !heroScene.classList.contains('collage-settled')) return;
        const rect = heroScene.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        heroTop.style.marginLeft = `${(nx * -5).toFixed(1)}px`;
        collagePieces.forEach((piece) => {
          const d = parseFloat(piece.dataset.depth || '0.3');
          piece.style.setProperty('--px', `${(nx * d * 24).toFixed(1)}px`);
          piece.style.setProperty('--py', `${(ny * d * 18).toFixed(1)}px`);
        });
      });
      heroScene.addEventListener('pointerleave', () => {
        heroTop.style.marginLeft = '0px';
        collagePieces.forEach((piece) => {
          piece.style.setProperty('--px', '0px');
          piece.style.setProperty('--py', '0px');
        });
      });
    }

    const daguanModal = document.getElementById('daguanKnowledgeModal');
    const daguanBackdrop = document.getElementById('daguanModalBackdrop');
    const daguanCloseBtn = document.getElementById('daguanModalCloseBtn');

    function openDaguanKnowledge() {
      if (!daguanModal) return;
      daguanModal.classList.add('open');
      daguanModal.setAttribute('aria-hidden', 'false');
      sfx.playPaperTear();
    }

    function closeDaguanKnowledge() {
      if (!daguanModal) return;
      daguanModal.classList.remove('open');
      daguanModal.setAttribute('aria-hidden', 'true');
      sfx.playTick();
    }

    daguanBackdrop?.addEventListener('click', closeDaguanKnowledge);
    daguanCloseBtn?.addEventListener('click', closeDaguanKnowledge);

    // Interactive Hand-Pasted Daguan Park Architectural Die-Cut Stickers (Part II / III / IV)
    document.querySelectorAll('.daguan-sticker-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.classList.remove('wiggle');
        void btn.offsetWidth;
        btn.classList.add('wiggle');
        const action = btn.dataset.stickerAction;
        if (action === 'daguan-modal') {
          openDaguanKnowledge();
          return;
        }
        if (action === 'gull') {
          sfx.playGullCry({ distance: 'near' });
        } else {
          sfx.playTick();
        }
        const rect = btn.getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.spawnShedFeather(
          rect.left - stageRect.left + rect.width * 0.5,
          rect.top + rect.height * 0.35
        );
        if (btn.dataset.stickerToast) {
          showToast(btn.dataset.stickerToast);
        }
      });
    });

    collagePieces.forEach((piece) => {
      piece.addEventListener('click', () => {
        piece.classList.remove('wiggle');
        void piece.offsetWidth;
        piece.classList.add('wiggle');
        if (piece.classList.contains('piece-pavilion')) {
          openDaguanKnowledge();
          return;
        }
        if (piece.classList.contains('piece-gull-lead') || piece.classList.contains('piece-gull-side')) {
          sfx.playGullCry({ distance: 'near' });
        } else {
          sfx.playTick();
        }
        const rect = piece.getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.spawnShedFeather(
          rect.left - stageRect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
        if (piece.title) showToast(`✦ ${piece.title}`);
      });
    });

    // Interactive 3D Shadowbox Diorama (Stop 04): subtle 2.5D depth tilt + click celebration
    if (dioramaFrame) {
      dioramaFrame.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = dioramaFrame.getBoundingClientRect();
        dioTargetX = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
        dioTargetY = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
      });
      dioramaFrame.addEventListener('pointerleave', () => {
        dioTargetX = 0;
        dioTargetY = 0;
      });
      dioramaFrame.addEventListener('click', (e) => {
        if (e.target.closest('.arrival-seal')) return;
        sfx.playGullCry({ distance: 'mid' });
        sfx.playChime();
        const rect = dioramaFrame.getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.burstCelebration(
          rect.left - stageRect.left + rect.width * 0.5,
          rect.top + rect.height * 0.42,
          26
        );
        showToast('✦ 云开见春城 · 跨越 3,420 公里抵达大观公园暖冬夕阳');
      });
    }

    heroCue?.addEventListener('click', () => {
      sfx.playPaperTear(0.18);
      document.getElementById('stop-baikal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Tappable die-cut stickers give a subtle playful paper wiggle + toast
    document.querySelectorAll('.sticker-float-wrap').forEach((stk) => {
      stk.addEventListener('click', () => {
        sfx.playTick();
        if (stk.id === 'compassShellBtn') {
          stk.classList.remove('nudge');
          void stk.offsetWidth;
          stk.classList.add('nudge');
        }
        const rect = stk.getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.spawnShedFeather(
          rect.left - stageRect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
        if (stk.title) showToast(`✦ ${stk.title}`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. PART II — INTERACTION 2A: Winter / Summer Torn-Paper Curtain Compare
     ------------------------------------------------------------------------ */
  function initPlumageCurtain() {
    const stage = document.getElementById('curtainStage');
    const winterLayer = document.getElementById('winterClipLayer');
    const divider = document.getElementById('curtainDivider');
    const stateLabel = document.getElementById('curtainStateLabel');
    const winterCallout = stage?.querySelector('.callout-winter');
    const summerCallout = stage?.querySelector('.callout-summer');
    const pills = document.querySelectorAll('.season-pill');
    if (!stage || !winterLayer || !divider) return;

    let currentPct = 50;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let horizontalLocked = false;

    function applySplit(pct, { fromUser = false } = {}) {
      currentPct = clamp(pct, 6, 94);
      winterLayer.style.clipPath = `inset(0 ${(100 - currentPct).toFixed(1)}% 0 0)`;
      divider.style.left = `${currentPct.toFixed(1)}%`;

      if (winterCallout) winterCallout.classList.toggle('fade-out', currentPct < 45);
      if (summerCallout) summerCallout.classList.toggle('fade-out', currentPct > 55);

      if (currentPct >= 72) {
        stateLabel.textContent = '12月 · 昆明越冬冬羽';
      } else if (currentPct <= 28) {
        stateLabel.textContent = '5月 · 北迁繁殖夏羽';
      } else {
        stateLabel.textContent = `${Math.round(currentPct)}% · 冬夏对照观察`;
      }

      if (fromUser) {
        userDraggedCurtain = true;
        pills.forEach((btn) => {
          const target = Number(btn.dataset.split);
          btn.classList.toggle('active', Math.abs(target - currentPct) < 18);
        });
      }
    }

    setCurtainSplitFn = applySplit;

    function pointerToPct(clientX) {
      const rect = stage.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * 100;
    }

    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      horizontalLocked = false;
      startX = e.clientX;
      startY = e.clientY;
      stage.setPointerCapture(e.pointerId);
      applySplit(pointerToPct(e.clientX), { fromUser: true });
      sfx.playTick();
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (!horizontalLocked) {
        if (Math.abs(e.clientX - startX) > Math.abs(e.clientY - startY)) {
          horizontalLocked = true;
        }
      }
      if (horizontalLocked) e.preventDefault();
      applySplit(pointerToPct(e.clientX), { fromUser: true });
    });

    const endDrag = () => {
      dragging = false;
      horizontalLocked = false;
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    pills.forEach((btn) => {
      btn.addEventListener('click', () => {
        userDraggedCurtain = true;
        sfx.playTick();
        pills.forEach((b) => b.classList.toggle('active', b === btn));
        const target = Number(btn.dataset.split);
        const startVal = currentPct;
        const t0 = performance.now();
        function anim(now) {
          const p = clamp((now - t0) / 380);
          const ease = 1 - Math.pow(1 - p, 3);
          applySplit(lerp(startVal, target, ease));
          if (p < 1) requestAnimationFrame(anim);
        }
        requestAnimationFrame(anim);
      });
    });

    applySplit(66);
  }

  /* ------------------------------------------------------------------------
     8. PART II — INTERACTION 2B: 3D-Flip Polaroid Deck + 5-Stamp Decoder
     ------------------------------------------------------------------------ */
  function buildBehaviorMedia(type, accent) {
    if (type === 'one-leg') {
      return `
        <img src="assets/images/obs-one-leg.jpg" alt="昆明大观公园石栏上单脚站立的越冬红嘴鸥手工拼贴画" class="polaroid-photo-img" style="object-position:50% 58%;transform:scale(1.02);" draggable="false" />
        <svg viewBox="0 0 280 190" class="polaroid-photo-overlay-svg" fill="none">
          <circle cx="144" cy="126" r="21" stroke="${accent}" stroke-width="1.6" stroke-dasharray="4 3" />
          <line x1="163" y1="118" x2="206" y2="102" stroke="${accent}" stroke-width="1.2" />
        </svg>
        <span class="polaroid-spec-strip">-50% HEAT LOSS</span>
      `;
    }
    if (type === 'hover-catch') {
      return `
        <img src="assets/images/gull-flap-2.png" alt="空中滑翔悬停的红嘴鸥" class="polaroid-photo-img fit-contain" style="transform:translate(-6px, -4px) rotate(-6deg);" draggable="false" />
        <svg viewBox="0 0 280 190" class="polaroid-photo-overlay-svg" fill="none">
          <path d="M26 168 Q128 96 226 102" stroke="${accent}" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.72" />
          <circle cx="228" cy="102" r="5" fill="#DF9536" />
          <circle cx="228" cy="102" r="12" stroke="${accent}" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.75" />
        </svg>
        <span class="polaroid-spec-strip">MID-AIR CATCH · 敏捷接食</span>
      `;
    }
    if (type === 'ear-dot') {
      return `
        <img src="assets/images/gull-winter.jpg" alt="红嘴鸥耳后标志性小黑点特写" class="polaroid-photo-img" style="object-position:56% 18%;transform:scale(1.18);" draggable="false" />
        <svg viewBox="0 0 280 190" class="polaroid-photo-overlay-svg" fill="none">
          <circle cx="156" cy="40" r="16" stroke="${accent}" stroke-width="1.8" stroke-dasharray="3 3" />
          <line x1="140" y1="44" x2="88" y2="56" stroke="${accent}" stroke-width="1.2" />
        </svg>
        <span class="polaroid-spec-strip">EAR COVERT SPOT</span>
      `;
    }
    if (type === 'flock-call') {
      return `
        <img src="assets/images/gull-feed-happy.jpg" alt="张嘴鸣叫的红嘴鸥" class="polaroid-photo-img" style="object-position:54% 38%;transform:scale(1.08);" draggable="false" />
        <svg viewBox="0 0 280 190" class="polaroid-photo-overlay-svg" fill="none">
          <path d="M188 46 Q204 38 208 54" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" />
          <path d="M196 38 Q216 28 222 52" stroke="${accent}" stroke-width="1.4" stroke-linecap="round" opacity="0.65" />
        </svg>
        <span class="polaroid-spec-strip">FLOCK ACOUSTIC CALL</span>
      `;
    }
    return `
      <img src="assets/images/gull-feed-sad.jpg" alt="用翅膀护住胸前拒绝触碰的红嘴鸥" class="polaroid-photo-img" style="object-position:50% 42%;transform:scale(1.04);" draggable="false" />
      <span class="polaroid-spec-strip" style="color:#B5381D;">DISTANCE ≥ 1.5M · NO TOUCH</span>
    `;
  }

  function initBehaviorDeck() {
    const stackEl = document.getElementById('behaviorStack');
    const counterEl = document.getElementById('deckCounter');
    const prevBtn = document.getElementById('deckPrevBtn');
    const flipBtn = document.getElementById('deckFlipBtn');
    const nextBtn = document.getElementById('deckNextBtn');
    const decodeDots = document.querySelectorAll('.decode-dot');
    const decodeStatusTxt = document.getElementById('decodeStatusTxt');
    if (!stackEl || !cfg.behaviorCards) return;

    const cards = cfg.behaviorCards;
    let activeIndex = 0;
    let isTransitioning = false;
    const decodedSet = new Set();

    // Pre-warm all 5 behavior photos once so swiping between cards NEVER stutters or flashes
    ['obs-one-leg.jpg', 'gull-flap-2.png', 'gull-winter.jpg', 'gull-feed-happy.jpg', 'gull-feed-sad.jpg'].forEach((f) => {
      const pre = new Image();
      pre.src = `assets/images/${f}`;
    });

    function markDecoded(idx) {
      if (decodedSet.has(idx)) return;
      decodedSet.add(idx);
      const dot = decodeDots[idx];
      if (dot) dot.classList.add('decoded');
      // Update badge on current card without rebuilding DOM
      const curCard = stackEl.querySelector(`.behavior-card[data-card-idx="${idx}"] .tap-flip-pill`);
      if (curCard) curCard.textContent = '已解码 ✓';
      sfx.playDecodeNote(decodedSet.size - 1);

      if (decodedSet.size === cards.length) {
        decodeStatusTxt.textContent = '✦ 观鸥观察员 · 全部解码';
        sfx.playChime();
        const barRect = document.getElementById('decodeProgressBar').getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.burstCelebration(
          barRect.left - stageRect.left + barRect.width / 2,
          barRect.top + barRect.height / 2,
          28
        );
        showToast('✦ 恭喜解锁「大观公园观鸥观察员」全部行为密码！');
      } else {
        decodeStatusTxt.textContent = `翻面解码 ${decodedSet.size} / ${cards.length}`;
      }
    }

    function poseForDepth(d) {
      if (d === 0) return { y: 0, scale: 1, rot: 0, opacity: 1, z: 10 };
      if (d === 1) return { y: 10, scale: 0.954, rot: -2.0, opacity: 0.94, z: 9 };
      return { y: 20, scale: 0.908, rot: 2.4, opacity: 0.8, z: 8 };
    }

    function applyDepthPose(cardEl, d, { animate = true } = {}) {
      const p = poseForDepth(d);
      cardEl.dataset.depth = String(d);
      cardEl.style.zIndex = String(p.z);
      cardEl.style.pointerEvents = d === 0 ? 'auto' : 'none';
      cardEl.style.transition = animate
        ? 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease'
        : 'none';
      cardEl.style.transform = `translate3d(0, ${p.y}px, 0) scale(${p.scale}) rotate(${p.rot}deg)`;
      cardEl.style.opacity = String(p.opacity);
    }

    function createCardEl(cardIdx, d) {
      const item = cards[cardIdx];
      const cardEl = document.createElement('article');
      cardEl.className = 'behavior-card';
      cardEl.dataset.depth = String(d);
      cardEl.dataset.cardIdx = String(cardIdx);
      applyDepthPose(cardEl, d, { animate: false });

      cardEl.innerHTML = `
        <div class="behavior-flipper">
          <div class="behavior-face front">
            <span class="card-washi-pin" aria-hidden="true"></span>
            <span class="swipe-ink-stamp next-right">已读 ✓</span>
            <span class="swipe-ink-stamp next-left">下一张 →</span>
            <div class="polaroid-photo-well">
              <span class="obs-code-badge">${item.code}</span>
              <span class="obs-tag-badge" style="background:${item.accent}">${item.tag}</span>
              ${buildBehaviorMedia(item.artType, item.accent)}
              <span class="tap-flip-pill">${decodedSet.has(cardIdx) ? '已解码 ✓' : '点我翻面 ↻'}</span>
            </div>
            <div class="polaroid-text-foot">
              <h4>${item.title}</h4>
              <p>${item.frontHint}</p>
            </div>
          </div>
          <div class="behavior-face back">
            <div>
              <div class="back-header-line">
                <span>${item.code} · 解码笔记</span>
                <span>YNU·SE FIELD NOTE</span>
              </div>
              <h4 class="back-card-title">${item.backTitle}</h4>
              <p class="back-card-detail">${item.detail}</p>
              <div class="back-guardian-rule">${item.rule}</div>
            </div>
            <div class="back-tap-return">轻点卡片翻回正面 · 左右滑动切换下一张</div>
          </div>
        </div>
      `;

      bindCardGestures(cardEl);
      return cardEl;
    }

    function updateCounter() {
      counterEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    }

    function renderDeck() {
      stackEl.innerHTML = '';
      updateCounter();
      const visibleDepth = Math.min(3, cards.length);
      for (let d = visibleDepth - 1; d >= 0; d--) {
        const cardIdx = (activeIndex + d) % cards.length;
        stackEl.appendChild(createCardEl(cardIdx, d));
      }
    }

    function flipTopCard() {
      if (isTransitioning) return;
      const topCard = stackEl.querySelector('.behavior-card[data-depth="0"]');
      if (!topCard) return;
      const nowFlipped = topCard.classList.toggle('flipped');
      const idx = Number(topCard.dataset.cardIdx);
      if (nowFlipped) {
        if (cards[idx] && cards[idx].artType === 'flock-call') {
          sfx.playGullCry({ distance: 'near', variant: 2 });
        }
        markDecoded(idx);
      } else {
        sfx.playTick();
      }
    }

    // Silky zero-flash promotion: flies exiting card out while smoothly gliding existing DOM cards underneath forward!
    function swipeTopAway(direction = -1) {
      if (isTransitioning) return;
      const topCard = stackEl.querySelector('.behavior-card[data-depth="0"]');
      if (!topCard) return;
      isTransitioning = true;

      sfx.playPaperTear(0.16);
      const stamp = topCard.querySelector(direction > 0 ? '.next-right' : '.next-left');
      if (stamp && !topCard.classList.contains('flipped')) stamp.style.opacity = '1';

      // Fly top card cleanly offscreen
      topCard.dataset.depth = 'exiting';
      topCard.style.pointerEvents = 'none';
      topCard.style.zIndex = '12';
      topCard.style.transition = 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease';
      topCard.style.transform = `translate3d(${direction * 370}px, 24px, 0) rotate(${direction * 18}deg)`;
      topCard.style.opacity = '0';

      // Immediately advance index & promote existing DOM cards in-place (ZERO innerHTML flash!)
      activeIndex = (activeIndex + 1) % cards.length;
      updateCounter();

      const nextCard = stackEl.querySelector('.behavior-card[data-depth="1"]');
      const thirdCard = stackEl.querySelector('.behavior-card[data-depth="2"]');
      if (nextCard) applyDepthPose(nextCard, 0, { animate: true });
      if (thirdCard) applyDepthPose(thirdCard, 1, { animate: true });

      // Silently tuck the new depth=2 card underneath with a gentle fade-in
      const newBackIdx = (activeIndex + 2) % cards.length;
      const newBackCard = createCardEl(newBackIdx, 2);
      newBackCard.style.opacity = '0';
      newBackCard.style.transform = 'translate3d(0, 26px, 0) scale(0.87) rotate(3deg)';
      stackEl.insertBefore(newBackCard, stackEl.firstChild);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          applyDepthPose(newBackCard, 2, { animate: true });
        });
      });

      setTimeout(() => {
        topCard.remove();
        isTransitioning = false;
      }, 340);
    }

    // Silky animated Prev Card: glides previous card in from left while gently stepping stack back!
    function bringPrevCard() {
      if (isTransitioning) return;
      isTransitioning = true;
      sfx.playPaperTear(0.14);

      const cur0 = stackEl.querySelector('.behavior-card[data-depth="0"]');
      const cur1 = stackEl.querySelector('.behavior-card[data-depth="1"]');
      const cur2 = stackEl.querySelector('.behavior-card[data-depth="2"]');

      if (cur0) {
        cur0.classList.remove('flipped');
        applyDepthPose(cur0, 1, { animate: true });
      }
      if (cur1) applyDepthPose(cur1, 2, { animate: true });
      if (cur2) {
        cur2.dataset.depth = 'exiting';
        cur2.style.transition = 'opacity 0.24s ease';
        cur2.style.opacity = '0';
      }

      activeIndex = (activeIndex - 1 + cards.length) % cards.length;
      updateCounter();

      const incoming = createCardEl(activeIndex, 0);
      incoming.style.transition = 'none';
      incoming.style.opacity = '0';
      incoming.style.transform = 'translate3d(-240px, 16px, 0) rotate(-14deg) scale(0.96)';
      stackEl.appendChild(incoming);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          applyDepthPose(incoming, 0, { animate: true });
        });
      });

      setTimeout(() => {
        if (cur2) cur2.remove();
        isTransitioning = false;
      }, 360);
    }

    function bindCardGestures(cardEl) {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let startTime = 0;
      let dx = 0;
      let dy = 0;
      let moved = false;
      let lockedHorizontal = false;

      const stampR = cardEl.querySelector('.next-right');
      const stampL = cardEl.querySelector('.next-left');
      const frontFace = cardEl.querySelector('.behavior-face.front');

      cardEl.addEventListener('pointerdown', (e) => {
        if (cardEl.dataset.depth !== '0' || isTransitioning) return;
        dragging = true;
        moved = false;
        lockedHorizontal = false;
        startX = e.clientX;
        startY = e.clientY;
        startTime = performance.now();
        dx = 0;
        dy = 0;
        cardEl.setPointerCapture(e.pointerId);
      });

      cardEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        dx = e.clientX - startX;
        dy = e.clientY - startY;

        if (!moved) {
          if (Math.hypot(dx, dy) < 7) return;
          if (Math.abs(dx) >= Math.abs(dy) * 0.85) {
            moved = true;
            lockedHorizontal = true;
            cardEl.classList.add('dragging');
          } else {
            // Let vertical page scroll proceed naturally!
            dragging = false;
            return;
          }
        }
        if (!lockedHorizontal) return;

        // 3D physical perspective tilt + warm specular glare across card face
        const rotZ = clamp(dx * 0.068, -16, 16);
        const rotY = clamp(dx * 0.055, -12, 12);
        const rotX = clamp(-dy * 0.035, -6, 6);
        cardEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy * 0.18).toFixed(1)}px, 0) rotate(${rotZ.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg)`;
        if (frontFace && !cardEl.classList.contains('flipped')) {
          frontFace.style.setProperty('--glare-x', `${clamp(50 + dx * 0.25, 10, 90)}%`);
          frontFace.style.setProperty('--glare-y', `${clamp(35 + dy * 0.2, 10, 85)}%`);
          frontFace.style.setProperty('--glare-op', '0.85');
        }

        // Real-time silky underneath card promotion following your thumb!
        const dragProg = clamp(Math.abs(dx) / 140, 0, 1);
        const under1 = stackEl.querySelector('.behavior-card[data-depth="1"]');
        if (under1) {
          under1.style.transition = 'none';
          under1.style.transform = `translate3d(0, ${lerp(10, 0, dragProg).toFixed(1)}px, 0) scale(${lerp(0.954, 1, dragProg).toFixed(3)}) rotate(${lerp(-2, 0, dragProg).toFixed(2)}deg)`;
          under1.style.opacity = lerp(0.94, 1, dragProg).toFixed(2);
        }

        if (!cardEl.classList.contains('flipped')) {
          const opacity = clamp((Math.abs(dx) - 20) / 70);
          if (dx > 0) {
            stampR.style.opacity = opacity.toFixed(2);
            stampL.style.opacity = '0';
          } else {
            stampL.style.opacity = opacity.toFixed(2);
            stampR.style.opacity = '0';
          }
        }
      });

      const finish = () => {
        if (!dragging) return;
        dragging = false;
        cardEl.classList.remove('dragging');
        if (frontFace) frontFace.style.setProperty('--glare-op', '0');

        if (!moved) {
          flipTopCard();
          return;
        }

        const elapsed = performance.now() - startTime;
        const fastFlick = Math.abs(dx) > 36 && elapsed < 240;
        if (Math.abs(dx) > 62 || fastFlick) {
          swipeTopAway(dx > 0 ? 1 : -1);
        } else {
          // Smoothly spring both top card and peeking under-card back to rest
          applyDepthPose(cardEl, 0, { animate: true });
          const under1 = stackEl.querySelector('.behavior-card[data-depth="1"]');
          if (under1) applyDepthPose(under1, 1, { animate: true });
          stampR.style.opacity = '0';
          stampL.style.opacity = '0';
        }
      };

      cardEl.addEventListener('pointerup', finish);
      cardEl.addEventListener('pointercancel', finish);
    }

    prevBtn.addEventListener('click', bringPrevCard);
    nextBtn.addEventListener('click', () => swipeTopAway(-1));
    flipBtn.addEventListener('click', flipTopCard);

    // Click any decoder dot to jump straight to that behavior card
    decodeDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.idx);
        if (!Number.isNaN(idx) && !isTransitioning) {
          sfx.playTick();
          activeIndex = idx;
          renderDeck();
        }
      });
    });

    renderDeck();
  }

  /* ------------------------------------------------------------------------
     9. Main 60fps Scrollytelling & Aerodynamic Flight Loop
        (Zero-work idle gate while envelope is sealed + scroll-dirty layout cache)
     ------------------------------------------------------------------------ */
  let lastFrameTime = performance.now();
  let lastDomScrollY = -9999;
  let activeWeatherClimate = 'hero';
  let forceScrollSync = true;
  let cachedPastPart1 = false;
  let cachedJourneyProgress = 0;
  const climateSections = Array.from(document.querySelectorAll('section.scene[data-climate]'));
  const specBlockEl = document.getElementById('specimenBlock');

  // Bulletproof cross-browser scroll offset (works even on mobile WebViews where body scrolls instead of window!)
  function getScrollTop() {
    const winY = window.scrollY || window.pageYOffset || 0;
    const docY = document.documentElement ? document.documentElement.scrollTop : 0;
    const bodyY = document.body ? document.body.scrollTop : 0;
    const stageY = stageEl ? Math.max(0, -stageEl.getBoundingClientRect().top) : 0;
    return Math.max(winY, docY, bodyY, stageY);
  }

  const markScrollDirty = () => { forceScrollSync = true; };
  window.addEventListener('resize', markScrollDirty);
  window.addEventListener('scroll', markScrollDirty, { passive: true });
  document.addEventListener('scroll', markScrollDirty, { passive: true, capture: true });
  window.addEventListener('touchmove', markScrollDirty, { passive: true });

  function frame(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    thermalTime += dt;

    // While sealed envelope covers viewport, skip ALL scroll/DOM/parallax work for instant 0ms mobile tap response!
    if (heroScene && heroScene.classList.contains('envelope-active')) {
      if (weather.bursts.length > 0 || weather.shedFeathers.length > 0) {
        weather.render('hero', 0);
      }
      requestAnimationFrame(frame);
      return;
    }

    targetY = getScrollTop();
    const prevSmoothY = smoothY;
    smoothY += (targetY - smoothY) * 0.16;
    if (Math.abs(targetY - smoothY) < 0.12) smoothY = targetY;
    const velocity = smoothY - prevSmoothY;
    const absVel = Math.abs(velocity);
    const scrollDirty = forceScrollSync || Math.abs(smoothY - lastDomScrollY) > 0.2 || absVel > 0.05;

    const vh = window.innerHeight || 800;

    if (scrollDirty) {
      lastDomScrollY = smoothY;
      forceScrollSync = false;

      const totalScrollH = Math.max(
        document.documentElement.scrollHeight || 0,
        document.body.scrollHeight || 0,
        stageEl ? stageEl.scrollHeight : 0
      );
      const docMaxScroll = Math.max(1, totalScrollH - vh);
      const totalProgress = clamp(smoothY / docMaxScroll);

      const journeyEndY = journeyWrap
        ? Math.max(vh, journeyWrap.offsetTop + journeyWrap.offsetHeight - vh * 0.65)
        : docMaxScroll;
      cachedJourneyProgress = clamp(smoothY / journeyEndY);

      const guideTop = guideSection ? guideSection.getBoundingClientRect().top : 9999;
      const feedTop = feedSection ? feedSection.getBoundingClientRect().top : 9999;
      const certTop = certSection ? certSection.getBoundingClientRect().top : 9999;
      const inCertSection = certTop < vh * 0.48;
      const inFeedSection = !inCertSection && feedTop < vh * 0.48;
      const inGuideSection = !inCertSection && !inFeedSection && guideTop < vh * 0.45;
      cachedPastPart1 = inGuideSection || inFeedSection || inCertSection;

      // 1. Climate Atmosphere Interpolation & Top HUD Hairline
      if (inCertSection) {
        stageEl.style.setProperty('--scene-bg', '#F2E3C9');
        hudPlaceEl.textContent = '终章 · 护鸥守望认证';
        hudLatEl.textContent = 'GUARDIAN';
        hudDistEl.textContent = 'PART IV';
        hudDotEl.style.background = '#D94B2B';
      } else if (inFeedSection) {
        stageEl.style.setProperty('--scene-bg', '#F5E9D6');
        hudPlaceEl.textContent = '第三篇 · 科学投喂测试';
        hudLatEl.textContent = 'FEEDING';
        hudDistEl.textContent = 'PART III';
        hudDotEl.style.background = '#DF9536';
      } else if (inGuideSection) {
        stageEl.style.setProperty('--scene-bg', '#F4EAD9');
        hudPlaceEl.textContent = '第二篇 · 羽色与行为志';
        hudLatEl.textContent = 'SPECIMEN';
        hudDistEl.textContent = 'PART II';
        hudDotEl.style.background = '#235678';
      } else {
        const climate = sampleClimate(cachedJourneyProgress);
        stageEl.style.setProperty('--scene-bg', climate.rgbStr);
        hudPlaceEl.textContent = climate.place;
        hudLatEl.textContent = `${climate.lat.toFixed(2)}°N`;
        hudDistEl.textContent = `${climate.dist.toLocaleString('en-US')} km`;
        hudDotEl.style.background = climate.dot;
      }

      const pastHero = smoothY > vh * 0.42;
      hudEl.classList.toggle('visible', pastHero);
      railEl.classList.toggle('visible', pastHero);
      if (latRulerEl) latRulerEl.classList.toggle('visible', pastHero && !cachedPastPart1);
      railFillEl.style.height = `${(totalProgress * 100).toFixed(1)}%`;

      let activeIdx = 0;
      let activeSectionId = pastHero ? 'stop-baikal' : 'sceneHero';
      let activeAmb = pastHero ? 'baikal' : 'hero';
      stopScenes.forEach((sec, idx) => {
        const r = sec.getBoundingClientRect();
        if (r.top < vh * 0.52) {
          activeIdx = idx;
          if (pastHero) {
            activeAmb = sec.dataset.climate || 'baikal';
            activeSectionId = sec.id;
            visitedChapters.add(sec.id);
          }
        }
      });
      railNodes.forEach((node, idx) => {
        node.classList.toggle('active', idx === activeIdx);
      });
      bookmarkItems.forEach((item) => {
        item.classList.toggle('current', item.dataset.jump === activeSectionId);
      });
      if (bookmarkStampCount) {
        bookmarkStampCount.textContent = `已探索 ${visitedChapters.size} / 7`;
      }
      if (window.innerWidth > 560) {
        ambientSlides.forEach((slide) => {
          slide.classList.toggle('active', slide.dataset.amb === activeAmb);
        });
      }

      // 2. Hero Multi-Layer 2.5D Scroll Depth Parallax (Independent speeds per cutout!)
      const heroRatio = clamp(smoothY / vh);
      if (heroRatio < 1.2) {
        const heroStage = document.getElementById('heroCollageStage');
        if (heroStage && heroScene && heroScene.classList.contains('collage-settled')) {
          heroStage.style.transform = `translate3d(0, ${(heroRatio * 42).toFixed(1)}px, 0)`;
        }
        heroTop.style.transform = `translate3d(0, ${(-heroRatio * 48).toFixed(1)}px, 0)`;
        heroTop.style.opacity = `${Math.max(0, 1 - heroRatio * 1.45).toFixed(2)}`;
        heroCue.style.opacity = `${Math.max(0, 1 - heroRatio * 3.2).toFixed(2)}`;
      }

      // 3. Draw Continuous Calligraphic Journey Spine
      const spineP = clamp((smoothY - vh * 0.45) / Math.max(1, (journeyEndY - vh * 0.45) * 0.85));
      spineActivePath.style.strokeDashoffset = `${(spineLen * (1 - spineP)).toFixed(1)}`;

      // Update active weather climate only when scroll position changed
      const vhMid = vh * 0.48;
      activeWeatherClimate = 'hero';
      for (let i = 0; i < climateSections.length; i++) {
        const r = climateSections[i].getBoundingClientRect();
        if (r.top <= vhMid && r.bottom >= vhMid) {
          activeWeatherClimate = climateSections[i].dataset.climate || 'hero';
          break;
        }
      }
    }

    const journeyProgress = cachedJourneyProgress;
    const pastPart1 = cachedPastPart1;

    // 4. Aerodynamic "Flap-Flap-Glide" 3-Frame Smooth-Crossfade Torn-Paper Gull!
    const gullVisible = journeyProgress > 0.04 && journeyProgress < 0.84 && !pastPart1;
    gullLayer.classList.toggle('visible', gullVisible);

    if (gullVisible) {
      const stageW = stageEl.clientWidth || 420;
      const gp = clamp((journeyProgress - 0.04) / 0.80);
      const xPct = 50 + Math.sin(gp * Math.PI * 3.15 + 0.55) * 32;
      const yPct = 22 + Math.sin(gp * Math.PI * 2.0) * 11 + gp * 32;
      const gx = (xPct / 100) * stageW;
      const gy = (yPct / 100) * vh;

      const dx = gx - lastGullX;
      const dy = gy - lastGullY;
      const facingLeft = Math.cos(gp * Math.PI * 3.15 + 0.55) < 0;
      const scaleX = facingLeft ? -1 : 1;

      // Feed flap energy from scrolling; decay smoothly into serene glide
      if (absVel > 0.65) {
        flapEnergy = Math.min(1, flapEnergy + absVel * 0.045);
        if (!beatActive) {
          beatActive = true;
          beatProgress = 0;
          if (absVel > 6) sfx.playWingWhoosh();
        }
      } else {
        flapEnergy = Math.max(0, flapEnergy - dt * 0.85);
      }

      // Trigger occasional relaxed single flap while gliding at rest (~3.4s interval)
      if (!beatActive) {
        idleGlideTimer -= dt;
        if (idleGlideTimer <= 0) {
          beatActive = true;
          beatProgress = 0;
          idleGlideTimer = 2.9 + Math.random() * 1.3;
        }
      }

      let rawWingPos = 0;
      if (beatActive) {
        // One graceful beat lasts ~0.82s at leisure, accelerating smoothly up to ~0.48s during brisk scroll
        const beatFreq = 1.22 + flapEnergy * 0.92;
        beatProgress += dt * beatFreq;
        if (beatProgress >= 1) {
          if (flapEnergy > 0.22) {
            beatProgress -= 1;
            if (absVel > 5) sfx.playWingWhoosh();
          } else {
            beatProgress = 0;
            beatActive = false;
            idleGlideTimer = 2.6 + Math.random() * 1.4;
          }
        }
        rawWingPos = beatActive ? evaluateWingbeat(beatProgress) : 0;
      }

      // Soft inertial smoothing of wing angle + subtle thermal glide float
      wingPosSmoothed += (rawWingPos - wingPosSmoothed) * 0.34;
      applyThreeFrameWingBlend(wingPosSmoothed);

      // Physical aerodynamic thrust lift (downstroke wingPos<0 lifts body UPWARD translateY<0!)
      const thermalFloatY = Math.sin(thermalTime * 1.85) * 4.2;
      const downstrokeLiftY = wingPosSmoothed * 5.2;
      const totalBobY = thermalFloatY + downstrokeLiftY;
      const pitchDeg = -wingPosSmoothed * 3.4 + Math.cos(thermalTime * 1.4) * 2.2;
      const elasticScaleY = 1 + wingPosSmoothed * 0.038;

      const bankAngle = clamp(velocity * 0.36 + dy * 0.42, -18, 18);
      soaringGull.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0) scaleX(${scaleX}) rotate(${(facingLeft ? -bankAngle : bankAngle).toFixed(1)}deg)`;
      if (gullFrameStack) {
        gullFrameStack.style.transform = `translateY(${totalBobY.toFixed(1)}px) rotate(${pitchDeg.toFixed(1)}deg) scaleY(${elasticScaleY.toFixed(3)})`;
      }

      // Shed an occasional drifting white paper feather during brisk scroll flight
      featherCooldown -= dt;
      if (absVel > 10 && featherCooldown <= 0) {
        featherCooldown = 0.7;
        weather.spawnShedFeather(gx + (facingLeft ? 28 : -28), gy + 12);
      }

      const trailMaxAge = 3200; // Linger ~3.2s before gently dissolving from the tail so mobile users clearly see the dashed flight arc
      let trailChanged = false;
      if (Math.hypot(dx, dy) > 4.2) {
        trailPoints.push({ x: xPct, y: yPct, born: now });
        if (trailPoints.length > 46) trailPoints.shift();
        lastGullX = gx;
        lastGullY = gy;
        trailChanged = true;
      }
      while (trailPoints.length > 0 && now - trailPoints[0].born > trailMaxAge) {
        trailPoints.shift();
        trailChanged = true;
      }
      if (trailChanged) {
        if (trailPoints.length > 1) {
          const d = trailPoints
            .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
            .join(' ');
          liveTrailPath.setAttribute('d', d);
          const newestAge = now - trailPoints[trailPoints.length - 1].born;
          const fadeOp = newestAge > 1600 ? clamp(1 - (newestAge - 1600) / 1600, 0, 1) : 1;
          liveTrailPath.style.opacity = fadeOp.toFixed(2);
        } else {
          liveTrailPath.setAttribute('d', '');
          liveTrailPath.style.opacity = '0';
        }
      } else if (trailPoints.length > 1) {
        const newestAge = now - trailPoints[trailPoints.length - 1].born;
        if (newestAge > 1600) {
          liveTrailPath.style.opacity = clamp(1 - (newestAge - 1600) / 1600, 0, 1).toFixed(2);
        }
      }
    } else if (trailPoints.length > 0) {
      trailPoints.length = 0;
      liveTrailPath.setAttribute('d', '');
      liveTrailPath.style.opacity = '0';
    }

    // 5-7 & 9. Scroll-Driven Parallax & Widgets (ONLY compute when scroll actually moved — zero idle layout thrashing!)
    if (scrollDirty) {
      parallaxItems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -140 || rect.top > vh + 140) return;
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const speed = parseFloat(el.dataset.speed || '0.08');
        const tilt = parseFloat(el.dataset.tilt || '0');
        const ty = centerOffset * speed;
        el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)${tilt ? ` rotate(${tilt}deg)` : ''}`;
      });

      // 6. Scroll Interaction #1: Unfurling Torn-Paper Wing Specimen + Rough.js-Style Hand-Sketched Ruler (Stop 02)
      if (wingWidget) {
        const wp = clamp((getElementProgress(wingWidget) - 0.14) / 0.44);
        if (wingRulerLine) wingRulerLine.style.width = `${(14 + wp * 86).toFixed(1)}%`;
        renderRoughRuler(wp);
        metricWingspan.textContent = String(Math.round(wp * 102));
        metricDaily.textContent = String(Math.round(wp * 320));
        wingReadout.textContent = wp >= 0.96 ? 'MEASURED · 100%' : `UNFURLING · ${Math.round(wp * 100)}%`;
        if (wingSpecimenImg) {
          const sx = lerp(0.72, 1.0, wp);
          const sy = lerp(0.86, 1.0, wp);
          const rot = lerp(-3, 0, wp);
          wingSpecimenImg.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
          wingSpecimenImg.style.opacity = `${lerp(0.6, 1.0, wp).toFixed(2)}`;
        }
      }

      // 7. Scroll Interaction #2: Rotating Antique Torn-Paper Brass Compass Needle (Stop 03)
      if (compassWidget && compassNeedle) {
        const cp = clamp((getElementProgress(compassWidget) - 0.1) / 0.56);
        const deg = lerp(-112, 18, cp);
        compassNeedle.setAttribute('transform', `rotate(${deg.toFixed(1)} 221.5 316)`);
        const heading = Math.round(lerp(82, 198, cp));
        compassDeg.textContent = cp > 0.85 ? `HDG ${heading}° SW · LOCKED` : `HDG ${heading}° SW`;
      }

      // 9. Scroll Interaction #4 (Part II): Gentle Auto-Peek on Winter/Summer Curtain
      if (!userDraggedCurtain && setCurtainSplitFn && specBlockEl) {
        const sp = getElementProgress(specBlockEl);
        if (sp > 0.08 && sp < 0.85) {
          const autoSplit = lerp(74, 34, clamp((sp - 0.16) / 0.45));
          setCurtainSplitFn(autoSplit, { fromUser: false });
        }
      }
    }

    // 8. Scroll Interaction #3: 3D Pop-Up Museum Paper-Cut Shadowbox Diorama (Runs whenever scrolling or visible!)
    if (climaxWrap && dioPavilion) {
      const cRect = climaxWrap.getBoundingClientRect();
      const dioramaVisible = cRect.top < vh + 120 && cRect.bottom > -120;
      if (scrollDirty || dioramaVisible) {
      const rawKp = clamp((vh - cRect.top) / (vh + cRect.height));
      const kp = smoothstep(0.08, 0.48, rawKp);
      const inv = 1 - kp;

      // Smooth pointer parallax inside the recessed shadowbox window
      dioTiltX += (dioTargetX - dioTiltX) * 0.1;
      dioTiltY += (dioTargetY - dioTiltY) * 0.1;
      const tx = dioTiltX;
      const ty = dioTiltY;

      if (dioGlow) dioGlow.style.opacity = lerp(0.28, 0.96, kp).toFixed(2);

      // Rising Kunming sunset sun
      if (dioSun) {
        const sy = inv * 44 + ty * 4;
        const sc = lerp(0.84, 1.0, kp);
        dioSun.style.transform = `translate3d(${(tx * 5).toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
      }

      // Real hand-torn clouds parting left & right to unveil the sun & pavilion!
      if (dioCloudL) {
        const cx = lerp(34, -8, kp) + tx * 7;
        const cy = inv * 6 + ty * 5;
        dioCloudL.style.transform = `translate3d(${cx.toFixed(1)}%, ${cy.toFixed(1)}px, 0)`;
      }
      if (dioCloudR) {
        const cx = lerp(-34, 8, kp) + tx * 7;
        const cy = inv * 4 + ty * 5;
        dioCloudR.style.transform = `translate3d(${cx.toFixed(1)}%, ${cy.toFixed(1)}px, 0) scaleX(-1)`;
      }

      // Xishan Western Hills rising smoothly
      if (dioMountains) {
        const my = inv * 24 + ty * 4;
        dioMountains.style.transform = `translate3d(${(tx * 6).toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
      }

      // 3D Paper-Fold Pop-Up Daguan Pavilion standing upright as you arrive!
      const pavRotX = inv * 32;
      const pavY = inv * 36 + ty * 6;
      const pavSc = lerp(0.9, 1.0, kp);
      dioPavilion.style.transform = `translate3d(${(tx * 9).toFixed(1)}px, ${pavY.toFixed(1)}px, 0) rotateX(${pavRotX.toFixed(1)}deg) scale(${pavSc.toFixed(3)})`;

      // Seamless opposing Dianchi wave layers + gliding wooden skiff
      if (dioWavesBack) {
        const wx = -inv * 18 + tx * 10;
        dioWavesBack.style.transform = `translate3d(${wx.toFixed(1)}px, ${(inv * 12).toFixed(1)}px, 0)`;
      }
      if (dioBoat) {
        const bx = inv * 32 + tx * 13;
        const by = Math.sin(thermalTime * 1.9) * 2.2 + inv * 10;
        const brot = lerp(4, -1.5, kp) + Math.cos(thermalTime * 1.6) * 1.2;
        dioBoat.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) rotate(${brot.toFixed(1)}deg)`;
      }
      if (dioWavesFront) {
        const wx = inv * 18 + tx * 15;
        dioWavesFront.style.transform = `translate3d(${wx.toFixed(1)}px, ${(inv * 8).toFixed(1)}px, 0) scaleX(-1)`;
      }

      // Arrival gulls swooping gracefully into the golden dusk sky
      if (dioGullSide) {
        const gx = -inv * 46 + tx * 14;
        const gy = -inv * 24 + Math.sin(thermalTime * 2.1) * 3 + ty * 8;
        const grot = lerp(-14, -5, kp);
        dioGullSide.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0) rotate(${grot.toFixed(1)}deg)`;
        dioGullSide.style.opacity = lerp(0.35, 1.0, kp).toFixed(2);
      }
      if (dioGullLead) {
        const gx = inv * 58 + tx * 18;
        const gy = -inv * 28 + Math.cos(thermalTime * 1.8) * 3.5 + ty * 10;
        const grot = lerp(10, -4, kp);
        dioGullLead.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0) rotate(${grot.toFixed(1)}deg)`;
        dioGullLead.style.opacity = lerp(0.35, 1.0, kp).toFixed(2);
      }

      // 3D pop-out botanical corners unfolding gracefully past the mat frame
      if (dioGinkgo) {
        const rot = lerp(-14, 8, kp);
        const sc = lerp(0.84, 1.0, kp);
        dioGinkgo.style.transform = `translate3d(${(tx * 16).toFixed(1)}px, ${(ty * 10).toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
      }
      if (dioCamellia) {
        const rot = lerp(-14, 6, kp);
        const sc = lerp(0.82, 1.0, kp);
        dioCamellia.style.transform = `translate3d(${(tx * 16).toFixed(1)}px, ${(ty * 10).toFixed(1)}px, 0) scaleX(-1) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
      }
      }
    }

    // 10. Ambient Weather & Shed Feathers Canvas (Uses cached active chapter climate!)
    weather.render(activeWeatherClimate, velocity);

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     10. PART III: Scientific Feeding Simulator (Drag-Drop + Parabolic Toss)
     ------------------------------------------------------------------------ */
  function buildFoodIconSvg(type) {
    const map = {
      pellet: `<svg viewBox="0 0 44 44" width="36" height="36" fill="none">
        <path d="M8 22 C8 32, 36 32, 36 22 Z" fill="#235678" stroke="#1A3E57" stroke-width="1.4"/>
        <ellipse cx="22" cy="22" rx="14" ry="4.5" fill="#DF9536" stroke="#A66B1F" stroke-width="1.2"/>
        <circle cx="17" cy="20" r="2.2" fill="#B97324"/><circle cx="23" cy="18.5" r="2.4" fill="#C9822D"/>
        <circle cx="28" cy="20.5" r="2.1" fill="#A6621C"/><circle cx="21" cy="22" r="2" fill="#EBB45F"/>
      </svg>`,
      bun: `<svg viewBox="0 0 44 44" width="36" height="36" fill="none">
        <path d="M8 28 C8 16, 36 16, 36 28 C36 32, 8 32, 8 28 Z" fill="#FAF0DC" stroke="#C7B293" stroke-width="1.5"/>
        <path d="M14 22 Q22 18 30 22" stroke="#D9C3A3" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="13" cy="33" r="2" fill="#F0DFC2"/><circle cx="31" cy="33" r="1.8" fill="#F0DFC2"/>
      </svg>`,
      fish: `<svg viewBox="0 0 44 44" width="36" height="36" fill="none">
        <path d="M11 22 C16 14, 28 14, 34 22 C28 30, 16 30, 11 22 Z" fill="#89ACC1" stroke="#3B627A" stroke-width="1.4"/>
        <path d="M11 22 L5 16 L7 22 L5 28 Z" fill="#6B92AA" stroke="#3B627A" stroke-width="1.3"/>
        <circle cx="28" cy="20.5" r="1.6" fill="#1F272E"/>
        <path d="M20 18 Q22 22 20 26" stroke="#FAF2E5" stroke-width="1.2" opacity="0.7"/>
      </svg>`,
      sausage: `<svg viewBox="0 0 44 44" width="36" height="36" fill="none">
        <rect x="8" y="16" width="28" height="12" rx="6" transform="rotate(-18 22 22)" fill="#D95B43" stroke="#9C3421" stroke-width="1.4"/>
        <path d="M16 18 L19 24 M23 16 L26 22 M29 14 L32 20" stroke="#FAF2E5" stroke-width="1.3" opacity="0.65" stroke-linecap="round"/>
      </svg>`,
      chips: `<svg viewBox="0 0 44 44" width="36" height="36" fill="none">
        <rect x="11" y="9" width="22" height="27" rx="3" fill="#E39D3E" stroke="#9E6218" stroke-width="1.4"/>
        <path d="M11 15 H33 M11 30 H33" stroke="#9E6218" stroke-width="1.2"/>
        <ellipse cx="22" cy="22.5" rx="6.5" ry="4" fill="#F7D57E" stroke="#B87B22" stroke-width="1.1"/>
      </svg>`,
      moldy: `<svg viewBox="0 0 44 44" width="36" height="36" fill="none">
        <path d="M10 17 C10 10, 34 10, 34 17 L32 34 H12 Z" fill="#D5C6A8" stroke="#8A7B5F" stroke-width="1.4"/>
        <circle cx="17" cy="21" r="3.4" fill="#5D7B61" opacity="0.85"/>
        <circle cx="26" cy="26" r="4" fill="#4B6952" opacity="0.8"/>
        <circle cx="24" cy="17" r="2.2" fill="#6F8C72" opacity="0.8"/>
      </svg>`,
      spicy: `<svg viewBox="0 0 44 44" width="36" height="36" fill="none">
        <rect x="10" y="11" width="24" height="22" rx="2.5" fill="#6B3E2E" stroke="#45251A" stroke-width="1.4"/>
        <path d="M18 11 V33 M26 11 V33 M10 22 H34" stroke="#8C5944" stroke-width="1.2"/>
        <circle cx="32" cy="12" r="5" fill="#D94B2B"/>
        <path d="M32 9.5 V12.5 M32 14.2 V14.8" stroke="#FFF" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
      plastic: `<svg viewBox="0 0 44 44" width="36" height="36" fill="none">
        <path d="M13 15 L15 9 H19 L20 15 H24 L25 9 H29 L31 15 L34 35 H10 Z" fill="#DDE6EA" stroke="#7A8F99" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M17 22 L27 30 M27 22 L17 30" stroke="#D94B2B" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
    };
    return map[type] || map.pellet;
  }

  function initFeedingSimulator() {
    const gridEl = document.getElementById('foodGrid');
    const dropZone = document.getElementById('feedDropZone');
    const stageFrame = document.getElementById('gullStageFrame');
    const gullWrap = document.getElementById('gullImgWrap');
    const idleImg = document.getElementById('gullIdleImg');
    const happyImg = document.getElementById('gullHappyImg');
    const sadImg = document.getElementById('gullSadImg');
    const speechEl = document.getElementById('gullSpeech');
    const stampEl = document.getElementById('reactionStamp');
    const fbBox = document.getElementById('feedFeedbackBox');
    const fbTag = document.getElementById('feedFbTag');
    const fbText = document.getElementById('feedFbText');
    const healthNum = document.getElementById('healthScoreNum');
    const healthFill = document.getElementById('healthFill');
    const healthStatus = document.getElementById('healthStatusText');
    const exploredTag = document.getElementById('feedExploredTag');
    const resetBtn = document.getElementById('resetFeedBtn');
    const dragGhost = document.getElementById('dragFoodGhost');

    if (!gridEl || !cfg.feedItems) return;

    let health = 65;
    const tested = new Map();
    let stampTimer = null;

    function setGullMood(mood) {
      idleImg.classList.toggle('active', mood === 'idle');
      happyImg.classList.toggle('active', mood === 'happy');
      sadImg.classList.toggle('active', mood === 'sad');
    }

    function updateHealthUI() {
      health = clamp(health, 10, 100);
      healthNum.textContent = `${health} / 100`;
      healthFill.style.width = `${health}%`;
      healthFill.classList.toggle('low', health < 45);
      if (health >= 90) healthStatus.textContent = '元气满满 · 准备展翅';
      else if (health >= 65) healthStatus.textContent = '健康活跃';
      else if (health >= 45) healthStatus.textContent = '有点小委屈';
      else healthStatus.textContent = '急需科学护鸥！';
      exploredTag.textContent = `DISCOVERED ${tested.size} / ${cfg.feedItems.length}`;
    }

    function applyFeedOutcome(item) {
      tested.set(item.id, item.good);
      health += item.delta;
      updateHealthUI();

      // Update sticker tested badge
      const tile = gridEl.querySelector(`[data-food-id="${item.id}"]`);
      if (tile) {
        tile.classList.remove('tested-good', 'tested-bad');
        tile.classList.add(item.good ? 'tested-good' : 'tested-bad');
        const mark = tile.querySelector('.food-mark');
        if (mark) mark.textContent = item.good ? '✓' : '✕';
      }

      speechEl.textContent = item.speech;
      fbBox.classList.remove('good', 'bad');
      fbBox.classList.add(item.good ? 'good' : 'bad');
      fbTag.textContent = item.good ? `✓ 科学投喂 · ${item.name}` : `✕ 伤鸥警告 · ${item.name}`;
      fbText.innerHTML = item.reason;

      clearTimeout(stampTimer);
      stampEl.classList.remove('show', 'good');
      void stampEl.offsetWidth;

      if (item.good) {
        setGullMood('happy');
        gullWrap.classList.remove('hop');
        void gullWrap.offsetWidth;
        gullWrap.classList.add('hop');
        stampEl.textContent = '科学投喂 ✓';
        stampEl.classList.add('good', 'show');
        sfx.playGullCry({ distance: 'near', variant: 1 });
        sfx.playChime();

        const rect = stageFrame.getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.burstCelebration(
          rect.left - stageRect.left + rect.width * 0.5,
          rect.top + rect.height * 0.45,
          24
        );
      } else {
        setGullMood('sad');
        dropZone.classList.remove('shake');
        void dropZone.offsetWidth;
        dropZone.classList.add('shake');
        stampEl.textContent = '伤鸥警告 ✕';
        stampEl.classList.add('show');
        sfx.playStamp();
      }

      if (tested.size === cfg.feedItems.length) {
        showToast('✦ 8 种餐桌物品全探索完毕！继续下拉领取护鸥证书');
      }
    }

    function launchParabolicToss(item, fromX, fromY) {
      const targetRect = stageFrame.getBoundingClientRect();
      const toX = targetRect.left + targetRect.width * 0.52;
      const toY = targetRect.top + targetRect.height * 0.54;

      const flyer = document.createElement('div');
      flyer.className = 'flying-food-toss';
      flyer.innerHTML = buildFoodIconSvg(item.iconType);
      document.body.appendChild(flyer);

      const ctrlX = (fromX + toX) * 0.5;
      const ctrlY = Math.min(fromY, toY) - 110;
      const startT = performance.now();
      const dur = 420;

      sfx.playTick();

      function step(now) {
        const t = clamp((now - startT) / dur);
        const inv = 1 - t;
        const x = inv * inv * fromX + 2 * inv * t * ctrlX + t * t * toX;
        const y = inv * inv * fromY + 2 * inv * t * ctrlY + t * t * toY;
        const scale = 1.15 - t * 0.35;
        const rot = t * 240;
        flyer.style.left = `${x.toFixed(1)}px`;
        flyer.style.top = `${y.toFixed(1)}px`;
        flyer.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(2)}) rotate(${rot.toFixed(0)}deg)`;
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          flyer.remove();
          applyFeedOutcome(item);
        }
      }
      requestAnimationFrame(step);
    }

    function renderFoodGrid() {
      gridEl.innerHTML = '';
      cfg.feedItems.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'food-collage-item';
        card.dataset.foodId = item.id;
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `投喂${item.name}`);
        card.innerHTML = `
          <span class="food-mark" aria-hidden="true"></span>
          <div class="food-svg-box">${buildFoodIconSvg(item.iconType)}</div>
          <span class="food-title">${item.name}</span>
          <span class="food-sub">${item.sub}</span>
        `;

        let dragging = false;
        let moved = false;
        let sx = 0;
        let sy = 0;

        card.addEventListener('pointerdown', (e) => {
          dragging = true;
          moved = false;
          sx = e.clientX;
          sy = e.clientY;
          card.setPointerCapture(e.pointerId);
        });

        card.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) {
            moved = true;
            dragGhost.innerHTML = buildFoodIconSvg(item.iconType);
            dragGhost.classList.remove('hidden');
            sfx.playTick();
          }
          if (!moved) return;
          dragGhost.style.left = `${e.clientX}px`;
          dragGhost.style.top = `${e.clientY}px`;
          const r = dropZone.getBoundingClientRect();
          const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
          dropZone.classList.toggle('drop-active', over);
        });

        const endPointer = (e) => {
          if (!dragging) return;
          dragging = false;
          dropZone.classList.remove('drop-active');
          dragGhost.classList.add('hidden');

          if (!moved) {
            const rect = card.getBoundingClientRect();
            launchParabolicToss(item, rect.left + rect.width / 2, rect.top + rect.height / 2);
            return;
          }

          const r = dropZone.getBoundingClientRect();
          const droppedOnGull = e.clientX >= r.left - 16 && e.clientX <= r.right + 16 && e.clientY >= r.top - 16 && e.clientY <= r.bottom + 16;
          if (droppedOnGull) {
            applyFeedOutcome(item);
          }
        };

        card.addEventListener('pointerup', endPointer);
        card.addEventListener('pointercancel', endPointer);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const rect = card.getBoundingClientRect();
            launchParabolicToss(item, rect.left + rect.width / 2, rect.top + rect.height / 2);
          }
        });

        gridEl.appendChild(card);
      });
    }

    resetBtn?.addEventListener('click', () => {
      health = 65;
      tested.clear();
      setGullMood('idle');
      stampEl.classList.remove('show', 'good');
      speechEl.textContent = '咕嘎~ 刚飞完 3,420 公里，能给我挑一份健康美食吗？';
      fbBox.classList.remove('good', 'bad');
      fbTag.textContent = 'FEEDING NOTE · 护鸥提示';
      fbText.innerHTML = '在大观公园观鸥时，首选<strong class="ink-mark teal">专用鸥粮</strong>，轻放在<strong class="ink-mark amber">岸边或护栏</strong>上适量投喂，尽量不把食物大量抛进水中<strong class="ink-mark blue">污染滇池水质</strong>。';
      renderFoodGrid();
      updateHealthUI();
      sfx.playTick();
      showToast('餐桌已重置，可以重新测试投喂');
    });

    renderFoodGrid();
    updateHealthUI();
  }

  /* ------------------------------------------------------------------------
     11. PART IV: Stamp Examination Quiz + High-Res Canvas + 3D Foil Certificate
     ------------------------------------------------------------------------ */
  function initCertificationSection() {
    const quizView = document.getElementById('quizView');
    const certFormView = document.getElementById('certFormView');
    const certResultView = document.getElementById('certResultView');

    const dotsEl = document.getElementById('quizDots');
    const stepText = document.getElementById('quizStepText');
    const qTitle = document.getElementById('quizQTitle');
    const optsWrap = document.getElementById('quizOptions');
    const explainCard = document.getElementById('quizExplainCard');
    const explainStamp = document.getElementById('explainStamp');
    const explainScoreNow = document.getElementById('explainScoreNow');
    const explainBody = document.getElementById('explainBody');
    const nextBtn = document.getElementById('quizNextBtn');

    const finalScoreBadge = document.getElementById('finalScoreBadge');
    const finalRankTitle = document.getElementById('finalRankTitle');
    const nickInput = document.getElementById('nicknameInput');
    const generateBtn = document.getElementById('generateCertBtn');

    const holoCard = document.getElementById('holoCard');
    const certPreviewImg = document.getElementById('certPreviewImg');
    const enableGyroBtn = document.getElementById('enableGyroBtn');
    const openSaveModalBtn = document.getElementById('openSaveModalBtn');
    const editNickBtn = document.getElementById('editNickBtn');
    const retryQuizBtn = document.getElementById('retryQuizBtn');

    const posterModal = document.getElementById('posterModal');
    const posterModalBackdrop = document.getElementById('posterModalBackdrop');
    const closePosterModalBtn = document.getElementById('closePosterModalBtn');
    const modalPosterImg = document.getElementById('modalPosterImg');
    const downloadPosterLink = document.getElementById('downloadPosterLink');
    const certCanvas = document.getElementById('certCanvas');

    if (!quizView || !cfg.quizQuestions) return;

    const questions = cfg.quizQuestions;
    let qIdx = 0;
    let score = 0;
    let answers = [];
    let currentSerial = '';
    let latestDataUrl = '';

    function renderDots() {
      dotsEl.innerHTML = '';
      for (let i = 0; i < questions.length; i++) {
        const d = document.createElement('span');
        d.className = 'exam-dot';
        if (i < answers.length) {
          d.classList.add(answers[i] ? 'right' : 'wrong');
          d.textContent = answers[i] ? '✓' : '✕';
        } else if (i === qIdx) {
          d.classList.add('current');
          d.textContent = String(i + 1).padStart(2, '0');
        } else {
          d.textContent = String(i + 1).padStart(2, '0');
        }
        dotsEl.appendChild(d);
      }
    }

    function renderQuestion() {
      const item = questions[qIdx];
      stepText.textContent = `第 ${String(qIdx + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')} 题`;
      qTitle.textContent = item.q;
      optsWrap.innerHTML = '';
      explainCard.classList.add('hidden');
      explainCard.classList.remove('wrong-tone');
      renderDots();

      const keys = ['A', 'B', 'C', 'D'];
      item.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'exam-opt-btn';
        const cleanText = optText.replace(/^[A-D]\.\s*/, '');
        btn.innerHTML = `<span class="exam-opt-key">${keys[idx]}</span><span>${cleanText}</span>`;
        btn.addEventListener('click', () => handleAnswer(idx, btn));
        optsWrap.appendChild(btn);
      });
    }

    function handleAnswer(selectedIdx, clickedBtn) {
      const item = questions[qIdx];
      const isRight = selectedIdx === item.answer;
      const allBtns = optsWrap.querySelectorAll('.exam-opt-btn');
      allBtns.forEach((b, i) => {
        b.disabled = true;
        if (i === item.answer) b.classList.add('correct');
      });
      if (!isRight) clickedBtn.classList.add('wrong');

      if (isRight) {
        score++;
        if (typeof sfx.playQuizCorrect === 'function') {
          sfx.playQuizCorrect(score - 1);
        } else {
          sfx.playDecodeNote(score - 1);
        }
      } else {
        if (typeof sfx.playQuizWrong === 'function') {
          sfx.playQuizWrong();
        } else {
          sfx.playStamp();
        }
      }
      answers.push(isRight);
      renderDots();

      explainStamp.textContent = isRight ? '✓ 护鸥满分判断' : '✕ 科普小纠正';
      explainStamp.classList.toggle('wrong', !isRight);
      explainCard.classList.toggle('wrong-tone', !isRight);
      explainScoreNow.textContent = `得分 ${score} / ${questions.length}`;
      explainBody.innerHTML = item.explain;
      nextBtn.textContent = qIdx === questions.length - 1 ? '查看成绩 & 定制证书 →' : '下一题 →';
      explainCard.classList.remove('hidden');
    }

    nextBtn.addEventListener('click', () => {
      sfx.playTick();
      if (qIdx >= 1) ensureCertArtworkLoaded();
      if (qIdx < questions.length - 1) {
        qIdx++;
        renderQuestion();
      } else {
        openSignatureStep();
      }
    });

    function getRankForScore(s) {
      return cfg.certRanks.find((r) => s >= r.minScore) || cfg.certRanks[cfg.certRanks.length - 1];
    }

    function openSignatureStep() {
      ensureCertArtworkLoaded();
      const rank = getRankForScore(score);
      finalScoreBadge.textContent = `护鸥挑战完成 · ${score} / ${questions.length}`;
      finalRankTitle.textContent = rank.title;
      quizView.classList.add('hidden');
      certFormView.classList.remove('hidden');
      sfx.playChime();
    }

    document.querySelectorAll('.nick-chip-btn').forEach((chip) => {
      chip.addEventListener('click', () => {
        nickInput.value = chip.dataset.nick || '';
        sfx.playTick();
      });
    });

    // Procedural Distressed Vermilion Official Association Circular Seal
    function drawVolunteerSeal(ctx, cx, cy, radius) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.14);
      ctx.strokeStyle = 'rgba(204, 58, 36, 0.86)';
      ctx.fillStyle = 'rgba(204, 58, 36, 0.86)';

      // Outer & inner seal rings
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, radius - 9, 0, Math.PI * 2);
      ctx.stroke();

      // Central 5-point star
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const a2 = a1 + Math.PI / 5;
        const r1 = 22;
        const r2 = 9;
        if (i === 0) ctx.moveTo(Math.cos(a1) * r1, Math.sin(a1) * r1);
        else ctx.lineTo(Math.cos(a1) * r1, Math.sin(a1) * r1);
        ctx.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2);
      }
      ctx.closePath();
      ctx.fill();

      // Curved upper ring text: 云南大学软件学院人工智能学院青年志愿者协会 (21 chars cleanly balanced around top arc!)
      const topChars = '云南大学软件学院人工智能学院青年志愿者协会'.split('');
      ctx.font = '700 13.2px "Songti SC", "STSong", "SimSun", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const arcStart = -Math.PI * 0.90;
      const arcEnd = -Math.PI * 0.10;
      topChars.forEach((ch, i) => {
        const ang = arcStart + ((arcEnd - arcStart) * i) / (topChars.length - 1);
        ctx.save();
        ctx.rotate(ang + Math.PI / 2);
        ctx.fillText(ch, 0, -(radius - 26));
        ctx.restore();
      });

      // Lower straight seal text
      ctx.font = '700 15px "Songti SC", "STSong", "SimSun", serif';
      ctx.fillText('大观护鸥纪念章', 0, radius - 34);
      ctx.restore();
    }

    function drawFallbackPavilion(ctx, x, y, w, h) {
      const grad = ctx.createLinearGradient(x, y, x, y + h);
      grad.addColorStop(0, '#F5E5CC');
      grad.addColorStop(0.55, '#9BC1D6');
      grad.addColorStop(1, '#2B5B7D');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);
      // Warm sun
      ctx.fillStyle = '#E06035';
      ctx.beginPath();
      ctx.arc(x + w * 0.36, y + h * 0.32, 48, 0, Math.PI * 2);
      ctx.fill();
      // Soaring gull silhouettes
      ctx.strokeStyle = '#FFFDF8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.45, y + h * 0.38);
      ctx.quadraticCurveTo(x + w * 0.54, y + h * 0.24, x + w * 0.62, y + h * 0.36);
      ctx.quadraticCurveTo(x + w * 0.72, y + h * 0.24, x + w * 0.8, y + h * 0.34);
      ctx.stroke();
    }

    function buildCertificatePoster(nickname, { usePhoto = true } = {}) {
      const ctx = certCanvas.getContext('2d');
      const W = certCanvas.width;
      const H = certCanvas.height;
      const rank = getRankForScore(score);
      const today = new Date();
      const dateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;
      if (!currentSerial) {
        const randNum = Math.floor(1000 + Math.random() * 8999);
        currentSerial = `YNU-SE-2026-${randNum}`;
      }

      // 1. Warm Handmade Cotton-Paper Backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, '#F8EFE0');
      bgGrad.addColorStop(0.5, '#F4E5CD');
      bgGrad.addColorStop(1, '#EED9BA');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle paper halftone/fiber dots
      ctx.fillStyle = 'rgba(130, 102, 68, 0.06)';
      for (let i = 0; i < 420; i++) {
        const px = (i * 97) % W;
        const py = (i * 173) % H;
        ctx.fillRect(px, py, 2.2, 2.2);
      }

      // 2. Archival Double Gold-Ink Border Frame & Corner Flourishes
      ctx.strokeStyle = '#B89055';
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.strokeStyle = 'rgba(184, 144, 85, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(48, 48, W - 96, H - 96);

      // Top Airmail Ribbon Accent
      ctx.fillStyle = '#235678';
      ctx.fillRect(72, 74, W - 144, 4);
      ctx.fillStyle = '#D94B2B';
      ctx.fillRect(72, 82, 160, 4);

      // 3. Header Colophon
      ctx.fillStyle = '#235678';
      ctx.font = '700 20px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('云南大学软件学院人工智能学院青年志愿者协会 · 2026 冬日护鸥行动', W / 2, 132);

      ctx.fillStyle = '#85745F';
      ctx.font = '700 16px "JetBrains Mono", Consolas, monospace';
      ctx.fillText('KUNMING DAGUAN PARK · WINTER GULL GUARDIAN CERTIFICATE', W / 2, 164);

      // 4. Framed Master Artwork Showcase (Daguan Pavilion + Gulls)
      const imgX = 88;
      const imgY = 196;
      const imgW = W - 176;
      const imgH = 440;

      // Paper drop shadow & white cotton frame
      ctx.save();
      ctx.shadowColor = 'rgba(56, 38, 17, 0.18)';
      ctx.shadowBlur = 26;
      ctx.shadowOffsetY = 12;
      ctx.fillStyle = '#FCF8F0';
      ctx.fillRect(imgX - 12, imgY - 12, imgW + 24, imgH + 24);
      ctx.restore();

      const artImg = certArtworkImg;
      if (usePhoto && artImg && artImg.complete && artImg.naturalWidth > 0) {
        // Center-crop hero-cover.jpg cleanly onto the scenic Daguan Pavilion + gulls band
        const sw = artImg.naturalWidth;
        const sh = artImg.naturalHeight;
        const cropH = sh * 0.66;
        const cropY = sh * 0.19;
        ctx.drawImage(artImg, 0, cropY, sw, cropH, imgX, imgY, imgW, imgH);
      } else {
        drawFallbackPavilion(ctx, imgX, imgY, imgW, imgH);
      }

      // Decorative translucent Washi tapes on frame corners
      ctx.save();
      ctx.translate(imgX + 26, imgY - 8);
      ctx.rotate(-0.22);
      ctx.fillStyle = 'rgba(107, 163, 196, 0.58)';
      ctx.fillRect(-52, -14, 104, 28);
      ctx.restore();

      ctx.save();
      ctx.translate(imgX + imgW - 26, imgY + imgH + 8);
      ctx.rotate(-0.18);
      ctx.fillStyle = 'rgba(217, 75, 43, 0.45)';
      ctx.fillRect(-52, -14, 104, 28);
      ctx.restore();

      // 5. Certificate Title & Rank Ribbon
      ctx.fillStyle = '#1F272E';
      ctx.font = '900 50px "Songti SC", "STSong", "SimSun", serif';
      ctx.textAlign = 'center';
      ctx.fillText('大观公园冬日护鸥证', W / 2, 728);

      // Rank Badge Pill
      ctx.fillStyle = 'rgba(217, 75, 43, 0.12)';
      ctx.beginPath();
      ctx.roundRect(W / 2 - 210, 756, 420, 48, 24);
      ctx.fill();
      ctx.strokeStyle = 'rgba(217, 75, 43, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#D94B2B';
      ctx.font = '700 24px "Songti SC", "STSong", serif';
      ctx.fillText(`${rank.badge}  ${rank.title}`, W / 2, 788);

      // 6. Recipient Signature
      ctx.fillStyle = '#6D5D49';
      ctx.font = '600 24px "Songti SC", "STSong", serif';
      ctx.fillText('兹  授  予', W / 2, 858);

      const safeName = (nickname || '大观护鸥使者').trim() || '大观护鸥使者';
      ctx.fillStyle = '#1F272E';
      ctx.font = '900 54px "Songti SC", "STSong", "SimSun", serif';
      ctx.fillText(safeName, W / 2, 932);

      // Subtle hand-drawn brush underline under signature
      ctx.fillStyle = 'rgba(223, 149, 54, 0.34)';
      ctx.fillRect(W / 2 - 170, 946, 340, 10);

      // 7. Citation Prose
      ctx.fillStyle = '#4B555E';
      ctx.font = '500 23px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('在 2026 年大观公园冬日护鸥科普互动中，穿越千里迁徙日志，', W / 2, 1018);
      ctx.fillText(`以 ${score}/${questions.length} 题成绩掌握科学护鸥守则，特发此证，共同守护春城白羽。`, W / 2, 1056);

      // Divider rule
      ctx.strokeStyle = 'rgba(130, 110, 86, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(88, 1110);
      ctx.lineTo(W - 88, 1110);
      ctx.stroke();

      // 8. Left Telemetry Metadata (Software College Flair + Live Volunteer Gull Feed Perk)
      ctx.textAlign = 'left';
      ctx.fillStyle = '#7C6D59';
      ctx.font = '700 18px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(`CERT NO.  ${currentSerial}`, 92, 1158);
      ctx.fillText(`DATE      ${dateStr}`, 92, 1192);
      ctx.fillText('COORD     25.02°N · 102.67°E', 92, 1226);

      ctx.fillStyle = '#C83A22';
      ctx.font = '700 19px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('★ 凭此证可向现场志愿者免费领鸥粮 1 包', 92, 1266);

      ctx.fillStyle = '#235678';
      ctx.font = '700 19px "Songti SC", "STSong", serif';
      ctx.fillText('“以代码连结科技，以善意守护生命”', 92, 1306);

      // 9. Official Distressed Vermilion Volunteer Seal
      drawVolunteerSeal(ctx, W - 188, 1218, 96);

      // Bottom footer colophon
      ctx.textAlign = 'center';
      ctx.fillStyle = '#8C7B65';
      ctx.font = '600 14px "JetBrains Mono", Consolas, monospace';
      ctx.fillText('YUNNAN UNIVERSITY SCHOOL OF SOFTWARE & AI · YOUTH VOLUNTEER ASSOCIATION', W / 2, H - 64);

      try {
        return certCanvas.toDataURL('image/png');
      } catch (_) {
        // Bulletproof fallback if opened directly over file:// protocol
        if (usePhoto) {
          return buildCertificatePoster(nickname, { usePhoto: false });
        }
        return '';
      }
    }

    const feedGiftStage = document.getElementById('feedGiftStage');
    const feedGiftBox = document.getElementById('feedGiftBox');
    const replayGiftBtn = document.getElementById('replayGiftBtn');
    const voucherFreePill = document.getElementById('voucherFreePill');
    const feedVoucherCard = document.getElementById('feedVoucherCard');
    const voucherHolderName = document.getElementById('voucherHolderName');
    const voucherSerialCode = document.getElementById('voucherSerialCode');
    const voucherStaffHint = document.getElementById('voucherStaffHint');
    const voucherCancelBtn = document.getElementById('voucherCancelBtn');
    const redeemVoucherBtn = document.getElementById('redeemVoucherBtn');
    const voucherRedeemedStamp = document.getElementById('voucherRedeemedStamp');
    const voucherRedeemTime = document.getElementById('voucherRedeemTime');

    const VOUCHER_STORAGE_KEY = 'ynu_gull_voucher_redeemed_v1';

    function getTodayDateKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function loadTodayRedemption() {
      try {
        const raw = window.localStorage.getItem(VOUCHER_STORAGE_KEY);
        if (!raw) return null;
        const rec = JSON.parse(raw);
        if (rec && rec.date === getTodayDateKey()) return rec;
      } catch (_) {}
      return null;
    }

    function saveTodayRedemption(record) {
      try {
        window.localStorage.setItem(VOUCHER_STORAGE_KEY, JSON.stringify(record));
      } catch (_) {}
    }

    function clearTodayRedemption() {
      try {
        window.localStorage.removeItem(VOUCHER_STORAGE_KEY);
      } catch (_) {}
    }

    let voucherConfirming = false;
    let voucherRedeemed = false;
    let giftState = 'closed';
    let giftTimers = [];

    function clearGiftTimers() {
      giftTimers.forEach((t) => clearTimeout(t));
      giftTimers = [];
    }

    function setGiftState(next) {
      giftState = next;
      if (!feedGiftStage) return;
      feedGiftStage.classList.remove('state-closed', 'state-untying', 'state-opening', 'state-opened');
      feedGiftStage.classList.add(`state-${next}`);
    }

    function unboxFeedGift() {
      if (giftState !== 'closed') return;
      clearGiftTimers();
      setGiftState('untying');
      sfx.playPaperTear();

      giftTimers.push(
        setTimeout(() => {
          setGiftState('opening');
          sfx.playWaxCrack();
          sfx.playChime();
          sfx.playGullCry({ distance: 'mid', variant: 2, force: true });
          if (feedGiftBox) {
            const rect = feedGiftBox.getBoundingClientRect();
            const stageRect = stageEl.getBoundingClientRect();
            weather.burstCelebration(
              rect.left - stageRect.left + rect.width * 0.35,
              rect.top + rect.height * 0.35,
              32
            );
          }
        }, 300)
      );

      giftTimers.push(
        setTimeout(() => {
          setGiftState('opened');
          showToast('✦ 拆礼成功！向现场蓝马甲志愿者出示凭证即可免费领 1 包鸥粮～');
        }, 620)
      );
    }

    feedGiftBox?.addEventListener('click', unboxFeedGift);
    replayGiftBtn?.addEventListener('click', () => {
      if (voucherRedeemed) return;
      clearGiftTimers();
      setGiftState('closed');
      sfx.playPaperTear();
    });

    function applyRedeemedState(rec) {
      voucherConfirming = false;
      voucherRedeemed = true;
      setGiftState('opened');
      if (voucherHolderName && rec.holder) voucherHolderName.textContent = rec.holder;
      if (voucherSerialCode && rec.serial) voucherSerialCode.textContent = rec.serial;
      if (voucherRedeemTime) voucherRedeemTime.textContent = rec.time || '今日';
      if (voucherFreePill) voucherFreePill.textContent = '今日已领 ✓';
      feedVoucherCard?.classList.add('redeemed');
      voucherRedeemedStamp?.classList.remove('hidden');
      voucherCancelBtn?.classList.add('hidden');
      if (redeemVoucherBtn) {
        redeemVoucherBtn.classList.remove('confirming');
        redeemVoucherBtn.disabled = true;
        redeemVoucherBtn.textContent = '✓ 今日已核销发放';
      }
      if (voucherStaffHint) {
        voucherStaffHint.textContent = `本机已于今日 ${rec.time || ''} 核销领取 1 包鸥粮，感谢文明观鸥！`;
      }
    }

    function resetVoucherUI(nick) {
      clearGiftTimers();
      const savedToday = loadTodayRedemption();
      if (savedToday) {
        applyRedeemedState(savedToday);
        return;
      }
      setGiftState('closed');
      voucherConfirming = false;
      voucherRedeemed = false;
      if (voucherHolderName) voucherHolderName.textContent = nick;
      if (voucherSerialCode) voucherSerialCode.textContent = currentSerial;
      if (voucherFreePill) voucherFreePill.textContent = '免费领取 1 包';
      feedVoucherCard?.classList.remove('redeemed');
      voucherRedeemedStamp?.classList.add('hidden');
      voucherCancelBtn?.classList.add('hidden');
      if (redeemVoucherBtn) {
        redeemVoucherBtn.disabled = false;
        redeemVoucherBtn.classList.remove('confirming');
        redeemVoucherBtn.textContent = '志愿者核销领粮';
      }
      if (voucherStaffHint) {
        voucherStaffHint.textContent = '由现场志愿者操作核销（防误触两步确认）';
      }
    }

    // Discrete 5-tap organizer reset on the top status pill (for volunteer rehearsals only!)
    let pillResetTaps = 0;
    let pillResetTimer = null;
    voucherFreePill?.addEventListener('click', () => {
      if (!voucherRedeemed) return;
      pillResetTaps++;
      clearTimeout(pillResetTimer);
      if (pillResetTaps >= 5) {
        pillResetTaps = 0;
        clearTodayRedemption();
        resetVoucherUI(nickInput.value.trim() || '大观护鸥使者');
        sfx.playTick();
        showToast('✦ 志愿者调试复位：今日核销记录已清除');
        return;
      }
      pillResetTimer = setTimeout(() => {
        pillResetTaps = 0;
      }, 1600);
    });

    redeemVoucherBtn?.addEventListener('click', () => {
      if (voucherRedeemed) return;
      if (!voucherConfirming) {
        voucherConfirming = true;
        redeemVoucherBtn.classList.add('confirming');
        redeemVoucherBtn.textContent = '确认已发放 · 盖章核销';
        voucherCancelBtn?.classList.remove('hidden');
        if (voucherStaffHint) {
          voucherStaffHint.textContent = '请现场志愿者确认已递出 1 包专用鸥粮后再次点击';
        }
        sfx.playTick();
        return;
      }

      // Confirmed by live volunteer staff — persist locally for today to prevent refresh re-claims!
      const nowD = new Date();
      const hhmm = `${String(nowD.getHours()).padStart(2, '0')}:${String(nowD.getMinutes()).padStart(2, '0')}`;
      const record = {
        date: getTodayDateKey(),
        time: hhmm,
        holder: voucherHolderName?.textContent || '大观护鸥使者',
        serial: voucherSerialCode?.textContent || currentSerial
      };
      saveTodayRedemption(record);
      applyRedeemedState(record);

      sfx.playStamp();
      sfx.playChime();
      sfx.playGullCry({ distance: 'near', variant: 0, force: true });
      if (feedVoucherCard) {
        const rect = feedVoucherCard.getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.burstCelebration(
          rect.left - stageRect.left + rect.width * 0.65,
          rect.top + rect.height * 0.4,
          28
        );
      }
      showToast('✦ 核销成功！已发放 1 包海鸥专用鸥粮，祝观鸥愉快～');
    });

    voucherCancelBtn?.addEventListener('click', () => {
      voucherConfirming = false;
      voucherCancelBtn.classList.add('hidden');
      redeemVoucherBtn?.classList.remove('confirming');
      if (redeemVoucherBtn) redeemVoucherBtn.textContent = '志愿者核销领粮';
      if (voucherStaffHint) {
        voucherStaffHint.textContent = '由现场志愿者操作核销（防误触两步确认）';
      }
      sfx.playTick();
    });

    function issueCertificate() {
      const nick = nickInput.value.trim() || '大观护鸥使者';
      // 3D Wax Seal physical press beat before unveiling foil certificate
      generateBtn.classList.add('pressing');
      sfx.playStamp();

      const artReady = ensureCertArtworkLoaded();
      const pressBeat = new Promise((res) => setTimeout(res, 170));

      Promise.all([artReady, pressBeat]).then(() => {
        generateBtn.classList.remove('pressing');
        latestDataUrl = buildCertificatePoster(nick, { usePhoto: true });
        certPreviewImg.src = latestDataUrl;
        modalPosterImg.src = latestDataUrl;
        downloadPosterLink.href = latestDataUrl;
        resetVoucherUI(nick);

        certFormView.classList.add('hidden');
        certResultView.classList.remove('hidden');
        startHoloLoop();

        sfx.playChime();

        const rect = certResultView.getBoundingClientRect();
        const stageRect = stageEl.getBoundingClientRect();
        weather.burstCelebration(
          rect.left - stageRect.left + rect.width * 0.5,
          Math.max(160, Math.min(window.innerHeight * 0.5, rect.top + 180)),
          42
        );
        showToast(
          voucherRedeemed
            ? '✦ 证书已签发 · 本设备今日鸥粮凭证已完成核销'
            : '✦ 证书已签发 · 出示下方凭证可向志愿者免费领 1 包鸥粮！'
        );
      });
    }

    generateBtn.addEventListener('click', issueCertificate);
    nickInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') issueCertificate();
    });

    // pokemon-cards-css Inspired 2nd-Order Spring Physics + Multi-Layer Sparkle Foil (On-demand loop!)
    const spring = {
      rx: 0, ry: 0, px: 50, py: 50, op: 0.28, spOp: 0.16,
      vrx: 0, vry: 0,
      trx: 0, try: 0, tpx: 50, tpy: 50, top: 0.28, tspOp: 0.16
    };
    let holoLoopRunning = false;

    function stepHoloSpring() {
      if (certResultView.classList.contains('hidden')) {
        holoLoopRunning = false;
        return;
      }
      const k = 0.13;
      const d = 0.76;
      spring.vrx = (spring.vrx + (spring.trx - spring.rx) * k) * d;
      spring.vry = (spring.vry + (spring.try - spring.ry) * k) * d;
      spring.rx += spring.vrx;
      spring.ry += spring.vry;
      spring.px += (spring.tpx - spring.px) * 0.18;
      spring.py += (spring.tpy - spring.py) * 0.18;
      spring.op += (spring.top - spring.op) * 0.16;
      spring.spOp += (spring.tspOp - spring.spOp) * 0.16;

      holoCard.style.setProperty('--rx', `${spring.rx.toFixed(2)}deg`);
      holoCard.style.setProperty('--ry', `${spring.ry.toFixed(2)}deg`);
      holoCard.style.setProperty('--px', `${spring.px.toFixed(1)}%`);
      holoCard.style.setProperty('--py', `${spring.py.toFixed(1)}%`);
      // Opposite parallax drift on sparkle layer for true 3D foil depth!
      holoCard.style.setProperty('--sx', `${(100 - spring.px).toFixed(1)}%`);
      holoCard.style.setProperty('--sy', `${(100 - spring.py).toFixed(1)}%`);
      holoCard.style.setProperty('--foil-op', spring.op.toFixed(3));
      holoCard.style.setProperty('--sparkle-op', spring.spOp.toFixed(3));
      requestAnimationFrame(stepHoloSpring);
    }

    function startHoloLoop() {
      if (holoLoopRunning) return;
      holoLoopRunning = true;
      requestAnimationFrame(stepHoloSpring);
    }

    function setHoloAngles(nx, ny) {
      spring.trx = clamp(-ny * 17, -16, 16);
      spring.try = clamp(nx * 19, -18, 18);
      spring.tpx = clamp(50 + nx * 44, 6, 94);
      spring.tpy = clamp(50 + ny * 44, 6, 94);
      spring.top = 0.52;
      spring.tspOp = 0.72;
    }

    function resetHoloAngles() {
      spring.trx = 0;
      spring.try = 0;
      spring.tpx = 50;
      spring.tpy = 50;
      spring.top = 0.26;
      spring.tspOp = 0.16;
    }

    holoCard.addEventListener('pointermove', (e) => {
      const rect = holoCard.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setHoloAngles(nx, ny);
    });
    holoCard.addEventListener('pointerleave', resetHoloAngles);
    holoCard.addEventListener('pointerup', resetHoloAngles);

    // Optional Mobile Gyroscope Foil Tilt
    if (typeof window.DeviceOrientationEvent !== 'undefined') {
      if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        enableGyroBtn.classList.remove('hidden');
        enableGyroBtn.addEventListener('click', () => {
          window.DeviceOrientationEvent.requestPermission()
            .then((res) => {
              if (res === 'granted') {
                bindGyro();
                enableGyroBtn.classList.add('hidden');
                showToast('✦ 陀螺仪烫金流光已开启，晃动手机试试！');
              }
            })
            .catch(() => {});
        });
      } else {
        bindGyro();
      }
    }

    function bindGyro() {
      window.addEventListener('deviceorientation', (e) => {
        if (certResultView.classList.contains('hidden')) return;
        if (e.gamma == null || e.beta == null) return;
        const nx = clamp(e.gamma / 28, -1, 1);
        const ny = clamp((e.beta - 45) / 30, -1, 1);
        setHoloAngles(nx, ny);
      });
    }

    // Poster Long-Press Save Modal
    function openPosterModal() {
      posterModal.classList.remove('hidden');
      sfx.playPaperTear(0.14);
    }
    function closePosterModal() {
      posterModal.classList.add('hidden');
      sfx.playTick();
    }

    openSaveModalBtn.addEventListener('click', openPosterModal);
    closePosterModalBtn.addEventListener('click', closePosterModal);
    posterModalBackdrop.addEventListener('click', closePosterModal);

    editNickBtn.addEventListener('click', () => {
      certResultView.classList.add('hidden');
      certFormView.classList.remove('hidden');
      nickInput.focus();
      sfx.playTick();
    });

    retryQuizBtn.addEventListener('click', () => {
      qIdx = 0;
      score = 0;
      answers = [];
      currentSerial = '';
      certResultView.classList.add('hidden');
      certFormView.classList.add('hidden');
      quizView.classList.remove('hidden');
      renderQuestion();
      sfx.playTick();
    });

    renderQuestion();
  }

  /* ------------------------------------------------------------------------
     12. Navigation Controls: Bookmark Drawer, Sound Toggle, Rail Jump, Seal
     ------------------------------------------------------------------------ */
  function initControls() {
    const soundBtn = document.getElementById('hudSoundBtn');
    const heroMusicBtn = document.getElementById('heroMusicBtn');
    const heroMusicLabel = document.getElementById('heroMusicLabel');

    function syncAudioButtons({ enabled, musicPlaying }) {
      soundBtn?.classList.toggle('muted', !enabled);
      heroMusicBtn?.classList.toggle('muted', !enabled);
      heroMusicBtn?.classList.toggle('playing', enabled && musicPlaying);
      if (heroMusicLabel) {
        heroMusicLabel.textContent = !enabled ? '已静音' : musicPlaying ? '配乐中' : '暖冬配乐';
      }
    }

    sfx.onStateChange(syncAudioButtons);

    function handleAudioToggle() {
      const on = sfx.toggle();
      userMutedManually = !on;
      showToast(on ? '♪ 滇池暖冬原声吉他 · 海鸥鸣叫 & 实录拟音已开启' : '已切换为静音模式');
    }

    soundBtn?.addEventListener('click', handleAudioToggle);
    heroMusicBtn?.addEventListener('click', handleAudioToggle);

    // Gracefully start live-recorded acoustic soundtrack on the user's first valid gesture (iOS WeChat & Desktop safe)
    function bootMusicOnFirstGesture(e) {
      if (userMutedManually || !sfx.enabled) return;
      if (e.target && e.target.closest && e.target.closest('#hudSoundBtn, #heroMusicBtn')) {
        return;
      }
      if (sfx.bgmEl && !sfx.bgmEl.paused) {
        window.removeEventListener('pointerdown', bootMusicOnFirstGesture);
        window.removeEventListener('click', bootMusicOnFirstGesture);
        window.removeEventListener('keydown', bootMusicOnFirstGesture);
        return;
      }
      sfx.startMusic();
    }
    window.addEventListener('pointerdown', bootMusicOnFirstGesture, { passive: true });
    window.addEventListener('click', bootMusicOnFirstGesture, { passive: true });
    window.addEventListener('keydown', bootMusicOnFirstGesture, { passive: true });

    // Handmade Paper Bookmark Drawer Toggle
    function setDrawerOpen(open) {
      if (!bookmarkDrawer || !hudBookmarkBtn) return;
      bookmarkDrawer.classList.toggle('open', open);
      bookmarkDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      hudBookmarkBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    hudBookmarkBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !bookmarkDrawer.classList.contains('open');
      setDrawerOpen(willOpen);
      sfx.playPaperTear(0.14);
    });

    bookmarkItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.jump);
        setDrawerOpen(false);
        if (target) {
          sfx.playTick();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (
        bookmarkDrawer?.classList.contains('open') &&
        !bookmarkDrawer.contains(e.target) &&
        !hudBookmarkBtn.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });

    railNodes.forEach((node) => {
      node.addEventListener('click', () => {
        const target = document.getElementById(node.dataset.target);
        if (target) {
          sfx.playTick();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Interactive Wooden-Handle Rubber Stamp Passport Desk (Drag-to-Stamp + Press-and-Hold + 3 Heritage Inks!)
    const deskCard = document.getElementById('stampDeskCard');
    const deskBody = document.getElementById('stampDeskBody');
    const paperArea = document.getElementById('stampPaperArea');
    const imprintsLayer = document.getElementById('stampImprintsLayer');
    const pressRingFill = document.getElementById('pressRingFill');
    const woodenStamp = document.getElementById('woodenStamp');
    const stampRubberRim = document.getElementById('stampRubberRim');
    const inkPadTin = document.getElementById('inkPadTin');
    const inkPadVelvet = document.getElementById('inkPadVelvet');
    const inkPadLabel = document.getElementById('inkPadLabel');
    const dockDragHint = document.getElementById('dockDragHint');
    const stampClearBtn = document.getElementById('stampClearBtn');
    const arrivalLbl = document.getElementById('stampArrivalLabel');
    const stampCountPill = document.getElementById('stampCountPill');
    const inkDots = document.querySelectorAll('.ink-dot');

    if (deskBody && paperArea && woodenStamp && imprintsLayer) {
      let activeInk = '#C83A22';
      let activeInkName = '朱砂红';
      let stampCount = 0;
      let stampSeq = 0;
      let isAnimatingStamp = false;

      const today = new Date();
      const stampDateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;

      const sealTemplates = [
        {
          id: 'daguan',
          name: '大观赴约纪念章',
          topArc: '云南大学软件学院人工智能学院青协',
          centerTitle: '大观赴约',
          subLine: stampDateStr,
          emblem: `<path d="M36 47 Q44 37 52 46 Q60 37 68 47" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M40 53 L52 49 L64 53" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`
        },
        {
          id: 'migration',
          name: '万里归巢航程章',
          topArc: '西伯利亚 · 万里赴滇',
          centerTitle: '3,420 KM',
          subLine: '大观公园见证',
          emblem: `<path d="M52 34 L54.6 41.5 L62 44 L54.6 46.5 L52 54 L49.4 46.5 L42 44 L49.4 41.5 Z" fill="currentColor" opacity="0.85"/>`
        },
        {
          id: 'guardian',
          name: '春城文明护鸥章',
          topArc: '2026 冬日护鸥守望者',
          centerTitle: '文明护鸥',
          subLine: 'YNU · SE · 25°N',
          emblem: `<circle cx="52" cy="44" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="52" cy="37" r="3" fill="currentColor" opacity="0.72"/><circle cx="58.5" cy="41.8" r="3" fill="currentColor" opacity="0.72"/><circle cx="56" cy="49" r="3" fill="currentColor" opacity="0.72"/><circle cx="48" cy="49" r="3" fill="currentColor" opacity="0.72"/><circle cx="45.5" cy="41.8" r="3" fill="currentColor" opacity="0.72"/>`
        }
      ];

      function buildSealSvg(tpl, uid, color) {
        const arcId = `sealArc_${uid}`;
        const isLongArc = tpl.topArc.length > 11;
        return `
          <svg viewBox="0 0 104 104" width="104" height="104" style="color:${color};">
            <defs>
              <path id="${arcId}" d="M 18,52 A 34,34 0 1,1 86,52" />
            </defs>
            <circle cx="52" cy="52" r="47" fill="none" stroke="currentColor" stroke-width="2.8" stroke-dasharray="18 1.6 32 1.2 26 1.5" />
            <circle cx="52" cy="52" r="42" fill="none" stroke="currentColor" stroke-width="1" opacity="0.72" />
            <text fill="currentColor" font-family="Songti SC, STSong, SimSun, serif" font-size="${isLongArc ? '6.1' : '8.2'}" font-weight="800" letter-spacing="${isLongArc ? '0.45' : '1.4'}">
              <textPath href="#${arcId}" startOffset="50%" text-anchor="middle">${tpl.topArc}</textPath>
            </text>
            ${tpl.emblem}
            <line x1="25" y1="58" x2="79" y2="58" stroke="currentColor" stroke-width="0.9" opacity="0.58" />
            <text x="52" y="71.5" text-anchor="middle" fill="currentColor" font-family="Songti SC, STSong, SimSun, serif" font-size="13.2" font-weight="900" letter-spacing="1">${tpl.centerTitle}</text>
            <line x1="30" y1="76.5" x2="74" y2="76.5" stroke="currentColor" stroke-width="0.8" opacity="0.52" />
            <text x="52" y="86.5" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="800" letter-spacing="0.6">${tpl.subLine}</text>
          </svg>
        `;
      }

      function setInkColor(hex, name) {
        activeInk = hex;
        activeInkName = name;
        inkPadVelvet?.style.setProperty('--active-ink', hex);
        if (stampRubberRim) stampRubberRim.setAttribute('fill', hex);
        if (pressRingFill) pressRingFill.style.stroke = hex;
        if (inkPadLabel) inkPadLabel.textContent = `${name}印泥`;
        inkDots.forEach((d) => d.classList.toggle('active', d.dataset.ink === hex));
        // Cute dip animation onto ink pad
        woodenStamp.classList.remove('dipping');
        void woodenStamp.offsetWidth;
        woodenStamp.classList.add('dipping');
        sfx.playTick();
      }

      inkDots.forEach((dot) => {
        dot.addEventListener('click', () => {
          setInkColor(dot.dataset.ink || '#C83A22', dot.dataset.inkName || '朱砂红');
          showToast(`✦ 已蘸取「${activeInkName}」印泥`);
        });
      });

      inkPadTin?.addEventListener('click', () => {
        woodenStamp.classList.remove('dipping');
        void woodenStamp.offsetWidth;
        woodenStamp.classList.add('dipping');
        sfx.playTick();
        showToast(`✦ 木章已蘸满新鲜${activeInkName}印泥，拖去左侧盖章吧`);
      });

      function getDockCenterInDesk() {
        const bodyRect = deskBody.getBoundingClientRect();
        // Resting position of .wooden-stamp is right: 12px, bottom: 22px, w: 76, h: 86
        return {
          x: bodyRect.width - 12 - 38,
          y: bodyRect.height - 22 - 14
        };
      }

      function performStampImpact(relX, relY, inkRichness = 0.9) {
        if (isAnimatingStamp) return;
        isAnimatingStamp = true;

        const bodyRect = deskBody.getBoundingClientRect();
        const paperRect = paperArea.getBoundingClientRect();
        const padX = clamp(relX, 46, Math.max(46, paperRect.width - 46));
        const padY = clamp(relY, 46, Math.max(46, paperRect.height - 46));

        const targetInDeskX = (paperRect.left - bodyRect.left) + padX;
        const targetInDeskY = (paperRect.top - bodyRect.top) + padY;
        const dock = getDockCenterInDesk();
        const dx = targetInDeskX - dock.x;
        const dy = targetInDeskY - dock.y;

        // Slam physical wooden stamp straight down onto exact ink transfer point
        woodenStamp.classList.remove('dragging');
        woodenStamp.classList.add('slamming');
        woodenStamp.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy + 5).toFixed(1)}px, 0) scale(0.86) rotate(0deg)`;

        setTimeout(() => {
          // Physical thud + transfer permanent SVG ink seal right onto cotton paper!
          paperArea.classList.remove('paper-thud');
          void paperArea.offsetWidth;
          paperArea.classList.add('paper-thud');
          paperArea.classList.add('has-stamps');
          dockDragHint?.classList.add('hidden-hint');
          stampClearBtn?.classList.remove('hidden');

          const tpl = sealTemplates[stampSeq % sealTemplates.length];
          stampSeq++;
          stampCount = Math.min(6, stampCount + 1);

          // Cap total rendered marks at 6 so page stays clean & crisp
          if (imprintsLayer.children.length >= 6) {
            imprintsLayer.removeChild(imprintsLayer.firstElementChild);
          }

          const rotDeg = (-11 + Math.random() * 20).toFixed(1);
          const mark = document.createElement('div');
          mark.className = 'ink-imprint';
          mark.style.left = `${padX.toFixed(1)}px`;
          mark.style.top = `${padY.toFixed(1)}px`;
          mark.style.setProperty('--imp-rot', `rotate(${rotDeg}deg)`);
          mark.style.setProperty('--imp-op', inkRichness.toFixed(2));
          mark.innerHTML = buildSealSvg(tpl, `${Date.now()}_${stampSeq}`, activeInk);
          imprintsLayer.appendChild(mark);

          sfx.playStamp();
          sfx.playChime();

          const sRect = stageEl.getBoundingClientRect();
          weather.burstCelebration(
            paperRect.left - sRect.left + padX,
            paperRect.top + padY,
            26
          );

          const collected = Math.min(3, stampCount);
          if (stampCountPill) {
            stampCountPill.textContent = collected >= 3 ? '3 / 3 枚 · 集齐' : `${collected} / 3 枚`;
          }
          if (arrivalLbl) {
            arrivalLbl.textContent =
              stampCount >= 3
                ? `✓ 已集齐全部 3 枚大观公园纪念章！可换色继续盖印`
                : `✓ 已盖下「${tpl.name}」· 再盖 1 次解锁下一枚印章`;
          }
          showToast(`✦ 已盖下「${tpl.name}」(${activeInkName})`);

          // Lift wooden stamp smoothly back to its velvet ink pad dock
          setTimeout(() => {
            woodenStamp.classList.remove('slamming');
            woodenStamp.style.transform = '';
            isAnimatingStamp = false;
          }, 210);
        }, 125);
      }

      // Interaction Mode A: Drag Physical 3D Wooden Stamp Anywhere onto Paper!
      let stampDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragMoved = false;

      woodenStamp.addEventListener('pointerdown', (e) => {
        if (isAnimatingStamp) return;
        e.preventDefault();
        stampDragging = true;
        dragMoved = false;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        woodenStamp.classList.add('dragging');
        woodenStamp.setPointerCapture(e.pointerId);
        woodenStamp.style.transform = 'translate3d(0px, -10px, 0) scale(1.1) rotate(-5deg)';
        sfx.playTick();
      });

      woodenStamp.addEventListener('pointermove', (e) => {
        if (!stampDragging) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.hypot(dx, dy) > 6) dragMoved = true;
        const tilt = clamp(dx * 0.04, -12, 12);
        woodenStamp.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 10).toFixed(1)}px, 0) scale(1.1) rotate(${tilt.toFixed(1)}deg)`;

        const sRect = woodenStamp.getBoundingClientRect();
        const pRect = paperArea.getBoundingClientRect();
        const baseX = sRect.left + sRect.width / 2;
        const baseY = sRect.bottom - 14;
        const overPaper =
          baseX >= pRect.left - 12 &&
          baseX <= pRect.right + 12 &&
          baseY >= pRect.top - 12 &&
          baseY <= pRect.bottom + 12;
        paperArea.classList.toggle('drop-hover', overPaper);
      });

      const endStampDrag = () => {
        if (!stampDragging) return;
        stampDragging = false;
        paperArea.classList.remove('drop-hover');

        const sRect = woodenStamp.getBoundingClientRect();
        const pRect = paperArea.getBoundingClientRect();
        const baseX = sRect.left + sRect.width / 2;
        const baseY = sRect.bottom - 14;
        const overPaper =
          baseX >= pRect.left - 12 &&
          baseX <= pRect.right + 12 &&
          baseY >= pRect.top - 12 &&
          baseY <= pRect.bottom + 12;

        if (!dragMoved) {
          // Clicking the stamp handle itself flies it cleanly to the center of the passport paper!
          const offsetIdx = stampSeq % 3;
          const presetX = [pRect.width * 0.5, pRect.width * 0.28, pRect.width * 0.72][offsetIdx];
          const presetY = [pRect.height * 0.5, pRect.height * 0.44, pRect.height * 0.56][offsetIdx];
          performStampImpact(presetX, presetY, 0.92);
        } else if (overPaper) {
          performStampImpact(baseX - pRect.left, baseY - pRect.top, 0.94);
        } else {
          woodenStamp.classList.remove('dragging');
          woodenStamp.style.transform = '';
        }
      };

      woodenStamp.addEventListener('pointerup', endStampDrag);
      woodenStamp.addEventListener('pointercancel', endStampDrag);

      // Interaction Mode B: Press-and-Hold (or Quick Tap) Directly on Cotton Passport Sheet!
      let holdingPaper = false;
      let holdStart = 0;
      let holdRelX = 0;
      let holdRelY = 0;
      let holdRaf = 0;
      const ringLen = 276.5;

      function tickHoldPressure(now) {
        if (!holdingPaper) return;
        const ratio = clamp((now - holdStart) / 480);
        if (pressRingFill) {
          pressRingFill.style.strokeDashoffset = `${(ringLen * (1 - ratio)).toFixed(1)}`;
        }
        if (ratio >= 1) {
          holdingPaper = false;
          if (pressRingFill) pressRingFill.style.strokeDashoffset = `${ringLen}`;
          performStampImpact(holdRelX, holdRelY, 0.97);
          return;
        }
        holdRaf = requestAnimationFrame(tickHoldPressure);
      }

      paperArea.addEventListener('pointerdown', (e) => {
        if (isAnimatingStamp) return;
        const pRect = paperArea.getBoundingClientRect();
        const bodyRect = deskBody.getBoundingClientRect();
        holdRelX = clamp(e.clientX - pRect.left, 46, Math.max(46, pRect.width - 46));
        holdRelY = clamp(e.clientY - pRect.top, 46, Math.max(46, pRect.height - 46));
        holdingPaper = true;
        holdStart = performance.now();
        paperArea.classList.add('drop-hover');
        paperArea.setPointerCapture(e.pointerId);

        // Hover wooden stamp smoothly right over user's press position while charging ink pressure!
        const dock = getDockCenterInDesk();
        const dx = (pRect.left - bodyRect.left) + holdRelX - dock.x;
        const dy = (pRect.top - bodyRect.top) + holdRelY - dock.y;
        woodenStamp.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 8).toFixed(1)}px, 0) scale(1.02) rotate(-2deg)`;
        sfx.playTick();
        holdRaf = requestAnimationFrame(tickHoldPressure);
      });

      const endPaperHold = () => {
        if (!holdingPaper) return;
        holdingPaper = false;
        cancelAnimationFrame(holdRaf);
        paperArea.classList.remove('drop-hover');
        const elapsed = performance.now() - holdStart;
        const richness = lerp(0.82, 0.96, clamp(elapsed / 480));
        if (pressRingFill) pressRingFill.style.strokeDashoffset = `${ringLen}`;
        performStampImpact(holdRelX, holdRelY, richness);
      };

      paperArea.addEventListener('pointerup', endPaperHold);
      paperArea.addEventListener('pointercancel', endPaperHold);
      paperArea.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const pRect = paperArea.getBoundingClientRect();
          performStampImpact(pRect.width * 0.5, pRect.height * 0.5, 0.92);
        }
      });

      // Reset passport sheet
      stampClearBtn?.addEventListener('click', () => {
        imprintsLayer.innerHTML = '';
        stampCount = 0;
        stampSeq = 0;
        paperArea.classList.remove('has-stamps');
        dockDragHint?.classList.remove('hidden-hint');
        stampClearBtn.classList.add('hidden');
        if (stampCountPill) stampCountPill.textContent = '0 / 3 枚';
        if (arrivalLbl) arrivalLbl.textContent = '可拖拽木章落印，或长按左侧纸面蓄力盖章（含 3 枚纪念章）';
        sfx.playPaperTear(0.16);
        showToast('✦ 已换上一页全新空白大观护鸥盖章纸');
      });
    }
  }

  /* ------------------------------------------------------------------------
     12. GitHub Open-Source Inspired Micro-Engines:
         A. Rough.js-style Hand-Sketched Double-Stroke Ruler
         B. Peel.js / sticker-forge Corner-Peel Secret Sticker
         C. Lenis-style Desktop Mouse-Wheel Inertial Smooth Scrolling
     ------------------------------------------------------------------------ */
  let lastRoughStep = -1;
  function renderRoughRuler(wp) {
    if (!roughRulerSvg) return;
    const step = Math.round(wp * 40);
    if (step === lastRoughStep) return;
    lastRoughStep = step;

    const span = 54 + wp * 276; // 54..330 inside 340 viewBox
    const x1 = 170 - span / 2;
    const x2 = 170 + span / 2;
    const mid = 170;

    // Deterministic hand-drawn organic double nib strokes (Rough.js algorithm)
    const d1 = `M ${x1.toFixed(1)} 14.3 Q ${(mid - span * 0.2).toFixed(1)} 12.6, ${mid} 14.1 T ${x2.toFixed(1)} 13.7`;
    const d2 = `M ${(x1 + 1.2).toFixed(1)} 15.1 Q ${(mid + span * 0.15).toFixed(1)} 16.2, ${x2.toFixed(1)} 14.8`;

    // Hand-sketched vermilion end brackets + subtle middle graduation ticks
    let ticks = '';
    const tickCount = Math.max(2, Math.floor(span / 46));
    for (let i = 1; i < tickCount; i++) {
      const tx = x1 + (span * i) / tickCount;
      ticks += `<path d="M ${tx.toFixed(1)} 10.5 L ${(tx + 0.6).toFixed(1)} 17.6" stroke="#7C7060" stroke-width="1" stroke-linecap="round" opacity="0.55" />`;
    }

    roughRulerSvg.innerHTML = `
      <path d="${d1}" fill="none" stroke="#1F272E" stroke-width="1.65" stroke-linecap="round" />
      <path d="${d2}" fill="none" stroke="#1F272E" stroke-width="0.9" stroke-linecap="round" opacity="0.58" />
      ${ticks}
      <path d="M ${x1.toFixed(1)} 5.5 L ${(x1 - 0.8).toFixed(1)} 22.8 M ${(x1 + 1.2).toFixed(1)} 6.2 L ${(x1 + 0.5).toFixed(1)} 22.1" stroke="#D94B2B" stroke-width="1.6" stroke-linecap="round" />
      <path d="M ${x2.toFixed(1)} 5.8 L ${(x2 + 0.7).toFixed(1)} 22.5 M ${(x2 - 1.1).toFixed(1)} 6.4 L ${(x2 - 0.5).toFixed(1)} 21.8" stroke="#D94B2B" stroke-width="1.6" stroke-linecap="round" />
    `;
  }

  function initPeelSticker() {
    const stage = document.getElementById('peelCardStage');
    const topLayer = document.getElementById('peelTopLayer');
    const foldSvg = document.getElementById('peelFoldSvg');
    const foldPoly = document.getElementById('peelFoldPoly');
    const creaseLine = document.getElementById('peelCreaseLine');
    if (!stage || !topLayer || !foldPoly) return;

    const tagEl = document.getElementById('riddleTagText');
    const verseEl = document.getElementById('riddleVerseText');
    const ansTitleEl = document.getElementById('riddleAnswerTitle');
    const ansNoteEl = document.getElementById('riddleAnswerNote');
    const nextRiddleBtn = document.getElementById('nextRiddleBtn');
    const resetBtn = document.getElementById('peelResetBtn');

    const riddles = [
      {
        tag: '护鸥小谜语 · 01 / 03',
        verse: '白羽毛、小红嘴，冬天爱来昆明大观楼找你玩。（打一种小鸟）',
        answer: '红嘴鸥！',
        note: '每年 <strong class="ink-mark amber">11 月到次年 3 月</strong>，成群红嘴鸥都会从<strong class="ink-mark blue">西伯利亚</strong>飞来昆明过冬，在大观公园和春城做朋友。'
      },
      {
        tag: '护鸥小谜语 · 02 / 03',
        verse: '在大观公园喂小鸥时，哪种食物最合它胃口又最健康？',
        answer: '专用鸥粮（或无盐馒头碎）',
        note: '<strong class="ink-mark">火腿肠、薯片和辣条</strong>又咸又油，会让小鸥肠胃不舒服，喂<strong class="ink-mark teal">专用鸥粮</strong>才最贴心哦！'
      },
      {
        tag: '护鸥小谜语 · 03 / 03',
        verse: '冬风一吹，红嘴鸥常在栏杆上“金鸡独立”藏起一只脚，它在干嘛？',
        answer: '把小脚丫藏进羽毛里取暖！',
        note: '小鸥的红脚丫没有厚羽毛盖着，轮流缩进肚皮里暖脚，就能<strong class="ink-mark blue">少散掉一半热量</strong>啦~'
      }
    ];

    const REST_PEEL = 36;
    let riddleIdx = 0;
    let dragging = false;
    let peeled = false;
    let startX = 0;
    let startY = 0;
    let startPeelD = REST_PEEL;
    let currentD = REST_PEEL;
    let animRaf = 0;
    let lastRustleStep = 0;

    function getDims() {
      const r = stage.getBoundingClientRect();
      return {
        W: Math.max(240, r.width || 380),
        H: Math.max(120, r.height || 140)
      };
    }

    function renderRiddle() {
      const r = riddles[riddleIdx];
      if (tagEl) tagEl.textContent = r.tag;
      if (verseEl) verseEl.innerHTML = r.verse;
      if (ansTitleEl) ansTitleEl.textContent = r.answer;
      if (ansNoteEl) ansNoteEl.innerHTML = r.note;
    }

    // Exact 45-degree corner-to-corner paper fold geometry across 0% -> 100% (d in [0 .. W+H])
    function applyPeelGeometry(dVal) {
      const { W, H } = getDims();
      const total = W + H;
      const d = clamp(dVal, 0, total);
      currentD = d;

      if (foldSvg) foldSvg.setAttribute('viewBox', `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`);

      if (d <= 0.5) {
        topLayer.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
        foldPoly.setAttribute('points', '');
        creaseLine?.setAttribute('x1', '0');
        creaseLine?.setAttribute('y1', '0');
        creaseLine?.setAttribute('x2', '0');
        creaseLine?.setAttribute('y2', '0');
        return;
      }

      if (d >= total - 0.5) {
        topLayer.style.clipPath = 'polygon(0 100%, 0 100%, 0 100%)';
        foldPoly.setAttribute('points', '');
        creaseLine?.setAttribute('x1', '0');
        creaseLine?.setAttribute('y1', '0');
        creaseLine?.setAttribute('x2', '0');
        creaseLine?.setAttribute('y2', '0');
        return;
      }

      let clipPoly = '';
      let flapPts = '';
      let p1x = 0, p1y = 0, p2x = 0, p2y = 0;

      if (d <= H) {
        // Phase A: Top-right triangle corner folding cleanly
        p1x = W - d;
        p1y = 0;
        p2x = W;
        p2y = d;
        clipPoly = `polygon(0px 0px, ${p1x.toFixed(1)}px 0px, ${W.toFixed(1)}px ${p2y.toFixed(1)}px, ${W.toFixed(1)}px ${H.toFixed(1)}px, 0px ${H.toFixed(1)}px)`;
        // Reflected top-right corner sits exactly at (W - d, d)
        flapPts = `${p1x.toFixed(1)},0 ${p1x.toFixed(1)},${p2y.toFixed(1)} ${W.toFixed(1)},${p2y.toFixed(1)}`;
      } else if (d <= W) {
        // Phase B: Sweeping across the full middle body from right edge to left edge!
        p1x = W - d;
        p1y = 0;
        p2x = W - d + H;
        p2y = H;
        clipPoly = `polygon(0px 0px, ${p1x.toFixed(1)}px 0px, ${p2x.toFixed(1)}px ${H.toFixed(1)}px, 0px ${H.toFixed(1)}px)`;
        // Hanging folded paper ribbon with natural paper-curl depth cap
        const hang = Math.min(d, H + 52);
        flapPts = `${p1x.toFixed(1)},0 ${p1x.toFixed(1)},${hang.toFixed(1)} ${p2x.toFixed(1)},${hang.toFixed(1)} ${p2x.toFixed(1)},${H.toFixed(1)}`;
      } else {
        // Phase C: Final bottom-left corner peeling all the way off!
        p1x = 0;
        p1y = d - W;
        p2x = W - d + H;
        p2y = H;
        clipPoly = `polygon(0px ${p1y.toFixed(1)}px, ${p2x.toFixed(1)}px ${H.toFixed(1)}px, 0px ${H.toFixed(1)}px)`;
        const remainRatio = clamp((total - d) / H, 0, 1);
        const hang = H + 52 * remainRatio;
        const leftX = Math.max(-44, W - d);
        flapPts = `0,${p1y.toFixed(1)} ${leftX.toFixed(1)},${hang.toFixed(1)} ${p2x.toFixed(1)},${hang.toFixed(1)} ${p2x.toFixed(1)},${H.toFixed(1)}`;
      }

      topLayer.style.clipPath = clipPoly;
      foldPoly.setAttribute('points', flapPts);
      if (creaseLine) {
        creaseLine.setAttribute('x1', p1x.toFixed(1));
        creaseLine.setAttribute('y1', p1y.toFixed(1));
        creaseLine.setAttribute('x2', p2x.toFixed(1));
        creaseLine.setAttribute('y2', p2y.toFixed(1));
      }
    }

    function animatePeelTo(targetD, durationMs, onDone) {
      cancelAnimationFrame(animRaf);
      const fromD = currentD;
      const t0 = performance.now();
      function step(now) {
        const u = clamp((now - t0) / durationMs);
        // Smooth ease-out cubic
        const eased = 1 - Math.pow(1 - u, 3);
        applyPeelGeometry(lerp(fromD, targetD, eased));
        if (u < 1) {
          animRaf = requestAnimationFrame(step);
        } else if (onDone) {
          onDone();
        }
      }
      animRaf = requestAnimationFrame(step);
    }

    function finishFullPeel() {
      if (peeled) return;
      peeled = true;
      const { W, H } = getDims();
      sfx.playPaperTear(0.32);
      animatePeelTo(W + H, 220, () => {
        stage.classList.add('peeled');
        sfx.playChime();
        const rect = stage.getBoundingClientRect();
        const sRect = stageEl.getBoundingClientRect();
        weather.burstCelebration(
          rect.left - sRect.left + rect.width * 0.45,
          rect.top + rect.height * 0.45,
          24
        );
        showToast(`✦ 完整撕开！谜底是：${riddles[riddleIdx].answer}`);
      });
    }

    function stickBack() {
      cancelAnimationFrame(animRaf);
      peeled = false;
      stage.classList.remove('peeled');
      const { W, H } = getDims();
      applyPeelGeometry(W + H);
      animatePeelTo(REST_PEEL, 420);
      sfx.playTick();
    }

    nextRiddleBtn?.addEventListener('pointerdown', (e) => e.stopPropagation());
    nextRiddleBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      riddleIdx = (riddleIdx + 1) % riddles.length;
      renderRiddle();
      stickBack();
      showToast(`✦ 已换第 ${riddleIdx + 1} 题，按住右上角完整撕掉看谜底`);
    });

    resetBtn?.addEventListener('pointerdown', (e) => e.stopPropagation());
    resetBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      stickBack();
    });

    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || peeled) return;
      cancelAnimationFrame(animRaf);
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startPeelD = currentD;
      lastRustleStep = Math.floor(currentD / 90);
      stage.classList.add('dragging');
      stage.setPointerCapture(e.pointerId);
      sfx.playTick();
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging || peeled) return;
      const { W, H } = getDims();
      const total = W + H;
      const dx = startX - e.clientX; // pulling left advances crease ~1:1 with finger!
      const dy = Math.max(0, e.clientY - startY);
      const nextD = clamp(startPeelD + dx * 0.96 + dy * 0.52, 24, total);
      applyPeelGeometry(nextD);

      // Gentle tactile paper-rustle tick as user tears across the sheet
      const step = Math.floor(nextD / 95);
      if (step > lastRustleStep) {
        lastRustleStep = step;
        sfx.playPaperTear(0.11);
      }

      // Only finish automatically once truly ~94% torn clean off!
      if (nextD >= total * 0.94) {
        dragging = false;
        stage.classList.remove('dragging');
        finishFullPeel();
      }
    });

    const endPeel = () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('dragging');
      const { W, H } = getDims();
      const total = W + H;
      // Require peeling almost the entire card (~78%+ of W+H) before completing!
      if (currentD >= total * 0.78) {
        finishFullPeel();
      } else {
        // Spring cleanly back to rest curl if user only tapped or stopped halfway
        const wasPartial = currentD > REST_PEEL + 16;
        animatePeelTo(REST_PEEL, 340);
        showToast(
          wasPartial
            ? '✦ 再多往左下撕一点，整张撕完才揭晓谜底哦～'
            : '✦ 按住右上角向左下方一直拉完，亲手整张撕掉！'
        );
      }
    };

    stage.addEventListener('pointerup', endPeel);
    stage.addEventListener('pointercancel', endPeel);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        peeled ? stickBack() : finishFullPeel();
      }
    });

    window.addEventListener('resize', () => {
      if (!peeled) applyPeelGeometry(currentD);
    });

    renderRiddle();
    requestAnimationFrame(() => applyPeelGeometry(REST_PEEL));
  }

  // Lenis-inspired lightweight desktop mouse-wheel smooth inertia
  function initDesktopSmoothWheel() {
    let wheelTarget = window.scrollY || 0;
    let wheelActive = false;

    resetWheelScrollFn = () => {
      wheelTarget = 0;
      wheelActive = false;
    };

    function tickWheel() {
      if (!wheelActive) return;
      const cur = window.scrollY || 0;
      const diff = wheelTarget - cur;
      if (Math.abs(diff) < 0.6) {
        window.scrollTo(0, wheelTarget);
        wheelActive = false;
        return;
      }
      window.scrollTo(0, cur + diff * 0.14);
      requestAnimationFrame(tickWheel);
    }

    window.addEventListener(
      'wheel',
      (e) => {
        // Never hijack modal/lightbox inner scrolling or zoom pinch
        if (e.ctrlKey) return;
        const modalOpen =
          document.getElementById('artLightbox')?.classList.contains('open') ||
          !document.getElementById('posterModal')?.classList.contains('hidden');
        if (modalOpen) return;

        // Only apply inertia to discrete mouse wheel steps (deltaY >= 40) so Mac trackpads stay native
        if (Math.abs(e.deltaY) < 28) return;

        e.preventDefault();
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (!wheelActive) wheelTarget = window.scrollY || 0;
        wheelTarget = clamp(wheelTarget + e.deltaY * 0.92, 0, maxY);
        if (!wheelActive) {
          wheelActive = true;
          requestAnimationFrame(tickWheel);
        }
      },
      { passive: false }
    );
  }

  /* ------------------------------------------------------------------------
     12B. Frosted Translucent Vellum Envelope 5-Phase Ritual (jinianpost.com style)
          phase-sealed -> phase-breaking -> phase-opening -> phase-pulling -> phase-revealed
     ------------------------------------------------------------------------ */
  function initVellumEnvelope() {
    const heroEl = document.getElementById('sceneHero');
    const overlay = document.getElementById('vellumOverlay');
    const tiltStage = document.getElementById('vellumTiltStage');
    const envelopeEl = document.getElementById('vellumEnvelope');
    const flapHinge = document.getElementById('vellumFlapHinge');
    const waxSealBtn = document.getElementById('vellumWaxSeal');
    const waxDebrisLayer = document.getElementById('waxDebrisLayer');
    const skipBtn = document.getElementById('vellumSkipBtn');
    const replayBtn = document.getElementById('replayEnvelopeBtn');
    const promptTxt = document.getElementById('vellumPromptText');
    if (!overlay || !waxSealBtn) return;

    // Smoothly fade in envelope inner cutout artwork as each piece finishes loading (graceful on slow park 4G!)
    const pktImgs = overlay.querySelectorAll('.vellum-cutout-packet .pkt-item');
    pktImgs.forEach((img) => {
      const reveal = () => img.classList.add('is-loaded');
      if (img.complete && img.naturalWidth > 0) {
        reveal();
      } else {
        img.addEventListener('load', reveal, { once: true });
        img.addEventListener('error', reveal, { once: true });
        setTimeout(reveal, 1400);
      }
    });

    let phase = 'sealed';
    let timers = [];

    function clearTimers() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    }

    function setPhase(nextPhase) {
      phase = nextPhase;
      overlay.classList.remove(
        'phase-sealed',
        'phase-cracking',
        'phase-breaking',
        'phase-opening',
        'phase-pulling',
        'phase-revealed'
      );
      overlay.classList.add(`phase-${nextPhase}`);
    }

    // Spawn 16 lightweight GPU-animated angular cinnabar wax chips & pale fractured-wax dust motes!
    function spawnWaxShatterDebris() {
      if (!waxDebrisLayer) return;
      waxDebrisLayer.innerHTML = '';

      const chipShapes = [
        'polygon(18% 0%, 100% 34%, 56% 100%, 0% 62%)',     // Sharp angular splinter
        'polygon(46% 0%, 100% 82%, 14% 100%)',             // Jagged triangular wax sliver
        'polygon(0% 18%, 88% 0%, 100% 52%, 44% 100%, 8% 72%)', // Irregular 5-sided crumb
        'polygon(32% 0%, 100% 22%, 70% 100%, 0% 42%)',     // Narrow faceted chip
        'polygon(64% 0%, 100% 68%, 22% 100%, 0% 28%)'      // Tapered shard fleck
      ];
      const chipColors = [
        'linear-gradient(135deg, #F0735B 0%, #B82518 58%, #7E120B 100%)',
        'linear-gradient(145deg, #D9412A 0%, #8C160D 100%)',
        'linear-gradient(125deg, #EE8872 0%, #C42D1E 48%, #7C110A 100%)',
        'linear-gradient(140deg, #B92417 0%, #6D0E08 100%)'
      ];

      const frag = document.createDocumentFragment();
      // 11 varied sharp angular wax splinters & tiny crumbs (from 3.5px specks up to 11px jagged slivers)
      for (let i = 0; i < 11; i++) {
        const chip = document.createElement('span');
        chip.className = 'wax-chip';
        const angle = (i / 11) * Math.PI * 2 + (Math.random() - 0.5) * 0.48;
        const speed = 34 + Math.random() * 44;
        const mx = Math.cos(angle) * speed;
        const my = Math.sin(angle) * speed * 0.72 - (14 + Math.random() * 22);
        const ex = mx * 1.48;
        const ey = my + 86 + Math.random() * 58;
        const isTiny = i % 3 === 0;
        const w = isTiny ? (3.5 + Math.random() * 2.5) : (6.5 + Math.random() * 5.0);
        const h = isTiny ? (3 + Math.random() * 2.2) : (4.2 + Math.random() * 4.0);
        const rot = (Math.random() < 0.5 ? -1 : 1) * (160 + Math.random() * 280);
        const dur = 640 + Math.random() * 220;

        chip.style.width = `${w.toFixed(1)}px`;
        chip.style.height = `${h.toFixed(1)}px`;
        chip.style.marginLeft = `${(-w / 2).toFixed(1)}px`;
        chip.style.marginTop = `${(-h / 2).toFixed(1)}px`;
        chip.style.background = chipColors[i % chipColors.length];
        const poly = chipShapes[i % chipShapes.length];
        chip.style.webkitClipPath = poly;
        chip.style.clipPath = poly;
        chip.style.setProperty('--mx', `${mx.toFixed(1)}px`);
        chip.style.setProperty('--my', `${my.toFixed(1)}px`);
        chip.style.setProperty('--ex', `${ex.toFixed(1)}px`);
        chip.style.setProperty('--ey', `${ey.toFixed(1)}px`);
        chip.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
        chip.style.setProperty('--dur', `${dur.toFixed(0)}ms`);
        chip.style.setProperty('--delay', `${(Math.random() * 34).toFixed(0)}ms`);
        frag.appendChild(chip);
      }

      // 6 pale peach-ivory freshly fractured wax dust specks puffing outward
      for (let i = 0; i < 6; i++) {
        const dust = document.createElement('span');
        dust.className = 'wax-dust';
        const angle = (i / 6) * Math.PI * 2 + 0.3 + (Math.random() - 0.5) * 0.4;
        const r1 = 22 + Math.random() * 24;
        const r2 = r1 * 1.85;
        const sz = 3 + Math.random() * 3.5;

        dust.style.width = `${sz.toFixed(1)}px`;
        dust.style.height = `${sz.toFixed(1)}px`;
        dust.style.marginLeft = `${(-sz / 2).toFixed(1)}px`;
        dust.style.marginTop = `${(-sz / 2).toFixed(1)}px`;
        dust.style.setProperty('--mx', `${(Math.cos(angle) * r1).toFixed(1)}px`);
        dust.style.setProperty('--my', `${(Math.sin(angle) * r1 - 8).toFixed(1)}px`);
        dust.style.setProperty('--ex', `${(Math.cos(angle) * r2).toFixed(1)}px`);
        dust.style.setProperty('--ey', `${(Math.sin(angle) * r2 + 12).toFixed(1)}px`);
        dust.style.setProperty('--dur', `${(400 + Math.random() * 180).toFixed(0)}ms`);
        dust.style.setProperty('--delay', `${(Math.random() * 24).toFixed(0)}ms`);
        frag.appendChild(dust);
      }

      waxDebrisLayer.appendChild(frag);
      timers.push(
        setTimeout(() => {
          if (waxDebrisLayer) waxDebrisLayer.innerHTML = '';
        }, 980)
      );
    }

    function unsealEnvelope() {
      if (entryLoading || phase !== 'sealed') return;
      clearTimers();
      scrollToHomeTop();
      if (sfx && typeof sfx.prefetchRemainingSfx === 'function') {
        sfx.prefetchRemainingSfx();
      }
      // Unlock & gently fade in warm Kunming acoustic guitar BGM inside the valid user tap gesture (iOS/WeChat safe!)
      if (!userMutedManually && sfx && sfx.enabled && typeof sfx.startMusic === 'function') {
        sfx.startMusic();
      }

      // Phase 2A (0ms): Tactile press recoil + branching fracture crack web flashes across intact seal
      setPhase('cracking');
      if (promptTxt) promptTxt.textContent = '正在拆启春城手工拼贴来信…';
      if (sfx && typeof sfx.playWaxStressTick === 'function') {
        sfx.playWaxStressTick();
      }

      // Phase 2B (165ms): Brittle ceramic snap! 4 sculptural beveled wax chunks + 17 physical chips/dust burst with 3D gravity!
      timers.push(
        setTimeout(() => {
          setPhase('breaking');
          sfx.playWaxCrack();
          spawnWaxShatterDebris();

          const sealRect = waxSealBtn.getBoundingClientRect();
          const sRect = stageEl.getBoundingClientRect();
          weather.burstCelebration(
            sealRect.left - sRect.left + sealRect.width / 2,
            sealRect.top + sealRect.height / 2,
            16
          );
        }, 165)
      );

      // Phase 3 (520ms): Top frosted vellum flap rotates open 174° in 3D while wax shards finish their gravity fall
      timers.push(
        setTimeout(() => {
          setPhase('opening');
          sfx.playPaperTear(0.24);
        }, 520)
      );

      // Drop opened top flap behind cutout packet once rotated past 90°
      timers.push(
        setTimeout(() => {
          flapHinge?.classList.add('behind-card');
        }, 800)
      );

      // Phase 4 (940ms): CUTOUT EXPLOSION! Always ensure viewport sits cleanly on the Hero home page!
      timers.push(
        setTimeout(() => {
          scrollToHomeTop();
          forceScrollSync = true;
          setPhase('pulling');
          heroEl?.classList.remove('envelope-active');
          sfx.playWingWhoosh();
          sfx.playGullCry({ distance: 'mid', variant: 0, delay: 0.18 });
          sfx.playChime();
          const envRect = overlay.getBoundingClientRect();
          const sRect = stageEl.getBoundingClientRect();
          weather.burstCelebration(
            envRect.left - sRect.left + envRect.width / 2,
            envRect.height * 0.46,
            24
          );
        }, 940)
      );

      // Phase 5 (2000ms): Emptied envelope completely hidden; cutouts enter gentle living paper-theater motion!
      timers.push(
        setTimeout(() => {
          setPhase('revealed');
          heroEl?.classList.add('collage-settled');
          showToast('✦ 14 片手工撕纸已拼贴就位，轻点任意剪贴画或下滑启程');
        }, 2000)
      );
    }

    function skipEnvelopeInstant() {
      if (entryLoading) return;
      clearTimers();
      if (waxDebrisLayer) waxDebrisLayer.innerHTML = '';
      scrollToHomeTop();
      forceScrollSync = true;
      if (sfx && typeof sfx.prefetchRemainingSfx === 'function') {
        sfx.prefetchRemainingSfx();
      }
      if (!userMutedManually && sfx && sfx.enabled && typeof sfx.startMusic === 'function') {
        sfx.startMusic();
      }
      flapHinge?.classList.add('behind-card');
      heroEl?.classList.remove('envelope-active');
      setPhase('revealed');
      requestAnimationFrame(() => scrollToHomeTop());
      setTimeout(() => heroEl?.classList.add('collage-settled'), 980);
      sfx.playPaperTear(0.18);
    }

    function replayEnvelope() {
      clearTimers();
      if (waxDebrisLayer) waxDebrisLayer.innerHTML = '';
      scrollToHomeTop();
      const toastEl = document.getElementById('editorialToast');
      if (toastEl) toastEl.classList.remove('show');
      document.querySelectorAll('#heroCollageStage .collage-piece').forEach((p) => {
        p.style.setProperty('--px', '0px');
        p.style.setProperty('--py', '0px');
      });
      // Pull all 14 scattered cutouts cleanly back toward the center pocket before re-sealing!
      heroEl?.classList.remove('collage-settled');
      heroEl?.classList.add('envelope-active');
      flapHinge?.classList.remove('behind-card');
      if (promptTxt) promptTxt.textContent = '轻触火漆印，拆开春城手工拼贴来信';
      setPhase('sealed');
      sfx.playPaperTear(0.16);
    }

    // Silky 3D mouse hover + iOS/Android touch-drag tilt + subtle phone gyroscope tilt while sealed!
    let envTouchActive = false;
    let envDownX = 0;
    let envDownY = 0;
    let envDragged = false;

    function applyEnvelopeTilt(nx, ny, active = true) {
      if (!tiltStage) return;
      tiltStage.classList.toggle('tilting', active);
      tiltStage.style.setProperty('--erx', `${(-ny * 9.5).toFixed(2)}deg`);
      tiltStage.style.setProperty('--ery', `${(nx * 10.5).toFixed(2)}deg`);
      tiltStage.style.setProperty('--shx', `${(50 + nx * 40).toFixed(1)}%`);
    }

    function resetEnvelopeTilt() {
      if (!tiltStage) return;
      tiltStage.classList.remove('tilting');
      tiltStage.style.setProperty('--erx', '0deg');
      tiltStage.style.setProperty('--ery', '0deg');
      tiltStage.style.setProperty('--shx', '50%');
    }

    function tiltFromClientXY(clientX, clientY) {
      if (!tiltStage) return;
      const rect = tiltStage.getBoundingClientRect();
      const nx = clamp(((clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      const ny = clamp(((clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
      applyEnvelopeTilt(nx, ny, true);
    }

    if (tiltStage) {
      // Desktop mouse smooth hover tilt
      overlay.addEventListener('pointermove', (e) => {
        if (phase !== 'sealed' || e.pointerType !== 'mouse') return;
        tiltFromClientXY(e.clientX, e.clientY);
      });

      overlay.addEventListener('pointerleave', () => {
        if (!envTouchActive) resetEnvelopeTilt();
      });

      // Mobile iOS Safari & Android WeChat rock-solid finger-glide 3D tilt (prevents page rubber-band scroll!)
      overlay.addEventListener(
        'touchstart',
        (e) => {
          if (phase !== 'sealed') return;
          if (e.target && e.target.closest && e.target.closest('#vellumSkipBtn')) return;
          if (!e.touches || e.touches.length !== 1) return;
          const t = e.touches[0];
          envTouchActive = true;
          envDragged = false;
          envDownX = t.clientX;
          envDownY = t.clientY;
          tiltFromClientXY(t.clientX, t.clientY);
        },
        { passive: true }
      );

      overlay.addEventListener(
        'touchmove',
        (e) => {
          if (phase !== 'sealed' || !envTouchActive) return;
          if (!e.touches || e.touches.length !== 1) return;
          const t = e.touches[0];
          if (Math.hypot(t.clientX - envDownX, t.clientY - envDownY) > 8) {
            envDragged = true;
          }
          e.preventDefault();
          tiltFromClientXY(t.clientX, t.clientY);
        },
        { passive: false }
      );

      const endTouchTilt = () => {
        if (!envTouchActive) return;
        envTouchActive = false;
        resetEnvelopeTilt();
        setTimeout(() => { envDragged = false; }, 120);
      };

      overlay.addEventListener('touchend', endTouchTilt, { passive: true });
      overlay.addEventListener('touchcancel', endTouchTilt, { passive: true });

      // Gentle mobile device tilt response when browser exposes orientation without blocking
      if (typeof window.DeviceOrientationEvent !== 'undefined' && typeof window.DeviceOrientationEvent.requestPermission !== 'function') {
        window.addEventListener('deviceorientation', (e) => {
          if (phase !== 'sealed' || envTouchActive) return;
          if (e.gamma == null || e.beta == null) return;
          const nx = clamp(e.gamma / 26, -1, 1);
          const ny = clamp((e.beta - 48) / 28, -1, 1);
          applyEnvelopeTilt(nx, ny, true);
        });
      }
    }

    waxSealBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (envDragged) return;
      unsealEnvelope();
    });
    // Allow tapping the envelope body (without dragging to tilt) to unseal effortlessly on mobile!
    envelopeEl?.addEventListener('click', () => {
      if (envDragged) return;
      unsealEnvelope();
    });
    skipBtn?.addEventListener('click', skipEnvelopeInstant);
    replayBtn?.addEventListener('click', replayEnvelope);
  }

  function initDesktopAmbientBg() {
    if (window.innerWidth <= 560) return;
    ambientSlides.forEach((slide) => {
      if (slide.dataset.bg && !slide.style.backgroundImage) {
        slide.style.backgroundImage = `url('${slide.dataset.bg}')`;
      }
    });
  }

  function initEntryLoader() {
    const loaderEl = document.getElementById('entryLoader');
    const fillEl = document.getElementById('loaderFillBar');
    const gullMarker = document.getElementById('loaderGullMarker');
    const pctEl = document.getElementById('loaderPctText');
    const statusEl = document.getElementById('loaderStatusText');

    if (!loaderEl) {
      entryLoading = false;
      return;
    }

    // Collect every actual DOM sticker & soaring-gull image on the opening cover + envelope packet
    const domImgs = Array.from(
      document.querySelectorAll('#vellumCard img, #heroCollageStage img, #gullFrameStack img')
    );

    // Deduplicate by resolved URL so each unique asset counts evenly toward 100%
    const urlGroups = new Map();
    domImgs.forEach((img) => {
      const src = img.currentSrc || img.getAttribute('src') || '';
      if (!src) return;
      if (!urlGroups.has(src)) urlGroups.set(src, []);
      urlGroups.get(src).push(img);
    });

    const uniqueEntries = Array.from(urlGroups.entries());
    const totalCount = Math.max(1, uniqueEntries.length);
    let loadedCount = 0;
    let finished = false;
    let displayPct = 6;
    let targetPct = 10;
    const startTime = performance.now();

    function statusForPct(p) {
      if (p >= 100) return '春城来信已备妥 · 准备拆启';
      if (p >= 76) return '正在钤印山茶朱砂火漆印…';
      if (p >= 36) return '正在装封 14 片手工撕纸贴纸…';
      return '正在采集滇池暖冬光影…';
    }

    function paintProgress(p) {
      const clamped = clamp(p, 0, 100);
      const rounded = Math.round(clamped);
      if (fillEl) fillEl.style.width = `${clamped.toFixed(1)}%`;
      if (gullMarker) gullMarker.style.left = `${clamped.toFixed(1)}%`;
      if (pctEl) pctEl.textContent = `${rounded}%`;
      if (statusEl) statusEl.textContent = statusForPct(rounded);
    }

    function markGroupDone(imgs) {
      imgs.forEach((img) => {
        if (img.classList.contains('pkt-item')) img.classList.add('is-loaded');
      });
      loadedCount = Math.min(totalCount, loadedCount + 1);
      // Reserve final 6% for GPU decode completion
      targetPct = Math.max(targetPct, 12 + (loadedCount / totalCount) * 88);
    }

    // Track real network download + GPU decode of every critical first-screen PNG
    const waitAll = uniqueEntries.map(([, imgs]) => {
      const primary = imgs[0];
      return new Promise((resolve) => {
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          const finish = () => {
            markGroupDone(imgs);
            resolve();
          };
          if (primary.complete && primary.naturalWidth > 0 && typeof primary.decode === 'function') {
            primary.decode().then(finish, finish);
          } else {
            finish();
          }
        };

        if (primary.complete && primary.naturalWidth > 0) {
          done();
        } else {
          primary.addEventListener('load', done, { once: true });
          primary.addEventListener('error', done, { once: true });
        }
      });
    });

    function dismissLoader() {
      if (finished) return;
      finished = true;
      targetPct = 100;
      displayPct = 100;
      paintProgress(100);
      // Ensure every envelope sticker is visibly revealed behind frosted glass before lifting curtain
      document.querySelectorAll('.vellum-cutout-packet .pkt-item').forEach((img) => {
        img.classList.add('is-loaded');
      });
      setTimeout(() => {
        entryLoading = false;
        loaderEl.classList.add('is-done');
        setTimeout(() => {
          loaderEl.style.display = 'none';
        }, 600);
      }, 240);
    }

    // Frame-rate-independent smooth visual interpolation (identical glide on 30Hz, 60Hz & 120Hz phones!)
    let lastTick = startTime;
    function tickLoader(now) {
      if (finished) return;
      const elapsed = now - startTime;
      const dtSec = Math.min(0.25, Math.max(0.008, (now - lastTick) / 1000));
      lastTick = now;

      const allLoaded = loadedCount >= totalCount;
      // Gentle alive trickle up to 82% if network pauses briefly on slow park 4G
      const trickleCap = Math.min(82, 10 + (elapsed / 4200) * 72);
      const effectiveTarget = allLoaded ? 100 : Math.max(targetPct, trickleCap * 0.45);
      const rate = allLoaded ? 9.5 : 4.2;
      const alpha = 1 - Math.exp(-dtSec * rate);
      displayPct += (effectiveTarget - displayPct) * alpha;

      if (allLoaded && ((displayPct >= 98.4 && elapsed >= 360) || elapsed >= 1100)) {
        dismissLoader();
        return;
      }
      paintProgress(Math.min(99, Math.floor(displayPct)));
      requestAnimationFrame(tickLoader);
    }

    paintProgress(displayPct);
    requestAnimationFrame(tickLoader);

    Promise.all(waitAll).then(() => {
      targetPct = 100;
    });

    // Hard 6.5s network safety ceiling so slow park 3G can NEVER trap a user on the loader
    setTimeout(() => {
      if (!finished) {
        loadedCount = totalCount;
        dismissLoader();
      }
    }, 6500);
  }

  function boot() {
    scrollToHomeTop();
    initEntryLoader();
    initDesktopAmbientBg();
    initObservers();
    initVellumEnvelope();
    initArtInteractions();
    initPeelSticker();
    initPlumageCurtain();
    initBehaviorDeck();
    initFeedingSimulator();
    initCertificationSection();
    initControls();
    initDesktopSmoothWheel();
    requestAnimationFrame(() => scrollToHomeTop());
    requestAnimationFrame(frame);
  }

  window.addEventListener('load', () => {
    const heroEl = document.getElementById('sceneHero');
    if (heroEl && heroEl.classList.contains('envelope-active')) {
      scrollToHomeTop();
    }
  });

  window.addEventListener('pageshow', () => {
    const heroEl = document.getElementById('sceneHero');
    if (heroEl && heroEl.classList.contains('envelope-active')) {
      scrollToHomeTop();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
