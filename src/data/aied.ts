import type { Directory, Milestone } from '../catalog.ts'

const site = 'https://aied-conference.org/'
const adelaide = {
  edition: 'aied-2027',
  dateSource: site + '2027/important-dates',
  checked: '2026-12-10',
}
const main = {
  ...adelaide,
  cfp: site + '2027/call-for-papers/main-track',
  attendance:
    'One author must register and present on site for each accepted paper.',
  format: 'Anonymized Springer proceedings manuscript without appendices.',
  review: 'Double-anonymous peer review.',
  topics: [
    'AI in education',
    'Learning technologies',
    'Intelligent tutoring systems',
  ],
  milestones: [
    {
      label: 'Required abstract',
      date: '2027-01-22T23:59:00-12:00',
      zone: 'AoE',
      kind: 'required',
    },
    {
      label: 'Full manuscript',
      date: '2027-02-01T23:59:00-12:00',
      zone: 'AoE',
      kind: 'required',
    },
    { label: 'Notification', date: '2027-03-31', kind: 'information' },
    { label: 'Final version', date: '2027-04-21', kind: 'information' },
  ] satisfies Milestone[],
}
const subtracks = {
  ...adelaide,
  milestones: [],
}
const subtrackUrl = site + '2027/call-for-papers/sub-tracks/'
const seoul = {
  edition: 'aied-2026',
  submit: 'https://easychair.org/conferences/?conf=aied26',
  dateSource: site + '2026/call-for-paper/important-dates',
  checked: '2026-12-10',
}
const supplementary = {
  ...seoul,
  format: 'Anonymized manuscript using the Springer proceedings template.',
  review: 'Double-anonymous peer review.',
}

export const aied: Directory = {
  venues: [
    {
      id: 'aied',
      acronym: 'AIED',
      name: 'International Conference on Artificial Intelligence in Education',
      ratings: [
        {
          system: 'ICORE',
          value: 'A',
          round: '2026',
          url: 'https://portal.core.edu.au/conf-ranks/1961/',
        },
      ],
    },
  ],
  editions: [
    {
      id: 'aied-2027',
      venue: 'aied',
      year: 2027,
      location: 'Adelaide, Australia',
      placeIds: ['adelaide'],
      eventDates: '18–23 July 2027',
      format: 'Attendance requirements vary by track',
      url: site + '2027/',
      submissionNote:
        'As of 10 December 2026, the organizers have announced four supplementary proceedings tracks. Requirements for the doctoral consortium, interactive events and individual workshops are also pending.',
    },
    {
      id: 'aied-2026',
      venue: 'aied',
      year: 2026,
      location: 'Seoul, Republic of Korea',
      placeIds: ['seoul'],
      eventDates: '27 June–3 July 2026',
      format: 'In person',
      url: site + '2026/',
    },
  ],
  calls: [
    {
      ...main,
      id: 'aied-2027-full-papers',
      title: 'Full papers',
      type: 'Research paper',
      fullResearchPaper: true,
      length: 'Up to 14 pages including references.',
      summary:
        'Present a substantial theoretical, empirical or systems contribution to AI in education. Select the technical, human or societal area that best fits the work. Integrative reviews with new insights are eligible. The submission portal link is forthcoming.',
    },
    {
      ...main,
      id: 'aied-2027-short-papers',
      title: 'Short papers',
      type: 'Short paper',
      length: 'Up to 8 pages including references.',
      summary:
        'Present original early results in AI in education. Accepted work may be presented as a short talk or a poster. The submission portal link is forthcoming.',
    },
    {
      ...subtracks,
      id: 'aied-2027-blue-sky',
      title: 'Blue Sky',
      type: 'Position paper',
      topics: ['AI in education', 'Research directions'],
      cfp: subtrackUrl + 'blue-sky',
      summary:
        'AIED has announced its Blue Sky track for the supplementary proceedings. The organizers will publish the scope and submission instructions separately.',
    },
    {
      ...subtracks,
      id: 'aied-2027-practitioners-industry-policy',
      title: 'Practitioners, Industry and Policy',
      type: 'Practice paper',
      topics: ['AI in education', 'Industry', 'Education policy'],
      cfp: subtrackUrl + 'pip',
      summary:
        'A supplementary proceedings track for work at the intersection of educational AI, practice, industry and policy. Author eligibility and submission requirements are forthcoming.',
    },
    {
      ...subtracks,
      id: 'aied-2027-wideaied',
      title: 'WideAIED',
      type: 'Research paper',
      topics: ['AI in education', 'Inclusive education'],
      cfp: subtrackUrl + 'wideaied',
      summary:
        'AIED has announced WideAIED as a supplementary proceedings track. The organizers will publish its scope and submission requirements in the track call.',
    },
    {
      ...subtracks,
      id: 'aied-2027-late-breaking-results',
      title: 'Late Breaking Results',
      type: 'Research paper',
      topics: ['AI in education', 'Late-breaking research'],
      cfp: subtrackUrl + 'late-breaking-results',
      summary:
        'AIED has announced its Late Breaking Results track. Accepted contributions will appear in the supplementary proceedings. Detailed submission requirements and dates are forthcoming.',
    },
    {
      ...supplementary,
      id: 'aied-2026-blue-sky',
      title: 'Blue Sky',
      type: 'Position paper',
      topics: ['AI in education', 'Research directions'],
      summary:
        'Propose a new direction for educational AI and ground the argument in the literature. Authors could submit original conceptual work without new empirical results.',
      length:
        '9–14 pages for a full paper or 6–8 for a short paper, including references. The organizers prohibit appendices.',
      cfp: site + '2026/call-for-paper/blue-sky',
      milestones: [
        {
          label: 'Required abstract',
          date: '2026-02-27T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        {
          label: 'Manuscript',
          previousDate: '2026-03-03T23:59:00-12:00',
          date: '2026-03-05T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-03-27', kind: 'information' },
        { label: 'Final version', date: '2026-04-12', kind: 'information' },
      ],
    },
    {
      ...supplementary,
      id: 'aied-2026-practitioners-industry-policy',
      title: 'Practitioners, Industry and Policy',
      type: 'Practice paper',
      topics: ['AI in education', 'Industry', 'Education policy'],
      summary:
        'Educators, practitioners, policy makers and researchers could report on the use of educational AI. The track asked for context, evidence from implementation and lessons for practice.',
      length: '4–8 pages excluding references.',
      cfp: site + '2026/call-for-paper/pip',
      milestones: [
        {
          label: 'Practice paper',
          date: '2026-02-15T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-03-13', kind: 'information' },
        { label: 'Final version', date: '2026-03-20', kind: 'information' },
      ],
    },
    {
      ...supplementary,
      id: 'aied-2026-wideaied',
      title: 'WideAIED',
      type: 'Research paper',
      topics: ['AI in education', 'Inclusive education'],
      summary:
        'Address AI for education in underrepresented communities or regions. Authors from any location could submit work on accessibility, equity or adapting systems to local conditions.',
      length:
        'Up to 14 pages for a full paper or 8 for a short paper, including references and appendices.',
      cfp: site + '2026/call-for-paper/wideaied',
      milestones: [
        {
          label: 'Manuscript',
          date: '2026-03-23T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-04-20', kind: 'information' },
        { label: 'Final version', date: '2026-04-26', kind: 'information' },
      ],
    },
    {
      ...supplementary,
      id: 'aied-2026-late-breaking-results',
      title: 'Late Breaking Results',
      type: 'Poster paper',
      topics: ['AI in education', 'Late-breaking research'],
      summary:
        'Present preliminary findings or work in progress in educational AI as an on-site poster. Each accepted paper required a separate author registration.',
      length:
        'Up to 6 pages including references. The organizers prohibit appendices.',
      cfp: site + '2026/call-for-paper/late-breaking-results',
      milestones: [
        {
          label: 'Poster manuscript',
          previousDate: '2026-03-20T23:59:00-12:00',
          date: '2026-03-27T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-04-20', kind: 'information' },
        { label: 'Final version', date: '2026-04-26', kind: 'information' },
      ],
    },
    {
      ...seoul,
      id: 'aied-2026-doctoral-consortium',
      title: 'Doctoral consortium',
      type: 'Doctoral consortium paper',
      topics: ['AI in education', 'Doctoral research'],
      summary:
        'Doctoral students seeking feedback on dissertation research submit as first author. Supervisors may coauthor. Applicants also complete a mentor request after submitting the paper.',
      length: 'Up to 6 pages including references and appendices.',
      format: 'Named Springer proceedings manuscript.',
      cfp: site + '2026/call-for-paper/doctoral-consortium',
      milestones: [
        {
          label: 'Doctoral paper',
          date: '2026-02-27T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-03-31', kind: 'information' },
        { label: 'Final version', date: '2026-04-12', kind: 'information' },
      ],
    },
    {
      ...seoul,
      id: 'aied-2026-interactive-events',
      title: 'Interactive events',
      type: 'Demo paper',
      topics: ['AI in education', 'Educational tools'],
      summary:
        'Demonstrate a working system with an educational application. Submit a technical description and a video of the system in use. Previously published systems qualify when the demonstration adds a new perspective.',
      length:
        'Up to 3 pages with a 200-word abstract and a video of up to 5 minutes.',
      format:
        'Named Springer LNAI manuscript with a link to the English-language video.',
      cfp: site + '2026/call-for-paper/interactive-events',
      milestones: [
        {
          label: 'Demo paper and video',
          date: '2026-05-29T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-06-03', kind: 'information' },
      ],
    },
    {
      id: 'aied-2026-fair4aied',
      edition: seoul.edition,
      checked: seoul.checked,
      title: 'Fair4AIED workshop',
      type: 'Workshop abstract',
      workshop: true,
      eventDates: '27 June 2026',
      topics: ['AI in education', 'Fairness', 'Learning analytics'],
      summary:
        'Submit a written abstract for a short talk on fairness in educational AI. The organizers publish accepted abstracts on the workshop website. An author must register and present.',
      length: '250 words excluding references.',
      format: 'English-language abstract submitted through the workshop form.',
      review: 'Single-anonymous review by the organizers.',
      cfp: 'https://fair4aied.github.io/2026/',
      submit:
        'https://docs.google.com/forms/d/e/1FAIpQLSd7cPGqMkQL6tHo14TDte044J1I7lk68ulEDy62qDV4uBctjQ/viewform',
      milestones: [
        {
          label: 'Workshop abstract',
          date: '2026-05-15T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-05-27', kind: 'information' },
      ],
    },
  ],
}
