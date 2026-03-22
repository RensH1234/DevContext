# Issue Tracking System - Desktop App

A desktop application for tracking issues with integrated Git, Jira, and Obsidian support. Built with React, Electron, and Vite.

## Features

✨ **Issue Management**
- Track current issue context and branch information
- Quick actions for switching issues and creating PRs

🔧 **Git Integration**
- Monitor repository status in real-time
- View branch information and recent commits
- Track staged, unstaged, and untracked changes
- Track remote status (ahead/behind commits)

🎫 **Jira Integration**
- View and manage Jira tickets
- Log work hours directly from the app
- Track progress and time estimates
- Priority and status tracking

📝 **Obsidian Integration**
- Create and manage notes linked to issues
- Organize notes in your Obsidian vault
- Quick access to issue-related documentation

📎 **Attachments**
- Manage URLs, files, and folders
- Quick access to resources (PRs, designs, docs)
- Type-based organization

## Project Structure

```
.
├── src/
│   ├── components/          # React components
│   │   ├── IssueDetail.jsx
│   │   ├── GitStatus.jsx
│   │   ├── JiraIssue.jsx
│   │   ├── NotesPanel.jsx
│   │   └── AttachmentsPanel.jsx
│   ├── models/              # Domain models
│   │   └── IssueModels.js   # Class definitions from UML
│   ├── services/            # Service layer
│   │   ├── GitService.js
│   │   ├── JiraService.js
│   │   └── ObsidianService.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── electron.js              # Electron main process
├── preload.js               # Electron security bridge
├── vite.config.js           # Vite configuration
├── config.json              # App configuration
├── package.json
└── index.html               # HTML template
```

## Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure the app**
   Edit `config.json` to set up:
   - Git repository path
   - Jira credentials and base URL
   - Obsidian vault path

3. **Update config.json**
   ```json
   {
     "repositories": {
       "defaultRepoPath": "/path/to/your/repo"
     },
     "jira": {
       "baseUrl": "https://your-jira-instance.com"
     },
     "obsidian": {
       "vaultPath": "/path/to/obsidian/vault"
     }
   }
   ```

## Running the App

### Development Mode
```bash
npm run electron-dev
```
This starts both the Vite dev server and Electron in watch mode.

### Build & Production
```bash
npm run build
npm start
```

### Development Build
```bash
npm run dev
```
Runs the Vite dev server on `http://localhost:5173`.

### Electron Only
```bash
npm run electron
```
Runs Electron with existing build.

## Domain Models

The app implements these core classes from the UML diagram:

- **IssueLog** - Manages issue contexts and current state
- **IssueContext** - Represents a single issue with all related data
- **IssueData** - Base issue information
- **IssueJiraData** - Jira-specific ticket data
- **IssueGitContext** - Git repository context
- **ObsidianService** - Note management
- **Note** - Individual notes
- **Attachment** - File and URL references
- **PullRequest** - PR tracking
- **Commit** - Git commit history
- **GitWatcher** - Repository monitoring
- **BranchMatcher** - Pattern matching for branches

## Usage

### Overview Tab
- View current issue details
- See issue status and branch information
- Access quick actions

### Git Status Tab
- Monitor repository status
- View recent commits
- Track working directory changes
- Pull/push operations

### Jira Issue Tab
- View linked Jira ticket details
- Log work hours
- Track progress and estimates
- Direct links to Jira

### Notes Tab
- Create issue-related notes (requires Obsidian integration)
- Organize in your vault
- Quick editing and deletion

### Attachments Tab
- Add URLs, files, and folders
- Quick access to resources
- View statistics

## Configuration

Edit `config.json` to customize:

```json
{
  "app": {
    "name": "Issue Tracking System",
    "window": {
      "width": 1400,
      "height": 900
    }
  },
  "git": {
    "enabled": true,
    "watchInterval": 5000,
    "branchPatternRegex": "^(feature|bugfix|hotfix)/.*"
  },
  "jira": {
    "enabled": true,
    "baseUrl": "https://your-domain.atlassian.net",
    "username": "your-email@domain.com",
    "apiToken": "your-jira-api-token",
    "apiTimeout": 10000
  },
  "obsidian": {
    "enabled": true,
    "vaultPath": "",
    "defaultNotePath": "Issues"
  },
  "repositories": {
    "defaultRepoPath": ""
  }
}
```

### Jira Authentication Setup

For Jira Cloud with Google login:

1. **Username**: Use your email address (the one you use to sign in with Google)
2. **API Token**: Generate from https://id.atlassian.com/manage-profile/security/api-tokens
   - Click "Create API token"
   - Name it (e.g., "Issue Tracking App")
   - Copy the token to `apiToken` field

**Example for Google login:**
```json
{
  "jira": {
    "username": "your.name@gmail.com",
    "apiToken": "ATATT3xFfGF0..."
  }
}
```

## Dependencies

- **React** - UI framework
- **Vite** - Build tool
- **Electron** - Desktop framework
- **simple-git** - Git operations
- **axios** - HTTP client

## Development

### Adding a New Component
1. Create a new `.jsx` file in `src/components/`
2. Import and use in `App.jsx`
3. Add sidebar navigation if needed

### Adding a New Service
1. Create a new service file in `src/services/`
2. Extend the service class with needed methods
3. Import and use in components

### Styling
- Edit `src/index.css` for global styles
- Use CSS classes defined in the stylesheet
- Follow the dark theme color scheme

## VS Code Extensions Recommended

- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- Thunder Client (or Postman) for API testing

## Troubleshooting

### Git operations fail
- Ensure git is installed: `git --version`
- Check repository path in config.json
- Verify repository exists and is accessible

### Jira integration not working
- Verify Jira URL in config.json
- Check authentication credentials
- Ensure API access is enabled

### Obsidian notes not loading
- Set correct vault path in config.json
- Ensure vault path exists and is readable
- Check default note path exists

### Electron won't start
- Delete `dist/` folder and rebuild: `npm run build`
- Check Node.js version: `node --version`
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

## License

MIT

## Support

For issues and feature requests, please create an issue in the repository.
