/**
 * Plain-JS requestAnimationFrame physics engine for the Clothes-Rack Rail.
 * Handles:
 *  - Fixed 1/120s substep spring integration (30fps to 144Hz consistent)
 *  - Turn spring (stiffness 900, damping 54) + front-only shade overlay
 *  - Pendulum swing spring (pull 30*k, damping 2.6, rail accel 0.0011, rail speed 0.0036)
 *  - Mouse drag with fling inertia (exp(-4 * dt)) & click swallowing
 *  - Edge-run cursor zones (zone = min(140, 18% width), max 720 px/s)
 *  - Quadratic arch hook riding (sag = 18px)
 *  - Touch Option A: first tap pins/turns to 0deg, second tap navigates
 */

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function initClothesRack({
  sectionEl,
  scrollerEl,
  onFocusChange,
  onNavigate,
}) {
  if (!sectionEl || !scrollerEl) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Remove no-JS fallback class once JS takes over
  sectionEl.classList.remove('rack--css');

  const cardEls = Array.from(scrollerEl.querySelectorAll('.hanger'));
  const cards = cardEls.map((el, index) => {
    const restDeg = Number(el.dataset.restDeg || 60);
    const k = Number(el.dataset.swingK || 1.0);
    const restRad = (restDeg * Math.PI) / 180;
    return {
      el,
      index,
      id: el.dataset.railId || '',
      destination: el.dataset.destination || '/shop',
      swingEl: el.querySelector('.hanger__swing'),
      spinEl: el.querySelector('.hanger__spin'),
      shadeEl: el.querySelector('.face__shade'),
      restRad,
      k,
      a: restRad,
      w: 0,
      s: 0,
      v: 0,
      center: 0,
      hovered: false,
      focusVisible: false,
      pinned: false,
    };
  });

  let railWidth = scrollerEl.clientWidth || 1;
  const measure = () => {
    railWidth = scrollerEl.clientWidth || 1;
    cards.forEach((c) => {
      c.center = c.el.offsetLeft + c.el.offsetWidth / 2;
    });
  };
  measure();

  const SAG = 18;
  let lastTime = 0;
  let rafId = 0;
  let running = false;

  let lastLeft = scrollerEl.scrollLeft;
  let virtualLeft = scrollerEl.scrollLeft;
  let railV = 0;
  let railAcc = 0;

  // Drag & fling state
  let isDragging = false;
  let dragPointerId = null;
  let dragStartX = 0;
  let dragStartLeft = 0;
  let dragMoved = false;
  let swallowNextClick = false;
  let flingV = 0;

  // Edge-run state
  let edgeTarget = 0;
  let edgeV = 0;

  const setPinnedCard = (targetCard) => {
    cards.forEach((c) => {
      const shouldPin = c === targetCard;
      c.pinned = shouldPin;
      c.el.classList.toggle('is-pinned', shouldPin);
    });
    if (targetCard && onFocusChange) {
      onFocusChange(targetCard.id);
    }
  };

  const applyArchAndTurn = (c) => {
    if (reducedMotion) {
      c.el.style.transform = '';
      if (c.swingEl) c.swingEl.style.transform = '';
      const turned = c.hovered || c.focusVisible || c.pinned;
      if (c.spinEl) {
        c.spinEl.style.transform = `rotateY(${turned ? 0 : c.restRad}rad)`;
      }
      if (c.shadeEl) {
        c.shadeEl.style.opacity = String(0.35 * (1 - Math.abs(Math.cos(turned ? 0 : c.restRad))));
      }
      c.el.classList.toggle('is-turned', turned);
      return;
    }

    const u = clamp(((c.center - lastLeft) / railWidth) * 2 - 1, -1.4, 1.4);
    const archY = SAG * u * u;
    c.el.style.transform = `translate3d(0, ${archY.toFixed(2)}px, 0)`;

    if (c.spinEl) {
      c.spinEl.style.transform = `rotateY(${c.a.toFixed(5)}rad)`;
    }
    if (c.swingEl) {
      c.swingEl.style.transform = `rotate(${c.s.toFixed(5)}rad)`;
    }

    const cosA = Math.cos(c.a);
    const cos2 = cosA * cosA;
    const fw = smoothstep(0.2, 0.5, cos2);
    const sw = 1 - smoothstep(0.5, 0.8, cos2);
    c.el.style.setProperty('--fw', fw.toFixed(3));
    c.el.style.setProperty('--sw', sw.toFixed(3));

    if (c.shadeEl) {
      const shadeOpacity = 0.35 * (1 - Math.abs(cosA));
      c.shadeEl.style.opacity = shadeOpacity.toFixed(3);
    }

    const isTurned = Math.abs(c.a) < 0.25 || c.hovered || c.focusVisible || c.pinned;
    c.el.classList.toggle('is-turned', isTurned);
  };

  // Initial static paint
  cards.forEach(applyArchAndTurn);

  const wake = () => {
    if (reducedMotion) {
      cards.forEach(applyArchAndTurn);
      return;
    }
    if (running) return;
    running = true;
    lastTime = performance.now();
    lastLeft = scrollerEl.scrollLeft;
    virtualLeft = lastLeft;
    rafId = requestAnimationFrame(tick);
  };

  const tick = (now) => {
    const rawDt = (now - lastTime) / 1000;
    lastTime = now;
    const dt = Math.min(Math.max(rawDt, 0.001), 0.1);

    // 1. Read scrollLeft FIRST before any style writes
    const currentLeft = scrollerEl.scrollLeft;
    if (Math.abs(currentLeft - virtualLeft) > 1) {
      virtualLeft = currentLeft;
    }

    // Apply fling & edge-run scroll deltas
    const maxScroll = Math.max(0, scrollerEl.scrollWidth - railWidth);
    if (!isDragging && Math.abs(flingV) > 0.5) {
      virtualLeft = clamp(virtualLeft - flingV * dt, 0, maxScroll);
      scrollerEl.scrollLeft = virtualLeft;
      flingV *= Math.exp(-4 * dt);
      if (Math.abs(flingV) <= 0.5) flingV = 0;
    }

    if (!isDragging && (Math.abs(edgeTarget) > 0.5 || Math.abs(edgeV) > 0.5)) {
      edgeV += (edgeTarget - edgeV) * (1 - Math.exp(-6 * dt));
      if (Math.abs(edgeTarget) < 0.5 && Math.abs(edgeV) < 0.5) edgeV = 0;
      if (edgeV !== 0) {
        virtualLeft = clamp(virtualLeft + edgeV * dt, 0, maxScroll);
        scrollerEl.scrollLeft = virtualLeft;
      }
    }

    const afterLeft = scrollerEl.scrollLeft;
    const speed = -(afterLeft - lastLeft) / dt;
    lastLeft = afterLeft;

    const prevRailV = railV;
    railV = 0.5 * railV + 0.5 * speed;
    railAcc = 0.5 * railAcc + 0.5 * ((railV - prevRailV) / dt);

    // 2. Step springs in fixed 1/120s slices
    const substeps = Math.max(1, Math.ceil(dt * 120));
    const subDt = dt / substeps;
    const suppressHoverTurn = isDragging || Math.abs(edgeV) > 40;

    let allSettled =
      Math.abs(flingV) < 0.5 &&
      Math.abs(edgeV) < 0.5 &&
      Math.abs(edgeTarget) < 0.5 &&
      Math.abs(railV) < 0.5 &&
      Math.abs(railAcc) < 1;

    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const wantsFront =
        (c.hovered && !suppressHoverTurn) || c.focusVisible || c.pinned;
      const target = wantsFront ? 0 : c.restRad;

      for (let step = 0; step < substeps; step++) {
        // Turn spring (900, 54)
        c.w += (-900 * (c.a - target) - 54 * c.w) * subDt;
        c.a += c.w * subDt;

        // Pendulum swing spring (30*k, 2.6, 0.0011 acc, 0.0036 speed)
        c.v +=
          (-30 * c.k * Math.sin(c.s) -
            2.6 * c.v +
            (0.0011 * railAcc + 0.0036 * railV) * Math.cos(c.s)) *
          subDt;
        c.s = clamp(c.s + c.v * subDt, -0.45, 0.45);
      }

      if (
        Math.abs(c.a - target) > 0.001 ||
        Math.abs(c.w) > 0.005 ||
        Math.abs(c.s) > 0.001 ||
        Math.abs(c.v) > 0.005
      ) {
        allSettled = false;
      }

      applyArchAndTurn(c);
    }

    if (allSettled) {
      cards.forEach((c) => {
        const wantsFront =
          (c.hovered && !suppressHoverTurn) || c.focusVisible || c.pinned;
        c.a = wantsFront ? 0 : c.restRad;
        c.w = 0;
        c.s = 0;
        c.v = 0;
        applyArchAndTurn(c);
      });
      railV = 0;
      railAcc = 0;
      running = false;
      rafId = 0;
      return;
    }

    rafId = requestAnimationFrame(tick);
  };

  // Event listeners
  const onScroll = () => wake();

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    isDragging = true;
    dragPointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartLeft = scrollerEl.scrollLeft;
    dragMoved = false;
    flingV = 0;
    edgeTarget = 0;
  };

  const onPointerMove = (e) => {
    if (e.pointerType === 'mouse' && isDragging && e.pointerId === dragPointerId) {
      const dx = e.clientX - dragStartX;
      if (!dragMoved && Math.abs(dx) > 4) {
        dragMoved = true;
        try {
          scrollerEl.setPointerCapture(dragPointerId);
        } catch {
          // ignore
        }
      }
      if (dragMoved) {
        scrollerEl.scrollLeft = dragStartLeft - dx;
        wake();
      }
      return;
    }

    // Edge-run cursor zones (non-touch)
    if (e.pointerType !== 'touch' && !isDragging) {
      const rect = scrollerEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const zone = Math.min(140, 0.18 * rect.width);
      if (x >= 0 && x < zone) {
        const d = (zone - x) / zone;
        edgeTarget = -720 * d * d;
        wake();
      } else if (x <= rect.width && x > rect.width - zone) {
        const d = (x - (rect.width - zone)) / zone;
        edgeTarget = 720 * d * d;
        wake();
      } else {
        edgeTarget = 0;
      }
    }
  };

  const endMouseDrag = (e) => {
    if (!isDragging || (e.pointerId !== undefined && e.pointerId !== dragPointerId)) return;
    if (dragMoved) {
      flingV = railV;
      swallowNextClick = true;
      setTimeout(() => {
        swallowNextClick = false;
      }, 60);
    }
    isDragging = false;
    dragPointerId = null;
    dragMoved = false;
    wake();
  };

  const onPointerLeave = () => {
    edgeTarget = 0;
  };

  const onClickCapture = (e) => {
    if (swallowNextClick) {
      e.preventDefault();
      e.stopPropagation();
      swallowNextClick = false;
    }
  };

  const cardCleanups = cards.map((c) => {
    const onEnter = () => {
      c.hovered = true;
      if (onFocusChange) onFocusChange(c.id);
      wake();
    };
    const onLeave = () => {
      c.hovered = false;
      wake();
    };
    const onFocus = () => {
      c.focusVisible = c.el.matches(':focus-visible');
      if (onFocusChange) onFocusChange(c.id);
      wake();
    };
    const onBlur = () => {
      c.focusVisible = false;
      wake();
    };

    let lastTapTime = 0;
    const onPointerUpCard = (e) => {
      if (e.pointerType === 'touch') {
        lastTapTime = performance.now();
      }
    };

    const onClickCard = (e) => {
      if (swallowNextClick) {
        e.preventDefault();
        return;
      }
      const isRecentTouch = performance.now() - lastTapTime < 500;
      if (isRecentTouch) {
        // Option A: First tap pins/turns to 0deg; second tap opens
        if (!c.pinned) {
          e.preventDefault();
          setPinnedCard(c);
          wake();
          return;
        }
      }
      if (onNavigate) {
        e.preventDefault();
        onNavigate(c.destination);
      }
    };

    c.el.addEventListener('pointerenter', onEnter);
    c.el.addEventListener('pointerleave', onLeave);
    c.el.addEventListener('focus', onFocus);
    c.el.addEventListener('blur', onBlur);
    c.el.addEventListener('pointerup', onPointerUpCard);
    c.el.addEventListener('click', onClickCard);

    return () => {
      c.el.removeEventListener('pointerenter', onEnter);
      c.el.removeEventListener('pointerleave', onLeave);
      c.el.removeEventListener('focus', onFocus);
      c.el.removeEventListener('blur', onBlur);
      c.el.removeEventListener('pointerup', onPointerUpCard);
      c.el.removeEventListener('click', onClickCard);
    };
  });

  const onDocPointerDown = (e) => {
    if (!scrollerEl.contains(e.target)) {
      setPinnedCard(null);
      wake();
    }
  };

  const onResize = () => {
    measure();
    cards.forEach(applyArchAndTurn);
  };

  scrollerEl.addEventListener('scroll', onScroll, { passive: true });
  scrollerEl.addEventListener('pointerdown', onPointerDown);
  scrollerEl.addEventListener('pointermove', onPointerMove);
  scrollerEl.addEventListener('pointerup', endMouseDrag);
  scrollerEl.addEventListener('pointercancel', endMouseDrag);
  scrollerEl.addEventListener('pointerleave', onPointerLeave);
  scrollerEl.addEventListener('click', onClickCapture, true);
  document.addEventListener('pointerdown', onDocPointerDown);
  window.addEventListener('resize', onResize);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    scrollerEl.removeEventListener('scroll', onScroll);
    scrollerEl.removeEventListener('pointerdown', onPointerDown);
    scrollerEl.removeEventListener('pointermove', onPointerMove);
    scrollerEl.removeEventListener('pointerup', endMouseDrag);
    scrollerEl.removeEventListener('pointercancel', endMouseDrag);
    scrollerEl.removeEventListener('pointerleave', onPointerLeave);
    scrollerEl.removeEventListener('click', onClickCapture, true);
    document.removeEventListener('pointerdown', onDocPointerDown);
    window.removeEventListener('resize', onResize);
    cardCleanups.forEach((fn) => fn());
  };
}
