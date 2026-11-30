const root = 'https://github.com/BenWatson101/cognate';
const revision = '066336ba64660d8175c0c45381042a7bab7b7ed3';
const stage = (file: string, lines: string) => root + '/blob/' + revision + '/cognate_stage1/' + file + '#' + lines;
const role = (name: string, lines: string) => stage('assets/opencode/' + name + '.md', lines);

export const cognateSource = {
  repository: root,
  revision,
  commit: root + '/commit/' + revision
};

interface Evidence {
  status: 'Implemented' | 'Role definition' | 'Hermes skill' | 'Runtime dependency';
  text: string;
  sources: readonly { name: string; href: string }[];
}

interface Layer {
  name: string;
  title: string;
  readout: string;
  detail: string;
  evidence: readonly Evidence[];
}

export const cognateLayers: readonly Layer[] = [
  {
    name: 'Orchestration',
    title: 'Development orchestration',
    readout: 'Output · bounded implementation',
    detail: 'The handoff carries the decision, the scope of the edit, the constraints to protect, and the checks to run.',
    evidence: [
      {
        status: 'Implemented',
        text: 'When enabled, the installer snapshots four OpenCode roles and preserves existing role files. OpenCode runs the roles.',
        sources: [{ name: 'OpenCode installer', href: stage('cli.py', 'L442-L456') }]
      },
      {
        status: 'Role definition',
        text: 'Architecture Partner reasons with the developer, who owns the final architecture decision. Vibe Coder owns decisions inside a boundary the developer delegates. Both prescribe explicit approval before assigning implementation to a worker, and their OpenCode role files ask before calling it.',
        sources: [
          { name: 'Architecture Partner rules', href: role('architecture-partner', 'L16-L41') },
          { name: 'Vibe Coder rules', href: role('vibe-coder', 'L155-L172') },
          { name: 'Architecture Partner permissions', href: role('architecture-partner', 'L1-L8') },
          { name: 'Vibe Coder permissions', href: role('vibe-coder', 'L1-L8') }
        ]
      },
      {
        status: 'Role definition',
        text: 'The direct Implementer edits within an existing design. Implementer Worker follows a structured handoff and stops when a change would cross a protected boundary. Both are instructed to record AI implementation separately from who owns the design.',
        sources: [
          { name: 'Direct Implementer', href: role('implementer', 'L20-L33') },
          { name: 'Handoff template', href: role('architecture-partner', 'L162-L200') },
          { name: 'Worker contract', href: role('implementer-worker', 'L24-L83') }
        ]
      }
    ]
  },
  {
    name: 'Provenance',
    title: 'Contribution provenance',
    readout: 'Output · commit-linked contribution metadata',
    detail: 'If the claim matches, the commit record retains both the implementation author and the architecture owner.',
    evidence: [
      {
        status: 'Implemented',
        text: 'The CLI stores pending AI contribution claims in Git-local state. Each captures the base SHA, claimed files and their Git blob IDs, the implementation role, and the architecture owner. Vibe Coder contributions require an AI architecture record.',
        sources: [
          { name: 'Contribution record', href: stage('provenance.py', 'L50-L92') },
          { name: 'Decision record check', href: stage('cli.py', 'L884-L898') }
        ]
      },
      {
        status: 'Implemented',
        text: 'Reconciliation compares the pending base SHA with the commit’s parent and checks the committed blobs. It consumes claims only when they cover the committed changes without overlap, allowing for linked architecture records. Unmatched claims stay pending. Provenance is workflow metadata, not cryptographic authorship verification.',
        sources: [
          { name: 'Reconciliation', href: stage('provenance.py', 'L106-L147') },
          { name: 'Provenance limits', href: root + '/blob/' + revision + '/README.md#L123-L134' }
        ]
      }
    ]
  },
  {
    name: 'Retention',
    title: 'Architectural knowledge retention',
    readout: 'Output · SHA-anchored design rationale',
    detail: 'The interview can add a versionable Markdown record after the developer answers. A separate Git-local bookmark tracks review coverage.',
    evidence: [
      {
        status: 'Implemented',
        text: 'With interviews enabled, an optional Git post-commit hook reconciles claims when provenance is enabled, then queues the exact commit and sends it to the selected Hermes profile. Failed deliveries stay queued for manual retry. On Windows, the watcher can also retry transient failures.',
        sources: [
          { name: 'Hook installation', href: stage('cli.py', 'L641-L660') },
          { name: 'Queue and manual retry', href: stage('cli.py', 'L818-L859') },
          { name: 'Windows watcher', href: stage('cli.py', 'L723-L740') }
        ]
      },
      {
        status: 'Hermes skill',
        text: 'The interview asks about decisions the developer owns and audits AI-owned design against the declared scope. The bookmark tracks how far review has progressed and records explicitly skipped ranges.',
        sources: [
          { name: 'Interview and audit rules', href: stage('assets/hermes/cognate-interview/SKILL.md', 'L18-L34') },
          { name: 'Review bookmark', href: stage('assets/hermes/cognate-review-state/SKILL.md', 'L23-L47') }
        ]
      },
      {
        status: 'Implemented',
        text: 'The intent store writes repository-local rationale to Markdown keyed by commit SHA and slug. The records can be versioned with the project.',
        sources: [{ name: 'Intent store writer', href: stage('assets/repo/intent-store/client.py', 'L47-L64') }]
      },
      {
        status: 'Runtime dependency',
        text: 'Live interviews require a configured, reachable Hermes gateway. An accepted webhook confirms delivery, and a completed interview still depends on the session and the developer’s answers.',
        sources: [{ name: 'Webhook sender', href: stage('cli.py', 'L692-L720') }]
      }
    ]
  }
];
