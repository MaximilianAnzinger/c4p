import type { Directory } from '../catalog'

export const directory: Directory = {
  venues: [
    {
      id: 'iticse',
      acronym: 'ITiCSE',
      name: 'Conference on Innovation and Technology in Computer Science Education',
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
  ],
  calls: [
    {
      id: 'iticse-2027-computing-education-research',
      edition: 'iticse-2027',
      title: 'Computing education research',
      type: 'Research paper',
      topics: ['Computing education', 'Teaching and learning'],
      summary:
        'Empirical studies of how people teach and learn computing. Submissions should state a research question, describe the methods and evidence, and explain the contribution to computing education.',
      length: 'Up to 6 pages, plus 1 page for references only.',
      format: 'English-language PDF using the ACM double-column format.',
      review: 'Dual-anonymous peer review.',
      milestones: [
        {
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
      cfp: 'https://iticse.acm.org/2027/call-for-papers/',
      submit: 'https://easychair.org/conferences/?conf=iticse2027',
      dateSource: 'https://iticse.acm.org/2027/important-dates/',
      checked: '2026-12-10',
    },
  ],
}
