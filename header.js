(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let lastY = window.scrollY;
  let pointerNearTop = false;
  const TOP_ZONE = 110;

  function setHidden(hidden) {
    header.classList.toggle('header-hidden', hidden);
  }

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const goingDown = y > lastY;

    if (pointerNearTop || y <= 100) {
      setHidden(false);
    } else if (goingDown) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    lastY = y;
  }, { passive: true });

  document.addEventListener('mousemove', (e) => {
    const near = e.clientY <= TOP_ZONE;
    if (near !== pointerNearTop) {
      pointerNearTop = near;
      if (near) setHidden(false);
    }
  });

  document.addEventListener('mouseleave', () => {
    pointerNearTop = false;
  });
})();
