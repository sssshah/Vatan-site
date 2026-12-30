(function() {
  const ticker = document.getElementById('nyeTicker');
  if (!ticker) return;
  const expires = Date.parse('2026-12-31T23:00:00-05:00');
  const control = ticker.querySelector('.nye-ticker-control');
  function updateVisibility() {
    ticker.hidden = Date.now() >= expires;
  }
  updateVisibility();
  if (!ticker.hidden) setTimeout(updateVisibility, expires - Date.now());
  document.addEventListener('visibilitychange', updateVisibility);
  const link = ticker.querySelector('.nye-ticker-link');
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal === 'function') {
    dialog.className = 'nye-flyer-dialog';
    dialog.setAttribute('aria-label', 'New Year’s Eve Grand Buffet flyer');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'nye-flyer-close';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close flyer');
    const image = document.createElement('img');
    image.src = link.href;
    image.alt = 'New Year’s Eve Grand Buffet flyer for Edison and East Windsor';
    dialog.append(close, image);
    document.body.append(dialog);
    let previousOverflow = '';
    link.addEventListener('click', function(event) {
      event.preventDefault();
      previousOverflow = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      close.focus();
    });
    close.addEventListener('click', function() { dialog.close(); });
    dialog.addEventListener('click', function(event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function() {
      document.body.style.overflow = previousOverflow;
      link.focus();
    });
  }
  control.addEventListener('click', function() {
    const paused = ticker.classList.toggle('is-paused');
    control.textContent = paused ? '▶' : 'Ⅱ';
    control.setAttribute('aria-label', paused ? 'Resume ticker animation' : 'Pause ticker animation');
  });
})();
