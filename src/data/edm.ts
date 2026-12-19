import type { Directory, Milestone } from '../catalog.ts'

const site = 'https://educationaldatamining.org/edm2027/'
const conference = {
  edition: 'edm-2027',
  cfp: site + 'call-for-papers/',
  dateSource: site + 'important-dates/',
  checked: '2026-12-10',
}

function due(label: string, day: string): Milestone {
  return { label, date: day + 'T23:59:00-12:00', zone: 'AoE', kind: 'required' }
}

const rebuttal: Milestone[] = [
  { label: 'Author response opens', date: '2027-03-15', kind: 'information' },
  {
    label: 'Author response due',
    date: '2027-03-22T23:59:00-12:00',
    zone: 'AoE',
    kind: 'information',
  },
  { label: 'Notification', date: '2027-04-06', kind: 'information' },
]
const proceedings = {
  ...conference,
  review: 'Double-anonymous conference peer review.',
}
const paper = {
  ...proceedings,
  topics: ['Educational data mining', 'Learning analytics', 'AI in education'],
  milestones: [
    due('Required abstract', '2027-02-08'),
    due('Paper', '2027-02-15'),
    ...rebuttal,
    {
      label: 'Final version and copyright',
      date: '2027-05-03',
      kind: 'information',
    },
  ] satisfies Milestone[],
}
const aprilDecision: Milestone[] = [
  { label: 'Notification', date: '2027-04-27', kind: 'information' },
  {
    label: 'Final version and copyright',
    date: '2027-05-03',
    kind: 'information',
  },
]

export const edm: Directory = {
  venues: [
    {
      id: 'edm',
      acronym: 'EDM',
      name: 'International Conference on Educational Data Mining',
      ratings: [
        {
          system: 'ICORE',
          round: '2026',
          value: 'B',
          url: 'https://portal.core.edu.au/conf-ranks/446/',
        },
      ],
    },
  ],
  editions: [
    {
      id: 'edm-2027',
      venue: 'edm',
      year: 2027,
      location: 'Adelaide, Australia',
      placeIds: ['adelaide'],
      eventDates: '18–23 July 2027',
      format: 'Attendance format to be announced',
      url: site,
    },
  ],
  calls: [
    {
      ...paper,
      id: 'edm-2027-full-papers',
      title: 'Full papers',
      type: 'Research paper',
      fullResearchPaper: true,
      summary:
        'Report a mature study using educational data to investigate learning, teaching or assessment. The conference welcomes work on learner agency, model validity and how teachers use evidence.',
      length:
        'The organizers describe a typical full paper as 10 pages. The final formatting instructions are pending.',
    },
    {
      ...paper,
      id: 'edm-2027-short-papers',
      title: 'Short papers',
      type: 'Short paper',
      summary:
        'Submit a short research paper on educational data mining. The organizers have published the abstract and paper deadlines. Track-specific length and formatting instructions are pending.',
    },
    {
      ...proceedings,
      id: 'edm-2027-industry-papers',
      title: 'Industry papers',
      type: 'Industry paper',
      topics: ['Educational data mining', 'Industry', 'Learning analytics'],
      summary:
        'The industry track accepts manuscripts on educational data mining. The organizers have announced the submission and decision dates. Author affiliation and manuscript requirements are pending.',
      milestones: [due('Industry paper', '2027-02-15'), ...rebuttal],
    },
    {
      ...proceedings,
      id: 'edm-2027-posters-and-demos',
      title: 'Posters and demos',
      type: 'Poster or demo paper',
      topics: [
        'Educational data mining',
        'Learning analytics',
        'Educational tools',
      ],
      summary:
        'Submit work for a poster or demonstration at EDM. The schedule identifies a common submission deadline and decision date for poster and demo papers. Detailed requirements are forthcoming.',
      milestones: [due('Poster or demo paper', '2027-03-27'), ...aprilDecision],
    },
    {
      ...conference,
      id: 'edm-2027-doctoral-consortium',
      title: 'Doctoral consortium',
      type: 'Doctoral consortium paper',
      topics: ['Educational data mining', 'Doctoral research'],
      summary:
        'The doctoral consortium invites papers on doctoral research in educational data mining. The submission deadline is available. The organizers have yet to publish the required documents or limits.',
      cfp: site + 'doctoral-consortium-cfp/',
      milestones: [
        due('Doctoral consortium paper', '2027-03-27'),
        ...aprilDecision,
      ],
    },
    {
      ...conference,
      id: 'edm-2027-jedm-track',
      title: 'JEDM conference journal track',
      type: 'Journal track paper',
      topics: ['Educational data mining', 'Learning analytics'],
      summary:
        'Submit a new full-length journal article for publication in JEDM and presentation at EDM. Each cutoff sends a batch to review. Acceptance by 15 May is required for the conference presentation.',
      length: 'Full-length journal article.',
      format:
        'Anonymized manuscript in the JEDM format. Select the EDM 2027 Journal Track section in the journal portal.',
      review: 'Double-anonymous journal peer review, with revisions possible.',
      cfp: site + 'jedm-track-call-for-papers/',
      submit:
        'https://jedm.educationaldatamining.org/index.php/JEDM/about/submissions',
      milestones: [
        { ...due('Journal manuscript', '2026-11-15'), round: 'November' },
        { ...due('Journal manuscript', '2026-12-15'), round: 'December' },
        { ...due('Journal manuscript', '2027-01-15'), round: 'January' },
        {
          label: 'Acceptance cutoff for conference presentation',
          date: '2027-05-15',
          kind: 'information',
        },
      ],
    },
  ],
}
