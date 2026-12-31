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
  let demoRafs = [];

  function queueDemo(fn, ms) {
    const id = setTimeout(fn, ms);
    demoTimers.push(id);
    return id;
  }

  function clearDemoTimers() {
    demoTimers.forEach((id) => clearTimeout(id));
    demoTimers = [];
    demoRafs.forEach((id) => cancelAnimationFrame(id));
    demoRafs = [];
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
    document.querySelectorAll('.is-step-active, .is-step-done, .is-sweeping, .is-beaming, .is-role-active, .is-year-active, .is-check-warn, .is-check-ok, .is-cut-filled, .is-member-lit, .is-stat-pop').forEach((el) => {
      el.classList.remove('is-step-active', 'is-step-done', 'is-sweeping', 'is-beaming', 'is-role-active', 'is-year-active', 'is-check-warn', 'is-check-ok', 'is-cut-filled', 'is-member-lit', 'is-stat-pop');
    });
    const caption = document.getElementById('themeDemoCaption');
    if (caption) caption.innerHTML = 'Y también puedes <strong>crear tus propios temas</strong> con colores personalizados y guardarlos en tu perfil.';
    const modeHeadline = document.getElementById('modeHeadline');
    if (modeHeadline) modeHeadline.textContent = 'Modo oscuro y claro';
    const fastFill = document.getElementById('perfFastFill');
    const pdfFill = document.getElementById('perfPdfFill');
    if (fastFill) fastFill.style.transform = 'scaleX(0)';
    if (pdfFill) pdfFill.style.transform = 'scaleX(0)';
    const fastVal = document.getElementById('perfFastVal');
    const pdfVal = document.getElementById('perfPdfVal');
    if (fastVal) fastVal.textContent = '0.0s';
    if (pdfVal) pdfVal.textContent = '0.0s';
  }

  function triggerSweep(id, cls) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function cycleItems(selector, stepMs, labels, statusId, onFinish, extraOnStep) {
    const items = Array.from(document.querySelectorAll(selector));
    const status = statusId ? document.getElementById(statusId) : null;
    if (!items.length || prefersReducedMotion) {
      items.forEach((it) => it.classList.add('is-step-done'));
      if (isPlaying) timer = setTimeout(onFinish, SLIDE_MS);
      return;
    }
    items.forEach((it, idx) => {
      queueDemo(() => {
        items.forEach((el, j) => {
          el.classList.toggle('is-step-active', j === idx);
          el.classList.toggle('is-step-done', j < idx);
        });
        if (status && labels && labels[idx]) status.textContent = labels[idx];
        if (extraOnStep) extraOnStep(idx, it);
      }, 220 + idx * stepMs);
    });
    queueDemo(() => {
      if (isPlaying) onFinish();
    }, 220 + items.length * stepMs + 1100);
  }

  function runProblemDemo(onDone) {
    cycleItems('#problemCols .pillar', 1900, null, null, onDone);
  }

  function runEcosystemDemo(onDone) {
    cycleItems(
      '#ecoList li',
      1950,
      [
        'Capa activa: Backend Laravel 12 MVC',
        'Capa activa: MySQL ACID y claves foráneas',
        'Capa activa: Interfaz responsiva Bootstrap 5'
      ],
      'ecoStatus',
      onDone,
      () => triggerSweep('ecoShot', 'is-sweeping')
    );
  }

  function runMallasUcDemo(onDone) {
    cycleItems(
      '#mallasList li',
      1550,
      [
        'Extrayendo PDF con MallaPdfParser...',
        'Calculando totales TSU e Ingeniería...',
        'Aplicando regla: 0 UC en Trayecto Inicial',
        'Listo para filtrar y exportar PDF / Excel'
      ],
      'mallasStatus',
      onDone,
      (idx) => {
        if (idx === 0 || idx === 2) triggerSweep('mallasShot', 'is-beaming');
      }
    );
  }

  function runHorariosDemo(onDone) {
    const checks = Array.from(document.querySelectorAll('#horarioChecks .check-col'));
    const status = document.getElementById('horarioStatus');
    if (!checks.length || prefersReducedMotion) {
      checks.forEach((c) => c.classList.add('is-check-ok'));
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    triggerSweep('horarioShot', 'is-sweeping');
    queueDemo(() => {
      if (status) status.textContent = 'Detectando posible choque en bloque 07:30 AM...';
      checks[0].classList.add('is-check-warn');
    }, 280);
    checks.forEach((col, idx) => {
      queueDemo(() => {
        col.classList.remove('is-check-warn');
        col.classList.add('is-check-ok');
        triggerSweep('horarioShot', 'is-sweeping');
        if (status) {
          const msgs = [
            'Docente verificado: sin doble carga',
            'Aula / Taller libre: sin solapamiento',
            'Sección confirmada: horario sin choques'
          ];
          status.textContent = msgs[idx];
        }
      }, 1500 + idx * 1450);
    });
    queueDemo(() => {
      if (isPlaying) onDone();
    }, 6400);
  }

  function runAulariosDemo(onDone) {
    const stats = Array.from(document.querySelectorAll('#aulariosStats > div'));
    const dot = document.getElementById('aulaDot');
    const label = document.getElementById('aulaLabel');
    const states = [
      { text: 'Estado: Operativo', color: '#34d399' },
      { text: 'Estado: Dañado', color: '#f87171' },
      { text: 'Estado: Faltante', color: '#fbbf24' },
      { text: 'Estado: Mantenimiento', color: '#38bdf8' }
    ];
    if (prefersReducedMotion) {
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    states.forEach((st, idx) => {
      queueDemo(() => {
        stats.forEach((el, j) => {
          el.classList.toggle('is-step-active', j === idx);
          el.classList.toggle('is-step-done', j < idx);
        });
        if (dot) {
          dot.style.background = st.color;
          dot.style.boxShadow = `0 0 14px ${st.color}`;
        }
        if (label) label.textContent = st.text;
        triggerSweep('aulaShot', 'is-sweeping');
      }, 250 + idx * 1500);
    });
    queueDemo(() => {
      if (isPlaying) onDone();
    }, 6700);
  }

  function runPlanifDemo(onDone) {
    const segs = Array.from(document.querySelectorAll('.cuts-seg'));
    const list = Array.from(document.querySelectorAll('#planifList li'));
    const status = document.getElementById('planifStatus');
    const msgs = [
      'Corte I · 25% completado',
      'Corte II · 50% completado',
      'Corte III · 75% completado',
      'Corte IV · 100% Acuerdo firmado'
    ];
    if (prefersReducedMotion) {
      segs.forEach((s) => s.classList.add('is-cut-filled'));
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    segs.forEach((seg, idx) => {
      queueDemo(() => {
        seg.classList.add('is-cut-filled');
        list.forEach((el, j) => {
          el.classList.toggle('is-step-active', j === idx);
          el.classList.toggle('is-step-done', j < idx);
        });
        if (status) status.textContent = msgs[idx];
        triggerSweep('planifShot', 'is-sweeping');
      }, 260 + idx * 1450);
    });
    queueDemo(() => {
      if (isPlaying) onDone();
    }, 6800);
  }

  function runSecurityDemo(onDone) {
    const roles = Array.from(document.querySelectorAll('#roleStrip .role-step'));
    const secList = Array.from(document.querySelectorAll('#secList li'));
    const statusText = document.getElementById('secStatusText');
    const msgs = [
      'Permisos activos: Coordinador (acceso total)',
      'Permisos activos: Administrativo (gestión operativa)',
      'Permisos activos: Docente (vista y planificaciones)'
    ];
    if (prefersReducedMotion) {
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    roles.forEach((r, idx) => {
      queueDemo(() => {
        roles.forEach((el, j) => el.classList.toggle('is-role-active', j === idx));
        secList.forEach((el, j) => {
          el.classList.toggle('is-step-active', j === idx);
          el.classList.toggle('is-step-done', j < idx);
        });
        if (statusText) statusText.textContent = msgs[idx];
        if (idx === 2) triggerSweep('secShot', 'is-beaming');
      }, 260 + idx * 1900);
    });
    queueDemo(() => {
      if (isPlaying) onDone();
    }, 6600);
  }

  function animateSpeedBar(fillEl, valEl, durationMs, targetVal, scaleRatio) {
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      if (fillEl) fillEl.style.transform = `scaleX(${(eased * scaleRatio).toFixed(4)})`;
      if (valEl) valEl.textContent = t >= 1 ? `< ${targetVal.toFixed(1)}s` : `${(targetVal * eased).toFixed(1)}s`;
      if (t < 1) {
        demoRafs.push(requestAnimationFrame(tick));
      }
    };
    demoRafs.push(requestAnimationFrame(tick));
  }

  function runPerfDemo(onDone) {
    const fastFill = document.getElementById('perfFastFill');
    const pdfFill = document.getElementById('perfPdfFill');
    const fastVal = document.getElementById('perfFastVal');
    const pdfVal = document.getElementById('perfPdfVal');
    if (prefersReducedMotion) {
      if (fastFill) fastFill.style.transform = 'scaleX(0.48)';
      if (pdfFill) pdfFill.style.transform = 'scaleX(0.95)';
      if (fastVal) fastVal.textContent = '< 1.2s';
      if (pdfVal) pdfVal.textContent = '< 2.5s';
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    triggerSweep('perfShot', 'is-sweeping');
    queueDemo(() => {
      animateSpeedBar(fastFill, fastVal, 1100, 1.2, 0.52);
      animateSpeedBar(pdfFill, pdfVal, 2100, 2.5, 0.96);
    }, 300);
    cycleItems('#perfList li', 1800, null, null, onDone);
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
      queueDemo(() => {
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
    });
    queueDemo(() => {
      clearDemoTimers();
      if (isPlaying) onDone();
    }, 260 + cards.length * STEP_MS + 950);
  }

  function runModeDemo(onDone) {
    const headline = document.getElementById('modeHeadline');
    if (prefersReducedMotion) {
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    queueDemo(() => {
      body.classList.add('is-light-mode');
      if (headline) headline.textContent = 'Modo claro';
    }, 1500);
    queueDemo(() => {
      body.classList.remove('is-light-mode');
      if (headline) headline.textContent = 'Modo oscuro';
    }, 4300);
    queueDemo(() => {
      clearDemoTimers();
      if (isPlaying) onDone();
    }, 6400);
  }

  function runNewsDemo(onDone) {
    const items = Array.from(document.querySelectorAll('#newsList .news-item'));
    if (!items.length || prefersReducedMotion) {
      items.forEach((it) => it.classList.add('is-shown'));
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    items.forEach((it) => it.classList.remove('is-shown', 'is-reading'));
    const STEP = 2000;
    items.forEach((item, idx) => {
      queueDemo(() => {
        items.forEach((it, j) => {
          it.classList.toggle('is-shown', j <= idx);
          it.classList.toggle('is-reading', j === idx);
        });
      }, 200 + idx * STEP);
    });
    queueDemo(() => {
      if (isPlaying) onDone();
    }, 200 + items.length * STEP + 700);
  }

  function runMallasHistDemo(onDone) {
    const years = Array.from(document.querySelectorAll('#yearTrack .year-step'));
    const list = Array.from(document.querySelectorAll('#histList li'));
    if (prefersReducedMotion) {
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    years.forEach((y, idx) => {
      queueDemo(() => {
        years.forEach((el, j) => el.classList.toggle('is-year-active', j === idx));
        list.forEach((el, j) => {
          el.classList.toggle('is-step-active', j === idx);
          el.classList.toggle('is-step-done', j < idx);
        });
        triggerSweep('histShot', 'is-sweeping');
      }, 240 + idx * 1850);
    });
    queueDemo(() => {
      if (isPlaying) onDone();
    }, 6500);
  }

  function runImpactDemo(onDone) {
    cycleItems('#impactCols .stat-col', 1350, null, null, onDone);
  }

  function runWrappedDemo(onDone) {
    const stats = Array.from(document.querySelectorAll('#wrappedTri .wrapped-stat'));
    if (prefersReducedMotion) {
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    stats.forEach((st, idx) => {
      queueDemo(() => {
        stats.forEach((el, j) => el.classList.toggle('is-stat-pop', j === idx));
      }, 300 + idx * 1650);
    });
    queueDemo(() => {
      if (isPlaying) onDone();
    }, 6400);
  }

  function runTeamDemo(onDone) {
    const members = Array.from(document.querySelectorAll('#teamRow span'));
    if (prefersReducedMotion) {
      if (isPlaying) timer = setTimeout(onDone, SLIDE_MS);
      return;
    }
    members.forEach((m, idx) => {
      queueDemo(() => {
        members.forEach((el, j) => el.classList.toggle('is-member-lit', j === idx));
      }, 450 + idx * 1050);
    });
    queueDemo(() => {
      members.forEach((el) => el.classList.add('is-member-lit'));
    }, 450 + members.length * 1050);
    queueDemo(() => {
      if (isPlaying) onDone();
    }, 450 + members.length * 1050 + 1600);
  }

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
      const t = Math.min(1, (now - start) / 680);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(t >= 1 ? target : Math.round(target * eased));
      if (t < 1) el._raf = requestAnimationFrame(step);
      else el._raf = null;
    };
    el._raf = requestAnimationFrame(step);
  }

  const DEMO_HANDLERS = {
    horarios: runHorariosDemo,
    perf: runPerfDemo,
    themes: runThemeDemo,
    mode: runModeDemo,
    news: runNewsDemo,
    impact: runImpactDemo,
    wrapped: runWrappedDemo,
    team: runTeamDemo
  };

  function schedule() {
    clearTimeout(timer);
    if (!isPlaying) return;
    const demo = slides[current]?.dataset.demo;
    if (demo && DEMO_HANDLERS[demo]) return;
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
    const handler = demo && DEMO_HANDLERS[demo];
    if (handler) {
      handler(() => goTo((current + 1) % slides.length));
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
    if (!isPlaying) {
      clearTimeout(timer);
    } else {
      const demo = slides[current]?.dataset.demo;
      const handler = demo && DEMO_HANDLERS[demo];
      if (handler) {
        clearDemoTimers();
        handler(() => goTo((current + 1) % slides.length));
      } else {
        schedule();
      }
    }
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
