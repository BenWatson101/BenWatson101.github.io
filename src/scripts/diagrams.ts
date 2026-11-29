import { responseCurve } from '../lib/response';

export function initDiagrams() {
  const flow = document.querySelector<HTMLElement>('[data-flow]');
  if (flow) {
    const buttons = [...flow.querySelectorAll<HTMLButtonElement>('[data-stage]')];
    const paths = [...flow.querySelectorAll<SVGPathElement>('[data-route]')];
    const descriptions = [...flow.querySelectorAll<HTMLElement>('[data-stage-copy]')];
    const selectStage = (active: number) => {
      buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === active)));
      paths.forEach((path, index) => path.classList.toggle('is-active', index === active));
      descriptions.forEach((description, index) => { description.hidden = index !== active; });
      flow.dataset.activeStage = String(active);
    };
    buttons.forEach((button, index) => button.addEventListener('click', () => selectStage(index)));
    selectStage(0);
    flow.dataset.ready = '';
  }

  const cam = document.querySelector<HTMLElement>('[data-cam]');
  if (!cam) return;

  const slider = cam.querySelector<HTMLInputElement>('input[type="range"]');
  if (!slider) return;

  const disc = cam.querySelector('[data-cam-disc]');
  const follower = cam.querySelector('[data-follower]');
  const offset = cam.querySelector('[data-cam-offset]');
  const guide = cam.querySelector('[data-lift-guide]');
  const point = cam.querySelector('[data-lift-point]');
  const angleText = cam.querySelector('[data-angle]');
  const liftText = cam.querySelector('[data-lift]');

  function update(angle: number) {
    const radians = angle * Math.PI / 180;
    const normalizedLift = (1 - Math.cos(radians)) / 2;
    const x = 24 * Math.sin(radians);
    const y = 24 * Math.cos(radians);
    const plotX = 56 + angle * .8;
    const plotY = 179 - normalizedLift * 112;
    const lift = normalizedLift.toFixed(2);

    disc?.setAttribute('transform', 'translate(' + (x - 24) + ' ' + y + ')');
    follower?.setAttribute('transform', 'translate(0 ' + y + ')');
    offset?.setAttribute('x2', String(192 + x));
    offset?.setAttribute('y2', String(155 + y));
    guide?.setAttribute('x1', String(plotX));
    guide?.setAttribute('x2', String(plotX));
    guide?.setAttribute('y1', String(plotY));
    point?.setAttribute('cx', String(plotX));
    point?.setAttribute('cy', String(plotY));
    if (angleText) angleText.textContent = String(angle).padStart(3, '0') + '°';
    if (liftText) liftText.textContent = lift + ' lift';
    slider?.setAttribute('aria-valuetext', angle + ' degrees, normalized lift ' + lift);
  }

  slider.addEventListener('input', () => update(slider.valueAsNumber));
  update(slider.valueAsNumber);
  cam.dataset.ready = '';

  const damping = document.querySelector<HTMLElement>('[data-damping]');
  const dampingSlider = damping?.querySelector<HTMLInputElement>('input');
  if (damping && dampingSlider) {
    const curve = damping.querySelector('[data-response-curve]');
    const value = damping.querySelector('[data-damping-value]');
    const mode = damping.querySelector('[data-damping-mode]');
    const update = () => {
      const ratio = dampingSlider.valueAsNumber;
      const label = ratio < 1 ? 'Underdamped' : ratio > 1 ? 'Overdamped' : 'Critically damped';
      curve?.setAttribute('points', responseCurve(ratio));
      if (value) value.textContent = ratio.toFixed(2);
      if (mode) mode.textContent = label;
      dampingSlider.setAttribute('aria-valuetext', ratio.toFixed(2) + ', ' + label.toLowerCase());
    };
    dampingSlider.addEventListener('input', update);
    update();
    damping.dataset.ready = '';
  }
}
