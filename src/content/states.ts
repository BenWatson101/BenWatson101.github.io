export const stateStudy = {
  title: 'A save request with retry',
  description: 'A save button has to handle more than success. Follow a request through pending, saved, and failed, then retry after a failure.',
  caption: 'Illustrative state machine. Each event moves the operation only when it is valid for the current state.',
  states: {
    idle: { label: 'Idle', detail: 'No request has started.' },
    pending: { label: 'Pending', detail: 'A request is in flight. A second save would duplicate it.' },
    saved: { label: 'Saved', detail: 'The request succeeded. Start a fresh example to try another outcome.' },
    failed: { label: 'Failed', detail: 'The request failed. Retry sends the operation back to pending.' }
  },
  actions: { save: 'Save', resolve: 'Resolve', reject: 'Reject', retry: 'Retry', reset: 'Reset' }
};
