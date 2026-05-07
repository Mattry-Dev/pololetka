document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(TextPlugin);

  const logoLink = document.querySelector('.logo-link');
  const intlogo = document.querySelector('.intlogo');
  const arrowIcon = document.querySelector('.arrow-icon');

  if (!logoLink || !intlogo || !arrowIcon) return;

  logoLink.addEventListener('mouseenter', () => {
    gsap.timeline()
      .to(intlogo, { duration: 0.2, x: -20, opacity: 0, ease: 'power2.in' })
      .set(intlogo, { text: { value: 'domů' }, x: 20 })
      .set(arrowIcon, { display: 'inline-block', opacity: 0, x: 10 })
      .to([intlogo, arrowIcon], { duration: 0.2, x: 0, opacity: 1, ease: 'power2.out' });
  });

  logoLink.addEventListener('mouseleave', () => {
    gsap.timeline()
      .to([intlogo, arrowIcon], { duration: 0.2, x: 20, opacity: 0, ease: 'power2.in' })
      .set(intlogo, { text: { value: 'Matyáš Petr' }, x: -20 })
      .set(arrowIcon, { display: 'none' })
      .to(intlogo, { duration: 0.2, x: 0, opacity: 1, ease: 'power2.out' });
  });
});
