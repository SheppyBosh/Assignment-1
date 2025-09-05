import { useState } from 'react'
import reactLogo from '/omniO.png'
import viteLogo from '/omni.png'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState()
 

  async function handleSearch(e) {
    e.preventDefault()
   
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?}`
      )
      if (!res.ok) throw new Error('Network error')
      const data = await res.json()
      setPosts(data)
    } catch (err) {
      setError('Could not load posts')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Assignment 1</h1>

      <form onSubmit={handleSearch} style={{ marginBottom: 16 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search post titles"
          style={{ padding: '8px 10px', marginRight: 8 }}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error}
      

      {posts.length > 0 && (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: 8 }}>ID</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Title</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td style={{ padding: 8, width: 60 }}>{p.id}</td>
                <td style={{ padding: 8 }}>{p.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}

export default App
