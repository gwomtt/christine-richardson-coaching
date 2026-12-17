(() => {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // A section peeking into the bottom of the screen should still reveal on scroll.
  const viewportHeight = document.documentElement.clientHeight;
  const inset = Math.round(viewportHeight * 0.12);
  const revealEdge = viewportHeight - inset;
  const sections = [...document.querySelectorAll('main > .band > .wrap')]
    .filter(section => section.getBoundingClientRect().top >= revealEdge);
  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (target.matches(':focus-within')) return;
      const clear = (event) => {
        if (event.target !== target || event.animationName !== 'section-glide-in') return;
        target.classList.remove('section-glide');
        target.removeEventListener('animationend', clear);
        target.removeEventListener('animationcancel', clear);
      };
      target.addEventListener('animationend', clear);
      target.addEventListener('animationcancel', clear);
      target.classList.add('section-glide');
    });
  }, { rootMargin: `0px 0px -${inset}px 0px`, threshold: 0 });

  sections.forEach(section => observer.observe(section));
})();
