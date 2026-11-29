export const profile = {
  name: 'Ben Watson',
  description: 'Personal engineering portfolio of Ben Watson, featuring software projects, industry experience and interactive design studies.',
  introduction: 'I’m Ben Watson. My work and interests span software, manufacturing and automation.',
  philosophy: 'I like to make the behavior of a system visible. A sketch, a prototype, or a trace can expose assumptions early and make it easier to decide what to change.',
  email: 'bbwats29@gmail.com',
  github: 'https://github.com/BenWatson101',
  linkedin: 'https://www.linkedin.com/in/benjaminwatson101/'
};

export const projects = [
  {
    id: 'cognate', name: 'Cognate', category: 'Personal project',
    description: 'For more about Cognate and its development, get in touch.',
    link: 'mailto:' + profile.email + '?subject=Cognate', linkLabel: 'Ask me about Cognate'
  },
  {
    id: 'juom', name: 'JUOM', category: 'Web framework · In development',
    description: 'A full-stack framework that connects Java on the server and JavaScript in the browser. JUOM supports server-rendered pages and objects that can be shared across both environments.',
    link: 'https://github.com/BenWatson101/Juom', linkLabel: 'Explore the source'
  }
] as const;

export const experience = [
  { organization: 'Toyota', field: 'Automotive manufacturing' },
  { organization: 'Eclipse Automation', field: 'Industrial automation' }
];

export const juomStages = [
  { name: 'Request', detail: 'A browser request is routed to the server object associated with the page.' },
  { name: 'Render', detail: 'The server can render the page before sending it to the browser.' },
  { name: 'Share', detail: 'Universal objects let the frontend and backend share functionality.' }
];

export const concept = {
  title: 'From rotation to lift',
  description: 'An idealized eccentric cam turns shaft rotation into linear motion. Move the angle control to see the offset disc push a flat follower up and down.',
  model: 'Normalized lift follows (1 − cos θ) / 2 for an ideal flat follower.'
};

export const dampingStudy = {
  title: 'Tuning out oscillation',
  description: 'Compare how a second-order system responds to a sudden input. Change the damping ratio to see the trade-off between overshoot and settling speed.',
  model: 'Idealized second-order model with natural frequency normalized to 1.'
};
