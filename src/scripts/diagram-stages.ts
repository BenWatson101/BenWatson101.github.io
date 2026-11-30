export function selectDiagramPhase(diagram: HTMLElement, index: number, announce = false) {
  const selected = diagram.querySelector<HTMLElement>('[data-diagram-copy="' + index + '"]');
  if (!selected) return;

  diagram.dataset.phase = String(index);
  for (const button of diagram.querySelectorAll<HTMLButtonElement>('[data-diagram-button]')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.diagramButton) === index));
  }
  for (const copy of diagram.querySelectorAll<HTMLElement>('[data-diagram-copy]')) {
    copy.hidden = copy !== selected;
  }

  if (announce) {
    diagram.dataset.manualPhase = '';
    const live = diagram.querySelector('[data-diagram-live]');
    if (live) live.textContent = selected.querySelector('p:nth-child(2)')?.textContent ?? '';
  }
}

export function initDiagramStages() {
  for (const diagram of document.querySelectorAll<HTMLElement>('[data-inspector]')) {
    for (const button of diagram.querySelectorAll<HTMLButtonElement>('[data-diagram-button]')) {
      button.addEventListener('click', () => selectDiagramPhase(diagram, Number(button.dataset.diagramButton), true));
    }
    selectDiagramPhase(diagram, 0);
    diagram.dataset.ready = '';
  }
}
