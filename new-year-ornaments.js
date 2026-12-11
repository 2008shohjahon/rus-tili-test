// ============================================================
// YANGI YIL BAYRAMI: INTERAKTIV ARCHA O'YINCHOQLARI FIZIKASI
// - Qisman elastik cho'zilish (chegaralangan realistik masofa)
// - Qo'shni sharlar/qo'ng'iroqlar bir-biriga urilib itarilishi (collision)
// - Shoxchasi qimirlamasdan eski avtomatik tebranish animatsiyasi
// ============================================================

(function () {
  'use strict';

  const MAX_PULL_CARD = 28;
  const MAX_PULL_HEADER = 16;

  const activeItems = [];
  const siblingGroups = [];
  let rafId = null;
  let lastTime = 0;

  function ensureSharedSvgDefs() {
    if (document.getElementById('nySharedSvgDefs')) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.id = 'nySharedSvgDefs';
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    svg.innerHTML = `
      <defs>
        <radialGradient id="nyGb" cx="36%" cy="32%" r="64%">
          <stop offset="0%" stop-color="#93c5fd"/>
          <stop offset="28%" stop-color="#2563eb"/>
          <stop offset="75%" stop-color="#1e40af"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </radialGradient>
        <radialGradient id="nyGg" cx="36%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="30%" stop-color="#eab308"/>
          <stop offset="78%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#451a03"/>
        </radialGradient>
        <radialGradient id="nyGr" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#fca5a5"/>
          <stop offset="28%" stop-color="#dc2626"/>
          <stop offset="76%" stop-color="#991b1b"/>
          <stop offset="100%" stop-color="#450a0a"/>
        </radialGradient>
        <linearGradient id="nyCapSilver" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="50%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
        <linearGradient id="nyCapGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="50%" stop-color="#fef9c3"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>
        <linearGradient id="nyBellGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>
      </defs>
    `;
    document.body.appendChild(svg);
  }

  function createBaubleMarkup(ax, ay, restLen, r, colorKey) {
    const gradMap = {
      blue: { fill: 'url(#nyGb)', cap: 'url(#nyCapSilver)', cord: '#e2e8f0', dot: '#93c5fd' },
      gold: { fill: 'url(#nyGg)', cap: 'url(#nyCapGold)', cord: '#fde047', dot: '#fef08a' },
      red:  { fill: 'url(#nyGr)', cap: 'url(#nyCapSilver)', cord: '#e2e8f0', dot: '#fca5a5' }
    };
    const g = gradMap[colorKey] || gradMap.blue;
    const capH = Math.max(5, r * 0.28);
    const capW = Math.max(9, r * 0.48);
    const cy = r + capH * 0.72;
    const hx = -r * 0.34;
    const hy = cy - r * 0.38;

    return `
      <g class="ny-hanging-unit"
         data-ax="${ax}" data-ay="${ay}" data-rest="${restLen}"
         data-cy="${cy.toFixed(2)}" data-colr="${r.toFixed(2)}"
         data-kind="bauble" data-maxpull="${MAX_PULL_CARD}">
        <line class="ny-cord" x1="${ax}" y1="${ay}" x2="${ax}" y2="${ay + restLen}"
              stroke="${g.cord}" stroke-width="1.7" stroke-linecap="round"/>
        <g class="ny-body" transform="translate(${ax}, ${ay + restLen})">
          <circle cx="0" cy="${cy}" r="${r + 4}" fill="transparent" class="ny-hit"/>
          <rect x="${-capW / 2}" y="0" width="${capW}" height="${capH}" rx="2"
                fill="${g.cap}" stroke="#475569" stroke-width="0.65"/>
          <circle cx="0" cy="${cy}" r="${r}" fill="${g.fill}"/>
          <ellipse cx="${hx}" cy="${hy}" rx="${r * 0.29}" ry="${r * 0.18}"
                   transform="rotate(-28 ${hx} ${hy})" fill="#ffffff" opacity="0.52"/>
          <circle cx="${r * 0.36}" cy="${cy + r * 0.38}" r="${Math.max(1.8, r * 0.1)}"
                  fill="${g.dot}" opacity="0.36"/>
        </g>
      </g>
    `;
  }

  function createBellMarkup(ax, ay, restLen, baseTilt) {
    return `
      <g class="ny-hanging-unit"
         data-ax="${ax}" data-ay="${ay}" data-rest="${restLen}"
         data-cy="12" data-colr="10.5"
         data-tilt="${baseTilt}" data-kind="bell" data-maxpull="${MAX_PULL_CARD}">
        <line class="ny-cord" x1="${ax}" y1="${ay}" x2="${ax}" y2="${ay + restLen}"
              stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>
        <g class="ny-body" transform="translate(${ax}, ${ay + restLen}) rotate(${baseTilt})">
          <circle cx="0" cy="12" r="14" fill="transparent" class="ny-hit"/>
          <path d="M0 0 C-5 0 -7 6 -7 12 L-10 19 L10 19 L7 12 C7 6 5 0 0 0 Z"
                fill="url(#nyBellGrad)" stroke="#854d0e" stroke-width="0.8"/>
          <circle cx="0" cy="20.5" r="2.7" fill="#b45309"/>
          <ellipse cx="-2.5" cy="9" rx="1.6" ry="4.5" fill="#fef9c3" opacity="0.55"/>
        </g>
      </g>
    `;
  }

  function buildOrnamentSvg(variant) {
    if (variant === 'blue' || variant === 'gold' || variant === 'red') {
      return `
        <svg class="ny-ornament-svg" viewBox="0 0 64 80" aria-hidden="true">
          <g class="ny-pine-branch" stroke-linecap="round">
            <path d="M12 10 L32 14 L54 8" stroke="#14532d" stroke-width="3" fill="none"/>
            <path d="M18 6 L26 13 M24 3 L30 13 M32 2 L32 13 M40 3 L35 13 M47 5 L39 12 M16 14 L25 14 M48 13 L39 14"
                  stroke="#16a34a" stroke-width="2"/>
          </g>
          ${createBaubleMarkup(32, 13, 7, 22, variant)}
        </svg>
      `;
    }

    if (variant === 'bells-3') {
      return `
        <svg class="ny-ornament-svg" viewBox="0 0 96 76" aria-hidden="true">
          <g class="ny-pine-branch" stroke-linecap="round">
            <path d="M12 12 Q48 16 84 10" stroke="#14532d" stroke-width="3.5" fill="none"/>
            <path d="M20 7 L30 14 M32 5 L38 14 M48 4 L48 15 M64 5 L58 14 M76 7 L66 13 M24 18 L34 14 M72 17 L62 14"
                  stroke="#16a34a" stroke-width="2.2"/>
          </g>
          ${createBellMarkup(26, 14, 9, 10)}
          ${createBellMarkup(48, 15, 11, 0)}
          ${createBellMarkup(70, 13, 8, -10)}
          <g class="ny-pine-branch">
            <path d="M48 14 C40 8 34 15 41 19 L48 16 L55 19 C62 15 56 8 48 14 Z" fill="#dc2626"/>
            <circle cx="48" cy="15" r="3" fill="#ef4444"/>
          </g>
        </svg>
      `;
    }

    if (variant === 'bells-2') {
      return `
        <svg class="ny-ornament-svg" viewBox="0 0 80 74" aria-hidden="true">
          <g class="ny-pine-branch" stroke-linecap="round">
            <path d="M12 12 Q40 16 68 10" stroke="#14532d" stroke-width="3.5" fill="none"/>
            <path d="M20 7 L28 14 M32 5 L36 14 M44 4 L44 15 M58 6 L52 14 M22 17 L32 14 M60 16 L50 14"
                  stroke="#16a34a" stroke-width="2.2"/>
          </g>
          ${createBellMarkup(28, 14, 9, 10)}
          ${createBellMarkup(52, 13, 8, -10)}
          <g class="ny-pine-branch">
            <path d="M40 14 C32 8 26 15 33 19 L40 16 L47 19 C54 15 48 8 40 14 Z" fill="#dc2626"/>
            <circle cx="40" cy="15" r="3" fill="#ef4444"/>
          </g>
        </svg>
      `;
    }

    if (variant === 'pair-left') {
      return `
        <svg class="ny-ornament-svg" viewBox="0 0 92 92" aria-hidden="true">
          <g class="ny-pine-branch" stroke-linecap="round">
            <path d="M8 10 Q44 15 84 8" stroke="#14532d" stroke-width="3.5" fill="none"/>
            <path d="M16 5 L24 13 M26 3 L32 13 M38 4 L40 14 M54 4 L52 14 M68 5 L62 13 M78 6 L70 12"
                  stroke="#16a34a" stroke-width="2.2"/>
          </g>
          ${createBaubleMarkup(26, 13, 10, 17.5, 'gold')}
          ${createBaubleMarkup(62, 12, 21, 18.5, 'red')}
        </svg>
      `;
    }

    if (variant === 'pair-right') {
      return `
        <svg class="ny-ornament-svg" viewBox="0 0 92 92" aria-hidden="true">
          <g class="ny-pine-branch" stroke-linecap="round">
            <path d="M8 8 Q48 15 84 10" stroke="#14532d" stroke-width="3.5" fill="none"/>
            <path d="M16 6 L24 12 M28 4 L34 13 M44 4 L44 14 M58 4 L56 14 M70 5 L64 13 M78 6 L72 13"
                  stroke="#16a34a" stroke-width="2.2"/>
          </g>
          ${createBaubleMarkup(28, 12, 20, 18.5, 'blue')}
          ${createBaubleMarkup(64, 13, 10, 17.5, 'gold')}
        </svg>
      `;
    }

    return '';
  }

  // Qisman cho'zilish (chegaralangan elastik qarshilik)
  function applyRubberBand(dx, dy, maxPull) {
    const dist = Math.hypot(dx, dy);
    if (dist < 0.001) return { x: 0, y: 0 };
    const eff = maxPull * (1 - Math.exp(-dist / (maxPull * 0.95)));
    const scale = eff / dist;
    return { x: dx * scale, y: dy * scale };
  }

  function clampDisplacement(item) {
    const d = Math.hypot(item.x, item.y);
    if (d > item.maxPull) {
      const k = item.maxPull / d;
      item.x *= k;
      item.y *= k;
    }
  }

  function registerSvgUnit(unitEl, siblings, idx) {
    const cordEl = unitEl.querySelector('.ny-cord');
    const bodyEl = unitEl.querySelector('.ny-body');
    if (!cordEl || !bodyEl) return null;

    const ax = parseFloat(unitEl.dataset.ax) || 32;
    const ay = parseFloat(unitEl.dataset.ay) || 12;
    const restLen = parseFloat(unitEl.dataset.rest) || 10;
    const centerOffsetY = parseFloat(unitEl.dataset.cy) || 20;
    const colR = parseFloat(unitEl.dataset.colr) || 16;
    const baseTilt = parseFloat(unitEl.dataset.tilt) || 0;
    const maxPull = parseFloat(unitEl.dataset.maxpull) || MAX_PULL_CARD;
    const isBell = unitEl.dataset.kind === 'bell';

    const state = {
      type: 'svg',
      el: unitEl,
      cordEl,
      bodyEl,
      ax,
      ay,
      restLen,
      centerOffsetY,
      colR,
      baseTilt,
      maxPull,
      isBell,
      siblings,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      dragging: false,
      idlePhase: idx * 1.45 + Math.random() * 0.6,
      idleSpeed: isBell ? 2.4 : 1.55,
      idleAmp: isBell ? 6.5 : 4.2,
      idleShiftX: isBell ? 1.8 : 1.5
    };

    bindDragEvents(state, unitEl);
    activeItems.push(state);
    return state;
  }

  function registerHeaderBauble(el, idx) {
    if (el.dataset.nyBound === '1') return;
    el.dataset.nyBound = '1';

    const state = {
      type: 'dom',
      el,
      maxPull: MAX_PULL_HEADER,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      dragging: false,
      idlePhase: idx * 1.8,
      idleSpeed: 1.6,
      idleAmp: 3.5
    };

    bindDragEvents(state, el);
    activeItems.push(state);
  }

  function bindDragEvents(state, hitTarget) {
    let startClientX = 0;
    let startClientY = 0;
    let startX = 0;
    let startY = 0;
    let movedMax = 0;
    let scalePxToSvg = 1;

    function stopCardClick(ev) {
      ev.preventDefault();
      ev.stopPropagation();
    }

    hitTarget.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    }, true);

    hitTarget.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0 && ev.pointerType === 'mouse') return;
      ev.preventDefault();
      ev.stopPropagation();

      state.dragging = true;
      state.vx = 0;
      state.vy = 0;
      startClientX = ev.clientX;
      startClientY = ev.clientY;
      startX = state.x;
      startY = state.y;
      movedMax = 0;

      if (state.type === 'svg') {
        const svg = hitTarget.closest('svg');
        if (svg) {
          const rect = svg.getBoundingClientRect();
          const vb = svg.viewBox && svg.viewBox.baseVal;
          if (rect.width > 0 && vb && vb.width > 0) {
            scalePxToSvg = vb.width / rect.width;
          } else {
            scalePxToSvg = 1;
          }
        }
      } else {
        scalePxToSvg = 1;
      }

      hitTarget.classList.add('is-dragging');
      document.body.classList.add('ny-dragging-active');

      const clickableParent = hitTarget.closest('.subject-card, .portal-brand-wrap');
      if (clickableParent) {
        clickableParent.addEventListener('click', stopCardClick, { capture: true, once: true });
        setTimeout(() => {
          clickableParent.removeEventListener('click', stopCardClick, true);
        }, 450);
      }

      function onMove(moveEv) {
        if (!state.dragging) return;
        const rawClientDx = moveEv.clientX - startClientX;
        const rawClientDy = moveEv.clientY - startClientY;
        movedMax = Math.max(movedMax, Math.hypot(rawClientDx, rawClientDy));

        const targetDx = startX + rawClientDx * scalePxToSvg;
        const targetDy = startY + rawClientDy * scalePxToSvg;
        const clamped = applyRubberBand(targetDx, targetDy, state.maxPull);

        const instVx = (clamped.x - state.x) * 18;
        const instVy = (clamped.y - state.y) * 18;
        state.vx = state.vx * 0.5 + instVx * 0.5;
        state.vy = state.vy * 0.5 + instVy * 0.5;
        state.x = clamped.x;
        state.y = clamped.y;
        startLoop();
      }

      function onUp() {
        if (!state.dragging) return;
        state.dragging = false;
        hitTarget.classList.remove('is-dragging');
        document.body.classList.remove('ny-dragging-active');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);

        // Qisqa bosilganda mayin turtki
        if (movedMax < 5) {
          const dir = Math.random() > 0.5 ? 1 : -1;
          state.vx = dir * (state.type === 'dom' ? 75 : 110);
          state.vy = state.type === 'dom' ? 50 : 85;
        }
        startLoop();
      }

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      startLoop();
    });
  }

  // Qo'shni sharlar va qo'ng'iroqlarning silliq to'qnashuvi (mikro-zirillashsiz)
  function resolveGroupCollisions(group) {
    if (!group || group.length < 2) return;

    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < group.length; i++) {
        const a = group[i];
        if (!a.el || !a.el.isConnected) continue;

        for (let j = i + 1; j < group.length; j++) {
          const b = group[j];
          if (!b.el || !b.el.isConnected) continue;

          const acx = a.ax + a.x;
          const acy = a.ay + a.restLen + a.y + a.centerOffsetY;
          const bcx = b.ax + b.x;
          const bcy = b.ay + b.restLen + b.y + b.centerOffsetY;

          let dx = bcx - acx;
          let dy = bcy - acy;
          let dist = Math.hypot(dx, dy);
          const minDist = a.colR + b.colR;

          if (dist < minDist) {
            if (dist < 0.01) {
              dx = (b.ax >= a.ax) ? 1 : -1;
              dy = 0;
              dist = 1;
            }
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;

            if (a.dragging && !b.dragging) {
              b.x += nx * overlap;
              b.y += ny * overlap;
              clampDisplacement(b);
            } else if (b.dragging && !a.dragging) {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              clampDisplacement(a);
            } else {
              a.x -= nx * overlap * 0.5;
              a.y -= ny * overlap * 0.5;
              b.x += nx * overlap * 0.5;
              b.y += ny * overlap * 0.5;
              clampDisplacement(a);
              clampDisplacement(b);
            }

            const relVx = b.vx - a.vx;
            const relVy = b.vy - a.vy;
            const velAlongNormal = relVx * nx + relVy * ny;

            if (velAlongNormal < 0) {
              // Sekin tegishda qaytarishni 0 ga tushiramiz — zirqirash/titrash bo'lmaydi
              const impactSpeed = -velAlongNormal;
              const restitution = impactSpeed < 14 ? 0 : Math.min(0.75, ((impactSpeed - 14) / 45) * 0.75);
              const impulse = -(1 + restitution) * velAlongNormal;

              if (a.dragging && !b.dragging) {
                b.vx += nx * impulse;
                b.vy += ny * impulse;
              } else if (b.dragging && !a.dragging) {
                a.vx -= nx * impulse;
                a.vy -= ny * impulse;
              } else {
                a.vx -= nx * impulse * 0.5;
                a.vy -= ny * impulse * 0.5;
                b.vx += nx * impulse * 0.5;
                b.vy += ny * impulse * 0.5;
              }
            }
          }
        }
      }
    }
  }

  function stepPhysics(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.028, (now - lastTime) / 1000);
    lastTime = now;

    const prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    for (let i = 0; i < activeItems.length; i++) {
      const s = activeItems[i];
      if (!s.el || !s.el.isConnected) continue;

      if (s.idleBlend === undefined) s.idleBlend = 1;

      if (s.dragging) {
        // Sichqoncha to'xtab qolsa tezlik silliq so'nadi
        const dragDecay = Math.exp(-16 * dt);
        s.vx *= dragDecay;
        s.vy *= dragDecay;
        s.idleBlend = Math.max(0, s.idleBlend - dt * 10);
      } else {
        // Silliq, titramaydigan mayatnik + prujina parametrlari
        const stiffness = s.type === 'dom' ? 145 : 108;
        const damping = s.type === 'dom' ? 8.2 : 6.4;
        const axForce = -stiffness * s.x - damping * s.vx;
        const ayForce = -stiffness * s.y - damping * s.vy;

        s.vx += axForce * dt;
        s.vy += ayForce * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        if (Math.abs(s.x) < 0.004 && Math.abs(s.vx) < 0.02) {
          s.x = 0;
          s.vx = 0;
        }
        if (Math.abs(s.y) < 0.004 && Math.abs(s.vy) < 0.02) {
          s.y = 0;
          s.vy = 0;
        }

        // Avtomatik tebranishga sakrashsiz, silliq o'tish (fade-in)
        const energy = Math.hypot(s.x, s.y) + Math.hypot(s.vx, s.vy) * 0.06;
        const targetBlend = Math.exp(-energy * 0.25);
        s.idleBlend += (targetBlend - s.idleBlend) * Math.min(1, dt * 6);
      }
    }

    // Qo'shni o'yinchoqlar orasida to'qnashuvni hisoblash
    for (let g = 0; g < siblingGroups.length; g++) {
      resolveGroupCollisions(siblingGroups[g]);
    }

    for (let i = 0; i < activeItems.length; i++) {
      const s = activeItems[i];
      if (!s.el || !s.el.isConnected) continue;

      if (s.type === 'svg') {
        const t = now * 0.001 * s.idleSpeed + s.idlePhase;
        const blend = prefersReducedMotion ? 0 : s.idleBlend;
        const rawIdleAngle = s.isBell
          ? Math.sin(t) * s.idleAmp + Math.sin(t * 2.1) * 1.4
          : Math.sin(t) * s.idleAmp;
        const idleAngle = rawIdleAngle * blend;
        const idleX = Math.sin(t) * s.idleShiftX * blend;

        const endX = s.ax + s.x + idleX;
        const endY = s.ay + s.restLen + s.y;
        s.cordEl.setAttribute('x2', endX.toFixed(2));
        s.cordEl.setAttribute('y2', endY.toFixed(2));

        const cordDx = endX - s.ax;
        const cordDy = Math.max(4, endY - s.ay);
        const pullAngle = -Math.atan2(cordDx, cordDy) * (180 / Math.PI);
        const totalAngle = s.baseTilt + pullAngle + idleAngle;

        const pullMag = Math.hypot(s.x, s.y);
        const stretchRatio = Math.min(0.055, (pullMag / s.maxPull) * 0.055);
        const sx = 1 - stretchRatio * 0.45;
        const sy = 1 + stretchRatio;

        s.bodyEl.setAttribute(
          'transform',
          `translate(${endX.toFixed(2)}, ${endY.toFixed(2)}) rotate(${totalAngle.toFixed(2)}) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`
        );
      } else {
        const t = now * 0.001 * s.idleSpeed + s.idlePhase;
        const blend = prefersReducedMotion ? 0 : s.idleBlend;
        const idleAngle = Math.sin(t) * s.idleAmp * blend;
        const pullMag = Math.hypot(s.x, s.y);
        const stretchRatio = Math.min(0.07, (pullMag / s.maxPull) * 0.07);
        const sx = 1 - stretchRatio * 0.4;
        const sy = 1 + stretchRatio;
        const angle = (s.x / s.maxPull) * 10 + idleAngle;
        s.el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      }
    }

    rafId = requestAnimationFrame(stepPhysics);
  }

  function startLoop() {
    if (rafId !== null) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(stepPhysics);
  }

  function mountOrnament(container, positionClass, variant) {
    if (!container) return;
    if (container.querySelector(`.ny-ornament-mount.${positionClass}`)) return;

    const mount = document.createElement('div');
    mount.className = `ny-ornament-mount ${positionClass} ny-var-${variant}`;
    mount.innerHTML = buildOrnamentSvg(variant);
    container.appendChild(mount);

    const units = Array.from(mount.querySelectorAll('.ny-hanging-unit'));
    const sibStates = [];
    units.forEach((u, idx) => {
      const st = registerSvgUnit(u, sibStates, idx);
      if (st) sibStates.push(st);
    });
    if (sibStates.length > 1) {
      siblingGroups.push(sibStates);
    }
  }

  function initNewYearOrnaments() {
    ensureSharedSvgDefs();

    // 1. KOINOT MEDIA "O" sharchalari
    document.querySelectorAll('.koinot-o-bauble').forEach((el, idx) => registerHeaderBauble(el, idx));

    // 2. Kirish oynasi (.auth-card)
    document.querySelectorAll('.auth-card').forEach(card => {
      mountOrnament(card, 'ny-pos-tl', 'gold');
      mountOrnament(card, 'ny-pos-tr', 'blue');
    });

    // 3. Asosiy fanlar menyusi (#subjectHub)
    const mainCards = document.querySelectorAll('#subjectHub .hub-grid .subject-card');
    mainCards.forEach((card, idx) => {
      if (idx === 0) {
        mountOrnament(card, 'ny-pos-tr', 'bells-3');
      } else if (card.classList.contains('psych-card')) {
        mountOrnament(card, 'ny-pos-tr', 'bells-2');
      } else if (card.classList.contains('history-card')) {
        mountOrnament(card, 'ny-pos-tr', 'red');
      } else {
        mountOrnament(card, 'ny-pos-tr', 'blue');
      }
    });

    // 4. Tarix bo'limlari menyusi (#historyHub)
    const histCards = document.querySelectorAll('#historyHub .hub-grid .subject-card');
    const histColors = ['blue', 'gold', 'red', 'blue'];
    histCards.forEach((card, idx) => {
      mountOrnament(card, 'ny-pos-tr', histColors[idx % histColors.length]);
    });

    // 5. Test ishlayotgan panel, Imtihon va Natija kartalari (ikki chetiga ikkitadan)
    ['quizCard', 'examStartCard', 'resultCard'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        mountOrnament(el, 'ny-pos-tl-wide', 'pair-left');
        mountOrnament(el, 'ny-pos-tr-wide', 'pair-right');
      }
    });

    startLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNewYearOrnaments);
  } else {
    initNewYearOrnaments();
  }
})();
