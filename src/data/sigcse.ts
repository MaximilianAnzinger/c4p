import type { Directory, Milestone } from '../catalog.ts'

const edition = 'sigcse-ts-2027'
const checked = '2026-12-10'
const conference = 'https://2027.sigcse-ts.acm.org/'
const track = conference + 'track/sigcse-ts-2027-'
const proceedings = {
  edition,
  checked,
  dateSource: conference,
  submit: 'https://easychair.org/conferences/?conf=sigcsets2027',
}

const papers = {
  ...proceedings,
  cfp: track + 'Papers-1',
  length: 'Up to 6 pages, plus one optional page for references only.',
  format:
    'Anonymized PDF in English, using the two-column ACM SIG template on US Letter paper.',
  review: 'Double-anonymous peer review within the selected paper track.',
  attendance:
    'In person. Synchronous remote presentation requires advance permission for exceptional circumstances.',
  milestones: [
    {
      label: 'Required abstract (up to 250 words) and metadata',
      date: '2026-06-26T23:59:00-12:00',
      zone: 'AoE',
      kind: 'required',
    },
    {
      label: 'Full paper',
      date: '2026-07-03T23:59:00-12:00',
      zone: 'AoE',
      kind: 'required',
    },
    { label: 'Notification', date: '2026-09-14', kind: 'information' },
    { label: 'Final version', date: '2026-11-11', kind: 'information' },
  ] satisfies Milestone[],
}

function roundTwo(label: string, notification = '2026-11-09'): Milestone[] {
  return [
    { label, date: '2026-09-30T23:59:00-12:00', zone: 'AoE', kind: 'required' },
    {
      label: 'Notification (tentative)',
      date: notification,
      kind: 'information',
    },
    { label: 'Final version', date: '2026-11-30', kind: 'information' },
  ]
}

export const sigcse: Directory = {
  venues: [
    {
      id: 'sigcse-ts',
      acronym: 'SIGCSE TS',
      name: 'ACM Technical Symposium on Computer Science Education',
      ratings: [
        {
          system: 'ICORE',
          value: 'A',
          round: '2026',
          url: 'https://portal.core.edu.au/conf-ranks/55/',
        },
      ],
    },
  ],
  editions: [
    {
      id: edition,
      venue: 'sigcse-ts',
      year: 2027,
      location: 'Sacramento, California, United States',
      placeIds: ['sacramento'],
      eventDates: '17–20 February 2027',
      format: 'In person',
      url: conference,
    },
  ],
  calls: [
    {
      ...papers,
      id: 'sigcse-ts-2027-computing-education-research',
      title: 'Computing Education Research',
      type: 'Research paper',
      fullResearchPaper: true,
      topics: [
        'Computing education',
        'Teaching and learning',
        'Research methods',
      ],
      summary:
        'Report an original study of how people learn or teach computing. The track welcomes qualitative, quantitative, and mixed-methods work, including replications and studies with negative findings.',
    },
    {
      ...papers,
      id: 'sigcse-ts-2027-experience-reports-and-tools',
      title: 'Experience Reports and Tools',
      type: 'Experience report',
      topics: ['Computing education', 'Classroom practice', 'Teaching tools'],
      summary:
        'Describe a teaching approach or tool in use. Explain the setting, present evidence from its use, and reflect on what worked so other educators can judge whether to adopt it.',
    },
    {
      ...papers,
      id: 'sigcse-ts-2027-position-and-curricula',
      title: 'Position and Curricula Initiative',
      type: 'Position paper',
      topics: [
        'Computing education',
        'Curriculum design',
        'Classroom practice',
      ],
      summary:
        'Develop an evidence-backed argument about a computing education issue, or describe a curriculum or program initiative. Address prior work and explain the implications for educators.',
    },
    {
      ...proceedings,
      id: 'sigcse-ts-2027-posters',
      title: 'Posters',
      type: 'Poster paper',
      topics: ['Computing education', 'Work in progress', 'Classroom practice'],
      summary:
        'Share unpublished computing education work, including early results, for discussion at an in-person poster session. The proceedings publish the complete extended abstract. Each author may submit up to four posters, including co-authored submissions.',
      length:
        '2 pages including an abstract of up to 250 words and references.',
      format:
        'Anonymized PDF in English, using the two-column ACM SIG template on US Letter paper.',
      review: 'Double-anonymous peer review.',
      milestones: roundTwo('Poster extended abstract'),
      cfp: track + 'posters',
    },
    {
      ...proceedings,
      id: 'sigcse-ts-2027-demos',
      title: 'Demos',
      type: 'Demo abstract',
      topics: ['Computing education', 'Teaching tools', 'Classroom practice'],
      summary:
        'Demonstrate a computing education tool, project, or learning activity in person. Describe what attendees will see and do. The accepted abstract appears in the proceedings.',
      length:
        'Up to 250 words for the abstract, plus the demo description and references.',
      format:
        'Enter the plain-text abstract, description, references, and author details in the EasyChair form.',
      review: 'Single-anonymous peer review.',
      milestones: roundTwo('Demo submission'),
      cfp: track + 'demos',
    },
    {
      ...proceedings,
      id: 'sigcse-ts-2027-lightning-talks',
      title: 'Lightning Talks',
      type: 'Talk abstract',
      topics: ['Computing education', 'Work in progress', 'Classroom practice'],
      summary:
        'Present an early idea, research in progress, or an opportunity for collaboration in a five-minute talk. The proceedings publish the accepted abstract.',
      length:
        'Up to 250 words for the abstract, plus a talk description and references.',
      format:
        'Enter the plain-text abstract, anonymized description, and references in EasyChair.',
      review: 'Double-anonymous peer review.',
      milestones: roundTwo('Lightning talk submission'),
      cfp: track + 'lightning-talks',
    },
    {
      ...proceedings,
      id: 'sigcse-ts-2027-student-research-competition',
      title: 'ACM Student Research Competition',
      type: 'Poster paper',
      topics: ['Computing education', 'Student research', 'Computer science'],
      summary:
        'Graduate students submit individual computing education research. Undergraduate students may submit individual or team research in any area of computer science. First-year graduate students can enter undergraduate work in the undergraduate category. Applicants need current enrollment and ACM student membership. Select either this competition or the poster track for the same work.',
      length:
        '2 pages including an abstract of up to 250 words and references.',
      format:
        'Named PDF in English, using the two-column ACM SIG template on US Letter paper.',
      review: 'Single-anonymous peer review.',
      milestones: roundTwo('Student research extended abstract', '2026-11-10'),
      cfp: track + 'acm-student-research-competition',
    },
    {
      ...proceedings,
      id: 'sigcse-ts-2027-doctoral-consortium',
      title: 'Doctoral Consortium',
      type: 'Doctoral consortium paper',
      topics: ['Computing education', 'Doctoral research', 'Research methods'],
      summary:
        'PhD candidates who have conducted computing education research and will still be preparing their dissertation defense at the event can seek feedback on their work. Participants join the in-person consortium on 17 February, present a poster at the symposium, and need ACM SIGCSE membership to participate.',
      length:
        '2 pages describing the research, plus one optional references page, an advisor nomination letter, and a 1–2 page CV.',
      format:
        'Combine the single-author ACM two-column extended abstract and both appendices into one PDF.',
      review:
        'The selection committee considers proposal quality, research stage, and the range of topics and backgrounds represented.',
      milestones: roundTwo('Research description and supporting documents'),
      cfp: track + 'doctoral-consortium',
    },
    {
      edition,
      checked,
      id: 'sigcse-ts-2027-liberal-arts-computing',
      title:
        'Innovations and Opportunities in Liberal Arts Computing Education',
      workshop: true,
      type: 'Workshop paper',
      attendance: 'In person',
      eventDates: '17 February 2027',
      topics: ['Computing education', 'Liberal arts', 'Curriculum design'],
      summary:
        'The SIGCSE Committee on Computing Education in Liberal Arts Colleges invites short written contributions for its affiliated event. Describe a curricular innovation or examine a challenge or opportunity particular to liberal arts teaching. Suitable submissions are shared on the committee website.',
      length: '1–2 pages.',
      format:
        'Use the curricular innovation or opportunities and challenges template. Submit by email (Word or Markdown) or GitHub pull request (Markdown).',
      review: 'The program committee screens submissions for suitability.',
      milestones: [
        {
          label: 'Opening session contribution',
          date: '2026-11-20',
          kind: 'required',
        },
        {
          label: 'Full agenda published',
          date: '2026-12-01',
          kind: 'information',
        },
      ],
      cfp: 'https://computing-in-the-liberal-arts.github.io/SIGCSE2027-Affiliated-Event/2027CallForParticipation.html',
      submit:
        'https://github.com/computing-in-the-liberal-arts/SIGCSE2027-Affiliated-Event',
    },
    {
      edition,
      checked,
      id: 'sigcse-ts-2027-splice-workshop',
      title: '13th SPLICE Workshop',
      workshop: true,
      type: 'Workshop paper',
      attendance: 'In person',
      eventDates: '17 February 2027',
      topics: [
        'Computing education',
        'Learning infrastructure',
        'Self-regulated learning',
      ],
      summary:
        'The SPLICE workshop brings together educators, researchers, and tool builders working on shared computing education infrastructure. The organizers have announced a forthcoming call for short papers for lightning talks.',
      milestones: [],
      cfp: 'https://cssplice.org/SIGCSE27.html',
    },
  ],
}
