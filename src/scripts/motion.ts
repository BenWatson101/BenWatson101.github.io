import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('[data-hero-line]', {
      yPercent: 13, opacity: 0, duration: .85, stagger: .09, ease: 'power3.out'
    });

    gsap.to('.scroll-progress', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: .25 }
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((heading) => {
      gsap.from(heading, {
        y: 22, duration: .7, ease: 'power3.out',
        scrollTrigger: { trigger: heading, start: 'top 92%', once: true }
      });
    });

    const ellipses = gsap.utils.toArray<SVGEllipseElement>('[data-study-ellipse]');
    gsap.from(ellipses, {
      x: (i) => (4 - i) * 11, ease: 'none',
      scrollTrigger: { trigger: '.cognate-drawing', start: 'top 92%', end: 'center 59%', scrub: .6 }
    });
  });

  media.add('(min-width: 961px) and (prefers-reduced-motion: no-preference)', () => {
    const discs = gsap.utils.toArray<SVGGElement>('[data-disc]');
    gsap.timeline({
      scrollTrigger: { trigger: '.hero', start: 'top top+=64', end: 'bottom top+=120', scrub: .65 }
    }).to('.drawing-notes', { opacity: .13, duration: .22 }, 0)
      .to(discs, {
        x: (i) => (2 - i) * 26, y: (i) => (2 - i) * 8,
        duration: 1, ease: 'none'
      }, 0);
  });
}
