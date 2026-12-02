(() => {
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
  if ('IntersectionObserver' in window) {
    const nav = [...document.querySelectorAll('nav a')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          nav.forEach(link => link.classList.toggle('active', new URL(link.href).hash === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
  }
})();
