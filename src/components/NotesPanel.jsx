export default function NotesPanel({ config }) {
  return (
    <div className="card">
      <h2>Notes Panel</h2>
      <p>Implementation goes here...</p>
    </div>
  )
}
    { path: 'Issues/ABC-123.md', createdAt: new Date(Date.now() - 86400000), content: 'Initial feature design notes' },
    { path: 'Issues/meeting-notes.md', createdAt: new Date(Date.now() - 172800000), content: 'Discussed implementation approach' }
  ])

  const [newNote, setNewNote] = useState('')
  const [selectedNote, setSelectedNote] = useState(null)

  const handleCreateNote = () => {
    if (newNote.trim()) {
      const note = {
        path: `Issues/${newNote}.md`,
        createdAt: new Date(),
        content: ''
      }
      setNotes([note, ...notes])
      setNewNote('')
    }
  }

  return (
    <div>
      {!config.obsidian.enabled ? (
        <div className="card">
          <div className="empty-state">
            <p>Obsidian integration is disabled</p>
            <p style={{ fontSize: '12px', color: '#858585' }}>
              Enable it in config.json and set vaultPath to use this feature
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="card">
            <h2>Create New Note</h2>
            
            <div className="form-group">
              <label>Note Title</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="e.g., Implementation Notes"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleCreateNote()}
                />
                <button onClick={handleCreateNote} style={{ whiteSpace: 'nowrap' }}>
                  Create
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <h2>Recent Notes</h2>
            {notes.length > 0 ? (
              <div className="list">
                {notes.map((note, index) => (
                  <div 
                    key={index} 
                    className={`list-item ${selectedNote?.path === note.path ? 'active' : ''}`}
                    onClick={() => setSelectedNote(note)}
                  >
                    <div style={{ fontWeight: '500', marginBottom: '4px' }}>
                      {note.path.split('/').pop()}
                    </div>
                    <div style={{ fontSize: '11px', color: '#858585' }}>
                      {new Date(note.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state"><p>No notes found</p></div>
            )}
          </div>

          {selectedNote && (
            <div className="card">
              <h2>Note: {selectedNote.path}</h2>
              
              <div className="card-label">Path</div>
              <div className="card-value mb-2">{selectedNote.path}</div>

              <div className="card-label">Created</div>
              <div className="card-value mb-2">
                {new Date(selectedNote.createdAt).toLocaleString()}
              </div>

              <div className="card-label">Content</div>
              <textarea 
                style={{ marginTop: '8px', minHeight: '150px' }}
                value={selectedNote.content}
                onChange={(e) => setSelectedNote({ ...selectedNote, content: e.target.value })}
              />

              <div style={{ marginTop: '16px' }}>
                <button style={{ marginRight: '8px' }}>
                  Save
                </button>
                <button className="secondary" style={{ marginRight: '8px' }}>
                  Open in Obsidian
                </button>
                <button className="danger">
                  Delete
                </button>
              </div>
            </div>
          )}

          <div className="card">
            <h2>Vault Information</h2>
            <div className="card-label">Vault Path</div>
            <div className="card-value">
              {config.obsidian.vaultPath || 'Not configured'}
            </div>
            <div className="card-label">Default Note Path</div>
            <div className="card-value">
              {config.obsidian.defaultNotePath}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
