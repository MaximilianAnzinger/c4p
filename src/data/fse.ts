import type { Call, Directory, Milestone } from '../catalog.ts'

const shenzhen = { edition: 'fse-2027', checked: '2026-12-10' }
const track = 'https://conf.researchr.org/track/fse-2027/fse-2027-'

function schedule(
  submission: Milestone,
  notification: string,
  finalVersion: string,
): Milestone[] {
  return [
    submission,
    { label: 'Notification', date: notification, kind: 'information' },
    { label: 'Final version', date: finalVersion, kind: 'information' },
  ]
}

const education = {
  ...shenzhen,
  cfp: track + 'software-engineering-education',
  submit: 'https://fse2027-seet.hotcrp.com/',
  dateSource: 'https://fse2027-seet.hotcrp.com/deadlines',
  format:
    'Anonymous English-language PDF in ACM two-column format with a data availability statement.',
  review: 'Double-anonymous peer review.',
  milestones: schedule(
    {
      label: 'Paper',
      date: '2027-01-29T23:59:59-12:00',
      zone: 'AoE',
      kind: 'required',
    },
    '2027-03-26',
    '2027-04-16',
  ),
} satisfies Partial<Call>

const industry = {
  ...shenzhen,
  cfp: track + 'industry-papers',
  submit: 'https://fse2027-industry.hotcrp.com/',
  format:
    'English-language PDF following the FSE companion proceedings format.',
  review: 'Peer review. Authors may choose to anonymize their submission.',
  milestones: schedule(
    { label: 'Paper', date: '2027-01-23', zone: 'AoE', kind: 'required' },
    '2027-03-20',
    '2027-04-03',
  ),
} satisfies Partial<Call>

export const fse: Directory = {
  venues: [
    {
      id: 'fse',
      acronym: 'FSE',
      name: 'ACM International Conference on the Foundations of Software Engineering',
      ratings: [
        {
          system: 'ICORE',
          value: 'A*',
          round: '2026',
          url: 'https://portal.core.edu.au/conf-ranks/52/',
        },
        {
          system: 'CCF',
          value: 'A',
          round: '2026',
          url: 'https://www.ccf.org.cn/Academic_Evaluation/TCSE_SS_PDL/',
        },
      ],
    },
  ],
  editions: [
    {
      id: 'fse-2028',
      venue: 'fse',
      year: 2028,
      location: 'Milan, Italy',
      placeIds: ['milan'],
      eventDates: 'Dates to be announced',
      format: 'Attendance format to be announced',
      url: 'https://www.esec-fse.org/upcoming_events',
      submissionNote:
        'The steering committee has announced Milan as the host city. The dates and manuscript calls are pending.',
    },
    {
      id: 'fse-2027',
      venue: 'fse',
      year: 2027,
      location: 'Shenzhen, China',
      placeIds: ['shenzhen'],
      eventDates: '12–16 July 2027',
      format: 'In person',
      url: 'https://conf.researchr.org/home/fse-2027',
      submissionNote:
        'FSE has announced additional workshops, including DISE, HumanAISE and FaSE4Games. Their latest verified submission instructions are from 2026.',
    },
    {
      id: 'fse-2026',
      venue: 'fse',
      year: 2026,
      location: 'Montreal, Canada',
      placeIds: ['montreal'],
      eventDates: '5–9 July 2026',
      format: 'In person',
      url: 'https://conf.researchr.org/home/fse-2026',
    },
  ],
  calls: [
    {
      ...shenzhen,
      id: 'fse-2027-research-papers',
      title: 'Research papers',
      type: 'Research paper',
      fullResearchPaper: true,
      topics: [
        'Software engineering',
        'Empirical software engineering',
        'Research methods',
      ],
      summary:
        'Submit original findings or a replication on how software is built, tested, maintained or used. Include a data availability statement and explain how reviewers can access the replication material.',
      length:
        '18 pages plus up to 4 pages of references. Invited major revisions may use 20 pages plus references.',
      format:
        'Anonymous ACM single-column manuscript using the acmsmall template.',
      review:
        'Double-anonymous review with an author response and possible major revision.',
      attendance: 'In-person presentation is optional for publication.',
      milestones: [
        {
          label: 'Full paper',
          date: '2026-10-03T23:59:00-12:00',
          previousDate: '2026-10-02T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        {
          label: 'Author response opens',
          date: '2026-12-14',
          kind: 'information',
        },
        {
          label: 'Author response ends',
          date: '2026-12-18',
          kind: 'information',
        },
        { label: 'Initial decision', date: '2027-01-22', kind: 'information' },
        {
          label: 'Invited major revision',
          date: '2027-03-05',
          kind: 'information',
        },
        { label: 'Final decision', date: '2027-03-31', kind: 'information' },
      ],
      cfp: track + 'papers',
      submit: 'https://fse2027.hotcrp.com/',
      dateSource: 'https://fse2027.hotcrp.com/deadlines',
    },
    {
      ...industry,
      id: 'fse-2027-industry-long-papers',
      title: 'Industry long papers',
      type: 'Industry paper',
      topics: [
        'Software engineering',
        'Industry practice',
        'Empirical software engineering',
      ],
      summary:
        'Report an industrial case study or practice-oriented research. Explain the industrial setting or challenge, the outcomes, and what practitioners elsewhere can learn.',
      length: 'Up to 10 pages plus 2 pages of references.',
    },
    {
      ...industry,
      id: 'fse-2027-industry-short-papers',
      title: 'Industry short papers',
      type: 'Short paper',
      topics: [
        'Software engineering',
        'Industry practice',
        'Technology transfer',
      ],
      summary:
        'Share experience with software engineering practice, technology transfer, or a new direction motivated by an industrial challenge. Explain the lessons and their relevance to practitioners.',
      length: 'Up to 5 pages plus 1 page of references.',
    },
    {
      ...education,
      id: 'fse-2027-education-research-papers',
      title: 'Software engineering education research',
      type: 'Research paper',
      topics: [
        'Computing education',
        'Software engineering',
        'Research methods',
      ],
      summary:
        'Study how software engineering is taught, learned or assessed using an appropriate research method. Studies with negative or mixed findings are welcome.',
      length: 'Up to 10 pages plus 2 pages of references.',
    },
    {
      ...education,
      id: 'fse-2027-education-experience-reports',
      title: 'Software engineering education experience reports',
      type: 'Experience report',
      topics: [
        'Computing education',
        'Software engineering',
        'Teaching practice',
      ],
      summary:
        'Describe a course, training strategy or assessment method you have used. Draw out specific lessons that other instructors can apply, including what went wrong.',
      length: 'Up to 10 pages plus 2 pages of references.',
    },
    {
      ...education,
      id: 'fse-2027-education-ideas',
      title: 'Software engineering education ideas',
      type: 'Extended abstract',
      topics: [
        'Computing education',
        'Software engineering',
        'Teaching practice',
      ],
      summary:
        'Propose a new way to teach or train software engineers and explain how you would evaluate it. Preliminary findings are welcome. Use “extended abstract” in the title for the publication fee exemption.',
      length: 'Up to 5 pages including references.',
    },
    {
      ...education,
      id: 'fse-2027-education-tools',
      title: 'Software engineering education tools',
      type: 'Demo paper',
      topics: ['Computing education', 'Software engineering', 'Teaching tools'],
      summary:
        'Explain how a mature tool supports learning or training. Reviewers must be able to try it online. A demonstration video of up to five minutes is optional. Use “extended abstract” in the title for the publication fee exemption.',
      length: 'Up to 5 pages including references.',
    },
    {
      ...education,
      id: 'fse-2027-education-replications',
      title: 'Software engineering education replications',
      type: 'Extended abstract',
      topics: [
        'Computing education',
        'Software engineering',
        'Research methods',
      ],
      summary:
        'Replicate another team’s published teaching intervention in a new setting. Identify the original intervention and confirm its authorship in the manuscript. Use “extended abstract” in the title for the publication fee exemption.',
      length: 'Up to 5 pages including references.',
    },
    {
      ...shenzhen,
      id: 'fse-2027-tool-demonstrations',
      title: 'Tool demonstrations',
      type: 'Demo paper',
      topics: ['Software engineering', 'Software tools'],
      summary:
        'Demonstrate an original software engineering tool for researchers or practitioners. Submit a walkthrough appendix and a screencast, and describe how readers can obtain the tool or why access is restricted.',
      length:
        'Up to 4 pages plus 1 page of references. The demonstration walkthrough is a separate appendix.',
      format:
        'Named English-language PDF in the FSE companion proceedings format.',
      review: 'Single-anonymous review.',
      milestones: schedule(
        {
          label: 'Paper and screencast',
          date: '2027-01-26T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        '2027-03-17',
        '2027-04-02',
      ),
      cfp: track + 'demonstrations',
      submit: 'https://fse2027-demo.hotcrp.com/',
    },
    {
      ...shenzhen,
      id: 'fse-2027-ideas-visions-and-reflections',
      title: 'Ideas, visions and reflections',
      type: 'Position paper',
      topics: ['Software engineering', 'Research methods', 'Work in progress'],
      summary:
        'Make a case for a new idea, a future research direction, or a reassessment of past work. Identify the category and explain how the contribution could change software engineering research or practice.',
      length: 'Up to 4 pages plus 1 page of references.',
      format: 'Anonymous paper using the FSE companion proceedings format.',
      review: 'Double-anonymous peer review.',
      milestones: schedule(
        {
          label: 'Paper',
          date: '2027-02-12T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        '2027-03-12',
        '2027-04-12',
      ),
      cfp: track + 'ideas-visions-and-reflections',
      submit: 'https://fse2027-ivr.hotcrp.com/',
    },
    {
      ...shenzhen,
      id: 'fse-2027-doctoral-symposium',
      title: 'Doctoral symposium',
      type: 'Doctoral consortium paper',
      topics: ['Software engineering', 'Doctoral research'],
      summary:
        'Doctoral students can present a developing dissertation topic or research with initial results. The student must be the sole author, include a signed advisor letter, and present a poster and lightning talk. Publication is optional.',
      length:
        'Starting proposals use up to 2 pages and in-progress proposals up to 4, including references. The advisor letter is additional.',
      format:
        'One named PDF containing the proposal in the FSE companion proceedings format and the advisor letter.',
      review:
        'Committee review considers the research quality and the stage of the dissertation.',
      milestones: schedule(
        {
          label: 'Research proposal and letter',
          date: '2027-02-11T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        '2027-03-11',
        '2027-04-12',
      ),
      cfp: track + 'doctoral-symposium',
      submit: 'https://fse27-ds.hotcrp.com/',
    },
    {
      ...shenzhen,
      id: 'fse-2027-posters',
      title: 'Posters',
      type: 'Poster paper',
      topics: ['Software engineering', 'Work in progress'],
      summary:
        'Contribute early findings, an experience report or completed work for discussion at the poster session. Authors submitting a new poster paper can publish its extended abstract in the companion proceedings.',
      length: '2 pages including references.',
      format: 'Anonymous ACM two-column extended abstract.',
      review: 'Double-anonymous review by at least two committee members.',
      milestones: schedule(
        {
          label: 'Poster extended abstract (tentative)',
          date: '2027-02-26T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        '2027-03-19',
        '2027-04-09',
      ),
      cfp: track + 'posters',
      submit: 'https://fse2027-posters.hotcrp.com/',
    },
    {
      ...shenzhen,
      id: 'fse-2027-equals',
      title: 'EQualS workshop on embodied AI quality and safety',
      type: 'Workshop paper',
      workshop: true,
      topics: [
        'Software engineering',
        'Software testing',
        'Artificial intelligence',
      ],
      summary:
        'Share a study, position, benchmark, experience report or demo on testing or assuring embodied AI. Workshop organizers and those they directly supervise are ineligible.',
      length:
        'Research abstracts are 3–5 pages, position and benchmark or experience abstracts 2–5, and demo abstracts 2–3. References count.',
      format: 'Anonymous English-language PDF in ACM two-column format.',
      review: 'Double-anonymous peer review.',
      eventDates: '12 July 2027',
      milestones: schedule(
        {
          label: 'Extended abstract',
          date: '2027-02-11T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        '2027-03-18',
        '2027-04-08',
      ),
      cfp: 'https://equals-workshop.github.io/2027/call-for-papers/index.html',
      submit: 'https://equals27.hotcrp.com/',
    },
    {
      ...shenzhen,
      id: 'fse-2027-comgovai',
      title: 'ComGovAI workshop on software community governance',
      type: 'Workshop paper',
      workshop: true,
      topics: [
        'Software engineering',
        'Artificial intelligence',
        'Open source',
      ],
      summary:
        'Show how AI changes decision-making, accountability or participation in a software community. The organizers plan to accept early research, positions, experience reports and demos. Organizers and those they directly supervise are ineligible.',
      length: '2–5 pages including references.',
      format:
        'Extended abstract following the FSE ACM format. Final author instructions are pending.',
      review:
        'The committee assesses relevance, originality, evidence and potential for discussion.',
      eventDates: 'Workshop day to be announced',
      awaitingOpening: true,
      milestones: [
        {
          label: 'Extended abstract (tentative)',
          date: '2027-02-11T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        {
          label: 'Notification (tentative)',
          date: '2027-03-18',
          kind: 'information',
        },
        { label: 'Final version', date: '2027-04-08', kind: 'information' },
      ],
      cfp: 'https://comgovai2027.github.io/#cfp',
    },
    {
      ...shenzhen,
      id: 'fse-2027-dark-software-engineering',
      title: 'Dark Software Engineering workshop',
      type: 'Workshop paper',
      workshop: true,
      topics: ['Software engineering', 'Software testing', 'Research methods'],
      summary:
        'Investigate how to detect and prevent deceptive software practices. The workshop welcomes empirical work, evaluations, practical experience and emerging ideas. Workshop organizers and those they directly supervise are ineligible.',
      length:
        'Up to 8 pages for research papers or 5 for extended abstracts, including references.',
      format: 'Anonymous ACM two-column manuscript.',
      review: 'Double-anonymous review by at least three committee members.',
      eventDates: '12 or 13 July 2027',
      milestones: schedule(
        { label: 'Workshop paper', date: '2027-02-11', kind: 'required' },
        '2027-03-18',
        '2027-04-08',
      ),
      cfp: 'https://dse-workshop.github.io/',
    },
    {
      edition: 'fse-2026',
      checked: '2026-12-10',
      id: 'fse-2026-data-intensive-software-engineering',
      title: 'DISE workshop on data-intensive software engineering',
      type: 'Workshop paper',
      workshop: true,
      topics: ['Software engineering', 'Data management', 'Software testing'],
      summary:
        'Present research on building and evaluating data-intensive software. The workshop accepted research papers, early ideas and position statements. At least one author had to attend and present.',
      length:
        'Full papers up to 10 pages plus 2 for references, short papers up to 4 plus 1 for references, or position statements up to 2 pages including references.',
      format: 'Anonymous ACM two-column manuscript.',
      review: 'Double-anonymous program committee review.',
      eventDates: '5 July 2026',
      milestones: schedule(
        {
          label: 'Workshop paper',
          date: '2026-02-01T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        '2026-02-25',
        '2026-04-02',
      ),
      cfp: 'https://seed-vt.github.io/dise/',
      submit: 'https://dise2026.hotcrp.com/',
      dateSource: 'https://dise2026.hotcrp.com/deadlines',
    },
    {
      edition: 'fse-2026',
      checked: '2026-12-10',
      id: 'fse-2026-human-centered-ai',
      title: 'HumanAISE workshop on human-centered AI for software engineering',
      type: 'Workshop paper',
      workshop: true,
      topics: [
        'Software engineering',
        'Artificial intelligence',
        'Human-computer interaction',
      ],
      summary:
        'Study how AI tools affect developers, their decisions and their work together. The workshop accepted completed research, early findings, position papers and extended abstracts.',
      length:
        'Full papers up to 8 pages plus 2 for references, short papers up to 4 plus 1 for references, position papers up to 2 including references, or extended abstracts up to 5.',
      format: 'Anonymous ACM two-column manuscript.',
      review: 'Double-anonymous review by at least three committee members.',
      eventDates: '5 July 2026',
      milestones: schedule(
        {
          label: 'Workshop paper',
          date: '2026-02-12T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        '2026-03-19',
        '2026-04-09',
      ),
      cfp: 'https://humanai4se.github.io/',
      submit: 'https://humanaise2026.hotcrp.com/',
      dateSource: 'https://humanaise2026.hotcrp.com/deadlines',
    },
    {
      edition: 'fse-2026',
      checked: '2026-12-10',
      id: 'fse-2026-fase4games',
      title: 'FaSE4Games workshop on software engineering for games',
      type: 'Workshop paper',
      workshop: true,
      topics: [
        'Software engineering',
        'Computing education',
        'Game development',
      ],
      summary:
        'Investigate the engineering of games, including game-based software engineering education, development processes, tools and testing. Describe your research method and its application.',
      length:
        'Research papers up to 8 pages or extended abstracts up to 5 pages, including references.',
      format: 'ACM proceedings format.',
      review:
        'At least three program committee members review each submission.',
      eventDates: '6 July 2026',
      milestones: schedule(
        {
          label: 'Workshop paper',
          date: '2026-02-25T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        '2026-03-25',
        '2026-04-25',
      ),
      cfp: 'https://4games-conf.github.io/fase4games-2026/cfp/',
      submit: 'https://fase4games26.hotcrp.com/',
      dateSource: 'https://fase4games26.hotcrp.com/deadlines',
    },
  ],
}
