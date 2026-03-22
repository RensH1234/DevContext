export default function JiraIssue({ config }) {
  return (
    <div className="card">
      <h2>Jira Issue</h2>
      <p>Implementation goes here...</p>
    </div>
  )
}
  const [issue, setIssue] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [ticketId, setTicketId] = useState('')

  const [workLog, setWorkLog] = useState({
    hoursSpent: '',
    comment: ''
  })

  const fetchIssueById = async (id) => {
    if (!id) return

    // Debug: Check if electron APIs are available
    if (!window.electron || !window.electron.jira) {
      console.error('Electron APIs not available:', { electron: window.electron })
      setError('Electron APIs not available. Please restart the application.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Fetch issue data from Jira via IPC
      const issueData = await window.electron.jira.getTicket(id)
      if (issueData) {
        setIssue(issueData)
      } else {
        setError(`Could not fetch issue ${id} from Jira`)
      }
    } catch (err) {
      console.error('Failed to fetch issue:', err)
      setError('Failed to fetch issue data')
    } finally {
      setLoading(false)
    }
  }

  const handleFetchIssue = () => {
    if (ticketId.trim()) {
      fetchIssueById(ticketId.trim())
    }
  }

  const handleLogWork = async () => {
    if (!issue || !workLog.hoursSpent) return

    setLoading(true)
    try {
      const timeSpent = `${workLog.hoursSpent}h`
      const result = await window.electron.jira.logWork(issue.ticketId, timeSpent, workLog.comment)
      
      if (result) {
        alert(`Successfully logged ${workLog.hoursSpent} hours on ${issue.ticketId}`)
        setWorkLog({ hoursSpent: '', comment: '' })
        // Refresh issue data to show updated hours
        fetchIssueById(issue.ticketId)
      } else {
        alert('Failed to log work')
      }
    } catch (err) {
      console.error('Failed to log work:', err)
      alert('Failed to log work')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {!config.jira.enabled ? (
        <div className="card">
          <div className="empty-state">
            <p>Jira integration is disabled</p>
            <p style={{ fontSize: '12px', color: '#858585' }}>
              Enable it in config.json to use this feature
            </p>
          </div>
        </div>
      ) : !config.jira.username || !config.jira.apiToken ? (
        <div className="card">
          <div className="empty-state">
            <p>Jira integration requires authentication</p>
            <p style={{ fontSize: '12px', color: '#858585' }}>
              Please set username and apiToken in config.json
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="card">
            <h2>Fetch Jira Issue</h2>
            <div className="form-group">
              <label>Ticket ID</label>
              <input 
                type="text" 
                placeholder="e.g., PROJ-123"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                disabled={loading}
              />
            </div>
            <button onClick={handleFetchIssue} disabled={!ticketId.trim() || loading}>
              {loading ? 'Fetching...' : 'Fetch Issue'}
            </button>
          </div>

          {loading && (
            <div className="card">
              <div className="loading">Loading issue data...</div>
            </div>
          )}

          {error && (
            <div className="card">
              <div className="error-state">
                <p>Error: {error}</p>
              </div>
            </div>
          )}

          {issue && !loading && (
            <div className="card">
              <h2>Jira Issue Details</h2>
              
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#00d4ff' }}>
                  {issue.ticketId}
                </span>
              </div>

              <div className="card-label">Summary</div>
              <div className="card-value mb-2">{issue.description}</div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
                <div>
                  <div className="card-label">Hours Logged</div>
                  <div style={{ fontSize: '18px', color: '#00d4ff', fontWeight: 'bold' }}>
                    {issue.hoursLogged.toFixed(1)}h
                  </div>
                </div>
                <div>
                  <div className="card-label">Actions</div>
                  <div className="card-value">
                    <a href={`${config.jira.baseUrl}/browse/${issue.ticketId}`} target="_blank" rel="noopener noreferrer">
                      Open in Jira
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {issue && !loading && (
            <div className="card">
              <h2>Log Work</h2>
              
              <div className="form-group">
                <label>Hours to Log</label>
                <input 
                  type="number" 
                  placeholder="e.g., 2.5"
                  value={workLog.hoursSpent}
                  onChange={(e) => setWorkLog({ ...workLog, hoursSpent: e.target.value })}
                  step="0.5"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label>Comment (Optional)</label>
                <textarea 
                  placeholder="What did you work on?"
                  value={workLog.comment}
                  onChange={(e) => setWorkLog({ ...workLog, comment: e.target.value })}
                  disabled={loading}
                />
              </div>

              <button onClick={handleLogWork} disabled={loading || !workLog.hoursSpent}>
                {loading ? 'Logging...' : 'Log Work'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
