import type { Directory, Milestone, Venue } from '../catalog.ts'

const ccf2026 =
  'https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml'

function venue(
  id: string,
  acronym: string,
  name: string,
  coreRecord: number,
  coreGrade: string,
  ccfGrade: string,
): Venue {
  return {
    id,
    acronym,
    name,
    ratings: [
      {
        system: 'ICORE',
        round: '2026',
        value: coreGrade,
        url: `https://portal.core.edu.au/conf-ranks/${coreRecord}/`,
      },
      { system: 'CCF', round: '2026', value: ccfGrade, url: ccf2026 },
    ],
  }
}

const research = {
  checked: '2026-12-10',
  type: 'Research paper',
  fullResearchPaper: true,
  review: 'Double-anonymous peer review.',
}
const aclFormat = {
  length:
    'Up to 8 pages of content, with additional space for the required limitations section, references and appendices.',
  format: 'Anonymized PDF in the ACL two-column format.',
  review:
    'Double-anonymous ACL Rolling Review (ARR), followed by a conference acceptance decision.',
  attendance:
    'A registered author must present the paper. In-person and virtual presentations are available.',
}
const openReview = 'https://openreview.net/group?id='
const web27 = 'https://www2027.thewebconf.org/'
const webResearch = web27 + 'research-track-papers/'
const webSubmit = openReview + 'ACM.org/TheWebConf/2027'
const webResearchAttendance =
  'Accepted papers need a separate in-person registration and an on-site poster. The organizers may allow remote talks for authors with significant travel difficulties.'
const webTopics = [
  'Web search',
  'Recommender systems',
  'Data science',
  'Personalization',
]
const lrec26 = 'https://lrec2026.info/'
const checked = '2026-12-15'

function due(label: string, date: string, round?: string): Milestone {
  return { label, date, kind: 'required', zone: 'AoE', round }
}

function dueAt2359(label: string, day: string, round?: string): Milestone {
  return due(label, day + 'T23:59:00-12:00', round)
}

function info(label: string, date: string, round?: string): Milestone {
  return { label, date, kind: 'information', round }
}

export const aiConferences: Directory = {
  venues: [
    venue(
      'neurips',
      'NeurIPS',
      'Conference on Neural Information Processing Systems',
      98,
      'A*',
      'A',
    ),
    venue(
      'icml',
      'ICML',
      'International Conference on Machine Learning',
      1121,
      'A*',
      'A',
    ),
    venue(
      'iclr',
      'ICLR',
      'International Conference on Learning Representations',
      2273,
      'A*',
      'A',
    ),
    venue(
      'aaai',
      'AAAI',
      'AAAI Conference on Artificial Intelligence',
      1629,
      'A*',
      'A',
    ),
    venue(
      'ijcai',
      'IJCAI',
      'International Joint Conference on Artificial Intelligence',
      1313,
      'A*',
      'B',
    ),
    venue(
      'acl',
      'ACL',
      'Annual Meeting of the Association for Computational Linguistics',
      196,
      'A*',
      'A',
    ),
    venue(
      'emnlp',
      'EMNLP',
      'Conference on Empirical Methods in Natural Language Processing',
      448,
      'A*',
      'B',
    ),
    venue(
      'kdd',
      'KDD',
      'ACM SIGKDD Conference on Knowledge Discovery and Data Mining',
      26,
      'A*',
      'A',
    ),
    venue(
      'sigir',
      'SIGIR',
      'International ACM SIGIR Conference on Research and Development in Information Retrieval',
      29,
      'A*',
      'A',
    ),
    venue(
      'cikm',
      'CIKM',
      'ACM International Conference on Information and Knowledge Management',
      25,
      'A',
      'B',
    ),
    venue(
      'wsdm',
      'WSDM',
      'ACM International Conference on Web Search and Data Mining',
      31,
      'A',
      'B',
    ),
    venue(
      'recsys',
      'RecSys',
      'ACM Conference on Recommender Systems',
      28,
      'A',
      'B',
    ),
    {
      id: 'www',
      acronym: 'WWW',
      name: 'The ACM Web Conference',
      ratings: [
        {
          system: 'ICORE',
          round: '2026',
          value: 'A*',
          url: 'https://portal.core.edu.au/conf-ranks/1548/',
        },
      ],
    },
    {
      id: 'lrec',
      acronym: 'LREC',
      name: 'Language Resources and Evaluation Conference',
      ratings: [
        {
          system: 'ICORE',
          round: '2026',
          value: 'B',
          url: 'https://portal.core.edu.au/conf-ranks/2092/',
        },
      ],
    },
  ],
  editions: [
    {
      id: 'neurips-2027',
      venue: 'neurips',
      year: 2027,
      location: 'Europe (city to be announced)',
      placeIds: ['europe'],
      eventDates: 'Dates to be announced',
      format: 'To be announced',
      url: 'https://neurips.cc/Conferences/FutureMeetings',
      submissionNote:
        'NeurIPS lists Europe for 2027. The main-track call and submission schedule are pending.',
    },
    {
      id: 'neurips-2026',
      venue: 'neurips',
      year: 2026,
      location:
        'Sydney, Australia, with satellites in Atlanta, United States and Paris, France',
      placeIds: ['sydney', 'atlanta', 'paris'],
      eventDates:
        '6–12 December 2026 in Sydney and 9–13 December at the satellites',
      format: 'In person at three sites',
      url: 'https://neurips.cc/Conferences/2026',
    },
    {
      id: 'icml-2027',
      venue: 'icml',
      year: 2027,
      location: 'Rio de Janeiro, Brazil',
      placeIds: ['rio-de-janeiro'],
      eventDates: '31 July–6 August 2027',
      format: 'In person with a proceedings-only option',
      url: 'https://icml.cc/Conferences/2027',
    },
    {
      id: 'iclr-2027',
      venue: 'iclr',
      year: 2027,
      location: 'California, United States',
      placeIds: ['united-states'],
      eventDates: '26–30 April 2027',
      format: 'In person',
      url: 'https://iclr.cc/Conferences/2027',
    },
    {
      id: 'aaai-2027',
      venue: 'aaai',
      year: 2027,
      location: 'Montréal, Canada',
      placeIds: ['montreal'],
      eventDates: '16–23 February 2027',
      format: 'In person',
      url: 'https://aaai.org/conference/aaai/aaai-27/',
    },
    {
      id: 'ijcai-2027',
      venue: 'ijcai',
      year: 2027,
      location: 'Kyoto, Japan and Hengqin, China',
      placeIds: ['kyoto', 'hengqin'],
      eventDates: '7–13 August 2027 in Kyoto and 15–17 August in Hengqin',
      format: 'In person',
      url: 'https://2027.ijcai.org/',
    },
    {
      id: 'acl-2027',
      venue: 'acl',
      year: 2027,
      location: 'Kyoto, Japan',
      placeIds: ['kyoto'],
      eventDates: '17–22 August 2027',
      format: 'Hybrid',
      url: 'https://2027.aclweb.org/',
    },
    {
      id: 'emnlp-2027',
      venue: 'emnlp',
      year: 2027,
      location: 'Mexico or Central America (tentative)',
      placeIds: ['north-america'],
      eventDates: 'Early November 2027 (tentative)',
      format: 'Hybrid',
      url: 'https://www.aclweb.org/portal/content/joint-call-workshops-proposals-2027',
      submissionNote:
        'ACL announced provisional event details in its joint call for workshops. The EMNLP main-paper call and commitment schedule are pending.',
    },
    {
      id: 'emnlp-2026',
      venue: 'emnlp',
      year: 2026,
      location: 'Budapest, Hungary',
      placeIds: ['budapest'],
      eventDates: '24–29 October 2026',
      format: 'Hybrid',
      url: 'https://2026.emnlp.org/',
    },
    {
      id: 'kdd-2027',
      venue: 'kdd',
      year: 2027,
      location: 'San Jose, United States',
      placeIds: ['san-jose'],
      eventDates: '1–5 August 2027',
      format: 'In person',
      url: 'https://kdd2027.kdd.org/',
    },
    {
      id: 'sigir-2027',
      venue: 'sigir',
      year: 2027,
      location: 'San Jose, United States',
      placeIds: ['san-jose'],
      eventDates: '19–24 July 2027',
      format: 'In person',
      url: 'https://sigir2027.org/',
    },
    {
      id: 'cikm-2027',
      venue: 'cikm',
      year: 2027,
      location: 'Sydney, Australia',
      placeIds: ['sydney'],
      eventDates: 'Dates to be announced',
      format: 'To be announced',
      url: 'https://www.cikmconference.org/',
      submissionNote:
        'The CIKM steering committee has announced Sydney as the host. The full-paper call and submission schedule are pending.',
    },
    {
      id: 'cikm-2026',
      venue: 'cikm',
      year: 2026,
      location: 'Rome, Italy',
      placeIds: ['rome'],
      eventDates: '7–11 November 2026',
      format: 'In person',
      url: 'https://cikm2026.diag.uniroma1.it/',
    },
    {
      id: 'wsdm-2027',
      venue: 'wsdm',
      year: 2027,
      location: 'Hong Kong, China',
      placeIds: ['hong-kong'],
      eventDates: '15–19 February 2027',
      format: 'In person',
      url: 'https://www.wsdm-conference.org/2027/',
    },
    {
      id: 'recsys-2027',
      venue: 'recsys',
      year: 2027,
      location: 'Honolulu, United States',
      placeIds: ['honolulu'],
      eventDates: '23–27 August 2027',
      format: 'In person',
      url: 'https://recsys.acm.org/recsys27/',
    },
    {
      id: 'www-2027',
      venue: 'www',
      year: 2027,
      location: 'Dublin, Ireland',
      placeIds: ['dublin'],
      eventDates: '10–14 May 2027, with the main conference on 12–14 May',
      format: 'In person',
      url: web27,
    },
    {
      id: 'lrec-2028',
      venue: 'lrec',
      year: 2028,
      location: 'Host to be announced',
      placeIds: [],
      eventDates: 'Dates to be announced',
      format: 'Attendance format to be announced',
      url: 'https://www.elra.info/elra-events/lrec/',
      submissionNote:
        'ELRA invited expressions of interest from potential hosts for 2028 or 2030. The host, event dates and paper call are pending.',
    },
    {
      id: 'lrec-2026',
      venue: 'lrec',
      year: 2026,
      location: 'Palma de Mallorca, Spain',
      placeIds: ['palma-de-mallorca'],
      eventDates: '11–16 May 2026, with the main conference on 13–15 May',
      format: 'Hybrid',
      url: 'https://www.elra.info/lrec2026/',
    },
  ],
  calls: [
    {
      ...research,
      id: 'neurips-2026-main-track',
      edition: 'neurips-2026',
      title: 'Main track papers',
      topics: [
        'Machine learning',
        'Neural networks',
        'Statistics',
        'Computational neuroscience',
      ],
      summary:
        'Submit original research on machine learning, its foundations or its applications. All authors needed an active OpenReview profile by abstract registration. Authors selected the contribution type that best described their work.',
      length:
        '9 content pages, plus references, technical appendices and the mandatory paper checklist.',
      format: 'Anonymized PDF using the 2026 NeurIPS LaTeX style.',
      attendance:
        'One author must register for the main conference. Each accepted poster must be presented at an official site.',
      cfp: 'https://neurips.cc/Conferences/2026/CallForPapers',
      dateSource: 'https://neurips.cc/Conferences/2026/Dates',
      submit: openReview + 'NeurIPS.cc/2026/Conference',
      milestones: [
        {
          label: 'Submissions open',
          date: '2026-04-15T12:00:00Z',
          kind: 'opens',
        },
        due('Required abstract', '2026-05-04T23:59:59-12:00'),
        due('Full manuscript', '2026-05-06T23:59:59-12:00'),
        info('Notification', '2026-09-24'),
        info('Final version', '2026-11-06'),
      ],
    },
    {
      ...research,
      id: 'icml-2027-main-track',
      edition: 'icml-2027',
      title: 'Main conference papers',
      topics: [
        'Machine learning',
        'Deep learning',
        'Learning theory',
        'Evaluation',
      ],
      summary:
        'Submit original machine learning research and select the contribution type, such as theory, applications or benchmarks. Register the complete author list with a substantive abstract. The author list closes at the abstract deadline.',
      length:
        '8 content pages, plus references, the impact statement and appendices.',
      format: 'Single anonymized PDF using the ICML 2027 template.',
      review:
        'Double-anonymous two-stage review. Papers can receive an early rejection after screening by area chairs.',
      attendance:
        'Authors can present in person or publish in the proceedings with a virtual registration for at least one author.',
      cfp: 'https://icml.cc/Conferences/2027/CallForPapers',
      dateSource: 'https://icml.cc/Conferences/2027/Dates',
      submit: openReview + 'ICML.cc/2027/Conference',
      milestones: [
        {
          label: 'Suggested OpenReview account creation',
          date: '2026-12-31',
          zone: 'AoE',
          kind: 'optional',
        },
        { label: 'Submissions open', date: '2027-01-08', kind: 'opens' },
        due('Required abstract and author list', '2027-01-14T23:59:59-12:00'),
        due('Full manuscript', '2027-01-22T23:59:59-12:00'),
        info('First-stage rejections', '2027-02-23'),
        info('Final decisions', '2027-05-03'),
      ],
    },
    {
      ...research,
      id: 'iclr-2027-main-track',
      edition: 'iclr-2027',
      title: 'Conference papers',
      topics: [
        'Machine learning',
        'Representation learning',
        'Deep learning',
        'Learning theory',
      ],
      summary:
        'Submit research on learning representations or other areas of machine learning. Each paper generally requires a qualified coauthor to review. After the submission deadline, papers remain public on OpenReview, including those later withdrawn or rejected.',
      length:
        '9 pages of main text, with references and appendices in addition.',
      format: 'Anonymized PDF using the ICLR 2027 style.',
      review:
        'Double-anonymous review with public papers, reviews and discussion on OpenReview.',
      attendance:
        'At least one author of an accepted paper must register for the conference and workshops.',
      cfp: 'https://iclr.cc/Conferences/2027/CallForPapers',
      dateSource: 'https://iclr.cc/Conferences/2027/Dates',
      submit: openReview + 'ICLR.cc/2027/Conference',
      milestones: [
        due('Required abstract', '2026-09-18T23:59:59-12:00'),
        due('Full manuscript', '2026-09-25T23:59:59-12:00'),
        info('Reviews released', '2026-11-05'),
        info('Author discussion ends', '2026-11-18'),
        info('Final decisions', '2026-12-16'),
      ],
    },
    {
      ...research,
      id: 'aaai-2027-main-technical-track',
      edition: 'aaai-2027',
      title: 'Main technical track',
      topics: [
        'Artificial intelligence',
        'Machine learning',
        'Reasoning',
        'Planning',
      ],
      summary:
        'Submit original research across artificial intelligence, including techniques that connect AI subfields. An abstract on OpenReview was required before the full paper. Authors could upload a separate technical supplement, code or data.',
      length: '7 pages of content plus up to 2 pages of references.',
      format: 'Anonymized PDF in AAAI format on US Letter paper.',
      review:
        'Double-anonymous, two-phase review with author feedback for submissions that advance to phase two.',
      attendance: 'The conference takes place in person in Montréal.',
      cfp: 'https://aaai.org/conference/aaai/aaai-27/main-technical-track-call/',
      submit: openReview + 'AAAI.org/2027/Conference',
      milestones: [
        { label: 'Paper submissions open', date: '2026-06-30', kind: 'opens' },
        dueAt2359('Required abstract', '2026-07-21'),
        dueAt2359('Full manuscript', '2026-07-28'),
        {
          label: 'Supplementary material and code',
          date: '2026-07-31T23:59:00-12:00',
          zone: 'AoE',
          kind: 'optional',
        },
        info('Phase one decisions', '2026-09-24'),
        info('Author feedback ends', '2026-10-31'),
        info('Acceptance or rejection', '2026-11-30'),
      ],
    },
    {
      ...research,
      id: 'ijcai-2027-main-track',
      edition: 'ijcai-2027',
      title: 'Main track papers',
      topics: [
        'Artificial intelligence',
        'Reasoning',
        'Multi-agent systems',
        'Machine learning',
      ],
      summary:
        'Submit original AI research, including cross-disciplinary work or new applications. All coauthors must validate their ORCID and author information. Nominate a reciprocal reviewer or request an exemption. The USD 100 submission fee is waived when no author appears on another IJCAI 2027 submission.',
      length:
        '7 pages of main text plus up to 2 pages for references. The ethics and AI-use statements may appear on the reference pages.',
      format: 'Anonymized PDF using the IJCAI 2027 template.',
      review:
        'Double-anonymous review in two phases. Papers that advance past the first phase receive an author-response opportunity.',
      attendance:
        'One author must present the work orally and as a poster in Kyoto or Hengqin unless the chairs approve an exception.',
      cfp: 'https://2027.ijcai.org/ijcai-2027-call-for-papers-main-track/',
      submit:
        'https://chairingtool.com/conferences/ijcai27/main-track?role=author',
      milestones: [
        dueAt2359('Required abstract', '2027-01-04'),
        dueAt2359('Full manuscript and author information', '2027-01-11'),
        info('Payment due for non-primary papers', '2027-01-18'),
        info('Summary rejection decisions', '2027-02-25'),
        info('Author response ends', '2027-04-02'),
        info('Notification', '2027-04-21'),
        info('Final version', '2027-05-07'),
      ],
    },
    {
      ...research,
      ...aclFormat,
      checked: '2026-12-25',
      id: 'acl-2027-long-papers',
      edition: 'acl-2027',
      title: 'Long papers',
      topics: [
        'Natural language processing',
        'Computational linguistics',
        'Language models',
      ],
      summary:
        'Submit new work to ACL Rolling Review by the January cycle. Authors with reviews and a meta-review from that cycle or an earlier cycle can commit their paper to ACL in March. Nominate a qualified service contributor for guaranteed review under the ARR capacity policy.',
      cfp: 'https://2027.aclweb.org/calls/main/',
      dateSource: 'https://aclrollingreview.org/dates',
      submit: openReview + 'aclweb.org/ACL/ARR/2027/January',
      milestones: [
        {
          label: 'ARR submissions open',
          date: '2026-12-23T11:59:00Z',
          kind: 'opens',
        },
        dueAt2359('Full manuscript for ARR', '2027-01-04'),
        dueAt2359('Reviewer registration for all authors', '2027-01-06'),
        info('January-cycle meta-reviews released', '2027-03-09'),
        dueAt2359('Commit reviewed manuscript to ACL', '2027-03-15'),
        info('Notification', '2027-05-07'),
        info('Final version', '2027-05-21'),
      ],
    },
    {
      ...research,
      ...aclFormat,
      id: 'emnlp-2026-long-papers',
      edition: 'emnlp-2026',
      title: 'Long papers',
      topics: [
        'Natural language processing',
        'Computational linguistics',
        'Empirical methods',
        'Language models',
      ],
      summary:
        'Submit empirical or other substantive contributions to natural language processing. New papers entering the May ARR cycle had to designate EMNLP at submission. Authors with a completed earlier ARR review could commit directly to EMNLP in August.',
      cfp: 'https://2026.emnlp.org/calls/main_conference_papers/',
      submit: openReview + 'aclweb.org/ACL/ARR/2026/May',
      milestones: [
        dueAt2359('Full manuscript for ARR', '2026-05-25'),
        dueAt2359('Reviewer registration for all authors', '2026-05-27'),
        info('Meta-reviews released', '2026-07-30'),
        dueAt2359('Commit reviewed manuscript to EMNLP', '2026-08-02'),
        info('Notification', '2026-08-20'),
        info('Final version', '2026-08-30'),
      ],
    },
    {
      ...research,
      id: 'kdd-2027-research-track',
      edition: 'kdd-2027',
      title: 'Research track',
      topics: [
        'Data mining',
        'Knowledge discovery',
        'Data science',
        'Machine learning',
      ],
      summary:
        'Submit original models, algorithms, theory or applications with a novel technical contribution. Both cycles require an abstract and complete author list on OpenReview. Authors returning after first-cycle review need an invitation to resubmit.',
      length: '8 pages of main content, plus references and appendices.',
      format: 'Single anonymized PDF in ACM two-column conference format.',
      attendance:
        'Each accepted paper requires its own standard, non-student five-day registration and a conference presentation.',
      cfp: 'https://kdd2027.kdd.org/research-track-call-for-papers/',
      submit: openReview + 'KDD.org/2027/Research_Track_Cycle_2',
      milestones: [
        due('Required abstract', '2026-07-19', 'First cycle'),
        due('Full manuscript', '2026-07-26', 'First cycle'),
        info('Notification', '2026-11-14', 'First cycle'),
        {
          label: 'Submissions open',
          date: '2026-12-08T12:00:00Z',
          kind: 'opens',
          round: 'Second cycle',
        },
        due('Required abstract', '2027-01-18', 'Second cycle'),
        due('Full manuscript', '2027-01-25', 'Second cycle'),
        info('Notification', '2027-05-03', 'Second cycle'),
        info('Final version', '2027-05-17', 'Second cycle'),
      ],
    },
    {
      ...research,
      checked: '2026-12-25',
      id: 'sigir-2027-full-papers',
      edition: 'sigir-2027',
      title: 'Full papers',
      topics: [
        'Information retrieval',
        'Search',
        'Recommendation',
        'Information access',
      ],
      summary:
        'Submit original research on retrieving or accessing information, from theory and evaluation to deployed systems. Every coauthor needs an OpenReview profile before the abstract deadline. The abstract fixes the author list.',
      length: '9 pages including appendices, plus unlimited references.',
      format: 'Anonymized two-column ACM PDF with CCS concepts and keywords.',
      attendance: 'At least one author must register and attend in person.',
      cfp: 'https://sigir2027.org/pages/submit-full.html',
      submit: openReview + 'ACM.org/SIGIR/2027/Conference',
      milestones: [
        due('Required abstract and author list', '2027-01-14'),
        due('Full manuscript', '2027-01-21'),
        info('Notification', '2027-04-05'),
        info('Final version and author registration', '2027-04-30'),
      ],
    },
    {
      ...research,
      id: 'cikm-2026-full-research-papers',
      edition: 'cikm-2026',
      title: 'Full research papers',
      topics: [
        'Information retrieval',
        'Knowledge management',
        'Databases',
        'Data mining',
      ],
      summary:
        'Submit original results on information retrieval, knowledge management or data management. The full-paper track used EasyChair for abstract registration and manuscript upload. Each submission had to nominate at least one author to review.',
      length: '10 pages of content plus up to 2 pages of references.',
      format: 'Anonymized PDF in the ACM two-column conference format.',
      cfp: 'https://cikm2026.diag.uniroma1.it/full-research-papers/',
      submit: 'https://easychair.org/my/conference?conf=cikm26',
      milestones: [
        dueAt2359('Abstract registration', '2026-05-16'),
        dueAt2359('Full manuscript', '2026-05-23'),
        info('Notification', '2026-08-07'),
        info('Final version', '2026-08-23'),
      ],
    },
    {
      ...research,
      id: 'wsdm-2027-full-papers',
      edition: 'wsdm-2027',
      title: 'Full papers',
      topics: [
        'Web search',
        'Data mining',
        'Information retrieval',
        'Recommender systems',
      ],
      summary:
        'Submit original work on web or social data, search or mining. The author list was fixed at abstract registration. The program committee also considered main-track submissions for Findings, whose accepted papers are presented as posters.',
      length: '9 pages, excluding references and ethical considerations.',
      format: 'Anonymized two-column ACM conference PDF.',
      attendance:
        'Each paper needs an eligible non-student registration. An author must present oral papers on site. Registered substitutes may present posters in exceptional circumstances.',
      cfp: 'https://www.wsdm-conference.org/2027/cffp.html',
      submit: 'https://cmt3.research.microsoft.com/WSDM2027',
      milestones: [
        dueAt2359('Required abstract and author list', '2026-08-17'),
        dueAt2359('Full manuscript', '2026-08-24'),
        info('Notification', '2026-11-02'),
      ],
    },
    {
      ...research,
      id: 'recsys-2027-long-papers',
      edition: 'recsys-2027',
      title: 'Long papers',
      topics: [
        'Recommender systems',
        'Personalization',
        'Evaluation',
        'Human-computer interaction',
      ],
      summary:
        'Submit a full research contribution on recommendation, including algorithms, user studies or evaluation. Register the ordered author list and a substantive abstract in EasyChair. Each paper must nominate a qualified coauthor to review unless the chairs grant an exemption.',
      length:
        '8 pages including appendices, with additional space for references.',
      format: 'Anonymized two-column ACM conference PDF.',
      attendance:
        'One author must register by the final-version deadline and present in person. All accepted papers also require a recorded presentation.',
      cfp: 'https://recsys.acm.org/recsys27/call/',
      milestones: [
        {
          label: 'Submissions open',
          date: '2027-03-01',
          zone: 'AoE',
          kind: 'opens',
        },
        dueAt2359('Required abstract and author list', '2027-04-01'),
        dueAt2359('Full manuscript', '2027-04-08'),
        info('Author clarification ends', '2027-05-20'),
        info('Notification', '2027-06-24'),
        info('Final version and author registration', '2027-07-08'),
        info('TAPS files and presentation video', '2027-07-15'),
      ],
    },
    {
      ...research,
      checked,
      id: 'www-2027-long-papers',
      edition: 'www-2027',
      title: 'Long research papers',
      topics: webTopics,
      summary:
        'Report original research that addresses a Web research problem. Work on personalization or educational data is a fit when the paper explains its contribution to the Web. Register the abstract and complete author list first.',
      length:
        '8 pages of main text, up to 12 pages total with references and an optional appendix.',
      format: 'Anonymous PDF in the ACM sigconf template.',
      attendance: webResearchAttendance,
      cfp: webResearch,
      submit: webSubmit,
      milestones: [
        dueAt2359('Required abstract and author list', '2026-10-18'),
        dueAt2359('Full manuscript', '2026-10-25'),
        info('Reviews released', '2026-12-15'),
        info('Rebuttal closes', '2026-12-20'),
        info('Decision', '2027-01-04'),
        info('Final manuscript and registration', '2027-01-31'),
      ],
    },
    {
      checked,
      id: 'www-2027-short-papers',
      edition: 'www-2027',
      title: 'Short research papers',
      type: 'Research paper',
      topics: webTopics,
      summary:
        'Submit a concise contribution to one of the Web Conference research tracks. Register the abstract and complete author list first.',
      length: 'Up to 4 pages including references and any appendix.',
      format: 'Anonymous PDF in the ACM sigconf template.',
      review: research.review,
      attendance: webResearchAttendance,
      cfp: webResearch,
      submit: webSubmit,
      milestones: [
        dueAt2359('Required abstract and author list', '2026-11-09'),
        dueAt2359('Short manuscript', '2026-11-16'),
        info('Decision', '2027-01-04'),
        info('Final manuscript and registration', '2027-01-31'),
      ],
    },
    {
      checked,
      id: 'www-2027-resource-papers',
      edition: 'www-2027',
      title: 'Resource papers',
      type: 'Resource paper',
      topics: ['Research datasets', 'Tools and datasets', 'Research software'],
      summary:
        'Describe an openly licensed resource for Web research with a stable link, documentation and concrete use cases. Software resources also require a runnable demo. Accepted papers appear in the companion proceedings.',
      length: 'Up to 4 pages including references.',
      format: 'English ACM two-column PDF with author names and affiliations.',
      review: 'Single-anonymous review by the Resource Committee.',
      attendance:
        'Present the resource in person and prepare an on-site poster.',
      cfp: web27 + 'resource-submissions/',
      submit: webSubmit,
      milestones: [
        dueAt2359('Resource manuscript', '2026-12-17'),
        info('Decision', '2027-01-20'),
        info('Final manuscript and registration', '2027-02-17'),
      ],
    },
    {
      ...research,
      checked,
      id: 'lrec-2026-main-papers',
      edition: 'lrec-2026',
      title: 'Main conference papers',
      topics: [
        'Natural language processing',
        'Computational linguistics',
        'Research datasets',
        'Evaluation',
      ],
      summary:
        'Report original work on language resources or evaluation. Educational NLP datasets and benchmarks can fit when they contribute to language resource development or evaluation.',
      length:
        '4–8 pages excluding acknowledgments, references, ethics and limitations sections.',
      format:
        'Anonymous manuscript in the LREC template. Submit a self-contained paper without initial appendices or supplementary material.',
      attendance:
        'Present in person or request an exception from the chairs. At least one author must register at the in-person rate unless granted an exemption.',
      cfp: lrec26 + 'third-call-for-papers/',
      submit: 'https://softconf.com/lrec2026/main/',
      milestones: [
        {
          ...dueAt2359('Main manuscript', '2025-10-24'),
          previousDate: '2025-10-17T23:59:00-12:00',
        },
        info('Decision', '2026-02-13'),
        info('Final manuscript', '2026-03-15T23:59:00-12:00'),
      ],
    },
  ],
}
