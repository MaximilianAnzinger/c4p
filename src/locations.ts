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

function city(city: string, country: keyof typeof countries, lat: number, lon: number): Place {
  const [continent, region] = countries[country]
  return { continent, region, country, city, lat, lon }
}

// Approximate city centers, primarily from Natural Earth populated places.
const kyoto = city('Kyoto', 'Japan', 35.03, 135.75)
const montreal = city('Montréal', 'Canada', 45.5, -73.59)
const sacramento = city('Sacramento', 'United States', 38.58, -121.47)
const sydney = city('Sydney', 'Australia', -33.92, 151.18)
const turin = city('Turin', 'Italy', 45.07, 7.67)

// Explicit labels preserve organizer wording and avoid guessing from free text.
const locations: Record<string, Place[]> = {
  Online: [],
  'Host to be announced': [],
  'Europe (city to be announced)': [{ continent: 'Europe' }],
  'Mexico or Central America (tentative)': [{ continent: 'North America' }],
  'California, United States': [
    { continent: 'North America', region: 'Northern America', country: 'United States' },
  ],
  'Kyoto, Japan and Hengqin, China': [kyoto, city('Hengqin', 'China', 22.12, 113.52)],
  'Sydney, Australia, with satellites in Atlanta, United States and Paris, France': [
    sydney,
    city('Atlanta', 'United States', 33.83, -84.4),
    city('Paris', 'France', 48.87, 2.33),
  ],
  'Adelaide, Australia': [city('Adelaide', 'Australia', -34.93, 138.6)],
  'Budapest, Hungary': [city('Budapest', 'Hungary', 47.5, 19.08)],
  'Chicago, Illinois, United States': [city('Chicago', 'United States', 41.83, -87.75)],
  'Christchurch, New Zealand': [city('Christchurch', 'New Zealand', -43.54, 172.63)],
  'Cologne, Germany': [city('Cologne', 'Germany', 50.93, 6.95)],
  'Dallas, Texas, United States': [city('Dallas', 'United States', 32.82, -96.84)],
  'Dortmund, Germany': [city('Dortmund', 'Germany', 51.53, 7.45)],
  'Dubai, United Arab Emirates': [city('Dubai', 'United Arab Emirates', 25.23, 55.28)],
  'Dublin, Ireland': [city('Dublin', 'Ireland', 53.34, -6.25)],
  'El Paso, Texas, United States': [city('El Paso', 'United States', 31.78, -106.51)],
  'Glasgow, United Kingdom': [city('Glasgow', 'United Kingdom', 55.88, -4.25)],
  'Hanoi, Vietnam': [city('Hanoi', 'Vietnam', 21.04, 105.85)],
  'Helsinki, Finland': [city('Helsinki', 'Finland', 60.18, 24.93)],
  'Hong Kong, China': [city('Hong Kong', 'China', 22.31, 114.18)],
  'Honolulu, United States': [city('Honolulu', 'United States', 21.31, -157.86)],
  'Koli, Finland': [city('Koli', 'Finland', 63.11, 29.78)],
  'Kyoto, Japan': [kyoto],
  'Limassol, Cyprus': [city('Limassol', 'Cyprus', 34.68, 33.04)],
  'Ljubljana, Slovenia': [city('Ljubljana', 'Slovenia', 46.06, 14.51)],
  'L’Aquila, Italy': [city('L’Aquila', 'Italy', 42.35, 13.4)],
  'Madrid, Spain': [city('Madrid', 'Spain', 40.4, -3.69)],
  'Melbourne, Australia': [city('Melbourne', 'Australia', -37.82, 144.97)],
  'Milan, Italy': [city('Milan', 'Italy', 45.47, 9.2)],
  'Montreal, Canada': [montreal],
  'Montréal, Canada': [montreal],
  'Mumbai, India': [city('Mumbai', 'India', 19.02, 72.86)],
  'Munich, Germany': [city('Munich', 'Germany', 48.13, 11.57)],
  'Online and Daegu, South Korea': [city('Daegu', 'South Korea', 35.87, 128.61)],
  'Paderborn, Germany': [city('Paderborn', 'Germany', 51.72, 8.75)],
  'Palma de Mallorca, Spain': [city('Palma de Mallorca', 'Spain', 39.57, 2.65)],
  'Paphos, Cyprus': [city('Paphos', 'Cyprus', 34.76, 32.42)],
  'Philadelphia, USA': [city('Philadelphia', 'United States', 40.0, -75.17)],
  'Pittsburgh, USA': [city('Pittsburgh', 'United States', 40.43, -80.0)],
  'Porto, Portugal': [city('Porto', 'Portugal', 41.15, -8.62)],
  'Puebla, Mexico': [city('Puebla', 'Mexico', 19.05, -98.2)],
  'Recife, Brazil': [city('Recife', 'Brazil', -8.07, -34.92)],
  'Reykjavík, Iceland': [city('Reykjavík', 'Iceland', 64.15, -21.95)],
  'Richmond, Virginia, United States': [city('Richmond', 'United States', 37.55, -77.45)],
  'Rio de Janeiro, Brazil': [city('Rio de Janeiro', 'Brazil', -22.92, -43.23)],
  'Rome, Italy': [city('Rome', 'Italy', 41.9, 12.48)],
  'Sacramento, California, United States': [sacramento],
  'Sacramento, United States': [sacramento],
  'San Jose, United States': [city('San Jose', 'United States', 37.3, -121.85)],
  'San Sebastián, Spain': [city('San Sebastián', 'Spain', 43.32, -1.98)],
  'Santa Clara, USA': [city('Santa Clara', 'United States', 37.35, -121.96)],
  'Seattle, USA': [city('Seattle', 'United States', 47.57, -122.34)],
  'Seoul, Republic of Korea': [city('Seoul', 'South Korea', 37.57, 127.0)],
  'Shenzhen, China': [city('Shenzhen', 'China', 22.55, 114.12)],
  'Singapore': [city('Singapore', 'Singapore', 1.29, 103.85)],
  'Stockholm, Sweden': [city('Stockholm', 'Sweden', 59.35, 18.1)],
  'Sydney, Australia': [sydney],
  'Taipa, Macao, China': [city('Taipa', 'China', 22.16, 113.56)],
  'Thessaloniki, Greece': [city('Thessaloniki', 'Greece', 40.7, 22.88)],
  'Timișoara, Romania': [city('Timișoara', 'Romania', 45.76, 21.22)],
  'Tokyo, Japan': [city('Tokyo', 'Japan', 35.69, 139.75)],
  'Torino, Italy': [turin],
  'Toronto, Canada': [city('Toronto', 'Canada', 43.7, -79.42)],
  'Turin, Italy': [turin],
  'Uppsala, Sweden': [city('Uppsala', 'Sweden', 59.86, 17.64)],
  'Valencia, Spain': [city('Valencia', 'Spain', 39.49, -0.4)],
  'Vancouver, Canada': [city('Vancouver', 'Canada', 49.28, -123.12)],
  'Vienna, Austria': [city('Vienna', 'Austria', 48.2, 16.36)],
  'Vila Nova de Gaia, Portugal': [city('Vila Nova de Gaia', 'Portugal', 41.13, -8.62)],
  'Waikoloa, Hawaii, United States': [city('Waikoloa', 'United States', 19.94, -155.79)],
  'Wellington, New Zealand': [city('Wellington', 'New Zealand', -41.3, 174.78)],
  'York, United Kingdom': [city('York', 'United Kingdom', 53.97, -1.08)],
  'Zamora, Spain': [city('Zamora', 'Spain', 41.5, -5.74)],
}

export function placesFor(edition: Edition): Place[] {
  if (!Object.hasOwn(locations, edition.location))
    throw Error('Unregistered location for ' + edition.id + ': ' + edition.location)
  return locations[edition.location]
}
