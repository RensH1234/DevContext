# Architecture & Design

## Domain Model

The application is built directly from the class diagram (`class.puml`) with the following core classes:

### Core Aggregate
- **IssueLog**: Manages issue contexts and tracks current state
  - `issueId`: Current issue identifier
  - `pickedUpAt`: Timestamp when issue was selected
  - `switchContext()`: Switch to different issue
  - `contexts`: Collection of issue contexts

- **IssueContext**: Represents a single issue and all associated data
  - `id`: Unique issue identifier
  - `branchName`: Associated Git branch
  - `createdAt`: Creation timestamp
  - Relations: IssueData, IssueJiraData, IssueGitContext, Notes, Attachments, PullRequest

### Data Components
- **IssueData**: Base issue information JSON payload
- **IssueJiraData**: Jira-specific ticket information
  - `ticketId`: Jira ticket ID
  - `description`: Issue description
  - `hoursLogged`: Time tracked
  - `logWorkUrl`: Link to log work

- **IssueGitContext**: Git repository state
  - `currentBranch`: Current branch name
  - `repoPath`: Repository path
  - `updateBranch()`: Change branch
  - Relations: Commit[], Diff[]

### Additional Models
- **Commit**: Git commit history
- **Diff**: File changes
- **Note**: Obsidian note references
- **Attachment**: URLs, files, folders
- **PullRequest**: PR tracking

### Services
- **GitService**: Git operations (simple-git)
- **JiraService**: Jira API integration (axios)
- **ObsidianService**: Vault file operations

## Architecture Layers

```
┌─────────────────────────────────────────┐
│        React Components (UI)             │
│  ├─ IssueDetail                         │
│  ├─ GitStatus                           │
│  ├─ JiraIssue                           │
│  ├─ NotesPanel                          │
│  └─ AttachmentsPanel                    │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│        Service Layer                     │
│  ├─ GitService                          │
│  ├─ JiraService                         │
│  └─ ObsidianService                     │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│     Domain Models (Classes)              │
│  ├─ IssueLog                            │
│  ├─ IssueContext                        │
│  ├─ IssueJiraData                       │
│  └─ ... (other models)                  │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      External Systems                    │
│  ├─ Git Repository                      │
│  ├─ Jira Server                         │
│  └─ Obsidian Vault                      │
└─────────────────────────────────────────┘
```

## Data Flow

### Issue Tracking Flow
```
1. User opens app
2. App loads config.json
3. GitService initializes repository
4. IssueContext created from current branch
5. Services fetch data (Git, Jira, Obsidian)
6. Components render with aggregated data
7. User interactions update context
```

### Git Monitoring Flow
```
GitWatcher (watchInterval)
  ↓
  Check current branch (simple-git)
  ↓
  BranchMatcher pattern match
  ↓
  Extract ticket ID from branch name
  ↓
  Load/create IssueContext
  ↓
  Notify UI components
```

### Jira Integration Flow
```
IssueContext (branchName)
  ↓
  BranchMatcher.match() → Extract ticket ID
  ↓
  JiraService.getTicket()
  ↓
  Create IssueJiraData
  ↓
  Display in JiraIssue component
  ↓
  User logs work
  ↓
  JiraService.logWork()
```

## Component Hierarchy

```
App (Main Container)
├── Sidebar
│   ├── Navigation Buttons
│   └── Settings Display
└── MainContent
    ├── Header
    └── Content Panels (conditional)
        ├── IssueDetail
        ├── GitStatus
        ├── JiraIssue
        ├── NotesPanel
        └── AttachmentsPanel
```

## File Organization

```
src/
├── components/          # React UI components
│   ├── IssueDetail.jsx
│   ├── GitStatus.jsx
│   ├── JiraIssue.jsx
│   ├── NotesPanel.jsx
│   └── AttachmentsPanel.jsx
├── models/              # Domain models
│   └── IssueModels.js   # All classes from UML
├── services/            # Business logic & integrations
│   ├── GitService.js
│   ├── JiraService.js
│   └── ObsidianService.js
├── App.jsx              # Root component
├── main.jsx             # React entry point
└── index.css            # Global styles

Root Files:
├── electron.js          # Electron main process
├── preload.js           # Security bridge
├── vite.config.js       # Build config
├── index.html           # HTML template
├── config.json          # App configuration
└── package.json         # Dependencies
```

## Configuration System

The app uses `config.json` as a single source of truth:

```json
{
  "app": { ... },         // Window size, app name
  "git": { ... },         // Git monitoring settings
  "jira": { ... },        # Jira API settings
  "obsidian": { ... },    // Vault paths
  "repositories": { ... } // Repository paths
}
```

Features can be independently enabled/disabled:

```json
{
  "jira": { "enabled": false },
  "obsidian": { "enabled": false }
}
```

## External Dependencies

### Core
- **React**: UI framework
- **Electron**: Desktop framework
- **Vite**: Build tool

### Integrations
- **simple-git**: Git operations (v3.20+)
- **axios**: HTTP client for Jira API

### Development
- **Vite**: Fast build and HMR
- **@vitejs/plugin-react**: React plugin

## Security Considerations

1. **Electron Context Isolation**: Enabled to prevent XSS
2. **Preload Script**: Bridges renderer and main process securely
3. **No Node Integration**: Disabled in renderer process
4. **File Access**: Controlled through service layer
5. **API Credentials**: Should be managed externally (future: .env support)

## Performance Optimizations

- Lazy loading of services (only when needed)
- Git watch interval is configurable (default 5s)
- Vite build optimization for production
- CSS classes for fast styling
- Conditional rendering of disabled features

## Extensibility

### Adding New Features

1. **Create Service**
   ```javascript
   export class NewService {
     constructor(config) { ... }
     async operation() { ... }
   }
   ```

2. **Create Model**
   ```javascript
   export class NewModel {
     constructor(props) { ... }
   }
   ```

3. **Create Component**
   ```jsx
   export default function NewPanel({ config }) {
     // Use services and models
   }
   ```

4. **Add to App.jsx**
   ```jsx
   {activeTab === 'new' && <NewPanel config={config} />}
   ```

5. **Update config.json**
   ```json
   {
     "newFeature": { "enabled": true }
   }
   ```

## Testing Strategy (Future)

- **Unit Tests**: Jest for services and models
- **Component Tests**: React Testing Library
- **E2E Tests**: Playwright for Electron
- **Integration**: Mock external services

## Development Workflow

```bash
# 1. Install dependencies
npm install

# 2. Configure
# Edit config.json with your paths

# 3. Development
npm run electron-dev
# Makes changes and auto-reloads

# 4. Test features
# Use app UI to test

# 5. Build
npm run build

# 6. Production
npm start
```

## Known Limitations

- No offline support (requires network for Jira)
- Obsidian path must be valid filesystem path
- Git operations limited to simple-git capabilities
- Jira API requires valid credentials
- Single repository focus

## Future Enhancements

- [ ] Multiple repository support
- [ ] Issue templates
- [ ] Time tracking analytics
- [ ] Integration with GitHub
- [ ] Dark mode settings
- [ ] Offline caching
- [ ] Export to CSV
- [ ] Recurring tasks
