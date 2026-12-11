import type { Call, Directory, Edition, Milestone, Rating } from '../catalog.ts'

const paper = {
  checked: '2026-12-10',
  type: 'Research paper',
  fullResearchPaper: true,
}
const doubleAnonymous = 'Double-anonymous peer review.'
const unpublished =
  'The organizers have announced the edition. Full-paper submission instructions are pending.'
const unknownAttendance = 'Attendance format to be announced'

function icore(value: string, record: number): Rating[] {
  return [
    {
      system: 'ICORE',
      round: '2026',
      value,
      url: 'https://portal.core.edu.au/conf-ranks/' + record + '/',
    },
  ]
}

function edition(
  venue: string,
  year: number,
  location: string,
  eventDates: string,
  format: string,
  url: string,
): Edition {
  return {
    id: venue + '-' + year,
    venue,
    year,
    location,
    eventDates,
    format,
    url,
  }
}

function due(label: string, date: string, zone?: string): Milestone {
  return { label, date, zone, kind: 'required' }
}
function at2359AoE(label: string, day: string): Milestone {
  return due(label, day + 'T23:59:00-12:00', 'AoE')
}
function info(label: string, date: string): Milestone {
  return { label, date, kind: 'information' }
}

const las = 'https://learningatscale.hosting.acm.org/las2027/'
const lak = 'https://www.solaresearch.org/events/lak/lak27/'
const umap = 'https://um.org/umap2027/'
const koli = 'https://www.kolicalling.fi/'
const wipsce = 'https://www.wipsce.org/2027/'
const ectel26 = 'https://ea-tel.eu/ectel2026'
const its = 'https://its2027.iis-international.org/'
const fie26 = 'https://fie-conference.org/2026'
const csedu = 'https://csedu.scitevents.org/'
const icl = 'https://icl-conference.org/icl2027/'
const educon = 'https://educon-conference.org/2027/'
const teem = 'https://2027.teemconference.eu/'

const koliFull = {
  ...paper,
  edition: 'koli-calling-2026',
  cfp: koli + 'submissions/call-for-papers/',
  submit: 'https://easychair.org/conferences/?conf=kolicalling26',
  length:
    'Up to 10 pages, excluding references and optional supplemental material.',
  format: 'Anonymous ACM two-column manuscript.',
  review: 'Double-anonymous review by at least three reviewers.',
  milestones: [
    due('Required abstract, authors, keywords and topics', '2026-07-12', 'AoE'),
    due('Full manuscript', '2026-07-19', 'AoE'),
    info('First decision', '2026-08-30'),
    info('Invited revision due', '2026-09-06'),
    info('Decision on revisions', '2026-09-20'),
    info('Final manuscript', '2026-09-27'),
  ],
}
const wipsceFull = {
  ...paper,
  edition: 'wipsce-2027',
  cfp: wipsce + 'submissions.php',
  dateSource: wipsce + 'important_dates.php',
  length: 'Up to 9 pages of text, plus bibliography and appendices.',
  format:
    'Anonymous ACM proceedings PDF. Register the title and a 150–250 word abstract first.',
  review:
    'Double-anonymous review by at least three program committee members.',
  milestones: [
    due('Required title and abstract', '2026-09-27', 'AoE'),
    due('Full manuscript', '2026-10-04', 'AoE'),
    info('Decision', '2026-11-09'),
    info('Final manuscript', '2026-12-13'),
  ],
}
const iclFull = {
  ...paper,
  length: '9–12 pages including bibliography and appendices.',
  format:
    'Submit a two-page structured abstract first. Invited authors upload an anonymous manuscript in the Springer proceedings template.',
  review:
    'Double-anonymous review by at least two reviewers. At least one author must also review submissions.',
}

const teem26 = 'https://2026.teemconference.eu/'
function teemTrack(
  slug: string,
  title: string,
  summary: string,
  topics: string[],
): Call {
  return {
    ...paper,
    id: 'teem-2026-' + slug.replaceAll('_', '-'),
    edition: 'teem-2026',
    title,
    summary,
    topics,
    cfp: teem26 + 'tracks/' + slug + '/',
    dateSource: teem26 + 'important-dates/',
    submit: 'https://easychair.org/conferences/?conf=teem2026',
    length: '8–10 pages including images and references.',
    format: 'Anonymous English-language PDF using the Springer template.',
    review:
      'The track chairs check fit before double-anonymous review by at least two reviewers.',
    milestones: [
      { ...due('Full manuscript', '2026-06-05'), previousDate: '2026-05-15' },
      info('Decision', '2026-07-06'),
      info('Final manuscript and author registration', '2026-07-24'),
    ],
  }
}

export const educationConferences: Directory = {
  venues: [
    {
      id: 'las',
      acronym: 'L@S',
      name: 'ACM Conference on Learning at Scale',
      ratings: icore('B', 2355),
    },
    {
      id: 'lak',
      acronym: 'LAK',
      name: 'International Conference on Learning Analytics and Knowledge',
      ratings: icore('A', 2268),
    },
    {
      id: 'umap',
      acronym: 'UMAP',
      name: 'ACM Conference on User Modeling, Adaptation and Personalization',
      ratings: icore('A', 1259),
    },
    {
      id: 'koli-calling',
      acronym: 'Koli Calling',
      name: 'Koli Calling International Conference on Computing Education Research',
    },
    {
      id: 'wipsce',
      acronym: 'WiPSCE',
      name: 'WiPSCE Conference on Primary and Secondary Computing Education Research',
    },
    {
      id: 'ec-tel',
      acronym: 'EC-TEL',
      name: 'European Conference on Technology-Enhanced Learning',
      ratings: icore('B', 2262),
    },
    {
      id: 'its',
      acronym: 'ITS',
      name: 'International Conference on Intelligent Tutoring Systems',
      ratings: icore('B', 1100),
    },
    {
      id: 'fie',
      acronym: 'FIE',
      name: 'IEEE Frontiers in Education Conference',
      ratings: icore('C', 2027),
    },
    {
      id: 'csedu',
      acronym: 'CSEDU',
      name: 'International Conference on Computer Supported Education',
      ratings: icore('B', 2261),
    },
    {
      id: 'icl',
      acronym: 'ICL',
      name: 'International Conference on Interactive Collaborative Learning',
    },
    {
      id: 'educon',
      acronym: 'EDUCON',
      name: 'IEEE Global Engineering Education Conference',
      ratings: icore('C', 2347),
    },
    {
      id: 'teem',
      acronym: 'TEEM',
      name: 'International Conference on Technological Ecosystems for Enhancing Multiculturality',
    },
  ],
  editions: [
    edition(
      'las',
      2027,
      'Adelaide, Australia',
      '18–23 July 2027',
      'In person',
      las,
    ),
    edition('lak', 2027, 'Recife, Brazil', '8–12 March 2027', 'In person', lak),
    edition(
      'umap',
      2027,
      'Chicago, Illinois, United States',
      '9–12 June 2027',
      'In person',
      umap,
    ),
    edition(
      'koli-calling',
      2026,
      'Koli, Finland',
      '5–8 November 2026',
      'In person',
      koli,
    ),
    edition(
      'wipsce',
      2027,
      'Ljubljana, Slovenia',
      '3–5 February 2027',
      'On-site sessions in Ljubljana',
      wipsce,
    ),
    {
      ...edition(
        'ec-tel',
        2027,
        'Cologne, Germany',
        '20–24 September 2027',
        unknownAttendance,
        'https://ea-tel.eu/organization/ectel-2027-announcement',
      ),
      submissionNote: unpublished,
    },
    edition(
      'ec-tel',
      2026,
      'Valencia, Spain',
      '14–18 September 2026',
      'In person',
      ectel26,
    ),
    edition('its', 2027, 'Rome, Italy', '14–18 June 2027', 'Hybrid', its),
    {
      ...edition(
        'fie',
        2027,
        'Dallas, Texas, United States',
        '10–13 October 2027',
        unknownAttendance,
        fie26,
      ),
      submissionNote: unpublished,
    },
    edition(
      'fie',
      2026,
      'Paphos, Cyprus',
      '11–14 October 2026',
      'In person',
      fie26,
    ),
    edition(
      'csedu',
      2027,
      'Rome, Italy',
      '16–18 April 2027',
      'In person with remote presentation available for speakers unable to travel',
      csedu + '?y=2027',
    ),
    edition(
      'icl',
      2027,
      'Thessaloniki, Greece',
      '22–24 September 2027',
      'Hybrid',
      icl,
    ),
    {
      ...edition(
        'icl',
        2027,
        'Online',
        '11 May 2027',
        'Online',
        'https://icl-online.org/',
      ),
      id: 'icl-2027-online',
    },
    edition(
      'educon',
      2027,
      'Timișoara, Romania',
      '5–9 April 2027',
      'In person',
      educon,
    ),
    {
      ...edition(
        'educon',
        2028,
        'Dubai, United Arab Emirates',
        'Dates to be announced',
        unknownAttendance,
        educon + 'events/educon-2028',
      ),
      submissionNote: unpublished,
    },
    {
      ...edition(
        'educon',
        2029,
        'Torino, Italy',
        'Dates to be announced',
        unknownAttendance,
        educon + 'events/educon-2029',
      ),
      submissionNote: unpublished,
    },
    {
      ...edition(
        'teem',
        2027,
        'Zamora, Spain',
        '19–22 October 2027',
        'In person',
        teem,
      ),
      submissionNote:
        'The organizers list 16 May 2027 for papers. Track descriptions, author instructions and the submission portal are pending.',
    },
    edition(
      'teem',
      2026,
      'Porto, Portugal',
      '20–23 October 2026',
      'In person',
      teem26,
    ),
  ],
  calls: [
    {
      ...paper,
      id: 'las-2027-research-papers',
      edition: 'las-2027',
      title: 'Research papers',
      topics: [
        'Learning at scale',
        'Learning analytics',
        'Educational technology',
      ],
      summary:
        'Report an empirical study, a system, a research method or a synthesis about learning at scale. Accepted work must be presented at the conference.',
      length:
        'Up to 10 pages plus references. Link anonymized supporting material from an external repository.',
      format:
        'English-language, anonymous ACM two-column PDF. The required abstract is at most 350 words.',
      review: doubleAnonymous,
      cfp: las + 'call-for-papers/',
      submit: 'https://easychair.org/conferences/?conf=ls2027',
      awaitingOpening: true,
      milestones: [
        at2359AoE('Required abstract', '2027-01-30'),
        at2359AoE('Full manuscript', '2027-02-06'),
        info('Decision', '2027-03-31'),
        info('Final manuscript', '2027-05-05'),
      ],
    },
    {
      ...paper,
      id: 'lak-2027-full-papers',
      edition: 'lak-2027',
      title: 'Full research papers',
      topics: [
        'Learning analytics',
        'Educational data mining',
        'Learning sciences',
      ],
      summary:
        'Submit a substantial conceptual, technical or empirical contribution to learning analytics. Accepted papers appear in special issues of the Journal of Learning Analytics. An early abstract helps the chairs assign reviewers.',
      length: '10–14 pages including references and notes for practitioners.',
      format:
        'Anonymous manuscript in the Journal of Learning Analytics template.',
      review: doubleAnonymous,
      cfp: lak + 'submission-guidelines/',
      dateSource: lak + 'general-call-2/',
      submit: 'https://easychair.org/conferences/?conf=lak27',
      milestones: [
        {
          ...at2359AoE('Optional early abstract', '2026-09-21'),
          kind: 'optional',
        },
        at2359AoE('Full manuscript', '2026-09-28'),
        info('Rebuttal opens', '2026-11-02'),
        info('Rebuttal due', '2026-11-06'),
        info('Decision', '2026-11-24'),
        info('Final manuscript', '2026-12-07'),
      ],
    },
    {
      ...paper,
      id: 'umap-2027-long-papers',
      edition: 'umap-2027',
      title: 'Long papers',
      topics: [
        'User modeling',
        'Personalization',
        'Human-computer interaction',
        'Adaptive systems',
      ],
      summary:
        'Present a substantial contribution to modeling users or adapting systems to their needs. The author list and order must be complete when registering the abstract. Accepted papers require an in-person presentation.',
      length:
        'Up to 8 pages of content including appendices, plus up to 2 pages of references.',
      format:
        'Anonymous English-language PDF in the ACM two-column proceedings format.',
      review: doubleAnonymous,
      cfp: umap + 'call-for-full-and-short-paper/',
      submit: 'https://easychair.org/my/conference?conf=acmumap2027',
      milestones: [
        at2359AoE('Required abstract and author list', '2027-01-22'),
        at2359AoE('Full manuscript', '2027-01-29'),
        info('Author response begins', '2027-03-02'),
        info('Author response ends', '2027-03-08'),
        info('Decision', '2027-03-15'),
        info('Final manuscript', '2027-03-30'),
      ],
    },
    {
      ...koliFull,
      id: 'koli-calling-2026-research-papers',
      title: 'Research papers',
      topics: ['Computing education', 'Computer science education research'],
      summary:
        'Present empirical findings, a theoretical contribution or a research review in computing education. Accepted papers are published in full even when the presentation takes a shorter format.',
    },
    {
      ...koliFull,
      id: 'koli-calling-2026-systems-and-tools',
      title: 'System and tool papers',
      type: 'Tool paper',
      fullResearchPaper: false,
      topics: ['Computing education', 'Educational technology', 'Tools'],
      summary:
        'Describe a system or tool for computing education, compare it with existing approaches, and explain its design or evaluation.',
    },
    {
      ...wipsceFull,
      id: 'wipsce-2027-empirical-papers',
      title: 'Empirical research papers',
      topics: [
        'Computing education',
        'Primary education',
        'Secondary education',
      ],
      summary:
        'Report original, theoretically grounded empirical work on computing education in schools. The chairs encourage authors to share their research instruments and data.',
    },
    {
      ...wipsceFull,
      id: 'wipsce-2027-theoretical-papers',
      title: 'Theoretical and philosophical research papers',
      topics: [
        'Computing education',
        'Theory',
        'Primary education',
        'Secondary education',
      ],
      summary:
        'Develop an original theory, analyze existing concepts or advance a philosophical argument about teaching and learning computing in schools.',
    },
    {
      ...paper,
      id: 'ec-tel-2026-full-papers',
      edition: 'ec-tel-2026',
      title: 'Full research papers',
      topics: [
        'Technology-enhanced learning',
        'Learning design',
        'Educational technology',
      ],
      summary:
        'Report completed research connecting technology with learning. Explain the contribution to prior work, justify the research method and discuss the results.',
      format: 'Anonymous Springer LNCS manuscript, without appendices.',
      length: '8–15 pages including references.',
      review: doubleAnonymous,
      cfp: ectel26 + '/cfp',
      submit: 'https://easychair.org/conferences/?conf=ectel2026',
      milestones: [
        {
          ...due('Required abstract', '2026-03-20'),
          previousDate: '2026-03-13',
        },
        {
          ...at2359AoE('Full manuscript', '2026-04-12'),
          previousDate: '2026-04-03T23:59:00-12:00',
        },
        info('Decision', '2026-05-31'),
        info('Final manuscript', '2026-06-14'),
      ],
    },
    {
      ...paper,
      id: 'its-2027-full-papers',
      edition: 'its-2027',
      title: 'Full papers',
      topics: [
        'Intelligent tutoring systems',
        'AI in education',
        'Adaptive learning',
      ],
      summary:
        'Submit original research on intelligent tutoring, adaptive learning environments or AI-supported teaching. Choose the most relevant conference theme when submitting.',
      format: 'Anonymous Springer LNCS manuscript.',
      length: 'Up to 12 pages plus references.',
      review: doubleAnonymous,
      eventDates: '16–18 June 2027 (main conference)',
      cfp: its + 'submission.html',
      dateSource: its,
      submit: 'https://easychair.org/conferences/?conf=its2027',
      milestones: [
        due('Full manuscript', '2027-01-15T23:59:00-08:00', 'Pacific time'),
        info('Decision', '2027-03-05'),
        info('Final manuscript', '2027-03-14'),
      ],
    },
    {
      ...paper,
      id: 'fie-2026-full-papers',
      edition: 'fie-2026',
      title: 'Full papers',
      topics: [
        'Engineering education',
        'Computing education',
        'Educational research',
      ],
      summary:
        'Submit a completed study in engineering or computing education in the research, research-to-practice or innovative practice category. Authors of accepted abstracts are invited to submit preliminary manuscripts.',
      length: 'Up to 9 pages including references.',
      format:
        'Submit an extended structured abstract first, then an anonymous IEEE conference manuscript.',
      review: doubleAnonymous,
      cfp: fie26 + '/authors/initial-submission-instructions',
      dateSource:
        'https://www.ubicomp.org/pipermail/announcements_ubicomp.org/2026-January/019169.html',
      submit: 'https://edas.info/N34688',
      milestones: [
        {
          ...due('Required extended structured abstract', '2026-02-02', 'AoE'),
          previousDate: '2026-01-26',
        },
        info('Abstract decision', '2026-02-13'),
        due('Invited preliminary manuscript', '2026-03-23', 'AoE'),
        info('Revision requirements and preliminary decision', '2026-05-08'),
        info('Revised manuscript', '2026-06-15'),
        info('Final decision', '2026-07-10'),
        info('Final manuscript', '2026-07-20'),
      ],
    },
    {
      ...paper,
      id: 'csedu-2027-regular-papers',
      edition: 'csedu-2027',
      title: 'Regular papers',
      topics: [
        'Computer-supported education',
        'Learning technology',
        'Digital learning',
      ],
      summary:
        'Report completed and validated research on computer-supported education. Authors can enter either submission round. Reviewers may accept a regular submission as a full or short paper.',
      length:
        '10,000–50,000 non-whitespace characters, including references, tables, graphs and appendices.',
      format: 'Anonymous manuscript in the CSEDU conference template.',
      review: doubleAnonymous,
      cfp: csedu + 'CallForPapers.aspx?y=2027',
      dateSource: csedu + 'ImportantDates.aspx?y=2027',
      submit:
        'https://www.insticc.org/primoris/DirectLink.aspx?idEvent=G4vv/hecq4A=&roleName=AKC6/t1R9Gs=&type=FNiX60z6Am0=',
      milestones: [
        { ...due('Regular paper', '2026-12-01', 'AoE'), round: 'First stage' },
        { ...info('Decision', '2027-01-15'), round: 'First stage' },
        {
          ...info('Final manuscript and registration', '2027-01-27'),
          round: 'First stage',
        },
        { ...due('Regular paper', '2026-12-21', 'AoE'), round: 'Second stage' },
        { ...info('Decision', '2027-02-15'), round: 'Second stage' },
        {
          ...info('Final manuscript and registration', '2027-03-01'),
          round: 'Second stage',
        },
      ],
    },
    {
      ...iclFull,
      id: 'icl-2027-full-papers',
      edition: 'icl-2027',
      title: 'Full papers',
      topics: [
        'Interactive collaborative learning',
        'Engineering education',
        'Educational technology',
      ],
      summary:
        'Present research on interactive and collaborative learning at the September conference in Thessaloniki. Acceptance of the structured abstract is required before submitting the full paper.',
      cfp: icl + 'for-authors.php',
      awaitingOpening: true,
      milestones: [
        due('Required structured abstract', '2027-04-05'),
        info('Abstract decision', '2027-04-12'),
        due('Invited full manuscript', '2027-05-17'),
        info('Paper decision', '2027-06-14'),
        info('Final manuscript and registration', '2027-07-19'),
      ],
    },
    {
      ...iclFull,
      id: 'icl-2027-online-full-papers',
      edition: 'icl-2027-online',
      title: 'Online conference full papers',
      topics: [
        'Engineering education',
        'Collaborative learning',
        'AI in education',
      ],
      summary:
        'Submit to the May online conference on engineering education in the AI era. An accepted structured abstract leads to an invitation for the complete paper.',
      cfp: 'https://icl-online.org/?page_id=117',
      submit: 'https://www.conftool.org/icl-online2027',
      milestones: [
        due('Required structured abstract', '2027-01-29'),
        info('Abstract decision', '2027-02-12'),
        due('Invited full manuscript', '2027-03-08'),
        info('Paper decision', '2027-03-15'),
        info('Final manuscript and registration', '2027-04-07'),
      ],
    },
    {
      ...paper,
      id: 'educon-2027-full-papers',
      edition: 'educon-2027',
      title: 'Full papers',
      topics: [
        'Engineering education',
        'Computing education',
        'Educational technology',
      ],
      summary:
        'Report a completed research or application study in engineering education. Register a 250-word abstract first. Accepted authors submit a preliminary manuscript for review and present the final paper.',
      length: '6–8 pages including references.',
      format: 'Anonymous IEEE conference manuscript.',
      review: doubleAnonymous,
      cfp: educon + 'authors/initial-paper-submission-instructions',
      dateSource: educon,
      submit: 'https://edas.info/N35771',
      milestones: [
        due('Required abstract', '2026-10-30'),
        info('Abstract decision', '2026-11-06'),
        due('Invited preliminary manuscript', '2026-12-14'),
        info('Paper decision', '2027-01-19'),
        info('Final manuscript and registration', '2027-02-15'),
      ],
    },
    {
      checked: '2026-12-10',
      id: 'teem-2027-papers',
      edition: 'teem-2027',
      title: 'Conference papers',
      type: 'Research paper',
      topics: ['Educational technology', 'Multicultural education'],
      summary:
        'TEEM has announced its paper deadline for Zamora. Papers are peer reviewed by track, presented in person and published after the conference in Springer book series. Track descriptions and manuscript instructions are pending.',
      review: 'Peer review by conference track.',
      cfp: teem,
      awaitingOpening: true,
      milestones: [due('Paper submission', '2027-05-16')],
    },
    teemTrack(
      'new-trends-in-mechatronics-engineering-education',
      'Mechatronics engineering education',
      'Study how learners build skills in automation, control or robotics, from school experiments through industrial applications.',
      ['Mechatronics', 'Engineering education'],
    ),
    teemTrack(
      'gamilearn',
      'Gamification and games for learning',
      'Report research or practice on games and game design in learning environments, including how they affect engagement and learning.',
      ['Game-based learning', 'Gamification'],
    ),
    teemTrack(
      'multicultural-health-sciences',
      'Technologies in multicultural health sciences',
      'Investigate how technologies such as AI or biomedical image processing support teaching and practice across healthcare contexts.',
      ['Health sciences education', 'Educational technology'],
    ),
    teemTrack(
      'communication-education-and-social-media',
      'Communication, education and social media',
      'Examine how digital media and online communication change education, participation or media literacy.',
      ['Social media', 'Digital learning'],
    ),
    teemTrack(
      'learning-analytics',
      'Learning analytics',
      'Connect the analysis of learning data to educational theory, decisions and action in practice.',
      ['Learning analytics', 'Learning sciences'],
    ),
    teemTrack(
      'identity-and-education-identity-construction-processes-in-hyperconnected-and-natural-ecosystems',
      'Identity and education',
      'Investigate how people construct identity in connected and natural environments, including the influence of screens and generative AI.',
      ['Identity', 'Digital learning'],
    ),
    teemTrack(
      'engineering-education',
      'Engineering education in the AI era',
      'Examine how AI changes engineering skills, pedagogy, assessment and professional ethics.',
      ['Engineering education', 'AI in education'],
    ),
    teemTrack(
      'educational-innovation',
      'Educational innovation',
      'Present evidence that a new method, technology or system improves teaching or learning.',
      ['Educational innovation', 'Educational technology'],
    ),
    teemTrack(
      'experiential-and-pb-learning',
      'Experiential and project-based learning',
      'Explore learning through projects, internships, fieldwork or other hands-on activities that connect study with practice.',
      ['Experiential learning', 'Project-based learning'],
    ),
    teemTrack(
      'diversity-gap-in-stem',
      'Bridging the diversity gap in STEM',
      'Examine disparities in access or representation across STEM and approaches to improving educational and career opportunities.',
      ['STEM education', 'Inclusion'],
    ),
    teemTrack(
      'generative-ai',
      'Managing generative AI in education',
      'Investigate the use and management of generative models in educational settings.',
      ['Generative AI', 'Educational technology'],
    ),
    teemTrack(
      'smart-learning',
      'Smart learning',
      'Examine how intelligent systems affect learning through new models, techniques or applications.',
      ['AI in education', 'Adaptive learning'],
    ),
    teemTrack(
      'advances-on-sustainable-development-in-education',
      'Sustainable development in education',
      'Explore how institutions integrate sustainable development goals into teaching, curricula and projects, particularly in higher education.',
      ['Sustainability', 'Higher education'],
    ),
    teemTrack(
      'educational-assessment-and-guidance',
      'Educational assessment and guidance',
      'Study how assessment informs guidance, learning and improvement across programs or institutions.',
      ['Assessment', 'Educational guidance'],
    ),
    teemTrack(
      'safe_and_supportive_educational_ecosystem',
      'Safe and supportive educational environments',
      'Study well-being, inclusion and resilience in digital or hybrid educational environments, including responses to cyberbullying and exclusion.',
      ['Digital well-being', 'Inclusion'],
    ),
  ],
}
