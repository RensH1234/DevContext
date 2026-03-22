import { useState, useEffect } from 'react'
import './index.css'

export default function App() {
  const [config, setConfig] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const response = await fetch('/config.json')
        const data = await response.json()
        setConfig(data)
      } catch (error) {
        console.error('Failed to load config:', error)
      } finally {
        setLoading(false)
      }
    }

    loadConfig()
  }, [])

  if (loading) {
    return <div className="loading">Loading application...</div>
  }

  if (!config) {
    return <div className="empty-state"><p>Failed to load configuration</p></div>
  }

  return (
    <div className="container">
      <main className="main-content">
        <div className="header">
          <h1>{config.app.name}</h1>
          <span className="text-small text-muted">v{config.app.version}</span>
        </div>

        <div className="card">
          <h2>Configuration</h2>
          <pre>{JSON.stringify(config, null, 2)}</pre>
        </div>
      </main>
    </div>
  )
}
