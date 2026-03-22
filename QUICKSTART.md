# Quick Start Guide

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

## Development

2. **Start development mode**
   ```bash
   npm run electron-dev
   ```
   This will start both the React dev server and Electron in watch mode.

## Build for Production

3. **Build the app**
   ```bash
   npm run build
   ```

4. **Run production build**
   ```bash
   npm start
   ```

## Configuration

Before running, update `config.json`:

```json
{
  "repositories": {
    "defaultRepoPath": "C:\\path\\to\\your\\repo"
  },
  "jira": {
    "baseUrl": "https://jira.company.com",
    "apiTimeout": 10000
  },
  "obsidian": {
    "vaultPath": "C:\\path\\to\\obsidian\\vault"
  }
}
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server only |
| `npm run build` | Build for production |
| `npm run electron` | Run Electron with built files |
| `npm run start` | Build and run production |
| `npm run electron-dev` | Start dev with Electron (recommended) |
| `npm run preview` | Preview production build |

## Features Overview

### 📱 Main Views
- **Overview**: Current issue status and quick actions
- **Git Status**: Repository monitoring and commits
- **Jira Issue**: Ticket details and time logging
- **Notes**: Obsidian vault integration
- **Attachments**: Resource management

### 🎯 Key Features
- Real-time Git monitoring
- Jira integration with time logging
- Obsidian note management
- Multi-type attachment tracking
- Dark theme optimized UI

## Keyboard Shortcuts

- `Ctrl/Cmd + Q` - Quit application
- `Ctrl/Cmd + R` - Reload
- `Ctrl/Cmd + Shift + I` - Toggle DevTools
- `Enter` - Add attachments/notes in forms

## Project Architecture

```
Models (IssueModels.js)
    ↓
Services (Git/Jira/Obsidian)
    ↓
React Components
    ↓
Electron Desktop
```

## Troubleshooting

**App won't start?**
- Check Node.js version: `node --version` (need 18+)
- Delete dist/ and rebuild: `npm run build`
- Reinstall: `rm -rf node_modules && npm install`

**Git not working?**
- Verify git is installed: `git --version`
- Check repo path in config.json

**Jira not connecting?**
- Verify API credentials
- Check network connectivity
- Verify API URL is correct

## Next Steps

1. Configure `config.json` with your paths
2. Run `npm install`
3. Run `npm run electron-dev`
4. Start tracking your issues!

For more details, see [README.md](README.md)
