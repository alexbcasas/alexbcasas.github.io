(() => {
  document.documentElement.classList.add('motion-ready');
  const clock = document.querySelector('[data-barcelona-time]');
  const updateClock = () => {
    if (!clock) return;
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
  };
  updateClock();
  if (clock) setInterval(updateClock, 30000);
  document.querySelectorAll('[data-duration-start]').forEach(el => {
    const start = new Date(el.dataset.durationStart + 'T00:00:00Z');
    const end = el.dataset.durationEnd ? new Date(el.dataset.durationEnd + 'T00:00:00Z') : new Date();
    const months = Math.max(0, (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth());
    const years = Math.floor(months / 12), rest = months % 12;
    el.textContent = [years ? `${years} ${years === 1 ? 'year' : 'years'}` : '', rest ? `${rest} ${rest === 1 ? 'month' : 'months'}` : ''].filter(Boolean).join(' ') || 'Less than a month';
  });
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const nav = [...document.querySelectorAll('nav a')];
  const sections = [...document.querySelectorAll('.hero, section[id]')];
  const progress = document.querySelector('.page-progress');
  let framePending = false;
  const updatePosition = () => {
    framePending = false;
    const distance = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0})`;
    const current = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .35).at(-1);
    nav.forEach(link => {
      const active = Boolean(current?.id && new URL(link.href).hash === `#${current.id}`);
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const queuePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(updatePosition);
  };
  addEventListener('scroll', queuePosition, { passive: true });
  addEventListener('resize', queuePosition);
  addEventListener('load', queuePosition);
  document.addEventListener('toggle', queuePosition, true);
  updatePosition();

  document.querySelectorAll('[data-project-explorer]').forEach(explorer => {
    const list = explorer.querySelector('[data-project-tabs]');
    const tabs = [...list.querySelectorAll('button')];
    const panels = [...explorer.querySelectorAll('[data-project-panel]')];
    if (!tabs.length || tabs.length !== panels.length) return;
    let selectedIndex = 0;
    const indicator = document.createElement('span');
    indicator.className = 'project-tab-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    list.append(indicator);
    const alignIndicator = () => {
      const tab = tabs[selectedIndex];
      indicator.style.width = `${tab.offsetWidth}px`;
      indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    const select = (index, focus = false, animate = true) => {
      if (animate && index === selectedIndex) return;
      const direction = index > selectedIndex ? 1 : -1;
      selectedIndex = index;
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus();
      if (animate && !motionPreference.matches) {
        panels[index].getAnimations().forEach(animation => animation.cancel());
        panels[index].animate([
          { opacity: .3, transform: `translateX(${direction * 24}px)` },
          { opacity: 1, transform: 'none' }
        ], { duration: 300, easing: 'cubic-bezier(.16, 1, .3, 1)' });
      }
      alignIndicator();
      queuePosition();
    };
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-orientation', 'horizontal');
    tabs.forEach((tab, index) => {
      tab.setAttribute('role', 'tab');
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', event => {
        const keys = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
        if (!(event.key in keys)) return;
        event.preventDefault();
        select(keys[event.key], true);
      });
    });
    explorer.classList.add('is-interactive');
    list.hidden = false;
    select(0, false, false);
    addEventListener('resize', alignIndicator);
    document.fonts?.ready.then(alignIndicator);

    // Let vertical scrolling and pinch zoom remain native. Only a clear horizontal
    // touch gesture changes the selected project, without opening its link.
    const surface = explorer.querySelector('.rogue-project-grid');
    let gesture = null;
    let suppressClickUntil = 0;
    surface.addEventListener('pointerdown', event => {
      if (event.isPrimary && event.pointerType === 'touch') gesture = { x: event.clientX, y: event.clientY };
    });
    surface.addEventListener('pointercancel', () => { gesture = null; });
    surface.addEventListener('pointerup', event => {
      if (!gesture || event.pointerType !== 'touch') return;
      const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
      gesture = null;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      suppressClickUntil = performance.now() + 400;
      select((selectedIndex + (dx < 0 ? 1 : tabs.length - 1)) % tabs.length);
    });
    surface.addEventListener('click', event => {
      if (event.detail && performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
  });
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      const entering = entries.filter(entry => entry.isIntersecting);
      entering.forEach((entry, index) => {
        if (!motionPreference.matches) entry.target.animate([
          { opacity: .25, transform: 'translateY(24px)' },
          { opacity: 1, transform: 'none' }
        ], { duration: 550, delay: Math.min(index, 3) * 65, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' });
        reveal.unobserve(entry.target);
      });
    }, { threshold: .12 });
    document.querySelectorAll('.section-heading, .work-item, .entry, .race-list > li').forEach(item => reveal.observe(item));
  }
  if ('IntersectionObserver' in window && !CSS.supports('animation-timeline: view()')) {
    const panels = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (!motionPreference.matches && innerWidth >= 960) {
          entry.target.animate([
            { opacity: .25, transform: 'translateY(40px) scale(.98)' },
            { opacity: 1, transform: 'none' }
          ], { duration: 600, easing: 'cubic-bezier(.16, 1, .3, 1)' });
        }
        panels.unobserve(entry.target);
      });
    }, { threshold: .15 });
    document.querySelectorAll('.project-visual').forEach(panel => panels.observe(panel));
  }
  motionPreference.addEventListener('change', event => {
    if (event.matches) document.getAnimations().forEach(animation => animation.cancel());
  });
})();
