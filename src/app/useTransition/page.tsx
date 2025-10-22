"use client"
import { useState, useTransition } from "react"

export default function ProductSearch() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<string[]>([])
  
  // Step 1 – Create some heavy work
  const items = Array.from({ length: 15000 }, (_, i) => `Product ${i}`)

  // Step 2 – Use useTransition
  const [isPending, startTransition] = useTransition()

  // Step 3 – Apply it in search
  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const q = e.target.value
    setQuery(q)
    startTransition(() => {
      const filtered = items.filter(item => item.includes(q))
      setResults(filtered)
    })
  }

  return (
    <div>
      <input
        value={query}
        onChange={handleSearch}
        placeholder="Search products..."
      />
      {isPending && <p>Filtering...</p>}
      <ul>
        {results.map(r => <li key={r}>{r}</li>)}
      </ul>
    </div>
  )
}