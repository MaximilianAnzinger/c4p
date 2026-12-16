import type { Call, Directory, Milestone } from '../catalog.ts'

const glasgow = {
  edition: 'iticse-2027',
  submit: 'https://easychair.org/conferences/?conf=iticse2027',
  dateSource: 'https://iticse.acm.org/2027/important-dates/',
  checked: '2026-12-10',
}

const paperTrack = {
  ...glasgow,
  length: 'Up to 6 pages, plus 1 page for references only.',
  format: 'English-language PDF using the ACM double-column format.',
  review: 'Dual-anonymous peer review.',
  cfp: 'https://iticse.acm.org/2027/call-for-papers/',
  milestones: [
    {
      id: 'abstract',
      label: 'Required abstract (up to 250 words)',
      date: '2027-01-11T23:59:00-12:00',
      zone: 'AoE',
      kind: 'required',
    },
    {
      label: 'Full paper',
      date: '2027-01-18T23:59:00-12:00',
      zone: 'AoE',
      kind: 'required',
    },
    { label: 'Notification', date: '2027-03-15', kind: 'information' },
  ],
} satisfies Partial<Call>

const marchDeadline = {
  date: '2027-03-15T23:59:00-12:00',
  zone: 'AoE',
  kind: 'required',
} as const

const aprilNotification: Milestone = {
  label: 'Notification',
  date: '2027-04-12',
  kind: 'information',
}

export const iticse: Directory = {
  venues: [
    {
      id: 'iticse',
      acronym: 'ITiCSE',
      name: 'Conference on Innovation and Technology in Computer Science Education',
      ratings: [
        {
          system: 'ICORE',
          value: 'B',
          round: '2026',
          url: 'https://portal.core.edu.au/conf-ranks/126/',
        },
      ],
    },
  ],
  editions: [
    {
      id: 'iticse-2027',
      venue: 'iticse',
      year: 2027,
      location: 'Glasgow, United Kingdom',
      eventDates: '12–14 July 2027',
      format: 'In person',
      url: 'https://iticse.acm.org/2027/',
    },
    {
      id: 'iticse-2026',
      venue: 'iticse',
      year: 2026,
      location: 'Madrid, Spain',
      eventDates: '13–15 July 2026',
      format: 'In person',
      url: 'https://iticse.acm.org/2026/',
    },
  ],
  calls: [
    {
      ...paperTrack,
      id: 'iticse-2027-computing-education-research',
      fullResearchPaper: true,
      title: 'Computing education research',
      type: 'Research paper',
      topics: ['Computing education', 'Teaching and learning'],
      summary:
        'Empirical studies of how people teach and learn computing. Submissions should state a research question, describe the methods and evidence, and explain the contribution to computing education.',
    },
    {
      ...paperTrack,
      id: 'iticse-2027-experience-reports-and-tools',
      title: 'Experience reports and tools',
      type: 'Experience report',
      topics: ['Computing education', 'Teaching tools', 'Classroom practice'],
      summary:
        'Describe an intervention or tool used to teach computing. Explain how it was used, what worked or failed, and what another educator would need to adopt it.',
    },
    {
      ...paperTrack,
      id: 'iticse-2027-position-papers-and-proposals',
      title: 'Position papers and proposals',
      type: 'Position paper',
      topics: ['Computing education', 'Teaching and learning'],
      summary:
        'Make an original argument about computing education or present a proposal for early-stage work. Ground the argument in existing literature and explain what educators or researchers can take from it before the project is complete.',
    },
    {
      ...glasgow,
      id: 'iticse-2027-posters',
      title: 'Posters',
      type: 'Poster paper',
      topics: [
        'Computing education',
        'Teaching and learning',
        'Work in progress',
      ],
      summary:
        'Share new work in computing education through a written poster proposal and in-person discussion. Describe the research or teaching materials and explain why they matter to conference attendees. Accepted proposals appear in the proceedings.',
      length: '2 pages.',
      format: 'ACM double-column PDF with author names and an abstract.',
      review: 'Non-anonymous peer review.',
      milestones: [
        { ...marchDeadline, label: 'Poster proposal' },
        aprilNotification,
      ],
      cfp: 'https://iticse.acm.org/2027/call-for-posters/',
    },
    {
      ...glasgow,
      id: 'iticse-2027-tips-techniques-and-courseware',
      title: 'Tips, techniques, and courseware',
      type: 'Demo paper',
      topics: ['Computing education', 'Teaching tools', 'Classroom practice'],
      summary:
        'Share a computing assignment, teaching tool, classroom activity, or assessment technique in a short presentation that can include a demonstration. The proceedings publish the accepted extended abstract.',
      length: 'Up to 2 pages.',
      format: 'English-language ACM double-column PDF with author names.',
      review: 'Reviewers receive the proposal with author names.',
      milestones: [
        { ...marchDeadline, label: 'Extended abstract' },
        aprilNotification,
      ],
      cfp: 'https://iticse.acm.org/2027/call-for-tips-techniques-and-courseware/',
    },
    {
      ...glasgow,
      id: 'iticse-2027-doctoral-consortium',
      title: 'Doctoral consortium',
      type: 'Doctoral consortium paper',
      topics: ['Computing education', 'Doctoral research'],
      summary:
        'Doctoral candidates in computing education can submit a single-author description of their dissertation research for feedback. Selected candidates present at the consortium and main conference, give a poster, and publish their abstract in the proceedings.',
      eventDates: {
        start: '2027-07-10',
        end: '2027-07-11',
        label: '10–11 July 2027 (consortium), 12–14 July 2027 (conference)',
      },
      length:
        '2-page research abstract, advisor nomination letter, and 1–2 page CV.',
      format:
        'One PDF containing the named ACM-format abstract and both appendices.',
      review:
        'The selection committee considers the proposal, doctoral stage, and diversity of the cohort.',
      milestones: [
        { ...marchDeadline, label: 'Research abstract and application' },
        aprilNotification,
      ],
      cfp: 'https://iticse.acm.org/2027/doctoral-consortium/',
    },
    {
      id: 'iticse-2026-computing-education-research',
      fullResearchPaper: true,
      edition: 'iticse-2026',
      title: 'Computing education research',
      type: 'Research paper',
      topics: ['Computing education', 'Teaching and learning'],
      summary:
        'Original research on teaching and learning computing. Authors explain their research questions, methods, evidence, and implications for educators.',
      length: 'Up to 6 pages, plus 1 page for references only.',
      format: 'English-language PDF using the ACM double-column format.',
      review: 'Dual-anonymous peer review.',
      milestones: [
        {
          id: 'abstract',
          label: 'Required abstract (up to 250 words)',
          date: '2026-01-11T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        {
          label: 'Full paper',
          date: '2026-01-19T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-03-09', kind: 'information' },
      ],
      cfp: 'https://iticse.acm.org/2026/call-for-papers/',
      submit: 'https://easychair.org/conferences/?conf=iticse2026',
      dateSource: 'https://iticse.acm.org/2026/important-dates/',
      checked: '2026-12-10',
    },
  ],
}
