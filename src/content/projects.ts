const juomRepository = 'https://github.com/BenWatson101/Juom';
const juomSource = juomRepository + '/blob/d5d60d85f9a8193bd24857c527be421ffb26582a/src/JUOM/';

export const cognate = {
  name: 'Cognate',
  status: 'Provisional design',
  question: 'How do you keep architectural intent intact when AI helps write the code?',
  description: 'Cognate explores a workflow where planning, implementation, and review have separate responsibilities. A human sets the constraints and decides whether the resulting change fits them.',
  implementation: 'This is a proposed workflow. Implementation status is unconfirmed.',
  stages: [
    {
      name: 'Plan', actor: 'Human', title: 'Write down the intent',
      detail: 'Record the boundaries the change must respect, the trade-offs behind them, and the criteria for review.',
      readout: 'Handoff · architectural brief',
      note: 'A useful brief names what may change, which interfaces must stay stable, and what evidence would justify revisiting the plan.'
    },
    {
      name: 'Implement', actor: 'AI assistant', title: 'Work inside the brief',
      detail: 'Use the brief to scope a proposed change. Bring questions that would alter a design decision back to the human planner.',
      readout: 'Handoff · proposed change',
      note: 'A local code change can still cross a system boundary. The workflow should make that decision visible before the change is accepted.'
    },
    {
      name: 'Review', actor: 'Human', title: 'Check the change against the plan',
      detail: 'Decide whether the proposal preserves the architectural constraints. Send it back for revision or update the brief when the plan needs to change.',
      readout: 'Feedback · accept or revise',
      note: 'A reviewer needs a way to distinguish a defect in the proposed change from a constraint in the brief that needs revision.'
    }
  ]
};

export const juom = {
  name: 'JUOM',
  status: 'Framework in development',
  description: 'JUOM is a Java web framework with a JavaScript counterpart for its Universal Objects. A page lives in the same server-object hierarchy that handles its URL.',
  architecture: 'The source separates the initial HTML response from object-shaped JSON that browser JavaScript can reconstruct.',
  repository: juomRepository,
  stages: [
    {
      name: 'Route', detail: 'A Java Router looks up a registered child ServerObject using the next segment of the URL and delegates handling to that object.',
      readout: 'URL segment → ServerObject', source: juomSource + 'Web/Router.java'
    },
    {
      name: 'Render', detail: 'A Page provides its starting view as JHTML. The Java response writer serializes it to HTML for the browser.',
      readout: 'Page.startingPage() → text/html', source: juomSource + 'Web/Client.java#L176-L185'
    },
    {
      name: 'Share', detail: 'Java serializes a Universal Object as a class name and fields. The browser code looks up the registered JavaScript prototype and populates its fields from the JSON.',
      readout: '{ class, fields } → registered prototype', source: juomSource + 'Assets/UniversalObject.js#L16-L65'
    }
  ]
};
