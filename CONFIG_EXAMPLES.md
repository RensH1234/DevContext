# Configuration Examples

## Git Configuration

To enable Git monitoring, configure your repository path:

```json
{
  "git": {
    "enabled": true,
    "watchInterval": 5000,
    "branchPatternRegex": "^(feature|bugfix|hotfix)/.*"
  },
  "repositories": {
    "defaultRepoPath": "/path/to/your/repo"
  }
}
```

On Windows:
```json
{
  "repositories": {
    "defaultRepoPath": "C:\\Users\\YourName\\Projects\\repo-name"
  }
}
```

## Jira Configuration

To enable Jira integration:

```json
{
  "jira": {
    "enabled": true,
    "baseUrl": "https://your-domain.atlassian.net",
    "username": "your-email@domain.com",
    "apiToken": "your-jira-api-token",
    "apiTimeout": 10000
  }
}
```

### Authentication Setup

1. **For Google Login Users**: Use your email address as the username
   ```json
   {
     "username": "your-email@gmail.com",
     "apiToken": "your-jira-api-token"
   }
   ```

2. **Generate API Token**:
   - Go to https://id.atlassian.com/manage-profile/security/api-tokens
   - Click "Create API token"
   - Give it a name (e.g., "Issue Tracking App")
   - Copy the token and paste it as `apiToken` in config.json

3. **Base URL**: Use your Jira Cloud URL (usually `https://your-domain.atlassian.net`)

## Obsidian Configuration

To enable Obsidian vault integration:

```json
{
  "obsidian": {
    "enabled": true,
    "vaultPath": "/path/to/your/obsidian/vault",
    "defaultNotePath": "Issues"
  }
}
```

The `defaultNotePath` should be a folder that exists in your vault where issue notes will be created.

On Windows:
```json
{
  "obsidian": {
    "enabled": true,
    "vaultPath": "C:\\Users\\YourName\\Documents\\Obsidian\\MyVault",
    "defaultNotePath": "Issues"
  }
}
```

## Complete Configuration Example

```json
{
  "app": {
    "name": "Issue Tracking System",
    "version": "1.0.0",
    "window": {
      "width": 1400,
      "height": 900,
      "minWidth": 800,
      "minHeight": 600
    }
  },
  "git": {
    "enabled": true,
    "watchInterval": 5000,
    "branchPatternRegex": "^(feature|bugfix|hotfix)/.*"
  },
  "jira": {
    "enabled": true,
    "baseUrl": "https://jira.mycompany.com",
    "apiTimeout": 10000
  },
  "obsidian": {
    "enabled": true,
    "vaultPath": "/path/to/obsidian/vault",
    "defaultNotePath": "Issues"
  },
  "repositories": {
    "defaultRepoPath": "/path/to/your/repo"
  }
}
```

## Disabling Features

To disable a feature, set `enabled` to `false`:

```json
{
  "jira": {
    "enabled": false
  },
  "obsidian": {
    "enabled": false
  }
}
```

The UI will show placeholder screens for disabled features.

## Branch Pattern Regex

The `branchPatternRegex` is used to match git branches to Jira tickets. Default pattern:

```
^(feature|bugfix|hotfix)/.*
```

This matches branches like:
- `feature/ABC-123-description`
- `bugfix/XYZ-456-fix`
- `hotfix/DEF-789-urgent`

To use different branch patterns:

```json
{
  "git": {
    "branchPatternRegex": "^(?:feature|bug|chore)/.*"
  }
}
```

## Security Notes

- Never commit credentials to version control
- Use environment variables or external config files for sensitive data
- Jira API tokens should be stored securely
- Consider using a `.env` file (excluded via .gitignore)
