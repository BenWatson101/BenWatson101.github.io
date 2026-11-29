const juomRepository = 'https://github.com/BenWatson101/Juom';
const juomSource = juomRepository + '/blob/d5d60d85f9a8193bd24857c527be421ffb26582a/src/JUOM/';

export const cognate = {
  name: 'Cognate',
  status: 'Stage 1 · Early implementation',
  question: 'How much of my engineering judgment did I want to hand over to AI?',
  origin: 'Cognate began as an experiment in orchestrating agents and getting language models to reason about the downstream effects of software architecture, design patterns, abstractions, and API choices.',
  reflection: 'I started by trying to automate my own engineering judgment. When I delegated too much, I felt disconnected from the code. I understood less about how it worked and felt less ownership of what I had built.',
  implementation: 'Ownership and delegation as prescribed by the OpenCode role definitions.',
  modes: [
    {
      name: 'Architecture Partner',
      readout: 'Architecture · Human-owned design',
      detail: 'I work through the architecture with AI and own the final choices. After approval, the role can delegate implementation to a worker.',
      noteTitle: 'Stay close to the design',
      note: 'I want to stay involved when I care about a component’s design or want to understand the trade-offs behind it.',
      roles: ['Decision owner', 'Developer + AI', 'AI-coordinated'],
      connections: ['Co-design', 'Coordinates'],
      scope: 'Shared architectural judgment'
    },
    {
      name: 'Vibe Coder',
      readout: 'Architecture and implementation · Greater delegation',
      detail: 'I delegate internal architecture decisions within an explicit boundary. The role must get approval before delegating implementation.',
      noteTitle: 'Delegate more of the work',
      note: 'I’m more comfortable delegating when I have less interest in working through a component’s implementation myself.',
      roles: ['Delegates', 'AI-led decisions', 'AI-led work'],
      connections: ['Delegate', 'Directs'],
      scope: 'More judgment delegated to AI'
    }
  ],
  choiceTitle: 'Choose per component',
  choice: 'I choose between the two based on what I’m interested in, what I want to learn, and how much the component’s architecture matters to the rest of the system.'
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
