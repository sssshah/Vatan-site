(function() {
  const ticker = document.getElementById('nyeTicker');
  if (!ticker) return;
  const expires = Date.parse('2027-01-01T22:00:00-05:00');
  const control = ticker.querySelector('.nye-ticker-control');
  function updateVisibility() {
    ticker.hidden = Date.now() >= expires;
  }
  updateVisibility();
  // Refresh the specials once at the cutoff so open pages pick up the
  // restored Friday locations and remove the one-day New Year special.
  if (!ticker.hidden) {
    function refreshAtCutoff() {
      const remaining = expires - Date.now();
      if (remaining > 0) {
        setTimeout(refreshAtCutoff, Math.min(remaining, 2147483647));
        return;
      }
      updateVisibility();
      window.location.reload();
    }
    setTimeout(refreshAtCutoff, Math.min(expires - Date.now(), 2147483647));
    document.addEventListener('visibilitychange', function() {
      if (!document.hidden && Date.now() >= expires) refreshAtCutoff();
    });
  }
  document.addEventListener('visibilitychange', updateVisibility);
  const link = ticker.querySelector('.nye-ticker-link');
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal === 'function') {
    dialog.className = 'nye-flyer-dialog';
    dialog.setAttribute('aria-label', 'New Year Special buffet flyer');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'nye-flyer-close';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close flyer');
    const image = document.createElement('img');
    image.src = link.href;
    image.alt = 'New Year Special buffet flyer for Edison';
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
