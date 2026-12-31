(() => {
  'use strict';

  const SLIDE_MS = 7000;
  const BAR_SEC = (60 / 124) * 4;
  const LOOP_START_SEC = 16 * BAR_SEC;
  const LOOP_END_SEC = 32 * BAR_SEC;
  const TARGET_VOLUME = 0.48;

  const body = document.body;
  const slides = Array.from(document.querySelectorAll('.slide'));
  const progressRail = document.getElementById('progressRail');
  const slideNum = document.getElementById('slideNum');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnPlayPause = document.getElementById('btnPlayPause');
  const iconPause = document.getElementById('iconPause');
  const iconPlay = document.getElementById('iconPlay');
  const btnAudio = document.getElementById('btnAudio');
  const iconAudioOff = document.getElementById('iconAudioOff');
  const iconAudioOn = document.getElementById('iconAudioOn');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const iconExpand = document.getElementById('iconExpand');
  const iconCompress = document.getElementById('iconCompress');
  const bgMusic = document.getElementById('bgMusic');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let current = 0;
  let isPlaying = true;
  let timer = null;
  let demoTimers = [];

  function clearDemoTimers() {
    demoTimers.forEach((id) => clearTimeout(id));
    demoTimers = [];
    body.classList.remove('is-light-mode', 'is-theme-demo');
    const backdrop = document.getElementById('demoBackdrop');
    if (backdrop) {
      backdrop.classList.remove('is-visible');
      backdrop.style.backgroundImage = '';
    }
    body.style.removeProperty('--accent');
    body.style.removeProperty('--accent-rgb');
    body.style.removeProperty('--wave-a');
    body.style.removeProperty('--wave-b');
    body.style.removeProperty('--wave-c');
    body.style.removeProperty('--bg');
    document.querySelectorAll('.theme-card').forEach((c) => {
      c.classList.remove('is-demo-active', 'is-demo-dim');
    });
    const caption = document.getElementById('themeDemoCaption');
    if (caption) caption.innerHTML = 'Y también puedes <strong>crear tus propios temas</strong> con colores personalizados y guardarlos en tu perfil.';
    const modeHeadline = document.getElementById('modeHeadline');
    if (modeHeadline) modeHeadline.textContent = 'Modo oscuro y claro';
  }

  function runThemeDemo(onDone) {
    const cards = Array.from(document.querySelectorAll('#themeGrid .theme-card'));
    const caption = document.getElementById('themeDemoCaption');
    if (!cards.length || prefersReducedMotion) {
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    body.classList.add('is-theme-demo');
    const STEP_MS = 1000;
    cards.forEach((card, idx) => {
      const tid = setTimeout(() => {
        cards.forEach((c) => {
          c.classList.toggle('is-demo-active', c === card);
          c.classList.toggle('is-demo-dim', c !== card);
        });
        body.style.setProperty('--accent', card.dataset.swAccent || '#b8f28a');
        body.style.setProperty('--accent-rgb', card.dataset.swRgb || '184,242,138');
        body.style.setProperty('--wave-a', card.dataset.swA || '#6b52ff');
        body.style.setProperty('--wave-b', card.dataset.swB || '#53e295');
        body.style.setProperty('--wave-c', card.dataset.swC || '#f5d88f');
        body.style.setProperty('--bg', card.dataset.swBg || '#121212');
        body.classList.toggle('is-light-mode', card.dataset.swLight === 'true');
        const backdrop = document.getElementById('demoBackdrop');
        if (backdrop) {
          if (card.dataset.swImg) {
            backdrop.style.backgroundImage = `url('${card.dataset.swImg}')`;
            backdrop.classList.add('is-visible');
          } else {
            backdrop.classList.remove('is-visible');
          }
        }
        if (caption) {
          const name = card.querySelector('span')?.textContent || '';
          caption.innerHTML = `Aplicando tema: <strong>${name}</strong>`;
        }
      }, 260 + idx * STEP_MS);
      demoTimers.push(tid);
    });
    const endTid = setTimeout(() => {
      clearDemoTimers();
      if (isPlaying) onDone();
    }, 260 + cards.length * STEP_MS + 950);
    demoTimers.push(endTid);
  }

  function runModeDemo(onDone) {
    const headline = document.getElementById('modeHeadline');
    if (prefersReducedMotion) {
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    demoTimers.push(setTimeout(() => {
      body.classList.add('is-light-mode');
      if (headline) headline.textContent = 'Modo claro';
    }, 1500));
    demoTimers.push(setTimeout(() => {
      body.classList.remove('is-light-mode');
      if (headline) headline.textContent = 'Modo oscuro';
    }, 4300));
    demoTimers.push(setTimeout(() => {
      clearDemoTimers();
      if (isPlaying) onDone();
    }, 6400));
  }

  function runNewsDemo(onDone) {
    const items = Array.from(document.querySelectorAll('#newsList .news-item'));
    if (!items.length || prefersReducedMotion) {
      items.forEach((it) => it.classList.add('is-shown'));
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    items.forEach((it) => it.classList.remove('is-shown', 'is-reading'));
    const STEP = 2100;
    items.forEach((item, idx) => {
      demoTimers.push(setTimeout(() => {
        items.forEach((it, j) => {
          it.classList.toggle('is-shown', j <= idx);
          it.classList.toggle('is-reading', j === idx);
        });
      }, 200 + idx * STEP));
    });
    demoTimers.push(setTimeout(() => {
      if (isPlaying) onDone();
    }, 200 + items.length * STEP + 600));
  }

  // Audio state (single-deck clean 16-bar loop — no overlap)
  let isMusicOn = false;
  let loopMonitor = null;
  let fadeTimer = null;

  function buildRail() {
    if (!progressRail) return;
    progressRail.innerHTML = '';
    progressRail.style.gridTemplateColumns = `repeat(${slides.length}, 1fr)`;
    slides.forEach((_, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'progress-seg';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', `Ir a diapositiva ${idx + 1}`);
      b.addEventListener('click', () => goTo(idx));
      progressRail.appendChild(b);
    });
  }

  function updateRail() {
    if (!progressRail) return;
    Array.from(progressRail.children).forEach((seg, idx) => {
      seg.classList.remove('is-done', 'is-current', 'is-playing');
      seg.setAttribute('aria-selected', String(idx === current));
      if (idx < current) seg.classList.add('is-done');
      if (idx === current) {
        seg.classList.add('is-current');
        if (isPlaying && !prefersReducedMotion) {
          void seg.offsetWidth;
          seg.classList.add('is-playing');
        }
      }
    });
  }

  function animateCounter(el) {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    if (el._raf) cancelAnimationFrame(el._raf);
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 620);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(t >= 1 ? target : Math.round(target * eased));
      if (t < 1) el._raf = requestAnimationFrame(step);
      else el._raf = null;
    };
    el._raf = requestAnimationFrame(step);
  }

  function schedule() {
    clearTimeout(timer);
    if (!isPlaying) return;
    const demo = slides[current]?.dataset.demo;
    if (demo === 'themes' || demo === 'mode' || demo === 'news') return;
    timer = setTimeout(() => {
      goTo((current + 1) % slides.length);
    }, SLIDE_MS);
  }

  function goTo(index) {
    clearTimeout(timer);
    clearDemoTimers();
    const next = (index + slides.length) % slides.length;
    const prev = current;
    const goingBack = (index < prev) && !(prev === slides.length - 1 && next === 0);
    current = next;

    const theme = slides[next].dataset.theme || 'cover';
    body.dataset.theme = theme;

    slides.forEach((s, idx) => {
      s.classList.remove('is-leaving-next', 'is-leaving-prev', 'from-left');
      const active = idx === next;
      if (idx === prev && prev !== next && !prefersReducedMotion) {
        s.classList.add(goingBack ? 'is-leaving-prev' : 'is-leaving-next');
      }
      if (active && goingBack && !prefersReducedMotion) {
        s.classList.add('from-left');
        void s.offsetWidth;
        s.classList.remove('from-left');
      }
      s.classList.toggle('is-active', active);
      s.setAttribute('aria-hidden', String(!active));
      if (active) s.querySelectorAll('[data-count]').forEach(animateCounter);
    });

    slideNum.textContent = `${String(next + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    updateRail();
    const demo = slides[next].dataset.demo;
    if (demo === 'themes') {
      runThemeDemo(() => goTo((current + 1) % slides.length));
    } else if (demo === 'mode') {
      runModeDemo(() => goTo((current + 1) % slides.length));
    } else if (demo === 'news') {
      runNewsDemo(() => goTo((current + 1) % slides.length));
    } else {
      schedule();
    }
  }

  function setHidden(el, shouldHide) {
    if (!el) return;
    el.toggleAttribute('hidden', Boolean(shouldHide));
  }

  function setPlaying(next) {
    isPlaying = next;
    if (btnPlayPause) {
      btnPlayPause.setAttribute('aria-pressed', String(isPlaying));
      btnPlayPause.setAttribute('aria-label', isPlaying ? 'Pausar bucle' : 'Reanudar bucle');
    }
    setHidden(iconPause, !isPlaying);
    setHidden(iconPlay, isPlaying);
    updateRail();
    schedule();
  }

  function updateAudioUI() {
    if (!btnAudio) return;
    btnAudio.setAttribute('aria-pressed', String(isMusicOn));
    btnAudio.setAttribute('aria-label', isMusicOn ? 'Silenciar música' : 'Activar música');
    setHidden(iconAudioOff, isMusicOn);
    setHidden(iconAudioOn, !isMusicOn);
  }

  async function toggleMusic() {
    if (!bgMusic) return;
    clearInterval(fadeTimer);
    if (isMusicOn) {
      isMusicOn = false;
      clearInterval(loopMonitor);
      updateAudioUI();
      const startVol = bgMusic.volume;
      const t0 = performance.now();
      fadeTimer = setInterval(() => {
        const p = Math.min(1, (performance.now() - t0) / 240);
        bgMusic.volume = Math.max(0, startVol * (1 - p));
        if (p >= 1) {
          clearInterval(fadeTimer);
          bgMusic.pause();
        }
      }, 25);
    } else {
      try {
        bgMusic.volume = 0;
        await bgMusic.play();
        isMusicOn = true;
        updateAudioUI();
        fadeTimer = setInterval(() => {
          if (bgMusic.volume >= TARGET_VOLUME - 0.03) {
            bgMusic.volume = TARGET_VOLUME;
            clearInterval(fadeTimer);
          } else {
            bgMusic.volume = Math.min(TARGET_VOLUME, bgMusic.volume + 0.04);
          }
        }, 30);
        clearInterval(loopMonitor);
        loopMonitor = setInterval(() => {
          if (isMusicOn && !bgMusic.paused && bgMusic.currentTime >= LOOP_END_SEC - 0.04) {
            bgMusic.currentTime = LOOP_START_SEC;
          }
        }, 15);
      } catch {
        isMusicOn = false;
        updateAudioUI();
      }
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  document.addEventListener('fullscreenchange', () => {
    const fs = Boolean(document.fullscreenElement);
    if (btnFullscreen) btnFullscreen.setAttribute('aria-pressed', String(fs));
    setHidden(iconExpand, fs);
    setHidden(iconCompress, !fs);
  });

  if (bgMusic) {
    bgMusic.addEventListener('ended', () => {
      if (!isMusicOn) return;
      bgMusic.currentTime = LOOP_START_SEC;
      bgMusic.play().catch(() => {});
    });
  }

  if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1));
  if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1));
  if (btnPlayPause) btnPlayPause.addEventListener('click', () => setPlaying(!isPlaying));
  if (btnAudio) btnAudio.addEventListener('click', toggleMusic);
  if (btnFullscreen) btnFullscreen.addEventListener('click', toggleFullscreen);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goTo(current + 1);
    else if (e.key === 'ArrowLeft') goTo(current - 1);
    else if (e.key === ' ') {
      e.preventDefault();
      setPlaying(!isPlaying);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMusic();
    }
  });

  buildRail();
  goTo(0);
})();
