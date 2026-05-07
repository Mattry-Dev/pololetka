// ─── Cursor background glow ───────────────────────────────────────────────────
(function () {
  const glow = document.querySelector('.cursor-glow');
  if (!glow) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let hasEntered = false;

  document.addEventListener('mouseenter', function () {
    glow.classList.add('is-visible');
  });

  document.addEventListener('mouseleave', function () {
    glow.classList.remove('is-visible');
    hasEntered = false;
  });

  document.addEventListener('mousemove', function (e) {
    if (!hasEntered) {
      currentX = e.clientX;
      currentY = e.clientY;
      hasEntered = true;
      glow.classList.add('is-visible');
    }
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function lerp(a, b, t) { return a + (b - a) * t; }

  (function tick() {
    currentX = lerp(currentX, targetX, 0.08);
    currentY = lerp(currentY, targetY, 0.08);
    document.documentElement.style.setProperty('--glow-x', currentX + 'px');
    document.documentElement.style.setProperty('--glow-y', currentY + 'px');
    requestAnimationFrame(tick);
  }());
}());
