(() => {
  const atlas = document.querySelector('[data-race-atlas]');
  if (!atlas) return;
  const viewport = atlas.querySelector('[data-map-viewport]');
  const world = atlas.querySelector('[data-map-world]');
  const pins = [...atlas.querySelectorAll('[data-map-city]')];
  const panels = [...atlas.querySelectorAll('[data-city-results]')];
  const controls = atlas.querySelector('[data-map-controls]');
  const status = atlas.querySelector('[data-map-status]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const zoomIn = controls.querySelector('[data-map-zoom="in"]');
  const zoomOut = controls.querySelector('[data-map-zoom="out"]');
  let scale = 1, x = 0, y = 0, drag = null, animation = null;
  const render = () => {
    x = Math.max(viewport.clientWidth * (1 - scale), Math.min(0, x));
    y = Math.max(viewport.clientHeight * (1 - scale), Math.min(0, y));
    world.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    zoomIn.disabled = scale >= 2;
    zoomOut.disabled = scale <= 1;
  };
  const stopAnimation = () => { if (animation) animation.cancel(); animation = null; };
  const zoom = (next, reset = false) => {
    stopAnimation();
    const previous = world.style.transform || 'none';
    const ratio = next / scale;
    x = reset ? 0 : viewport.clientWidth / 2 - (viewport.clientWidth / 2 - x) * ratio;
    y = reset ? 0 : viewport.clientHeight / 2 - (viewport.clientHeight / 2 - y) * ratio;
    scale = next;
    render();
    if (!reduce.matches) animation = world.animate([{ transform: previous }, { transform: world.style.transform }], { duration: 280, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  };
  const select = pin => {
    const city = pin.dataset.mapCity;
    pins.forEach(item => item.setAttribute('aria-pressed', String(item === pin)));
    panels.forEach(panel => { panel.hidden = panel.dataset.cityResults !== city; });
    const panel = panels.find(item => item.dataset.cityResults === city);
    if (!panel) return;
    const name = panel.querySelector('h3').textContent;
    const count = panel.querySelectorAll('.race-list > li').length;
    status.textContent = `${name}: ${count} ${count === 1 ? 'race' : 'races'}.`;
    if (!reduce.matches) {
      panel.getAnimations().forEach(item => item.cancel());
      panel.animate([{ opacity: .35, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 250, easing: 'ease-out' });
    }
  };
  pins.forEach(pin => {
    pin.setAttribute('role', 'button');
    pin.addEventListener('click', event => { event.preventDefault(); select(pin); });
    pin.addEventListener('keydown', event => { if (event.key === ' ') { event.preventDefault(); select(pin); } });
    // Tabbing to a marker should never leave focus clipped outside a zoomed map.
    pin.addEventListener('focus', () => { if (scale > 1 && pin.matches(':focus-visible')) zoom(1, true); });
  });
  zoomIn.addEventListener('click', () => zoom(Math.min(2, scale + .5)));
  zoomOut.addEventListener('click', () => zoom(Math.max(1, scale - .5)));
  controls.querySelector('[data-map-reset]').addEventListener('click', () => zoom(1, true));
  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport) return;
    const movement = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] };
    if (movement[event.key] && scale > 1) {
      event.preventDefault(); stopAnimation();
      x += movement[event.key][0]; y += movement[event.key][1]; render();
    } else if (event.key === '+' || event.key === '=') { event.preventDefault(); zoom(Math.min(2, scale + .5)); }
    else if (event.key === '-') { event.preventDefault(); zoom(Math.max(1, scale - .5)); }
    else if (event.key === 'Escape') zoom(1, true);
  });
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || scale <= 1 || event.target.closest('a,button')) return;
    stopAnimation();
    drag = { startX: event.clientX, startY: event.clientY, x, y };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('is-dragging');
  });
  viewport.addEventListener('pointermove', event => {
    if (!drag) return;
    x = drag.x + event.clientX - drag.startX; y = drag.y + event.clientY - drag.startY; render();
  });
  const endDrag = () => { drag = null; viewport.classList.remove('is-dragging'); };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('lostpointercapture', endDrag);
  addEventListener('resize', render);
  reduce.addEventListener('change', event => { if (event.matches) stopAnimation(); });
  atlas.classList.add('is-interactive');
  controls.hidden = false;
  viewport.setAttribute('aria-description', 'Select a city marker to see races. Use the zoom buttons or plus and minus keys. When zoomed, drag with a mouse or use arrow keys. Escape resets the view.');
  select(pins.find(pin => pin.dataset.mapCity === 'barcelona') || pins[0]);
  render();
})();
