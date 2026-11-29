type State = 'idle' | 'pending' | 'saved' | 'failed';
type Event = 'save' | 'resolve' | 'reject' | 'retry' | 'reset';

const transitions: Record<State, Partial<Record<Event, State>>> = {
  idle: { save: 'pending' },
  pending: { resolve: 'saved', reject: 'failed', reset: 'idle' },
  saved: { reset: 'idle' },
  failed: { retry: 'pending', reset: 'idle' }
};

export function initStateStudy() {
  const figure = document.querySelector<HTMLElement>('[data-state-study]');
  if (!figure) return;

  const buttons = [...figure.querySelectorAll<HTMLButtonElement>('[data-state-action]')];
  const descriptions = [...figure.querySelectorAll<HTMLElement>('[data-state-copy]')];
  let state: State = 'idle';

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const event = button.dataset.stateAction as Event;
      const next = transitions[state][event];
      if (!next) return;
      state = next;
      figure.dataset.state = next;
      figure.dataset.event = event;
      for (const item of buttons) {
        const allowed = Boolean(transitions[next][item.dataset.stateAction as Event]);
        item.setAttribute('aria-disabled', String(!allowed));
      }
      for (const description of descriptions) description.hidden = description.dataset.stateCopy !== next;
    });
  }

  figure.dataset.ready = '';
}
