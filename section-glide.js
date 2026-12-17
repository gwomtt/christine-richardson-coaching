(() => {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const sections = [...document.querySelectorAll('main > .band > .wrap')]
    .filter(section => section.getBoundingClientRect().top >= window.innerHeight);
  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (target.matches(':focus-within')) return;
      target.addEventListener('animationend', ({ animationName }) => {
        if (animationName === 'section-glide-in') target.classList.remove('section-glide');
      }, { once: true });
      target.classList.add('section-glide');
    });
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0 });

  sections.forEach(section => observer.observe(section));
})();
