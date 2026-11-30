export const profile = {
  name: 'Ben Watson',
  description: 'Ben Watson is a Systems Design Engineering student at the University of Waterloo. Explore software projects Cognate and JUOM, plus experience at Toyota and Eclipse Automation.',
  introduction: 'I’m a Systems Design Engineering student at the University of Waterloo. I’m drawn to object-oriented programming, abstraction, and the choices that make a framework easy for another developer to extend.',
  philosophy: 'When I design a system, I look for the boundaries that let one part change without forcing a rewrite somewhere else.',
  email: 'bbwats29@gmail.com',
  github: 'https://github.com/BenWatson101',
  linkedin: 'https://www.linkedin.com/in/benjaminwatson101/'
};

export const experience: readonly {
  organization: string;
  field: string;
  description: readonly string[];
}[] = [
  {
    organization: 'Toyota',
    field: 'Automotive manufacturing',
    description: [
      'Contributed to the development of machine learning software supporting manufacturing quality control. My work involved data processing, model training and evaluation, inference workflows, and software integration.',
      'This experience gave me practical insight into developing machine learning systems within industrial environments.'
    ]
  },
  {
    organization: 'Eclipse Automation',
    field: 'Industrial automation',
    description: [
      'Developed and maintained software supporting industrial automation using ASP.NET, REST APIs, and SQL Server.',
      'My work involved backend development, refactoring object-oriented code, technical documentation, and collaboration within a multidisciplinary engineering team.'
    ]
  }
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
