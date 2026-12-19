import type { Call, Directory, Milestone } from '../catalog.ts'

const checked = '2026-12-10'
const host = 'https://conf.researchr.org'
const munich = { edition: 'ase-2026', checked }
const track = host + '/track/ase-2026/ase-2026-'
const acmFormat = 'PDF using the ACM proceedings template.'
const doubleAnonymous = 'Double-anonymous peer review.'
const monday = '12 October 2026'
const friday = '16 October 2026'

function due(label: string, date: string): Milestone {
  return { label, date, kind: 'required', zone: 'AoE' }
}

function info(label: string, date: string): Milestone {
  return { label, date, kind: 'information', zone: 'AoE' }
}

function workshop(
  slug: string,
  details: Omit<
    Call,
    'id' | 'workshop' | 'type' | 'edition' | 'checked' | 'cfp'
  > & { cfp?: string; type?: string },
): Call {
  return {
    ...munich,
    id: 'ase-2026-' + slug,
    workshop: true,
    type: 'Workshop paper',
    cfp: host + '/home/ase-2026/' + slug + '-2026',
    ...details,
    summary:
      details.summary +
      ' ASE excludes each workshop’s organizers and their directly supervised students from submitting refereed papers to that workshop.',
  }
}

const kleeRounds = [
  { ...due('Extended abstract', '2026-04-24T11:59:00-12:00'), round: 'Early' },
  { ...info('Notification', '2026-05-15'), round: 'Early' },
  { ...due('Extended abstract', '2026-07-10T23:59:00-12:00'), round: 'Late' },
  { ...info('Notification', '2026-07-24'), round: 'Late' },
]

const promptOps = {
  cfp: host + '/home/povc-2026',
  submit: 'https://promptops2026.hotcrp.com/',
  eventDates: friday,
  topics: [
    'Software engineering',
    'AI for software engineering',
    'Developer tools',
  ],
  milestones: [
    due('Extended submission deadline', '2026-08-05'),
    info('Notification', '2026-08-23'),
    info('Final version', '2026-09-01'),
  ],
}

export const ase: Directory = {
  venues: [
    {
      id: 'ase',
      acronym: 'ASE',
      name: 'IEEE/ACM International Conference on Automated Software Engineering',
      ratings: [
        {
          system: 'ICORE',
          round: '2026',
          value: 'A*',
          url: 'https://portal.core.edu.au/conf-ranks/279/',
        },
        {
          system: 'CCF',
          round: '2026',
          value: 'A',
          url: 'https://www.ccf.org.cn/Academic_Evaluation/TCSE_SS_PDL/',
        },
      ],
    },
  ],
  editions: [
    {
      id: 'ase-2027',
      venue: 'ase',
      year: 2027,
      location: 'El Paso, Texas, United States',
      placeIds: ['el-paso'],
      eventDates: '24–28 October 2027',
      format: 'In person at the El Paso Convention Center',
      url: host + '/home/ase-2027',
      submissionNote:
        'As of 10 December 2026, the organizers have published the research paper call. The previous edition also accepted industry, doctoral, tool, and workshop papers.',
    },
    {
      id: 'ase-2026',
      venue: 'ase',
      year: 2026,
      location: 'Munich, Germany',
      placeIds: ['munich'],
      eventDates: '12–16 October 2026',
      format: 'In person, with exceptions for remote presentations',
      url: host + '/home/ase-2026',
    },
  ],
  calls: [
    {
      id: 'ase-2027-research-papers',
      edition: 'ase-2027',
      checked: '2026-12-11',
      title: 'Research papers',
      type: 'Research paper',
      fullResearchPaper: true,
      topics: [
        'Software engineering',
        'Program analysis',
        'Software testing',
        'AI for software engineering',
      ],
      summary:
        'Report original, unpublished research on automating software development, analysis or maintenance. Register the title, abstract, research areas and conflicts before uploading the manuscript. At least one author must register and present an accepted paper.',
      length:
        '10 pages plus up to 2 pages for references and the data availability statement.',
      format:
        'Anonymous English-language PDF using the IEEE conference template.',
      review: doubleAnonymous,
      awaitingOpening: true,
      cfp: host + '/track/ase-2027/ase-2027-research-track',
      submit: 'https://ase2027.hotcrp.com/',
      dateSource: host + '/dates/ase-2027',
      milestones: [
        due('Required title and abstract', '2027-03-04'),
        due('Full paper', '2027-03-10T23:59:59-12:00'),
        info('Early rejection or author response opens', '2027-05-19'),
        info('Author response closes', '2027-05-24'),
        info('Initial notification', '2027-06-10'),
        info('Major revision for invited authors', '2027-07-08'),
        info('Decision on major revisions', '2027-07-27'),
        info('Final version', '2027-08-11T23:59:59-12:00'),
      ],
    },
    {
      ...munich,
      id: 'ase-2026-research-papers',
      title: 'Research papers',
      type: 'Research paper',
      fullResearchPaper: true,
      topics: ['Software engineering', 'Program analysis', 'Software testing'],
      summary:
        'Report original research on techniques for automating software engineering. Authors must supply a substantive title and abstract and explain the availability of their research materials.',
      length: '10 pages plus up to 2 pages of references.',
      format: acmFormat,
      review: doubleAnonymous,
      cfp: track + 'research-track',
      submit: 'https://ase26.hotcrp.com/',
      milestones: [
        due('Paper with title and abstract', '2026-03-26T23:59:59-12:00'),
        info('Early rejection or author response opens', '2026-05-25'),
        info('Author response closes', '2026-05-27'),
        info('Initial notification', '2026-06-18'),
        info('Major revision for invited authors', '2026-07-16'),
        info('Decision on major revisions', '2026-07-29'),
        info('Final version', '2026-08-03'),
      ],
    },
    {
      ...munich,
      id: 'ase-2026-industry-showcase',
      title: 'Industry Showcase',
      type: 'Industry paper',
      topics: [
        'Software engineering',
        'Industry practice',
        'Technology transfer',
      ],
      summary:
        'Researchers and practitioners can report an industrial software engineering problem, an applied automation technique, or lessons from technology transfer. Include a data availability statement.',
      length:
        'Long papers can use 10 pages plus 2 pages of references. Short papers can use 5 pages plus 1 page of references.',
      format: acmFormat,
      review: 'Authors are identified to reviewers.',
      cfp: track + 'industry-showcase',
      submit: 'https://ase26-industry.hotcrp.com/',
      milestones: [
        due('Required abstract registration', '2026-04-23T23:59:59-12:00'),
        due('Full paper', '2026-04-30T23:59:59-12:00'),
        info('Notification', '2026-06-30'),
        info('Final version', '2026-08-03'),
      ],
    },
    {
      ...munich,
      id: 'ase-2026-nier',
      title: 'New Ideas and Emerging Results',
      type: 'Short paper',
      topics: ['Software engineering', 'Work in progress', 'Research methods'],
      summary:
        'Present an unconventional research direction or reflect on an established line of automated software engineering research. Explain the significance of the idea and how it could change the field.',
      length:
        '4 pages plus up to 2 reference pages. The required data availability statement is outside the 4-page limit.',
      format: acmFormat,
      review: doubleAnonymous,
      cfp: track + 'nier',
      submit: 'https://ase2026-nier.hotcrp.com/',
      milestones: [
        due('Paper', '2026-05-12T23:59:59-12:00'),
        info('Notification', '2026-07-01'),
        info('Final version', '2026-08-03'),
      ],
    },
    {
      ...munich,
      id: 'ase-2026-tools-and-datasets',
      title: 'Tools and Datasets',
      type: 'Demo paper',
      topics: ['Software engineering', 'Developer tools', 'Research datasets'],
      summary:
        'Demonstrate an original tool or dataset for software engineering. Include a video link at the end of the abstract and describe how others can access and reuse the artifact.',
      length:
        '4 pages including references, plus a screencast of up to 5 minutes.',
      format: acmFormat,
      review: 'Authors are identified to reviewers.',
      cfp: track + 'tools-and-data-sets',
      submit: 'https://ase26-tools-datasets.hotcrp.com/',
      milestones: [
        due('Paper and screencast', '2026-05-11'),
        info('Notification', '2026-06-19'),
        info('Final version', '2026-08-03'),
      ],
    },
    {
      ...munich,
      id: 'ase-2026-doctoral-symposium',
      title: 'Doctoral Symposium',
      type: 'Doctoral consortium paper',
      topics: ['Software engineering', 'Doctoral research'],
      attendance: 'In person',
      eventDates: monday,
      summary:
        'Doctoral students with a dissertation topic and initial results can seek feedback on a research proposal. Applicants should be at least one year from finishing at the symposium. Proposals are for discussion and do not enter the proceedings.',
      length: '2–4 pages including references, plus a separate advisor letter.',
      format:
        'Single-author, identified PDF using the IEEE conference template. The advisor sends the letter separately.',
      review: 'A symposium panel selects participants.',
      cfp: track + 'doctoral-symposium',
      submit: 'https://ase26-doctoral-symposium.hotcrp.com/',
      milestones: [
        due('Proposal and advisor letter', '2026-06-30T23:59:59-12:00'),
        info('Notification', '2026-07-28'),
      ],
    },
    {
      ...munich,
      id: 'ase-2026-student-research-competition',
      title: 'Student Research Competition',
      type: 'Student research abstract',
      topics: ['Software engineering', 'Student research'],
      summary:
        'Degree-seeking graduate and undergraduate ACM student members can submit a single-author account of their research. Selected students present to a panel and their abstracts appear in the proceedings.',
      length: '2 pages plus 1 optional reference page.',
      format: acmFormat,
      review: 'Single-anonymous review.',
      cfp: track + 'student-research-competition',
      submit: 'https://ase2026-src.hotcrp.com/',
      milestones: [
        due(
          'Extended abstract (extended deadline)',
          '2026-07-30T23:59:59-12:00',
        ),
        info('Notification', '2026-08-24'),
        info('Final version', '2026-09-01'),
      ],
    },
    workshop('agenticdev', {
      title: 'AgenticDev workshop',
      eventDates: monday,
      topics: ['Software engineering', 'AI for software engineering'],
      summary:
        'Study how autonomous agents participate in software development. Submit mature research, a position or early result, or an evaluation of a prototype.',
      length:
        '10 pages for research or 5 pages for short and demo papers, plus up to 2 reference pages.',
      format: 'Anonymized ACM proceedings PDF.',
      review:
        'Peer review for relevance, originality, technical quality and clarity.',
      submit: 'https://agenticdev2026.hotcrp.com/',
      milestones: [
        { ...due('Paper', '2026-07-25'), previousDate: '2026-07-15' },
        info('Notification', '2026-08-21'),
        info('Final version', '2026-08-28'),
      ],
    }),
    workshop('aism', {
      title: 'AI in Software Modernization',
      eventDates: monday,
      topics: [
        'Software engineering',
        'AI for software engineering',
        'Software maintenance',
      ],
      summary:
        'Report research or industrial experience using AI to modernize existing software. Short papers can share preliminary findings.',
      length:
        '8 pages for full papers or 4 for short papers, including references.',
      format: acmFormat,
      review: 'Single-anonymous review.',
      submit: 'https://cmt3.research.microsoft.com/aism2026',
      milestones: [
        due('Paper', '2026-08-11'),
        info('Notification', '2026-08-23'),
        info('Final version', '2026-08-28'),
      ],
    }),
    workshop('apr', {
      title: 'Automated Program Repair',
      eventDates: monday,
      topics: ['Software engineering', 'Program repair', 'Software testing'],
      summary:
        'Present program repair research, an account of using repair techniques in practice, or a position on an open research question.',
      length:
        '4–8 pages for research and experience papers or 2–4 for positions, including references.',
      format: acmFormat,
      review: doubleAnonymous,
      submit: 'https://apr26.hotcrp.com/',
      milestones: [
        due('Paper', '2026-08-10T23:59:59-12:00'),
        info('Notification', '2026-08-25'),
        info('Final version', '2026-09-01'),
      ],
    }),
    workshop('asyde', {
      title: 'Automated and Verifiable Software System Development',
      eventDates: friday,
      topics: [
        'Software engineering',
        'Software verification',
        'Developer tools',
      ],
      summary:
        'Present techniques, case studies or tools for combining automated development with verification. Demonstration authors should provide reviewers with the tool.',
      length:
        '8 pages for regular papers or 4 for short papers, including references.',
      format: acmFormat,
      submit: 'https://easychair.org/conferences/?conf=asyde2026',
      milestones: [
        due('Abstract', '2026-07-10'),
        due('Paper', '2026-07-17'),
        info('Notification', '2026-08-23'),
        info('Final version', '2026-08-30'),
      ],
    }),
    workshop('atiqser', {
      title:
        'Automated Techniques for Improving the Quality of Software Engineering Research',
      eventDates: friday,
      topics: ['Software engineering', 'Research methods', 'Developer tools'],
      summary:
        'Describe tools, experience or early ideas for automating quality checks in software engineering research, including reproducibility, scholarly writing and research integrity.',
      length:
        '6 pages plus 2 reference pages for tool papers and experience reports, or 2 pages total for extended abstracts.',
      format: acmFormat,
      review: doubleAnonymous,
      submit: 'https://atiqser2026.hotcrp.com/',
      milestones: [due('Manuscript', '2026-08-13')],
    }),
    workshop('conflang', {
      title: 'Configuration Languages',
      eventDates: monday,
      topics: [
        'Software engineering',
        'Programming languages',
        'Developer tools',
      ],
      summary:
        'Submit research on the design, implementation or use of configuration languages. Short and long papers enter the proceedings. Non-archival abstracts can describe experience or a position.',
      length:
        'Up to 8 pages for long papers, 4 for short papers or 2 for a non-archival abstract.',
      submit: 'https://conflang26.hotcrp.com/',
      milestones: [due('Manuscript', '2026-08-13')],
    }),
    workshop('harness4genui', {
      title: 'Harness Engineering for Generative UI',
      eventDates: monday,
      topics: [
        'Software engineering',
        'AI for software engineering',
        'User interfaces',
      ],
      summary:
        'Report how to specify, evaluate or maintain AI-generated interfaces. The workshop accepts original research, short contributions and industry reports.',
      length:
        'Up to 8 pages for regular papers, 4 for short papers and 2 for industry reports, including references.',
      format: acmFormat,
      review: 'Single-anonymous review.',
      submit: 'https://harness4genui26.hotcrp.com/',
      milestones: [
        due('Paper', '2026-07-26T23:59:59-12:00'),
        info('Notification', '2026-08-21'),
        info('Final version', '2026-09-01'),
      ],
    }),
    workshop('jaws-2', {
      title: 'Journal Ahead Workshop',
      eventDates: monday,
      topics: ['Software engineering', 'Research methods'],
      summary:
        'Propose a substantial software engineering research challenge. Authors of accepted workshop papers can develop a longer journal submission after discussing their work.',
      length: 'Up to 8 pages excluding references.',
      format: acmFormat,
      review: 'Single-anonymous review.',
      submit: 'https://ase2026jaws.hotcrp.com/',
      milestones: [due('Paper', '2026-08-21T23:59:00-12:00')],
    }),
    workshop('klee-presentations', {
      title: 'KLEE workshop research presentations',
      eventDates: friday,
      topics: ['Software engineering', 'Program analysis', 'Software testing'],
      summary:
        'Submit a written research abstract about symbolic execution, including ongoing work or practical experience. Accepted authors present in person. The workshop publishes a program without archival proceedings.',
      length: 'Up to 2 pages including references.',
      format: 'Readable PDF with author information.',
      attendance: 'In person',
      cfp: 'https://srg.doc.ic.ac.uk/klee26/cfpresentations.html',
      dateSource: 'https://klee2026.hotcrp.com/deadlines',
      submit: 'https://klee2026.hotcrp.com/',
      milestones: kleeRounds,
    }),
    workshop('klee-posters', {
      title: 'KLEE workshop posters',
      type: 'Poster paper',
      eventDates: friday,
      topics: ['Software engineering', 'Program analysis', 'Software testing'],
      summary:
        'Present an ongoing symbolic execution project, published study or experience applying the technique to real software. Send an abstract with the proposed poster or a one-page description. Posters are non-archival.',
      length: 'A poster or a one-page PDF with the submission details.',
      attendance: 'In person',
      cfp: 'https://srg.doc.ic.ac.uk/klee26/cfposters.html',
      dateSource: 'https://klee2026.hotcrp.com/deadlines',
      submit: 'https://klee2026.hotcrp.com/',
      milestones: kleeRounds,
    }),
    workshop('livewrite', {
      title: 'LiveWrite workshop',
      eventDates: friday,
      topics: ['Software engineering', 'Research methods', 'Scholarly writing'],
      summary:
        'Pitch a research question for a collaborative position paper or registered report. Participants develop selected ideas into papers together during the workshop.',
      length: 'One page of text plus one page for references.',
      format: 'Named ACM double-column PDF.',
      submit: 'https://livewrite26.hotcrp.com/',
      milestones: [
        due('Research abstract', '2026-07-20'),
        info('Notification', '2026-08-20'),
      ],
    }),
    workshop('mas-gain', {
      title:
        'Multi-Agent Systems and Generative AI for Automated Software Engineering',
      eventDates: friday,
      topics: [
        'Software engineering',
        'AI for software engineering',
        'Multi-agent systems',
      ],
      summary:
        'Report on teams of AI agents in software engineering. The workshop accepts research and case studies alongside short positions and tool demonstrations.',
      length:
        '8 pages for regular papers or 4 for short papers, including references.',
      format: acmFormat,
      submit: 'https://easychair.org/conferences/?conf=masgain2026',
      milestones: [
        due('Abstract', '2026-07-17'),
        due('Paper', '2026-07-22'),
        info('Notification', '2026-08-25'),
        info('Final version', '2026-08-30'),
      ],
    }),
    workshop('povc-papers', {
      ...promptOps,
      title: 'PromptOps and Vibe Coding research papers',
      summary:
        'Report original research, evaluations or industrial experience with prompt-driven development, including prompt lifecycle management and developer interactions with language models.',
      length: 'Up to 8 pages including references.',
    }),
    workshop('povc-posters', {
      ...promptOps,
      title: 'PromptOps and Vibe Coding posters',
      type: 'Poster paper',
      summary:
        'Present an emerging idea, development tool or study of prompt-driven software engineering. Submit an extended abstract for the workshop poster session.',
      length: '2 pages including figures and references.',
    }),
    workshop('rase', {
      title: 'Reliable and Trustworthy Automated Software Engineering',
      eventDates: monday,
      topics: [
        'Software engineering',
        'Software reliability',
        'Computing education',
      ],
      summary:
        'Report research on trustworthy software engineering or share teaching materials, replication studies, negative results, demonstrations or positions. Educators can describe how they teach accountability, transparency or dependability.',
      length:
        'Up to 8 pages for research, education and replication papers, 4 for short and demo papers, or 2 for positions. Limits include references.',
      format: 'Anonymized ACM proceedings PDF.',
      submit: 'https://easychair.org/conferences/?conf=rase2026',
      milestones: [
        due('Paper', '2026-07-28'),
        info('Notification', '2026-08-25'),
        info('Final version', '2026-09-01'),
      ],
    }),
    workshop('rssr', {
      title: 'Resilient Systems',
      eventDates: monday,
      topics: ['Software engineering', 'Software reliability', 'AI assurance'],
      summary:
        'Present research, applications, or emerging ideas about engineering AI-enabled software that remains resilient and behaves responsibly.',
      length:
        '8 pages for regular papers or 4 for short papers, including references.',
      format: 'English-language IEEE conference PDF.',
      review: 'At least three program committee reviewers.',
      cfp: host + '/track/rssr-2026/rssr-2026-papers',
      submit: 'https://rssr26.hotcrp.com/',
      milestones: [
        due('Paper', '2026-07-18T23:59:59-12:00'),
        info('Notification', '2026-08-23'),
      ],
    }),
    workshop('secute', {
      title: 'Software Security Testing',
      eventDates: friday,
      topics: ['Software engineering', 'Software testing', 'Software security'],
      summary:
        'Report empirical studies, replications or negative results about security testing, or describe ongoing research, a tool or a dataset. Include a data availability statement.',
      length:
        '8 pages for research or 5 pages for ongoing work, tools or datasets, including references.',
      format: acmFormat,
      review: doubleAnonymous,
      submit: 'https://secute2026.hotcrp.com/',
      milestones: [
        due('Paper', '2026-07-23T23:59:59-12:00'),
        info('Notification', '2026-08-23'),
        info('Final version', '2026-09-01'),
      ],
    }),
    workshop('swgeno', {
      title: 'Software Genomics',
      eventDates: friday,
      topics: [
        'Software engineering',
        'Software evolution',
        'AI for software engineering',
      ],
      summary:
        'Submit research on how software structure and changes can be represented and studied. The workshop accepts tools, datasets, case studies and position papers.',
      length:
        '8 pages for research papers or 4 for positions, including references.',
      submit: 'https://swgeno2026.hotcrp.com/',
      milestones: [
        due('Paper (extended deadline)', '2026-07-26T23:59:59-12:00'),
        info('Notification', '2026-08-14'),
        info('Final version', '2026-09-01'),
      ],
    }),
    workshop('trust', {
      title: 'Trustworthy and Responsible Autonomous Systems',
      eventDates: monday,
      topics: [
        'Software engineering',
        'Software reliability',
        'Autonomous systems',
      ],
      summary:
        'Describe research or industry experience on trustworthy autonomous systems, including replication studies and negative results. Short papers can introduce a vision, position or emerging result.',
      length:
        '5–8 pages for full papers and 4 for short papers, including references.',
      format: acmFormat,
      review: doubleAnonymous,
      submit: 'https://trust26.hotcrp.com/',
      milestones: [
        due('Paper', '2026-07-23T23:59:59-12:00'),
        info('Notification', '2026-08-23'),
        info('Final version', '2026-09-01'),
      ],
    }),
  ],
}
