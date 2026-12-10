import type { Directory } from '../catalog.ts'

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
      eventDates: '18–23 July 2027',
      format: 'Attendance format to be announced',
      url: 'https://aied-conference.org/2027/',
    },
  ],
  calls: [
    {
      id: 'aied-2027-late-breaking-results',
      edition: 'aied-2027',
      title: 'Late Breaking Results',
      type: 'Research paper',
      topics: ['AI in education', 'Late-breaking research'],
      summary:
        'AIED has announced its Late Breaking Results track. Accepted contributions will appear in the supplementary proceedings. Detailed submission requirements and dates are forthcoming.',
      milestones: [],
      cfp: 'https://aied-conference.org/2027/call-for-papers/sub-tracks',
      dateSource: 'https://aied-conference.org/2027/important-dates',
      checked: '2026-12-10',
    },
  ],
}
