export default function AttachmentsPanel({ config }) {
  return (
    <div className="card">
      <h2>Attachments Panel</h2>
      <p>Implementation goes here...</p>
    </div>
  )
}
    { type: 'url', pathOrUrl: 'https://github.com/owner/repo/pull/123', createdAt: new Date(Date.now() - 86400000) },
    { type: 'file', pathOrUrl: '/path/to/design-mockups.pdf', createdAt: new Date(Date.now() - 172800000) },
    { type: 'folder', pathOrUrl: '/path/to/project/docs', createdAt: new Date(Date.now() - 259200000) }
  ])

  const [newAttachment, setNewAttachment] = useState({
    type: 'url',
    pathOrUrl: ''
  })

  const handleAddAttachment = () => {
    if (newAttachment.pathOrUrl.trim()) {
      setAttachments([
        { ...newAttachment, createdAt: new Date(), pathOrUrl: newAttachment.pathOrUrl },
        ...attachments
      ])
      setNewAttachment({ type: 'url', pathOrUrl: '' })
    }
  }

  const handleOpenAttachment = (attachment) => {
    if (attachment.type === 'url') {
      window.open(attachment.pathOrUrl, '_blank')
    } else {
      alert(`Would open: ${attachment.pathOrUrl}`)
    }
  }

  const getTypeIcon = (type) => {
    const icons = {
      'url': '🔗',
      'file': '📄',
      'folder': '📁'
    }
    return icons[type] || '📎'
  }

  return (
    <div>
      <div className="card">
        <h2>Add New Attachment</h2>
        
        <div className="form-group">
          <label>Type</label>
          <select 
            value={newAttachment.type}
            onChange={(e) => setNewAttachment({ ...newAttachment, type: e.target.value })}
          >
            <option value="url">URL / Link</option>
            <option value="file">File</option>
            <option value="folder">Folder</option>
          </select>
        </div>

        <div className="form-group">
          <label>
            {newAttachment.type === 'url' ? 'URL' : 'Path'}
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="text" 
              placeholder={
                newAttachment.type === 'url' 
                  ? 'https://example.com' 
                  : '/path/to/file'
              }
              value={newAttachment.pathOrUrl}
              onChange={(e) => setNewAttachment({ ...newAttachment, pathOrUrl: e.target.value })}
              onKeyPress={(e) => e.key === 'Enter' && handleAddAttachment()}
            />
            <button onClick={handleAddAttachment} style={{ whiteSpace: 'nowrap' }}>
              Add
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Attachments</h2>
        {attachments.length > 0 ? (
          <div className="list">
            {attachments.map((attachment, index) => (
              <div key={index} className="list-item" style={{ cursor: 'default' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: '4px' }}>
                      <span style={{ marginRight: '8px' }}>
                        {getTypeIcon(attachment.type)}
                      </span>
                      <span style={{ fontWeight: '500' }}>
                        {attachment.pathOrUrl.split('/').pop() || 'Link'}
                      </span>
                    </div>
                    <div style={{ fontSize: '11px', color: '#858585' }}>
                      <span style={{ textTransform: 'capitalize', marginRight: '8px' }}>
                        {attachment.type}
                      </span>
                      • {new Date(attachment.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <button 
                    className="secondary"
                    onClick={() => handleOpenAttachment(attachment)}
                    style={{ marginLeft: '8px', whiteSpace: 'nowrap' }}
                  >
                    Open
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state"><p>No attachments</p></div>
        )}
      </div>

      <div className="card">
        <h2>Statistics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div>
            <div className="text-small text-muted">Total Attachments</div>
            <div style={{ fontSize: '20px', color: '#00d4ff', fontWeight: 'bold', marginTop: '8px' }}>
              {attachments.length}
            </div>
          </div>
          <div>
            <div className="text-small text-muted">URLs</div>
            <div style={{ fontSize: '20px', color: '#00d4ff', fontWeight: 'bold', marginTop: '8px' }}>
              {attachments.filter(a => a.type === 'url').length}
            </div>
          </div>
          <div>
            <div className="text-small text-muted">Files & Folders</div>
            <div style={{ fontSize: '20px', color: '#00d4ff', fontWeight: 'bold', marginTop: '8px' }}>
              {attachments.filter(a => a.type !== 'url').length}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Tips</h2>
        <ul style={{ fontSize: '13px', lineHeight: '1.6', paddingLeft: '20px', color: '#cccccc' }}>
          <li>URLs are opened in your default browser</li>
          <li>Files and folders are opened with their default applications</li>
          <li>Attachments are automatically timestamped</li>
          <li>Press Enter to quickly add attachments</li>
        </ul>
      </div>
    </div>
  )
}
