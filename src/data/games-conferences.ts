import type { Directory } from '../catalog.ts'

export const gamesConferences: Directory = {
  venues: [
    {
      id: 'gala',
      acronym: 'GALA',
      name: 'Games and Learning Alliance Conference',
    },
    {
      id: 'fdg',
      acronym: 'FDG',
      name: 'International Conference on the Foundations of Digital Games',
      ratings: [
        {
          system: 'ICORE',
          value: 'C',
          round: '2026',
          url: 'https://portal.core.edu.au/conf-ranks/1238/',
        },
      ],
    },
    {
      id: 'digra',
      acronym: 'DiGRA',
      name: 'Digital Games Research Association Conference',
      ratings: [
        {
          system: 'ICORE',
          value: 'C',
          round: '2026',
          url: 'https://portal.core.edu.au/conf-ranks/427/',
        },
      ],
    },
    {
      id: 'chi-play',
      acronym: 'CHI PLAY',
      name: 'ACM Symposium on Computer-Human Interaction in Play',
    },
  ],
  editions: [
    {
      id: 'gala-2026',
      venue: 'gala',
      year: 2026,
      location: 'L’Aquila, Italy',
      placeIds: ['laquila'],
      eventDates: '17–20 November 2026',
      url: 'https://conf.seriousgamessociety.org/gala-2026-call-for-papers/',
      format: 'In person',
    },
    {
      id: 'fdg-2027',
      venue: 'fdg',
      year: 2027,
      location: 'Melbourne, Australia',
      placeIds: ['melbourne'],
      eventDates: '21–24 June 2027',
      url: 'https://www.fdg2027.org/',
      format: 'Hybrid',
    },
    {
      id: 'digra-2027',
      venue: 'digra',
      year: 2027,
      location: 'Wellington, New Zealand',
      placeIds: ['wellington'],
      eventDates: '30 August–3 September 2027',
      url: 'https://digraconference2027.com/',
      format: 'In person with remote participation options',
    },
    {
      id: 'chi-play-2027',
      venue: 'chi-play',
      year: 2027,
      location: 'Montréal, Canada',
      placeIds: ['montreal'],
      eventDates: '3–6 October 2027',
      url: 'https://www.linkedin.com/posts/chiplay_volunteer-for-chi-play-2027-activity-7480250668352471041-BTio',
      format: 'In person',
      submissionNote:
        'The organizers have announced Montréal and the event dates. Check the edition announcement for updates.',
    },
    {
      id: 'chi-play-2026',
      venue: 'chi-play',
      year: 2026,
      location: 'York, United Kingdom',
      placeIds: ['york'],
      eventDates: '2–5 November 2026',
      url: 'https://chiplay.acm.org/2026/',
      format: 'In person',
    },
  ],
  calls: [
    {
      id: 'gala-2026-full-papers',
      edition: 'gala-2026',
      title: 'Main track full papers',
      type: 'Research paper',
      topics: ['Serious games', 'Game-based learning'],
      summary:
        'For completed research on serious games, game design and learning through play. The main track accepts empirical studies and other original research contributions.',
      cfp: 'https://conf.seriousgamessociety.org/gala-2026-call-for-papers/',
      milestones: [
        {
          label: 'Abstract registration',
          date: '2026-06-15',
          kind: 'required',
        },
        {
          label: 'Full paper',
          date: '2026-06-29T23:59:00-12:00',
          kind: 'required',
          zone: 'AoE',
          previousDate: '2026-06-22T23:59:00-12:00',
        },
        {
          label: 'Decision notification',
          date: '2026-08-10',
          kind: 'information',
        },
        {
          label: 'Camera-ready manuscript',
          date: '2026-08-28',
          kind: 'information',
        },
      ],
      checked: '2026-12-10',
      length: 'Up to 15 pages including references and appendices.',
      format: 'Anonymized Springer LNCS manuscript.',
      review: 'Double-anonymous peer review.',
      submit: 'https://easychair.org/conferences/?conf=gala26',
      fullResearchPaper: true,
    },
    {
      id: 'fdg-2027-full-papers',
      edition: 'fdg-2027',
      title: 'Full papers',
      type: 'Research paper',
      topics: ['Games research', 'Game design', 'Game development'],
      summary:
        'For original research on digital and analog games, their design, their technical foundations and the people who make or play them. Register the author list, title, abstract and prospective track before uploading the full paper.',
      cfp: 'https://www.fdg2027.org/authorinformation.html',
      milestones: [
        {
          label: 'Abstract and metadata',
          date: '2027-01-04T23:59:00-12:00',
          kind: 'required',
          zone: 'AoE',
        },
        {
          label: 'Full paper',
          date: '2027-01-11T23:59:00-12:00',
          kind: 'required',
          zone: 'AoE',
        },
        {
          label: 'Decision notification',
          date: '2027-03-01',
          kind: 'information',
        },
      ],
      checked: '2026-12-10',
      length: 'Usually up to 16 pages excluding references.',
      format: 'Anonymized PDF using the ACM single-column manuscript template.',
      review: 'Double-anonymous peer review.',
      submit: 'https://easychair.org/conferences/?conf=fdg27',
      fullResearchPaper: true,
    },
    {
      id: 'digra-2027-full-papers',
      edition: 'digra-2027',
      title: 'Full papers',
      type: 'Research paper',
      topics: ['Game studies', 'Games research'],
      summary:
        'Research on games, play and game cultures. Submit a complete manuscript directly to the full-paper track. Authors of accepted papers register to present, and submitting authors may be asked to review.',
      cfp: 'https://digra.org/digra-2027-call-for-papers-now-live/',
      milestones: [
        {
          label: 'Submissions open',
          date: '2026-10-31',
          kind: 'opens',
        },
        {
          label: 'Full paper',
          date: '2027-01-29',
          kind: 'required',
          zone: 'AoE',
        },
        {
          label: 'Review outcome',
          date: '2027-04-16',
          kind: 'information',
        },
        {
          label: 'Presenter registration',
          date: '2027-07-25',
          kind: 'information',
        },
        {
          label: 'Camera-ready manuscript',
          date: '2027-08-03',
          kind: 'information',
        },
      ],
      checked: '2026-12-10',
      length: '5,000–7,000 words, excluding references.',
      format: 'Anonymized PDF in the DiGRA submission template.',
      submit: 'https://easychair.org/conferences/?conf=digra2027',
      fullResearchPaper: true,
    },
    {
      id: 'chi-play-2026-full-papers',
      edition: 'chi-play-2026',
      title: 'Full papers',
      type: 'Journal track paper',
      topics: [
        'Games research',
        'Player experience',
        'Human-computer interaction',
      ],
      summary:
        'For research on the design, study and evaluation of interactive play. Accepted full papers are published in Proceedings of the ACM on Human-Computer Interaction.',
      cfp: 'https://www.linkedin.com/posts/chiplay_full-papers-activity-7417588335508029440-MWde',
      milestones: [
        {
          label: 'Full paper',
          date: '2026-02-18',
          kind: 'required',
          zone: 'AoE',
        },
      ],
      checked: '2026-12-10',
      submit: 'https://new.precisionconference.com/submissions',
      dateSource:
        'https://www.linkedin.com/posts/chiplay_chiplay2026-chiplay-sigchi-activity-7424446574656757760-44W-/',
    },
  ],
}
