import type { Directory } from '../catalog.ts'

export const icer: Directory = {
  venues: [
    {
      id: 'icer',
      acronym: 'ICER',
      name: 'ACM Conference on International Computing Education Research',
      ratings: [
        {
          system: 'ICORE',
          value: 'A',
          round: '2026',
          url: 'https://portal.core.edu.au/conf-ranks/872/',
        },
      ],
    },
  ],
  editions: [
    {
      id: 'icer-2026',
      venue: 'icer',
      year: 2026,
      location: 'Uppsala, Sweden',
      eventDates: '11–14 August 2026',
      format: 'Hybrid conference',
      url: 'https://icer2026.acm.org/',
    },
    {
      id: 'icer-2027',
      venue: 'icer',
      year: 2027,
      location: 'Sacramento, United States',
      eventDates: '2–5 August 2027',
      format: 'Attendance format to be announced',
      url: 'https://2027.icer.acm.org/',
      submissionNote:
        'As of 10 December 2026, submission details are pending for the announced doctoral consortium, lightning talks and posters, and work-in-progress track.',
    },
  ],
  calls: [
    {
      id: 'icer-2026-work-in-progress',
      edition: 'icer-2026',
      title: 'Work in Progress Workshop',
      type: 'Workshop paper',
      workshop: true,
      attendance: 'In person',
      eventDates: '11 August 2026',
      topics: ['Computing education', 'Research methods', 'Work in progress'],
      summary:
        'Active computing education researchers who are not pursuing a degree can bring an ongoing project, study design, or analysis for critique. Participants exchange written feedback on unpublished white papers before meeting in person.',
      length:
        '1–2 page project overview with the application. Accepted participants prepare a 2–4 page white paper.',
      format:
        'Free-form project overview including affiliation, project stage, and research experience.',
      review: 'Workshop co-chairs select participants.',
      milestones: [
        {
          id: 'application',
          label: 'Project overview and application',
          date: '2026-06-19',
          zone: 'AoE',
          kind: 'required',
        },
        {
          label: 'Notification',
          date: '2026-06-26',
          zone: 'AoE',
          kind: 'information',
        },
        {
          id: 'white-paper',
          label: 'White paper for accepted participants',
          date: '2026-07-23',
          zone: 'AoE',
          kind: 'information',
        },
        {
          label: 'Written feedback on other white papers',
          date: '2026-07-31',
          zone: 'AoE',
          kind: 'information',
        },
        {
          label: 'Revised white paper',
          date: '2026-08-07',
          zone: 'AoE',
          kind: 'information',
        },
      ],
      cfp: 'https://2026.icer.acm.org/track/icerwork-in-progress-workshop-2026',
      submit: 'https://icer2026wip.hotcrp.com/',
      checked: '2026-12-10',
    },
    {
      id: 'icer-2026-research-papers',
      fullResearchPaper: true,
      edition: 'icer-2026',
      title: 'Research papers',
      type: 'Research paper',
      topics: ['Computing education', 'Learning analytics', 'Research methods'],
      summary:
        'Report original findings about how people learn and teach computing. Relevant topics include programming cognition, teacher development, measurement, and learning environments.',
      length:
        'Up to 18 single-column pages, excluding references. Appendices count toward the limit.',
      format: 'Anonymous PDF using the ACM single-column manuscript template.',
      review: 'Double-anonymous peer review.',
      milestones: [
        {
          id: 'abstract',
          label: 'Required title, abstract, and authors',
          date: '2026-02-20T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        {
          label: 'Full paper',
          date: '2026-02-27T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-04-17', kind: 'information' },
        {
          id: 'conditional-revisions',
          label: 'Conditional revisions due',
          date: '2026-05-01T23:59:00-12:00',
          zone: 'AoE',
          kind: 'information',
        },
        { label: 'Revision decision', date: '2026-05-11', kind: 'information' },
        {
          label: 'Final version',
          date: '2026-05-27T23:59:00-12:00',
          zone: 'AoE',
          kind: 'information',
        },
      ],
      cfp: 'https://icer2026.acm.org/track/icer-2026-papers',
      submit: 'https://icer2026.hotcrp.com/',
      checked: '2026-12-10',
    },
    {
      id: 'icer-2026-posters',
      edition: 'icer-2026',
      title: 'Posters',
      type: 'Poster paper',
      attendance:
        'In person, with remote alternatives for presenters unable to travel',
      topics: ['Computing education', 'Work in progress', 'Research methods'],
      summary:
        'Present a computing education study at any stage, including early designs, methods, tools, or unpublished results. A poster must offer work distinct from other accepted ICER contributions. Accepted abstracts appear in the proceedings.',
      length:
        'One-page abstract, up to 500 words excluding title, authors, references, copyright statement, and images.',
      format:
        'PDF using the ACM two-column publication template. Authors may identify themselves.',
      review:
        'Editorial selection by the track co-chairs in consultation with conference chairs.',
      milestones: [
        {
          label: 'Poster abstract',
          date: '2026-04-24T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
      ],
      cfp: 'https://2026.icer.acm.org/track/icer-2026-lightning-talks-and-posters',
      submit: 'https://icer2026ltp.hotcrp.com/',
      dateSource: 'https://icer2026ltp.hotcrp.com/deadlines',
      checked: '2026-12-10',
    },
    {
      id: 'icer-2026-doctoral-consortium',
      edition: 'icer-2026',
      title: 'Doctoral Consortium',
      type: 'Doctoral consortium paper',
      attendance: 'In person',
      eventDates: '11 August 2026',
      topics: ['Computing education', 'Doctoral research'],
      summary:
        'Doctoral students researching computing education can submit their dissertation work for feedback before their defense. Accepted students publish a short paper and present a poster.',
      length:
        'Up to 2 pages summarizing the dissertation research, plus a separate CV.',
      format:
        'Single-author research description in the ACM single-column template and a CV, both as PDFs. An advisor recommendation is due by the same deadline.',
      review:
        'Organizers select a cohort across topics, institutions, stages of study, and prior consortium participation.',
      milestones: [
        {
          label: 'Research description, CV and advisor recommendation',
          date: '2026-04-10T23:59:59-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2026-04-24', kind: 'information' },
        {
          label: 'Accept offered place',
          date: '2026-05-08',
          kind: 'information',
        },
        { label: 'Final paper', date: '2026-05-20', kind: 'information' },
      ],
      cfp: 'https://2026.icer.acm.org/track/doctoral-consortium',
      submit: 'https://icer2026dc.hotcrp.com/',
      dateSource: 'https://icer2026dc.hotcrp.com/deadlines',
      checked: '2026-12-10',
    },
    {
      id: 'icer-2027-research-papers',
      fullResearchPaper: true,
      edition: 'icer-2027',
      title: 'Research papers',
      type: 'Research paper',
      topics: [
        'Computing education',
        'Learning analytics',
        'Learning technologies',
      ],
      summary:
        'Investigate how people acquire computing knowledge and skills in classrooms, workplaces, and informal settings. Each submission requires an author to volunteer to review three other papers.',
      length:
        'Up to 12 double-column pages, excluding references. Appendices count toward the limit.',
      format: 'Anonymous PDF using the ACM double-column proceedings template.',
      review: 'Double-anonymous peer review.',
      milestones: [
        {
          id: 'abstract',
          label: 'Required title, abstract, and authors',
          date: '2027-04-02T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        {
          label: 'Full paper',
          date: '2027-04-09T23:59:00-12:00',
          zone: 'AoE',
          kind: 'required',
        },
        { label: 'Notification', date: '2027-05-28', kind: 'information' },
        {
          id: 'conditional-revisions',
          label: 'Conditional revisions due',
          date: '2027-06-11T23:59:00-12:00',
          zone: 'AoE',
          kind: 'information',
        },
        { label: 'Revision decision', date: '2027-06-21', kind: 'information' },
        {
          label: 'Final version',
          date: '2027-07-02T23:59:00-12:00',
          zone: 'AoE',
          kind: 'information',
        },
      ],
      cfp: 'https://2027.icer.acm.org/track/icer-2027-papers',
      checked: '2026-12-10',
    },
  ],
}
