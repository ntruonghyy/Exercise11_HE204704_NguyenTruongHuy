import { useState } from 'react'

const DEFAULT_ITEMS = ['React', 'NodeJs', 'MongoDB', 'Express', 'Angular', 'VueJs']

export default function SearchFilter() {
  const [query, setQuery] = useState('')

  const filtered = DEFAULT_ITEMS.filter((it) =>
    it.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className="search-filter">
      <h2>Search</h2>
      <div className="search-row">
        <label>Search:</label>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type to filter..."
        />
      </div>
      <ul className="search-list">
        {filtered.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  )
}
