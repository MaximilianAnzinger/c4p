import type {
  Directory,
  Edition,
  Milestone,
  Rating,
  Venue,
} from '../catalog.ts'

const researchr = 'https://conf.researchr.org'
const ccfSource =
  'https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml'
const mainPaper = {
  checked: '2026-12-10',
  title: 'Research papers',
  type: 'Research paper',
  fullResearchPaper: true,
}
const ieee = 'Anonymous PDF in the two-column IEEE conference format.'
const doubleAnonymous = 'Double-anonymous peer review.'
const tenPlusTwo =
  'Up to 10 pages of content and 2 additional pages for references.'

function venue(
  id: string,
  acronym: string,
  name: string,
  icore: string,
  record: number,
  ccf?: string,
): Venue {
  const ratings: Rating[] = [
    {
      system: 'ICORE',
      round: '2026',
      value: icore,
      url: 'https://portal.core.edu.au/conf-ranks/' + record + '/',
    },
  ]
  if (ccf)
    ratings.push({ system: 'CCF', round: '2026', value: ccf, url: ccfSource })
  return { id, acronym, name, ratings }
}

function edition(
  venue: string,
  year: number,
  location: string,
  placeIds: Edition['placeIds'],
  eventDates: string,
  url: string,
): Edition {
  return {
    id: venue + '-' + year,
    venue,
    year,
    location,
    placeIds,
    eventDates,
    format: 'In person',
    url,
  }
}

function due(label: string, date: string): Milestone {
  return { label, date, zone: 'AoE', kind: 'required' }
}

function info(label: string, date: string): Milestone {
  return { label, date, kind: 'information' }
}

const isstaPaper = {
  ...mainPaper,
  edition: 'issta-2027',
  cfp: researchr + '/track/issta-2027/issta-2027-research-papers',
  submit: 'https://issta2027.hotcrp.com/',
  dateSource: 'https://issta2027.hotcrp.com/deadlines',
  awaitingOpening: true,
  review: doubleAnonymous,
  length: 'Up to 18 pages, including appendices, plus references.',
  format: 'Anonymous ACM single-column acmsmall manuscript for PACMSE.',
  milestones: [
    due('Required abstract registration', '2027-01-08T00:00:00-12:00'),
    due('Full manuscript', '2027-01-11T00:00:00-12:00'),
    info('Author response begins', '2027-03-22'),
    info('Author response closes', '2027-03-25'),
    info('Initial decision', '2027-04-20'),
    info('Invited major revision due', '2027-05-20'),
    info('Final decision', '2027-06-17'),
    info('Final version', '2027-07-22'),
  ],
}
const easePaper = {
  ...mainPaper,
  edition: 'ease-2027',
  submit: 'https://easychair.org/conferences/?conf=ease2027',
  review: doubleAnonymous,
  length: tenPlusTwo,
  format: 'Anonymous PDF in the ACM sigconf proceedings format.',
}
const ecsa = {
  edition: 'ecsa-2027',
  checked: '2026-12-11',
  topics: ['Software engineering', 'Software architecture'],
}
const ecsaDeadlines = [
  due('Abstract submission', '2027-03-12T23:59:59-12:00'),
  due('Complete submission', '2027-03-19T23:59:59-12:00'),
  info('Notification', '2027-04-28T23:59:59-12:00'),
]
const ecsaPaperDates = [
  ...ecsaDeadlines,
  info('Final version', '2027-05-19T23:59:59-12:00'),
]
const ecsaResearch = {
  ...ecsa,
  cfp: researchr + '/track/ecsa-2027/ecsa-2027-research-track',
  submit: 'https://ecsa2027-research.hotcrp.com/',
  dateSource: researchr + '/dates/ecsa-2027',
  awaitingOpening: true,
  milestones: ecsaPaperDates,
  format: 'Anonymous Springer LNCS PDF with a Data Availability section.',
  review: doubleAnonymous,
}
const ecsaIndustrial = {
  ...ecsa,
  topics: [...ecsa.topics, 'Industry practice'],
  cfp: researchr + '/track/ecsa-2027/ecsa-2027-industrial-track',
  submit: 'https://ecsa2027-industrial.hotcrp.com/',
  awaitingOpening: true,
  milestones: ecsaPaperDates,
  format: 'Springer LNCS PDF with a Data Availability section.',
}
const rePaper = {
  ...mainPaper,
  edition: 're-2027',
  cfp: researchr + '/track/RE-2027/RE-2027-papers',
  submit: 'https://easychair.org/conferences/?conf=re27',
  format: ieee,
  review: doubleAnonymous,
  length: tenPlusTwo,
  milestones: [
    due('Required title and abstract (up to 200 words)', '2027-02-22'),
    due('Full manuscript', '2027-03-01'),
    info('Decision', '2027-05-14'),
    info('Final version', '2027-06-14'),
  ],
}
const issrePaper = {
  ...mainPaper,
  edition: 'issre-2027',
  cfp: researchr + '/track/issre-2027/issre-2027-papers',
  submit: 'https://issre27.hotcrp.com/',
  dateSource: 'https://issre27.hotcrp.com/deadlines',
  awaitingOpening: true,
  review: doubleAnonymous,
  format:
    'Anonymous IEEE Computer Society PDF with an abstract of up to 200 words.',
  milestones: [
    due('Required abstract', '2027-04-09T23:59:59-12:00'),
    due('Full manuscript', '2027-04-16T23:59:59-12:00'),
    info('Author rebuttal begins', '2027-06-07'),
    info('Author rebuttal closes', '2027-06-11'),
    info('First decisions', '2027-06-15'),
    info('Invited revisions due', '2027-07-02'),
    info('Final decisions', '2027-07-09'),
    info('Final version', '2027-08-20'),
  ],
}

export const softwareEngineeringConferences: Directory = {
  venues: [
    venue(
      'ecsa',
      'ECSA',
      'European Conference on Software Architecture',
      'B',
      2165,
    ),
    venue(
      'issta',
      'ISSTA',
      'ACM SIGSOFT International Symposium on Software Testing and Analysis',
      'A',
      1412,
      'A',
    ),
    venue(
      'esem',
      'ESEM',
      'International Symposium on Empirical Software Engineering and Measurement',
      'A',
      1376,
      'B',
    ),
    venue(
      'ease',
      'EASE',
      'International Conference on Evaluation and Assessment in Software Engineering',
      'A',
      1022,
      'C',
    ),
    venue(
      'msr',
      'MSR',
      'International Conference on Mining Software Repositories',
      'A',
      711,
      'C',
    ),
    venue(
      'icst',
      'ICST',
      'IEEE Conference on Software Testing, Verification and Validation',
      'A',
      1221,
      'C',
    ),
    venue(
      'icsa',
      'ICSA',
      'IEEE International Conference on Software Architecture',
      'A',
      791,
    ),
    venue(
      're',
      'RE',
      'IEEE International Requirements Engineering Conference',
      'A',
      690,
      'B',
    ),
    venue(
      'saner',
      'SANER',
      'IEEE International Conference on Software Analysis, Evolution and Reengineering',
      'A',
      2280,
      'B',
    ),
    venue(
      'icsme',
      'ICSME',
      'IEEE International Conference on Software Maintenance and Evolution',
      'A',
      676,
      'B',
    ),
    venue(
      'seams',
      'SEAMS',
      'International Symposium on Software Engineering for Adaptive and Self-Managing Systems',
      'A',
      2281,
    ),
    venue(
      'issre',
      'ISSRE',
      'IEEE International Symposium on Software Reliability Engineering',
      'A',
      1411,
      'B',
    ),
    venue(
      'cseet',
      'CSEE&T',
      'IEEE International Conference on Software Engineering Education and Training',
      'C',
      380,
    ),
  ],
  editions: [
    {
      ...edition(
        'ecsa',
        2027,
        'Porto, Portugal',
        ['porto'],
        '27 September–1 October 2027',
        researchr + '/home/ecsa-2027',
      ),
      submissionNote:
        'Submission details for tools and demos, the doctoral symposium and individual workshops are pending. The program also includes invited journal presentations and an open science track for artifacts from accepted papers.',
    },
    edition(
      'issta',
      2027,
      'Singapore',
      ['singapore'],
      '7–10 September 2027',
      researchr + '/home/issta-2027',
    ),
    {
      id: 'esem-2027',
      venue: 'esem',
      year: 2027,
      location: 'Turin, Italy',
      placeIds: ['turin'],
      eventDates: 'Dates to be announced',
      format: 'Attendance format to be announced',
      url: 'https://www.mendezfe.org/empirical-software-engineering-international-week-2026/',
      submissionNote:
        'The organizers announced Turin for the next Empirical Software Engineering International Week. The 2027 technical-paper call and deadlines are pending.',
    },
    edition(
      'esem',
      2026,
      'Munich, Germany',
      ['munich'],
      '8–9 October 2026 (ESEM at ESEIW)',
      researchr + '/home/eseiw-2026',
    ),
    edition(
      'ease',
      2027,
      'Hanoi, Vietnam',
      ['hanoi'],
      '15–18 June 2027',
      researchr + '/home/ease-2027',
    ),
    edition(
      'msr',
      2027,
      'Dublin, Ireland',
      ['dublin'],
      '26–27 April 2027',
      'https://2027.msrconf.org/',
    ),
    edition(
      'icst',
      2027,
      'San Sebastián, Spain',
      ['san-sebastian'],
      '17–21 May 2027',
      researchr + '/home/icst-2027',
    ),
    edition(
      'icsa',
      2027,
      'Sydney, Australia',
      ['sydney'],
      '8–12 March 2027',
      researchr + '/home/icsa-2027',
    ),
    edition(
      're',
      2027,
      'Milan, Italy',
      ['milan'],
      '23–27 August 2027',
      researchr + '/home/RE-2027',
    ),
    edition(
      'saner',
      2027,
      'Richmond, Virginia, United States',
      ['richmond'],
      '9–12 March 2027',
      researchr + '/home/saner-2027',
    ),
    edition(
      'icsme',
      2027,
      'Toronto, Canada',
      ['toronto'],
      '7–11 September 2027',
      researchr + '/home/icsme-2027',
    ),
    edition(
      'seams',
      2027,
      'Dublin, Ireland',
      ['dublin'],
      '26–27 April 2027',
      researchr + '/home/seams-2027',
    ),
    edition(
      'issre',
      2027,
      'Taipa, Macao, China',
      ['taipa'],
      '19–22 October 2027',
      researchr + '/home/issre-2027',
    ),
    edition(
      'cseet',
      2027,
      'Limassol, Cyprus',
      ['limassol'],
      '8–9 July 2027',
      'https://cyprusconferences.org/csee-t2027/',
    ),
  ],
  calls: [
    {
      ...ecsaResearch,
      id: 'ecsa-2027-research-papers',
      title: 'Research papers',
      type: 'Research paper',
      fullResearchPaper: true,
      summary:
        'Present evaluated research on software architecture. Replications, negative results, and studies of architecture education are welcome. An author must register and present in person.',
      length:
        'Provisional limit of 16 pages plus 2 for data availability, acknowledgments and references.',
    },
    {
      ...ecsaResearch,
      id: 'ecsa-2027-short-papers',
      title: 'Research track short papers',
      type: 'Short paper',
      summary:
        'Argue for a research direction, explain an emerging challenge or report preliminary findings in software architecture. An author must register and present in person.',
      length:
        'Provisional limit of 8 pages plus 2 for data availability, acknowledgments and references.',
    },
    {
      ...ecsaIndustrial,
      id: 'ecsa-2027-industrial-full-papers',
      title: 'Industrial track full papers',
      type: 'Industry paper',
      summary:
        'Report an industrial experience, architectural approach or empirical study grounded in practice. Explain the constraints, decisions and evidence behind the lessons learned. An author must register and present the paper.',
      length: 'Up to 16 pages including references.',
    },
    {
      ...ecsaIndustrial,
      id: 'ecsa-2027-industrial-short-papers',
      title: 'Industrial track short papers',
      type: 'Short paper',
      summary:
        'Share a focused lesson from practice, such as a design trade-off or an emerging architectural approach. An author must register and present the paper.',
      length: 'Up to 8 pages including references.',
    },
    {
      ...ecsaIndustrial,
      id: 'ecsa-2027-industrial-presentation-proposals',
      title: 'Industrial track presentation proposals',
      type: 'Talk abstract',
      summary:
        'Submit a written proposal for a non-archival talk. Describe the industrial setting, the architectural problem and what other practitioners can learn from it. An author must register and present.',
      length: 'Up to 4 pages.',
      format: 'PDF. Authors may choose their own layout.',
      milestones: ecsaDeadlines,
    },
    {
      ...ecsa,
      id: 'ecsa-2027-registered-reports',
      title: 'Registered reports',
      type: 'Registered report',
      summary:
        'Submit a software architecture research plan for peer review before the results are known. The organizers have announced the track and will publish submission details separately.',
      cfp: researchr + '/home/ecsa-2027',
      milestones: [],
    },
    {
      ...isstaPaper,
      id: 'issta-2027-research-papers',
      topics: ['Software engineering', 'Software testing', 'Program analysis'],
      summary:
        'Present original theory, techniques, empirical evidence or infrastructure for software testing and analysis. Supply anonymized artifacts supporting the main claims or explain why they cannot be shared. The portal lists both cutoffs at midnight AoE at the start of the stated date.',
    },
    {
      ...isstaPaper,
      id: 'issta-2027-experience-papers',
      title: 'Experience papers',
      type: 'Experience report',
      fullResearchPaper: false,
      topics: ['Software engineering', 'Software testing', 'Industry practice'],
      summary:
        'Report lessons from applying software testing or analysis in practice. Explain the setting, the approach used and what others can learn from the experience. Identify the category in the paper title.',
    },
    {
      ...isstaPaper,
      id: 'issta-2027-replicability-studies',
      title: 'Replicability studies',
      topics: ['Software engineering', 'Research methods', 'Program analysis'],
      summary:
        'Independently reimplement or compare published testing and analysis approaches and explain which results hold across settings. Identify the study category in the title and submit the underlying artifacts for evaluation.',
    },
    {
      ...mainPaper,
      id: 'esem-2026-technical-papers',
      edition: 'esem-2026',
      title: 'Technical papers',
      topics: [
        'Software engineering',
        'Empirical software engineering',
        'Research methods',
      ],
      summary:
        'Report a quantitative or qualitative study of software engineering, or evaluate methods for empirical software research. A separate data availability statement is mandatory. An author must register at the full conference rate and present on site.',
      length:
        'Up to 17 pages of main content plus 3 for data availability, references and acknowledgments.',
      format: 'Anonymous English-language PDF in the Dagstuhl LIPIcs format.',
      review: doubleAnonymous,
      cfp: researchr + '/track/eseiw-2026/eseiw-2026-esem---technical-track',
      submit: 'https://esem26.hotcrp.com/',
      dateSource: 'https://esem26.hotcrp.com/deadlines',
      milestones: [
        due('Required abstract', '2026-05-11T23:59:00-12:00'),
        due('Full manuscript', '2026-05-18T23:59:00-12:00'),
        info('Decision', '2026-07-14'),
        info('Final version', '2026-08-17'),
      ],
    },
    {
      ...easePaper,
      id: 'ease-2027-research-papers',
      topics: [
        'Software engineering',
        'Empirical software engineering',
        'Research methods',
      ],
      summary:
        'Submit an empirical investigation or evaluation of software engineering practices, people, systems or methods. The track welcomes qualitative, quantitative and mixed-method studies. An author must register and present accepted work.',
      cfp: researchr + '/track/ease-2027/ease-2027-papers',
      milestones: [
        due('Abstract registration', '2027-01-15'),
        due('Full manuscript', '2027-01-22'),
        info('Decision', '2027-03-12'),
      ],
    },
    {
      ...easePaper,
      id: 'ease-2027-reproducibility-negative-results',
      title: 'Reproducibility and negative results',
      type: 'Replication study',
      fullResearchPaper: false,
      topics: [
        'Software engineering',
        'Empirical software engineering',
        'Research methods',
      ],
      summary:
        'Report an empirical replication, a reproducibility investigation or a well-supported negative result in software engineering. Explain the original claim, the evidence gathered and the implications for future work.',
      cfp:
        researchr +
        '/track/ease-2027/ease-2027-reproducibility-and-negative-results',
      milestones: [
        due('Abstract registration', '2027-02-22'),
        due('Full manuscript', '2027-03-01'),
        info('Decision', '2027-04-12'),
      ],
    },
    {
      ...mainPaper,
      id: 'msr-2027-technical-papers',
      edition: 'msr-2027',
      title: 'Technical papers',
      topics: [
        'Software engineering',
        'Mining software repositories',
        'Empirical software engineering',
      ],
      summary:
        'Use software repositories or development data to investigate software engineering questions, or introduce and evaluate mining techniques. The portal distinguishes the deadline to register a new submission from the deadline to complete it.',
      length: tenPlusTwo,
      format: ieee,
      review: doubleAnonymous,
      cfp: researchr + '/track/msr-2027/msr-2027-technical-papers',
      submit: 'https://msr2027.hotcrp.com/',
      dateSource: 'https://msr2027.hotcrp.com/deadlines',
      milestones: [
        due('Required abstract registration', '2026-10-20T23:59:59-12:00'),
        due('Complete manuscript', '2026-10-23T23:59:59-12:00'),
        info(
          'Updates to completed submissions due',
          '2026-10-25T23:59:59-12:00',
        ),
        info('Early rejection decision', '2026-12-08'),
        info('Author response begins', '2026-12-09'),
        info('Author response closes', '2026-12-13'),
        info('Decision', '2027-01-08'),
        info('Final version', '2027-01-26'),
      ],
    },
    {
      ...mainPaper,
      id: 'icst-2027-research-papers',
      edition: 'icst-2027',
      topics: [
        'Software engineering',
        'Software testing',
        'Verification and validation',
      ],
      summary:
        'Present original research on software testing, verification or validation with supporting evidence. The CFP lists 2 November for submission. The submission portal closed new registrations that day and accepted completed manuscripts from registered authors through 4 November.',
      length: tenPlusTwo,
      format: ieee,
      review:
        'Double-anonymous review by at least three program committee members.',
      cfp: researchr + '/track/icst-2027/icst-2027-research-papers',
      submit: 'https://icst2027.hotcrp.com/',
      dateSource: 'https://icst2027.hotcrp.com/deadlines',
      milestones: [
        due('Register a new submission', '2026-11-02T23:59:59-12:00'),
        due('Complete registered manuscript', '2026-11-04T23:59:59-12:00'),
        info('Initial decision', '2026-12-22'),
        info('Invited major revision due', '2027-01-31'),
        info('Revision decision', '2027-02-20'),
        info('Final version', '2027-03-18'),
      ],
    },
    {
      ...mainPaper,
      id: 'icsa-2027-research-papers',
      edition: 'icsa-2027',
      topics: [
        'Software engineering',
        'Software architecture',
        'Empirical software engineering',
      ],
      summary:
        'Investigate how software architectures are designed, evaluated or evolved. Contributions may include new methods, tools and empirical studies of architectural practice. Accepted work requires an in-person author presentation.',
      length: tenPlusTwo,
      format: ieee,
      review: doubleAnonymous,
      cfp: researchr + '/track/icsa-2027/icsa-2027-papers',
      submit: 'https://easychair.org/conferences/?conf=icsa2027',
      milestones: [
        due('Abstract registration', '2026-10-30'),
        due('Full manuscript', '2026-11-04'),
        info('Decision', '2026-12-15'),
        info('Final version', '2027-01-11'),
      ],
    },
    {
      ...rePaper,
      id: 're-2027-solution-focused-papers',
      title: 'Solution-focused research papers',
      topics: [
        'Software engineering',
        'Requirements engineering',
        'Software design',
      ],
      summary:
        'Introduce or substantially improve a solution to a requirements engineering problem. Explain the problem, how the proposed solution advances earlier work and what evidence supports its potential benefits.',
    },
    {
      ...rePaper,
      id: 're-2027-evaluation-focused-papers',
      title: 'Evaluation-focused research papers',
      topics: [
        'Software engineering',
        'Requirements engineering',
        'Empirical software engineering',
      ],
      summary:
        'Empirically evaluate a requirements engineering theory, phenomenon, method or tool. Describe the study design, analysis and threats to validity. Replications are eligible.',
    },
    {
      ...mainPaper,
      id: 'saner-2027-research-papers',
      edition: 'saner-2027',
      topics: [
        'Software engineering',
        'Software maintenance',
        'Program analysis',
      ],
      summary:
        'Investigate how to analyze, understand, evolve or reengineer software systems. Include a data availability statement and anonymize accompanying materials. An accepted paper requires a full author registration and presentation.',
      length: tenPlusTwo,
      format: ieee,
      review: doubleAnonymous,
      cfp: researchr + '/track/saner-2027/saner-2027-papers',
      submit: 'https://easychair.org/my/conference?conf=saner27',
      milestones: [
        due('Required abstract', '2026-09-21'),
        due('Full manuscript', '2026-09-25'),
        info('Decision', '2026-12-01'),
        info('Final version and author registration', '2027-01-08'),
      ],
    },
    {
      ...mainPaper,
      id: 'icsme-2027-research-papers',
      edition: 'icsme-2027',
      topics: [
        'Software engineering',
        'Software maintenance',
        'Software evolution',
      ],
      summary:
        'Report original findings about modifying and evolving existing software. Relevant topics include refactoring, regression testing, release engineering, technical debt and the people who maintain systems. Each accepted paper must be presented by a registered author.',
      length: tenPlusTwo,
      format: ieee,
      review: doubleAnonymous,
      cfp: researchr + '/track/icsme-2027/icsme-2027-papers',
      milestones: [
        due('Abstract registration', '2027-02-19T23:59:00-12:00'),
        due('Full manuscript', '2027-02-26T23:59:00-12:00'),
        info('Early decisions', '2027-04-26'),
        info('Author response begins', '2027-04-27'),
        info('Author response closes', '2027-04-30'),
        info('Final decision', '2027-05-25'),
        info('Final version', '2027-06-25'),
      ],
    },
    {
      ...mainPaper,
      id: 'seams-2027-full-papers',
      edition: 'seams-2027',
      title: 'Full research papers',
      topics: [
        'Software engineering',
        'Self-adaptive systems',
        'Software architecture',
      ],
      summary:
        'Present mature research on software systems that adapt or manage themselves. Evaluations of research in practice are welcome. January revisions are reserved for manuscripts invited back after the October submission.',
      length: tenPlusTwo,
      format: ieee,
      review: doubleAnonymous,
      cfp: researchr + '/track/seams-2027/seams-2027-research-track',
      submit: 'https://seams27.hotcrp.com/',
      dateSource: 'https://seams27.hotcrp.com/deadlines',
      milestones: [
        due('Full manuscript', '2026-10-23T23:59:00-12:00'),
        info(
          'Updates to completed submissions due',
          '2026-10-25T23:59:00-12:00',
        ),
        info('Initial decision', '2026-12-03'),
        info('Invited revised manuscript', '2027-01-05T23:59:00-12:00'),
        info('Revision decision', '2027-01-15'),
        info('Final version', '2027-01-29'),
      ],
    },
    {
      ...issrePaper,
      id: 'issre-2027-research-papers',
      title: 'Research papers (RES)',
      topics: [
        'Software engineering',
        'Software reliability',
        'Software testing',
      ],
      length: 'Up to 12 pages including references.',
      summary:
        'Present a new contribution to software reliability, position it against earlier work and explain the evidence and limitations of the validation. An author must register and present the paper in person.',
    },
    {
      ...issrePaper,
      id: 'issre-2027-practical-experience',
      title: 'Practical experience papers (PER)',
      type: 'Experience report',
      fullResearchPaper: false,
      topics: [
        'Software engineering',
        'Software reliability',
        'Industry practice',
      ],
      length: 'Up to 12 pages including references.',
      summary:
        'Explain what was learned from applying established reliability techniques in practice or from an empirical investigation. Collaborative industrial studies and negative results are welcome.',
    },
    {
      ...issrePaper,
      id: 'issre-2027-tools-and-artifacts',
      title: 'Tool and artifact papers (TAR)',
      type: 'Tool paper',
      fullResearchPaper: false,
      topics: [
        'Software engineering',
        'Software reliability',
        'Research artifacts',
      ],
      length: '6–10 pages including references.',
      summary:
        'Present a new or substantially improved reliability tool, experimental artifact, dataset or benchmark. Describe its design and show how it supports realistic reliability studies.',
    },
    {
      ...mainPaper,
      id: 'cseet-2027-full-research-papers',
      edition: 'cseet-2027',
      title: 'Full research papers',
      topics: [
        'Software engineering',
        'Computing education',
        'Teaching and learning',
      ],
      summary:
        'Report original research on teaching software engineering in schools, universities or professional training. The February abstract is optional. Include the authors and affiliations on the manuscript.',
      length: 'Up to 16 pages including references.',
      format: 'Named Springer LNCS manuscript with up to six keywords.',
      review:
        'At least three program committee members review each submission.',
      cfp: 'https://cyprusconferences.org/csee-t2027/call-for-papers/',
      submit: 'https://easychair.org/conferences/?conf=cseet2027',
      milestones: [
        {
          label: 'Optional abstract',
          date: '2027-02-19',
          zone: 'AoE',
          kind: 'optional',
        },
        due('Full manuscript', '2027-02-26'),
        info('Decision', '2027-04-19'),
        info('Final version and author registration', '2027-04-30'),
      ],
    },
  ],
}
