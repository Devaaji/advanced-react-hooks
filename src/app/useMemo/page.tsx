"use client"
import { useState, useMemo } from "react"

export default function ProductSearch() {
  // State for search input
  const [query, setQuery] = useState("")

  // Step 1 – Create a large dataset (10,000 products)
  const items = Array.from({ length: 10000 }, (_, i) => `Product ${i}`)

  // Step 2 – Use useMemo to cache the filtered results
  const filtered = useMemo(() => {
    console.log("Filtering items...") // log to see when filter runs
    return items.filter(item => item.toLowerCase().includes(query.toLowerCase()))
  }, [query, items])

  // Step 3 – Apply in a search feature
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Product Search Demo (useMemo)</h2>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search products..."
        style={{
          padding: "8px",
          marginBottom: "12px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          width: "250px"
        }}
      />
      <p>Showing {filtered.length} results</p>
      <ul>
        {filtered.slice(0, 20).map(r => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </div>
  )
}
