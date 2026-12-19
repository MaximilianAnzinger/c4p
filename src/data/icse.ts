import type { Call, Directory, Milestone } from '../catalog.ts'

const home = 'https://conf.researchr.org/home/icse-2027'
const tracks = 'https://conf.researchr.org/track/icse-2027/'
const dublin = { edition: 'icse-2027', checked: '2026-12-10' }
const ieee = 'PDF using the IEEE conference proceedings template.'
const doubleAnonymous = 'Double-anonymous peer review.'
const singleAnonymous = 'Single-anonymous peer review.'
const longPaper = 'Up to 10 pages, plus 2 pages for references.'

function required(
  label: string,
  date: string,
  previousDate?: string,
): Milestone {
  return { label, date, zone: 'AoE', kind: 'required', previousDate }
}

function info(label: string, date: string): Milestone {
  return { label, date, kind: 'information' }
}

function schedule(
  submission: string,
  notification: string,
  final: string,
  previousDate?: string,
) {
  return [
    required('Submission', submission, previousDate),
    info('Notification', notification),
    info('Final version', final),
  ]
}

const seet = {
  ...dublin,
  attendance:
    'A registered author presents in person. Remote presentation is possible when travel restrictions prevent attendance.',
  topics: [
    'Software engineering',
    'Computing education',
    'Teaching and learning',
  ],
  cfp: tracks + 'icse-2027-software-engineering-education-and-training--seet-',
  submit: 'https://icse2027-seet.hotcrp.com/',
  milestones: schedule('2026-10-23T23:59:00-12:00', '2026-12-18', '2027-01-19'),
  format: ieee,
  review: doubleAnonymous,
}

const seis = {
  ...dublin,
  topics: [
    'Software engineering',
    'Societal impact',
    'Diversity and inclusion',
  ],
  cfp: tracks + 'icse-2027-seis',
  submit: 'https://icse2027-seis.hotcrp.com/',
  milestones: schedule('2026-10-23T23:59:00-12:00', '2026-12-18', '2027-01-20'),
  format: ieee,
  review: doubleAnonymous,
}

const globalSouth = {
  ...dublin,
  topics: ['Software engineering', 'Global South', 'Computing education'],
  cfp: tracks + 'seigs-2027',
  submit: 'https://seigs27.hotcrp.com/',
  dateSource: 'https://seigs27.hotcrp.com/deadlines',
  milestones: schedule('2027-01-05T00:00:00-12:00', '2027-01-19', '2027-01-29'),
  format: ieee,
  review: doubleAnonymous,
}

const competitionSchedule = [
  required('Manuscript', '2026-12-04'),
  info('Reviews returned', '2026-12-16'),
  info('Revision due', '2027-01-06'),
  info('Final decision', '2027-01-13'),
  info('Final version', '2027-01-20'),
]

const mainCalls: Call[] = [
  {
    edition: 'icse-2028',
    awaitingOpening: true,
    checked: '2026-12-10',
    id: 'icse-2028-research-papers',
    title: 'Research papers',
    type: 'Research paper',
    fullResearchPaper: true,
    topics: ['Software engineering', 'Software design', 'Research methods'],
    summary:
      'Submit original technical research on software engineering. Authors select a research area and must nominate a qualified potential reviewer. The organizers say the submission portal will open later.',
    length: longPaper,
    format:
      'Anonymized PDF in the ACM sigconf proceedings format with line numbers.',
    review: doubleAnonymous,
    milestones: [
      required('Mandatory abstract', '2027-06-23T23:59:59-12:00'),
      required('Full paper', '2027-06-30T23:59:59-12:00'),
      info('Author response begins', '2027-09-28'),
      info('Author response ends', '2027-10-01'),
      info('Notification', '2027-10-22'),
      info('Major revisions due', '2027-11-19'),
      info('Final version after direct acceptance', '2027-11-25'),
      info('Decision on revisions', '2027-12-20'),
      info('Final version after revision', '2028-01-28'),
    ],
    cfp: 'https://conf.researchr.org/track/icse-2028/icse-2028-papers',
  },
  {
    ...dublin,
    id: 'icse-2027-research-papers',
    title: 'Research papers',
    type: 'Research paper',
    fullResearchPaper: true,
    topics: ['Software engineering', 'Software design', 'Research methods'],
    summary:
      'Report original, unpublished technical findings about the design, development, or maintenance of software. The track has one submission cycle. At least one author must register and present.',
    length: longPaper,
    format: ieee,
    review: doubleAnonymous,
    milestones: [
      required('Mandatory abstract', '2026-06-23T23:59:59-12:00'),
      required('Full paper', '2026-06-30T23:59:59-12:00'),
      info('Author response begins', '2026-09-23'),
      info('Author response ends', '2026-09-25'),
      info('Notification', '2026-10-20'),
      info('Major revisions due', '2026-11-17'),
      info('Final version after direct acceptance', '2026-11-24'),
      info('Decision on revisions', '2026-12-18'),
      info('Final version after revision', '2027-01-25'),
    ],
    cfp: tracks + 'icse-2027-research-track',
    submit: 'https://icse2027.hotcrp.com/',
  },
  {
    ...seet,
    id: 'icse-2027-seet-research',
    title:
      'Software Engineering Education and Training (SEET) – Research papers',
    type: 'Research paper',
    length: longPaper,
    summary:
      'Report a study of software engineering education or training using appropriate research methods. Mixed and negative findings are welcome.',
  },
  {
    ...seet,
    id: 'icse-2027-seet-experience-reports',
    title:
      'Software Engineering Education and Training (SEET) – Experience reports',
    type: 'Experience report',
    length: longPaper,
    summary:
      'Describe a course, teaching intervention, training practice, or assessment and explain what others can learn from your experience.',
  },
  {
    ...seet,
    id: 'icse-2027-seet-ideas',
    title: 'Software Engineering Education and Training (SEET) – Ideas',
    type: 'Short paper',
    length: 'Up to 5 pages, plus 1 page for references.',
    summary:
      'Propose a new way to teach software engineering and a plan to evaluate it. Preliminary findings are welcome.',
  },
  {
    ...seet,
    id: 'icse-2027-seet-tools',
    title: 'Software Engineering Education and Training (SEET) – Tools',
    type: 'Demo paper',
    topics: [...seet.topics, 'Teaching tools'],
    length: 'Up to 5 pages, plus 1 page for references.',
    summary:
      'Explain how a tool supports learning or training in software engineering. Authors may include an anonymized demonstration video of up to five minutes.',
  },
  {
    ...seet,
    id: 'icse-2027-seet-replications',
    title: 'Software Engineering Education and Training (SEET) – Replications',
    type: 'Short paper',
    length: 'Up to 5 pages, plus 1 page for references.',
    summary:
      'Repeat a published educational intervention in a new setting and examine whether the original findings apply.',
  },
  {
    ...seis,
    id: 'icse-2027-seis-research',
    title: 'Software Engineering in Society (SEIS) – Research papers',
    type: 'Research paper',
    length: longPaper,
    summary:
      'Present findings on software’s effects on society using established research methods. Topics include equality, inclusion, public services, and sustainability.',
  },
  {
    ...seis,
    id: 'icse-2027-seis-short-papers',
    title: 'Software Engineering in Society (SEIS) – Short papers',
    type: 'Short paper',
    length: 'Up to 4 pages, plus 2 pages for references.',
    summary:
      'Report an emerging approach to a societal problem involving software. Accepted short research papers are presented as posters.',
  },
  {
    ...seis,
    id: 'icse-2027-seis-experience',
    title: 'Software Engineering in Society (SEIS) – Experience reports',
    type: 'Experience report',
    length: longPaper,
    summary:
      'Describe a real societal problem and an innovative software engineering solution or tool drawn from practice.',
  },
  {
    ...seis,
    id: 'icse-2027-seis-position',
    title: 'Software Engineering in Society (SEIS) – Opinion and vision',
    type: 'Position paper',
    length: 'Up to 4 pages, plus 2 pages for references.',
    summary:
      'Make an evidence-based argument about diversity and inclusion through an opinion, vision, method, or meta-research paper.',
  },
  {
    ...dublin,
    id: 'icse-2027-seip',
    title: 'Software Engineering in Practice (SEIP)',
    type: 'Experience report',
    topics: ['Software engineering', 'Industry practice'],
    summary:
      'Report an industrial software engineering problem, experience, or innovation with lessons that practitioners can apply. A registered author presents at the technical conference.',
    format: ieee,
    length: longPaper,
    review:
      'The program committee assesses industrial relevance, contribution, and clarity.',
    milestones: schedule('2026-10-23', '2026-12-11', '2027-01-20'),
    cfp: tracks + 'icse-2027-seip',
    submit: 'https://icse2027-seip.hotcrp.com/',
  },
  {
    ...dublin,
    id: 'icse-2027-nier',
    title: 'New Ideas and Emerging Results (NIER)',
    type: 'Short paper',
    topics: ['Software engineering', 'Work in progress'],
    summary:
      'Introduce a new research direction, share emerging results, or question an established assumption with a concrete software engineering contribution.',
    format: ieee,
    length: 'Up to 4 pages, plus 1 page for references.',
    review: doubleAnonymous,
    milestones: schedule('2026-10-23', '2026-12-18', '2027-01-20'),
    cfp: tracks + 'icse-2027-new-ideas-and-emerging-results--nier-',
    submit: 'https://icse2027-nier.hotcrp.com/',
  },
  {
    ...dublin,
    id: 'icse-2027-demonstrations',
    title: 'Tool Demonstration and Data Showcase',
    type: 'Demo paper',
    topics: ['Software engineering', 'Tools and datasets'],
    summary:
      'Demonstrate an accessible software tool or reusable dataset. Include a link to the artifact and end the abstract with a link to a three- to five-minute YouTube video.',
    format: ieee,
    length: 'Up to 4 pages including references.',
    review: singleAnonymous,
    milestones: schedule('2026-10-23', '2026-12-11', '2027-01-20'),
    cfp: tracks + 'icse-2027-demonstrations',
    submit: 'https://icse27demos.hotcrp.com/',
  },
  {
    ...dublin,
    id: 'icse-2027-industry-challenge-problems',
    title: 'Industry Challenge – Challenge papers',
    type: 'Position paper',
    topics: ['Software engineering', 'Industry practice'],
    summary:
      'Companies can submit a concrete engineering problem for researchers to address. Explain the context and technical requirements and send the anonymous challenge paper to the track co-chairs by email.',
    format: 'Anonymous written challenge description.',
    length: '1 page.',
    review: 'The track chairs assess relevance and impact.',
    milestones: [
      required('Challenge paper', '2026-07-17', '2026-07-10'),
      info('Notification', '2026-07-24'),
    ],
    cfp: tracks + 'icse-2027-industry-challenge',
  },
  {
    ...dublin,
    id: 'icse-2027-industry-challenge',
    title: 'Industry Challenge – Solution papers',
    type: 'Research paper',
    topics: ['Software engineering', 'Industry practice'],
    summary:
      'Researchers and practitioners may submit solutions to one of the selected industrial challenges. Explain how the solution meets the company’s requirements and provide evidence of technical merit and potential impact.',
    format: ieee,
    length: '5–10 pages, plus up to 2 pages for references.',
    review: doubleAnonymous,
    milestones: schedule('2026-11-13', '2026-12-18', '2027-01-29'),
    cfp: tracks + 'icse-2027-industry-challenge',
    submit: 'https://icse2027-industry-challenge.hotcrp.com/',
  },
  {
    ...dublin,
    id: 'icse-2027-competition-solutions',
    title: 'Competitions – Solution papers',
    type: 'Short paper',
    topics: ['Software engineering', 'Tools and datasets'],
    summary:
      'Teams invited by a participating competition can document their approach and its measured performance. Each competition sets its own eligibility rules for authors.',
    format: ieee,
    length: 'Up to 4 pages including references.',
    review:
      'Organizers assess technical correctness, and track chairs review structure.',
    milestones: competitionSchedule,
    cfp: tracks + 'icse-2027-competition-track',
  },
  {
    ...dublin,
    id: 'icse-2027-competition-reports',
    title: 'Competitions – Organiser reports',
    type: 'Experience report',
    topics: ['Software engineering', 'Tools and datasets'],
    summary:
      'After running an accepted ICSE competition, organizers report on its design and delivery for other researchers. Accepted reports are published in the proceedings.',
    review: 'The competition track chairs review the reports.',
    milestones: competitionSchedule,
    cfp: tracks + 'icse-2027-competition-track',
  },
  {
    ...dublin,
    id: 'icse-2027-doctoral-symposium',
    title: 'Doctoral Symposium',
    type: 'Doctoral consortium paper',
    topics: ['Software engineering', 'Doctoral research'],
    summary:
      'PhD students with a dissertation topic and a defense still ahead can submit their research plan. Accepted students may present a poster. Some will also present to the symposium panel.',
    format: 'Named, single-author PDF in IEEE conference format.',
    length: 'Up to 3 pages including references.',
    review:
      'The chairs assess the research plan, abstract, and relevance to ICSE.',
    milestones: schedule('2026-11-14', '2026-12-05', '2027-01-26'),
    cfp: tracks + 'icse-2027-doctoral-symposium',
    submit: 'https://icse2027-ds.hotcrp.com/',
  },
  {
    ...dublin,
    id: 'icse-2027-student-research',
    title: 'ACM Student Research Competition',
    type: 'Poster paper',
    topics: ['Software engineering', 'Student research'],
    summary:
      'Enrolled graduate and undergraduate students with ACM student membership may submit their individual research for a poster and possible oral competition. First-year graduate students can enter undergraduate work in the undergraduate category.',
    format: 'Named, single-author IEEE conference PDF.',
    length: 'Up to 800 words in 2 pages, plus 1 page for references.',
    review: singleAnonymous,
    milestones: schedule('2026-11-13', '2026-12-18', '2027-01-29'),
    cfp: tracks + 'icse-2027-src',
    submit: 'https://icse2027-src.hotcrp.com/',
  },
  {
    ...globalSouth,
    id: 'icse-2027-global-south-research',
    title: 'Software Engineering in the Global South – Full papers',
    type: 'Research paper',
    summary:
      'Present validated research grounded in a Global South context, including local innovation, software engineering education, and development under resource constraints.',
    length: 'Up to 8 pages, plus 2 pages for references.',
  },
  {
    ...globalSouth,
    id: 'icse-2027-global-south-short',
    title:
      'Software Engineering in the Global South – Short papers and experience reports',
    type: 'Short paper',
    summary:
      'Share preliminary results, work in progress, or practical experience related to software engineering in the Global South.',
    length: 'Up to 4 pages, plus 2 pages for references.',
  },
]

const workshopCalls: Call[] = [
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-agent',
    title: 'AGENT – Agentic Engineering',
    topics: ['Software engineering', 'AI for software engineering'],
    summary:
      'Report research, experience, benchmarks, or tools for designing and operating agentic AI systems.',
    length:
      'Full papers up to 8 pages or short papers up to 5, including references.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule(
      '2026-11-20',
      '2026-12-21',
      '2027-01-29',
      '2026-11-13',
    ),
    eventDates: '26 April 2027',
    cfp: home + '/agent-2027',
    submit: 'https://icse2027-agent.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-agentverify',
    title: 'AGENTVERIFY – Infrastructure for Trustworthy Software Agents',
    topics: ['Software engineering', 'AI for software engineering'],
    summary:
      'Present benchmarks, evaluation methods, or infrastructure for observing and testing software agents. At least one author must register and present the work.',
    length:
      'Full papers up to 8 pages, short or demo papers up to 4, or extended abstracts up to 2, including references.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule('2026-11-13', '2026-12-11', '2027-01-29'),
    eventDates: '25 April 2027',
    cfp: 'https://agentverify2027.github.io/cfp.html',
    submit: 'https://icse2027-agentverify.hotcrp.com/',
    dateSource: 'https://agentverify2027.github.io/#dates',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-aiperf',
    title: 'AIPerf – AI and Software Performance',
    topics: ['Software engineering', 'Software performance'],
    summary:
      'Study how AI can improve software performance or how to measure and improve the performance of AI systems.',
    length:
      'Research papers up to 8 pages or position papers up to 5, excluding references.',
    format: ieee,
    review: 'Each manuscript receives at least three reviews.',
    milestones: schedule('2026-11-13', '2026-12-11', '2027-01-29'),
    eventDates: '1 May 2027',
    cfp: home + '/aiperf-2027',
    submit: 'https://icse2027-aiperf.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-amplify',
    title: 'AMPLIFY – Software Engineering Idea Seeds',
    topics: ['Software engineering', 'Research methods'],
    summary:
      'Submit a focused research question or paradox for other participants to develop together. The workshop archives the seeds and resulting blueprints.',
    length: 'Up to 3 pages including figures, tables, and references.',
    format: ieee,
    review:
      'The organizers select ideas for clarity and potential for collaboration.',
    milestones: [
      required('Written contribution', '2026-11-13'),
      info('Notification', '2026-12-11'),
    ],
    eventDates: '27 April 2027',
    cfp: home + '/amplify-2027',
    submit: 'https://amplify27.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-case2space',
    title: 'CASE2Space – Mission-Critical and Autonomous Software',
    topics: ['Software engineering', 'Software reliability'],
    summary:
      'Investigate software for autonomous or mission-critical systems on Earth or in space. The extended abstract category also accepts accounts of previously published results.',
    length:
      'Regular papers up to 8 pages, short papers up to 5, or extended abstracts up to 2, plus references.',
    format: ieee,
    review: singleAnonymous,
    milestones: [
      required('Paper submission', '2026-11-13'),
      info('Grace period ends for updating submitted papers', '2026-11-17'),
      info('Notification', '2026-12-11'),
      info('Final version', '2027-01-29'),
    ],
    eventDates: '1 May 2027',
    cfp: home + '/case2space-2027',
    submit: 'https://icse2027-case2space.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-cause',
    title: 'CauSE – Causal Methods in Software Engineering',
    topics: ['Software engineering', 'Research methods'],
    summary:
      'Contribute empirical research, position papers, tools, or artifacts that use causal reasoning to study software engineering.',
    length:
      'Full papers up to 8 pages or short, position, and tool papers up to 5, including references.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule('2026-11-13', '2026-12-11', '2027-01-29'),
    eventDates: '1 May 2027',
    cfp: 'https://causality-software-engineering.github.io/cause-workshop-2027/',
    submit: 'https://icse2027-cause.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-chainsec',
    title: 'ChainSEC – Software Supply Chain Security',
    topics: ['Software engineering', 'Software security'],
    summary:
      'Share an early finding, research position, or lesson from working on software supply chain security. The workshop welcomes concurrent submissions and has no archival proceedings.',
    length:
      'Up to 2 pages for a talk abstract or 1 page for a poster or lightning talk.',
    format: ieee,
    review: singleAnonymous,
    milestones: [
      required('Written contribution', '2026-11-20', '2026-11-13'),
      info('Notification', '2026-12-11'),
    ],
    eventDates: '25 April 2027',
    cfp: 'https://chain-sec.github.io/',
    submit: 'https://icse2027-chainsec.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-designing',
    title: 'Designing – Software Design',
    topics: ['Software engineering', 'Software design'],
    summary:
      'Submit research or educational work on software design, a position, or a report on how AI was used in the workshop’s design challenge.',
    length:
      'Technical papers up to 8 pages, position papers up to 4, or AI challenge papers up to 6, including references and appendices.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule('2026-11-20', '2026-12-11', '2027-01-29'),
    eventDates: '26 April 2027',
    cfp: home + '/designing-2027',
    submit: 'https://icse2027-designing.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-dtwise',
    title: 'DTwiSE – Digital Twin Software Engineering',
    topics: ['Software engineering', 'Software design'],
    summary:
      'Describe new methods, tools, or preliminary research on engineering digital twin software.',
    length:
      'Full papers up to 8 pages or short papers up to 5, including references.',
    format: ieee,
    review: singleAnonymous,
    milestones: [
      required('Register paper', '2026-11-20T23:59:59-12:00'),
      required('Submit registered paper', '2026-11-21T23:59:59-12:00'),
      info('Notification', '2026-12-18'),
      info('Final version', '2027-01-29'),
    ],
    eventDates: '1 May 2027',
    cfp: home + '/dtwise-2027',
    submit: 'https://icse2027-dtwise.hotcrp.com/',
    dateSource: 'https://icse2027-dtwise.hotcrp.com/deadlines',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-encycris',
    title: 'EnCyCriS – Engineering and Cybersecurity of Critical Systems',
    topics: ['Software engineering', 'Software security'],
    summary:
      'Report research or industrial experience, or argue a position, on engineering secure critical systems.',
    length:
      'Full papers up to 8 pages or short papers up to 5, including references.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule(
      '2026-11-20',
      '2026-12-18',
      '2027-01-29',
      '2026-11-13',
    ),
    eventDates: '25 April 2027',
    cfp: home + '/encycris-2027',
    submit: 'https://icse2027-encycris.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-greens',
    title: 'GREENS – Green and Sustainable Software',
    topics: ['Software engineering', 'Sustainability'],
    summary:
      'Submit findings or emerging ideas about reducing the environmental impact of software, including the teaching of sustainable engineering practices. Registered reports accept study designs before execution.',
    length:
      'Research up to 8 pages, positions up to 5, abstracts up to 2, or registered reports up to 6 plus 2 pages of references.',
    format: ieee,
    milestones: schedule('2026-11-20', '2026-12-17', '2027-01-29'),
    eventDates: '27 April 2027',
    cfp: 'https://greensworkshop.github.io/',
    submit: 'https://icse2027-greens.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-hugs',
    title: 'HUGS – Human-First Generative Software Engineering',
    topics: ['Software engineering', 'AI for software engineering'],
    summary:
      'Propose a study, benchmark, experience report, or position on human oversight and agency when teams develop software using generative AI.',
    length:
      '3-page extended abstract including figures, tables, and references.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule('2026-11-20', '2026-12-11', '2027-01-29'),
    eventDates: '27 April 2027',
    cfp: home + '/hugs-2027',
    submit: 'https://icse2027-hugs.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-ide',
    title: 'IDE – Integrated Development Environments',
    topics: ['Software engineering', 'Developer tools'],
    summary:
      'Report research, experience, or an emerging idea concerning the environments developers use to create software.',
    length:
      'Papers up to 6 pages or extended abstracts up to 4, including references.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule(
      '2026-11-17',
      '2026-12-11',
      '2027-01-29',
      '2026-11-13',
    ),
    eventDates: '1 May 2027',
    cfp: 'https://ide-workshop.github.io/',
    submit: 'https://icse2027-ide.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-iwsib',
    title: 'IWSiB – Software-Intensive Business',
    topics: ['Software engineering', 'Industry practice'],
    summary:
      'Describe research, industrial experience, or a position on how AI affects software companies, platforms, or business value.',
    length:
      'Full papers up to 8 pages or experience papers, positions, and extended abstracts up to 4, including references.',
    format:
      'Named submission. Accepted papers use the IEEE proceedings template.',
    review: singleAnonymous,
    milestones: schedule(
      '2026-11-23T12:59:59-12:00',
      '2026-12-21',
      '2027-01-29',
    ),
    eventDates: '25 April 2027',
    cfp: home + '/iwsib-2027',
    submit: 'https://icse2027-iwsib.hotcrp.com/',
    dateSource: 'https://icse2027-iwsib.hotcrp.com/deadlines',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-llm4code',
    title: 'LLM4Code – Large Language Models for Code',
    topics: ['Software engineering', 'AI for software engineering'],
    summary:
      'Share evaluations, tools, replication results, or practical experience using language models and agents on software engineering tasks.',
    length:
      'Research papers 4–8 pages, positions 1–4, or short papers and abstracts 1–5, including references.',
    format: ieee,
    review: 'The organizers propose double-anonymous review.',
    milestones: schedule(
      '2026-11-13T23:59:00-12:00',
      '2026-12-11',
      '2027-01-29',
    ),
    eventDates: '1 May 2027',
    cfp: 'https://llm4code.github.io/call/',
    submit: 'https://icse2027-llm4code.hotcrp.com/',
    dateSource: 'https://llm4code.github.io/dates/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-llmsc',
    title: 'LLMSC – Large Language Model Supply Chain Analysis',
    topics: ['Software engineering', 'AI for software engineering'],
    summary:
      'Study the software supply chains behind language models. Authors submitting a skill paper must provide a verifiable skill artifact and preliminary results. The organizers list 21 November as the extended deadline, while the submission portal lists 20 November.',
    length:
      'Research papers 4–8 pages, positions 1–4, or skill papers up to 2, including references.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule('2026-11-21', '2026-12-11', '2027-01-29'),
    eventDates: '27 April 2027',
    cfp: 'https://llmsc.github.io/',
    submit: 'https://icse2027-llmsc.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-mo2re',
    title: 'MO2RE – Multidisciplinary Requirements Engineering',
    topics: ['Software engineering', 'Requirements engineering'],
    summary:
      'Connect requirements engineering to another discipline or stage of development. Authors may submit research, a written tool demonstration, an extended abstract, or a lightning-talk contribution.',
    length:
      'Research papers up to 7 or 4 pages plus 1 for references. Demos up to 4, extended abstracts up to 5, or lightning talks up to 2 pages including references.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule('2026-11-20', '2026-12-13', '2027-01-29'),
    eventDates: '25 April 2027',
    cfp: home + '/mo2re-2027',
    submit: 'https://icse2027-mo2re.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-nlbse',
    title: 'NLBSE – Natural Language-Based Software Engineering',
    topics: ['Software engineering', 'Natural language processing'],
    summary:
      'Study how natural language processing can help developers. The workshop accepts original studies, replications, negative findings, tool demonstrations, and positions.',
    length:
      'Research and replication papers up to 8 pages, short or demo papers up to 4, or position papers up to 2, including references.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule('2026-11-20', '2026-12-11', '2027-01-29'),
    eventDates: '25 April 2027',
    cfp: home + '/nlbse-2027',
    submit: 'https://icse2027-nlbse.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-q-se',
    title: 'Q-SE – Quantum Software Engineering',
    topics: ['Software engineering', 'Quantum software'],
    summary:
      'Report research or practical experience in quantum software engineering, or propose a research direction for discussion.',
    length:
      'Regular papers up to 8 pages or position and work-in-progress papers of 2–5 pages, including references.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule('2026-11-13', '2026-12-18', '2027-01-29'),
    eventDates: '25 April 2027',
    cfp: home + '/q-se-2027',
    submit: 'https://icse2027-qse.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-raise',
    title: 'RAISE – Requirements Engineering for AI-Powered Software',
    topics: ['Software engineering', 'Requirements engineering'],
    summary:
      'Submit a method, industry experience, dataset, demo, or discussion paper on defining and evaluating requirements for AI-powered software.',
    length:
      'Technical papers up to 8 pages plus 2 for references. Industry reports up to 6, demos up to 4, or discussion contributions up to 2, each plus 1 for references.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule(
      '2026-11-20T11:59:59-12:00',
      '2026-12-11',
      '2027-01-29',
    ),
    eventDates: '25 April 2027',
    cfp: home + '/raise-2027',
    submit: 'https://icse2027-raise.hotcrp.com/',
    dateSource: 'https://icse2027-raise.hotcrp.com/deadlines',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-recode',
    title: 'ReCode – Code Translation, Transformation, and Modernization',
    topics: ['Software engineering', 'Software maintenance'],
    summary:
      'Report research, industrial experience, education and training, or benchmarks for software modernization and code transformation.',
    length:
      'Research, industry, and education papers 6 pages. Positions up to 4 pages and extended abstracts 5 pages.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule('2026-11-13', '2026-12-11', '2027-01-29'),
    eventDates: '27 April 2027',
    cfp: home + '/recode27',
    submit: 'https://icse2027-recode27.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-responsiblese',
    title: 'ResponsibleSE – Responsible Software Engineering',
    topics: ['Software engineering', 'Societal impact'],
    summary:
      'Evaluate responsible engineering practices, describe an experience applying them, or report a new idea about responsibility in software development.',
    length:
      'Research papers and experience reports 6–8 pages. Short papers 4–6 pages.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule('2026-11-20', '2026-12-11', '2027-01-29'),
    eventDates: '27 April 2027',
    cfp: home + '/responsiblese-2027',
    submit: 'https://responsiblese27.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-se4all',
    title: 'SE4All – Software Engineering and AI for All',
    topics: ['Software engineering', 'Accessibility'],
    summary:
      'Research accessible software and development tools or report industry experience and emerging ideas about the accessibility of AI-enabled systems.',
    length:
      'Regular papers up to 8 pages or short papers up to 5, including references.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule('2026-11-20', '2026-12-18', '2027-01-29'),
    eventDates: '1 May 2027',
    cfp: home + '/SE4ALL-2027',
    submit: 'https://icse2027-se4all.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-serp4iot',
    title: 'SERP4IoT – Software Engineering Research and Practices for the IoT',
    topics: ['Software engineering', 'Internet of Things'],
    summary:
      'Share investigations, engineering practices, or emerging ideas concerning software for connected devices.',
    length:
      'Long papers 8 pages, short papers 4 pages, extended abstracts up to 5 pages, or posters 1 page.',
    format: ieee,
    milestones: schedule('2026-11-20', '2026-12-11', '2027-01-29'),
    eventDates: '1 May 2027',
    cfp: home + '/serp4iot-2027',
    submit: 'https://icse2027-serp4iot.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-sers',
    title: 'SERS – Software Engineering and Research Software',
    topics: ['Software engineering', 'Research software'],
    summary:
      'Explain a challenge, result, or experience involving the engineering of scientific research software or collaboration between research software engineers and researchers.',
    length: 'Extended abstract up to 4 pages including references.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule('2026-11-19', '2026-12-11', '2027-01-29'),
    eventDates: '27 April 2027',
    cfp: home + '/sers-2027',
    submit: 'https://icse2027-sers.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-sesos',
    title: 'SESoS – Systems of Systems and Software Ecosystems',
    topics: ['Software engineering', 'Software ecosystems'],
    summary:
      'Study how independent software systems, platforms, and ecosystems are developed and maintained. Early positions and experience reports are welcome.',
    length:
      'Regular papers up to 8 pages or short papers up to 4, including references.',
    format: ieee,
    review:
      'At least three program committee members review each paper. Author names may appear.',
    milestones: schedule(
      '2026-11-18',
      '2026-12-11',
      '2027-01-29',
      '2026-11-13',
    ),
    eventDates: '25 April 2027',
    cfp: home + '/sesos-2027',
    submit: 'https://icse2027-sesos.hotcrp.com/',
    dateSource: 'https://sesos-workshop.github.io/2027/dates.html',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-swebok',
    title: 'SWEBOK Summit – Software Engineering Body of Knowledge',
    topics: ['Software engineering', 'Computing education'],
    summary:
      'Examine how the Software Engineering Body of Knowledge is applied, extended, or taught. Accepted papers appear in the proceedings.',
    length: 'Up to 5 pages.',
    format: ieee,
    review: 'Expert committee review.',
    milestones: schedule('2026-11-23', '2026-12-11', '2027-01-29'),
    eventDates: '1 May 2027',
    cfp: home + '/swebok-2027',
    submit: 'https://icse2027-swebok.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-trustedsoftwair',
    title: 'TrustedSoftwAIr – Building Trusted Software with AI',
    topics: ['Software engineering', 'AI for software engineering'],
    summary:
      'Submit a technique, tool, empirical study, or early research idea about building trustworthy software with AI.',
    length:
      'Research papers up to 8 pages including references, or extended abstracts up to 2 pages excluding references.',
    format: ieee,
    review: singleAnonymous,
    milestones: [
      required('Paper or extended abstract', '2026-11-17', '2026-11-13'),
    ],
    eventDates: '26 April 2027',
    cfp: home + '/trustedsoftwair-2027',
    submit: 'https://icse2027-trustedsoftwair.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-uise',
    title: 'UISE – User Interface and Experience for Software Engineering',
    topics: ['Software engineering', 'Developer tools'],
    summary:
      'Submit research or experience on user interfaces and user experience in software engineering tools.',
    length:
      'Full papers up to 8 pages or short papers up to 5, including references.',
    format: ieee,
    review: singleAnonymous,
    milestones: schedule('2026-11-18', '2026-12-18', '2027-01-29'),
    eventDates: '25 April 2027',
    cfp: home + '/uise-2027',
    submit: 'https://icse2027-uise.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    type: 'Workshop paper',
    id: 'icse-2027-wsese',
    title: 'WSESE – Methodological Issues in Empirical Software Engineering',
    topics: ['Software engineering', 'Research methods'],
    summary:
      'Report an empirical study design, share methodological lessons, or propose a new direction for software engineering research methods.',
    length:
      'Technical papers 6–8 pages, experience reports or work in progress 4–6, or vision and position papers 2–4.',
    format: ieee,
    milestones: schedule('2026-11-13', '2026-12-11', '2027-01-29'),
    eventDates: '26 April 2027',
    cfp: home + '/WSESE-2027',
    submit: 'https://icse2027-wsese.hotcrp.com/',
  },

  {
    ...dublin,
    workshop: true,
    id: 'icse-2027-nlbse-challenges',
    title: 'NLBSE – Tool Competition and Research Challenge',
    type: 'Workshop paper',
    topics: [
      'Software engineering',
      'Natural language processing',
      'Tools and datasets',
    ],
    summary:
      'Enter the workshop’s classification challenges and submit a paper explaining your model, its evaluation, and how to reproduce it. This track has a later deadline than the general workshop papers.',
    length: '2–4 pages including references.',
    format: ieee,
    review: doubleAnonymous,
    milestones: schedule('2026-11-27', '2026-12-11', '2027-01-29'),
    eventDates: '25 April 2027',
    cfp: home + '/nlbse-2027',
    submit: 'https://icse2027-nlbse.hotcrp.com/',
  },
  {
    ...dublin,
    workshop: true,
    id: 'icse-2027-swebok-talks',
    title: 'SWEBOK Summit – Short talk summaries',
    type: 'Talk abstract',
    topics: ['Software engineering', 'Computing education'],
    summary:
      'Summarize work relevant to the Software Engineering Body of Knowledge for an in-person talk. The committee reviews these submissions, which do not appear in the proceedings.',
    length: '1 page.',
    format: ieee,
    review: 'Expert committee review.',
    milestones: [
      required('Written talk summary', '2027-01-04'),
      info('Notification', '2027-01-18'),
    ],
    eventDates: '1 May 2027',
    cfp: home + '/swebok-2027',
    submit: 'https://icse2027-swebok.hotcrp.com/',
  },
]

export const icse: Directory = {
  venues: [
    {
      id: 'icse',
      acronym: 'ICSE',
      name: 'IEEE/ACM International Conference on Software Engineering',
      ratings: [
        {
          system: 'ICORE',
          value: 'A*',
          round: '2026',
          url: 'https://portal.core.edu.au/conf-ranks/1209/',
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
      id: 'icse-2027',
      venue: 'icse',
      year: 2027,
      location: 'Dublin, Ireland',
      placeIds: ['dublin'],
      eventDates: '25 April–1 May 2027',
      format: 'In-person presentation expected',
      url: home,
    },
    {
      id: 'icse-2028',
      venue: 'icse',
      year: 2028,
      location: 'Waikoloa, Hawaii, United States',
      placeIds: ['waikoloa'],
      eventDates: '29 April–7 May 2028',
      format: 'In-person presentation expected',
      url: 'https://conf.researchr.org/home/icse-2028',
      submissionNote:
        'As of 10 December 2026, the organizers have published the research paper call for 2028. The 2027 edition has submission details for additional tracks.',
    },
  ],
  calls: [
    ...mainCalls,
    ...workshopCalls.map((call) => ({
      ...call,
      summary:
        call.summary +
        ' ICSE excludes organizers and their directly supervised students from submitting refereed papers to their own workshop.',
    })),
  ],
}
