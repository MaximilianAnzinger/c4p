import { useEffect, useRef, useState } from 'react'
import { mapLayout, type Host } from './mapLayout'
import './map.css'

export type SelectPlace = (
  key: 'continent' | 'region' | 'country' | 'city',
  value: string,
) => void

export function Atlas({
  hosts,
  onSelect,
  selected,
}: {
  hosts: Host[]
  onSelect?: SelectPlace
  selected?: readonly string[]
}) {
  const frame = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [countries, setCountries] = useState<Record<string, string>>()
  const [expanded, setExpanded] = useState('')
  useEffect(() => setExpanded(''), [selected])
  useEffect(() => {
    import('./assets/countries.json').then(
      (m) => setCountries(m.default),
      () => setCountries({}),
    )
    const observer = new ResizeObserver(([entry]) => setSize(entry.contentRect))
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [])
  const { markers, transform } = mapLayout(hosts, size.width, size.height)
  const active = new Set(hosts.map((p) => p.country))
  const groups = markers.map(({ x, y, hosts }) => ({
    x,
    y,
    hosts,
    cities: [...new Set(hosts.map((p) => p.city))],
    count: new Set(hosts.map((p) => p.id)).size,
  }))
  const open = groups.find((g) => g.cities.join(', ') === expanded)
  return (
    <>
      <div className="atlas" ref={frame}>
        {countries && !Object.keys(countries).length ? (
          <span>Map unavailable. See the locations below.</span>
        ) : (
          countries &&
          size.width > 0 && (
            <>
              <svg width="100%" height="100%" aria-hidden="true">
                <g transform={transform}>
                  {Object.entries(countries).map(([name, path]) => (
                    <path
                      key={name}
                      d={path}
                      className={active.has(name) ? 'host-country' : undefined}
                      onClick={
                        onSelect && active.has(name)
                          ? () => onSelect('country', name)
                          : undefined
                      }
                    >
                      <title>{name}</title>
                    </path>
                  ))}
                </g>
              </svg>
              {groups.map(({ x, y, cities, count }) => {
                const label = cities.join(', ')
                const style = { left: x, top: y }
                if (!onSelect)
                  return (
                    <span key={label} className="host-pin" style={style}>
                      {groups.length === 1 && (
                        <span className="pin-label">{label}</span>
                      )}
                    </span>
                  )
                const cluster = cities.length > 1
                return (
                  <button
                    key={label}
                    className="city-pin"
                    style={style}
                    aria-label={`${label}, ${count} conference edition${count === 1 ? '' : 's'}`}
                    aria-expanded={cluster ? expanded === label : undefined}
                    title={label}
                    onClick={() =>
                      cluster
                        ? setExpanded(expanded === label ? '' : label)
                        : onSelect('city', label)
                    }
                  >
                    {count}
                    {groups.length === 1 && (
                      <span className="pin-label">{label}</span>
                    )}
                  </button>
                )
              })}
            </>
          )
        )}
      </div>
      {open && onSelect && (
        <div className="map-choices" key={expanded}>
          {open.cities.map((city, i) => (
            <button
              key={city}
              autoFocus={i === 0}
              className="button secondary"
              onClick={() => onSelect('city', city)}
            >
              {city}
            </button>
          ))}
          {(['country', 'region', 'continent'] as const).map((key) => {
            const value = open.hosts[0][key]
            if (
              !value ||
              selected?.includes(key) ||
              !open.hosts.every((p) => p[key] === value)
            )
              return null
            return (
              <button
                key={key}
                className="text-button"
                onClick={() => onSelect(key, value)}
              >
                All of {value}
              </button>
            )
          })}
        </div>
      )}
    </>
  )
}
