import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { selectDiagramPhase } from './diagram-stages';

function animateAssembly(hero: HTMLElement) {
  const select = gsap.utils.selector(hero);
  const pieces = Array.from(hero.querySelectorAll<SVGGElement>('[data-travel]'));
  const phases = Array.from(hero.querySelectorAll<HTMLElement>('[data-hero-phase]'));
  const axis = select('.drawing-axis');
  const exploded = select('[data-assembly-note="exploded"]');
  const alignment = select('[data-assembly-note="alignment"]');
  const seated = select('[data-assembly-note="seated"]');
  const rail = select('.assembly-rail-progress');

  hero.dataset.sequence = '';
  gsap.set(rail, { scaleX: 0 });
  phases[0]?.setAttribute('data-current', '');
  const alignmentAt = .28;
  const seatedAt = .8;
  let currentPhase = 0;

  const sequence = gsap.timeline({
    scrollTrigger: { trigger: hero, start: 'top top+=69', end: 'bottom bottom', scrub: .42, invalidateOnRefresh: true },
    onUpdate() {
      const position = sequence.time();
      const next = position >= seatedAt ? 2 : position >= alignmentAt ? 1 : 0;
      if (next === currentPhase) return;
      phases[currentPhase]?.removeAttribute('data-current');
      phases[next]?.setAttribute('data-current', '');
      currentPhase = next;
    }
  });

  sequence
    .to(rail, { scaleX: 1, ease: 'none', duration: 1 }, 0)
    .to(exploded, { autoAlpha: 0, duration: .17 }, .07)
    .to(alignment, { autoAlpha: 1, duration: .12 }, .19)
    .to(axis, { stroke: '#e3ed9b', duration: .15 }, .2)
    .to(pieces, {
      x: (_, piece: SVGGElement) => Number(piece.dataset.travel) * .846,
      y: (_, piece: SVGGElement) => Number(piece.dataset.travel) * .267,
      stagger: { each: .045, from: 'center' }, duration: .36, ease: 'power2.inOut'
    }, .31)
    .to(alignment, { autoAlpha: 0, duration: .14 }, .61)
    .to(seated, { autoAlpha: 1, duration: .15 }, .73)
    .to(axis, { opacity: .6, duration: .18 }, .75)
    .to(select('.hero-copy'), { y: -20, duration: .24, ease: 'sine.inOut' }, .76);

  return () => {
    delete hero.dataset.sequence;
    phases.forEach(phase => phase.removeAttribute('data-current'));
  };
}

export function initMotion(query: string) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add(query, () => {
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    const resetHero = hero && animateAssembly(hero);

    gsap.to('.scroll-progress', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: .25 }
    });

    const stories = [...document.querySelectorAll<HTMLElement>('[data-diagram-story]')];
    for (const story of stories) {
      const diagram = story.querySelector<HTMLElement>('[data-inspector]');
      if (!diagram) continue;

      story.dataset.scrollStory = '';
      story.querySelectorAll<HTMLElement>('[data-diagram-step]').forEach(note => {
        const select = () => {
          if (!('manualPhase' in diagram.dataset)) selectDiagramPhase(diagram, Number(note.dataset.diagramStep));
        };
        ScrollTrigger.create({ trigger: note, start: 'top 70%', end: 'bottom 70%', onEnter: select, onEnterBack: select });
      });
    }

    const juom = document.querySelector<HTMLElement>('[data-inspector="juom"]');
    if (juom) {
      gsap.fromTo(juom.querySelector('[data-map-connection="0"]'),
        { '--map-trace': 1 }, { '--map-trace': 0, ease: 'none', duration: 1,
          scrollTrigger: { trigger: juom, start: 'top 90%', end: 'center 63%', scrub: .55 }
        });
      gsap.from(juom.querySelectorAll('.map-lane-label'), {
        x: -12, duration: .5, ease: 'power2.out', stagger: .09,
        scrollTrigger: { trigger: juom, start: 'top 88%', once: true }
      });
    }

    return () => {
      resetHero?.();
      stories.forEach(story => story.removeAttribute('data-scroll-story'));
    };
  });
}
