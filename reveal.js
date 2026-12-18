if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    const entering = entries.filter((entry) => entry.isIntersecting);
    for (const [index, { target }] of entering.entries()) {
      target.style.setProperty('--reveal-delay', `${Math.min(index, 3) * 45}ms`);
      target.classList.replace('reveal-pending', 'reveal-visible');
      observer.unobserve(target);
    }
  });

  const belowFold = [...document.querySelectorAll('[data-reveal]')]
    .filter((item) => item.getBoundingClientRect().top >= window.innerHeight);
  for (const item of belowFold) {
    item.classList.add('reveal-pending');
    revealObserver.observe(item);
  }
}
