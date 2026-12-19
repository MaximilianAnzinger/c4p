import type { Edition } from './catalog.ts'

export type Place = {
  continent: string
  region?: string
  country?: string
  city?: string
  lat?: number
  lon?: number
}

// Geographic subregions follow UN M49, with North and South America split.
const countries = {
  Australia: ['Oceania', 'Australia and New Zealand'],
  Austria: ['Europe', 'Western Europe'],
  Brazil: ['South America', 'South America'],
  Canada: ['North America', 'Northern America'],
  China: ['Asia', 'Eastern Asia'],
  Cyprus: ['Asia', 'Western Asia'],
  Finland: ['Europe', 'Northern Europe'],
  France: ['Europe', 'Western Europe'],
  Germany: ['Europe', 'Western Europe'],
  Greece: ['Europe', 'Southern Europe'],
  Hungary: ['Europe', 'Eastern Europe'],
  Iceland: ['Europe', 'Northern Europe'],
  India: ['Asia', 'Southern Asia'],
  Ireland: ['Europe', 'Northern Europe'],
  Italy: ['Europe', 'Southern Europe'],
  Japan: ['Asia', 'Eastern Asia'],
  Mexico: ['North America', 'Central America'],
  'New Zealand': ['Oceania', 'Australia and New Zealand'],
  Portugal: ['Europe', 'Southern Europe'],
  Romania: ['Europe', 'Eastern Europe'],
  Singapore: ['Asia', 'South-eastern Asia'],
  Slovenia: ['Europe', 'Southern Europe'],
  'South Korea': ['Asia', 'Eastern Asia'],
  Spain: ['Europe', 'Southern Europe'],
  Sweden: ['Europe', 'Northern Europe'],
  'United Arab Emirates': ['Asia', 'Western Asia'],
  'United Kingdom': ['Europe', 'Northern Europe'],
  'United States': ['North America', 'Northern America'],
  Vietnam: ['Asia', 'South-eastern Asia'],
}

function city(
  city: string,
  country: keyof typeof countries,
  lat: number,
  lon: number,
): Place {
  const [continent, region] = countries[country]
  return { continent, region, country, city, lat, lon }
}

// Approximate city centers, primarily from Natural Earth populated places.
const locations = {
  adelaide: city('Adelaide', 'Australia', -34.93, 138.6),
  atlanta: city('Atlanta', 'United States', 33.83, -84.4),
  budapest: city('Budapest', 'Hungary', 47.5, 19.08),
  chicago: city('Chicago', 'United States', 41.83, -87.75),
  christchurch: city('Christchurch', 'New Zealand', -43.54, 172.63),
  cologne: city('Cologne', 'Germany', 50.93, 6.95),
  daegu: city('Daegu', 'South Korea', 35.87, 128.61),
  dallas: city('Dallas', 'United States', 32.82, -96.84),
  dortmund: city('Dortmund', 'Germany', 51.53, 7.45),
  dubai: city('Dubai', 'United Arab Emirates', 25.23, 55.28),
  dublin: city('Dublin', 'Ireland', 53.34, -6.25),
  'el-paso': city('El Paso', 'United States', 31.78, -106.51),
  europe: { continent: 'Europe' },
  glasgow: city('Glasgow', 'United Kingdom', 55.88, -4.25),
  hanoi: city('Hanoi', 'Vietnam', 21.04, 105.85),
  helsinki: city('Helsinki', 'Finland', 60.18, 24.93),
  hengqin: city('Hengqin', 'China', 22.12, 113.52),
  'hong-kong': city('Hong Kong', 'China', 22.31, 114.18),
  honolulu: city('Honolulu', 'United States', 21.31, -157.86),
  koli: city('Koli', 'Finland', 63.11, 29.78),
  kyoto: city('Kyoto', 'Japan', 35.03, 135.75),
  laquila: city('L’Aquila', 'Italy', 42.35, 13.4),
  limassol: city('Limassol', 'Cyprus', 34.68, 33.04),
  ljubljana: city('Ljubljana', 'Slovenia', 46.06, 14.51),
  madrid: city('Madrid', 'Spain', 40.4, -3.69),
  melbourne: city('Melbourne', 'Australia', -37.82, 144.97),
  milan: city('Milan', 'Italy', 45.47, 9.2),
  montreal: city('Montréal', 'Canada', 45.5, -73.59),
  mumbai: city('Mumbai', 'India', 19.02, 72.86),
  munich: city('Munich', 'Germany', 48.13, 11.57),
  'north-america': { continent: 'North America' },
  paderborn: city('Paderborn', 'Germany', 51.72, 8.75),
  'palma-de-mallorca': city('Palma de Mallorca', 'Spain', 39.57, 2.65),
  paphos: city('Paphos', 'Cyprus', 34.76, 32.42),
  paris: city('Paris', 'France', 48.87, 2.33),
  philadelphia: city('Philadelphia', 'United States', 40, -75.17),
  pittsburgh: city('Pittsburgh', 'United States', 40.43, -80),
  porto: city('Porto', 'Portugal', 41.15, -8.62),
  puebla: city('Puebla', 'Mexico', 19.05, -98.2),
  recife: city('Recife', 'Brazil', -8.07, -34.92),
  reykjavik: city('Reykjavík', 'Iceland', 64.15, -21.95),
  richmond: city('Richmond', 'United States', 37.55, -77.45),
  'rio-de-janeiro': city('Rio de Janeiro', 'Brazil', -22.92, -43.23),
  rome: city('Rome', 'Italy', 41.9, 12.48),
  sacramento: city('Sacramento', 'United States', 38.58, -121.47),
  'san-jose': city('San Jose', 'United States', 37.3, -121.85),
  'san-sebastian': city('San Sebastián', 'Spain', 43.32, -1.98),
  'santa-clara': city('Santa Clara', 'United States', 37.35, -121.96),
  seattle: city('Seattle', 'United States', 47.57, -122.34),
  seoul: city('Seoul', 'South Korea', 37.57, 127),
  shenzhen: city('Shenzhen', 'China', 22.55, 114.12),
  singapore: city('Singapore', 'Singapore', 1.29, 103.85),
  stockholm: city('Stockholm', 'Sweden', 59.35, 18.1),
  sydney: city('Sydney', 'Australia', -33.92, 151.18),
  taipa: city('Taipa', 'China', 22.16, 113.56),
  thessaloniki: city('Thessaloniki', 'Greece', 40.7, 22.88),
  timisoara: city('Timișoara', 'Romania', 45.76, 21.22),
  tokyo: city('Tokyo', 'Japan', 35.69, 139.75),
  toronto: city('Toronto', 'Canada', 43.7, -79.42),
  turin: city('Turin', 'Italy', 45.07, 7.67),
  'united-states': {
    continent: 'North America',
    region: 'Northern America',
    country: 'United States',
  },
  uppsala: city('Uppsala', 'Sweden', 59.86, 17.64),
  valencia: city('Valencia', 'Spain', 39.49, -0.4),
  vancouver: city('Vancouver', 'Canada', 49.28, -123.12),
  vienna: city('Vienna', 'Austria', 48.2, 16.36),
  'vila-nova-de-gaia': city('Vila Nova de Gaia', 'Portugal', 41.13, -8.62),
  waikoloa: city('Waikoloa', 'United States', 19.94, -155.79),
  wellington: city('Wellington', 'New Zealand', -41.3, 174.78),
  york: city('York', 'United Kingdom', 53.97, -1.08),
  zamora: city('Zamora', 'Spain', 41.5, -5.74),
} satisfies Record<string, Place>

export type PlaceId = keyof typeof locations

export function placesFor(edition: Edition): Place[] {
  return edition.placeIds.map((id) => {
    if (!Object.hasOwn(locations, id))
      throw Error('Unregistered location for ' + edition.id + ': ' + id)
    return locations[id]
  })
}
