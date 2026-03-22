/**
 * IssueContext Model
 */
export class IssueContext {
  constructor(id, branchName, createdAt = new Date()) {
    this.id = id
    this.branchName = branchName
    this.createdAt = createdAt
  }
}

/**
 * IssueLog Model
 */
export class IssueLog {
  constructor() {
    this.issueId = null
    this.pickedUpAt = null
  }
}

/**
 * IssueData Model
 */
export class IssueData {
  constructor(jsonPayload) {
    this.jsonPayload = jsonPayload
  }
}

/**
 * IssueJiraData Model
 */
export class IssueJiraData {
  constructor(ticketId, description) {
    this.ticketId = ticketId
    this.description = description
  }
}

/**
 * IssueGitContext Model
 */
export class IssueGitContext {
  constructor(currentBranch, repoPath) {
    this.currentBranch = currentBranch
    this.repoPath = repoPath
  }
}

/**
 * Note Model
 */
export class Note {
  constructor(path, createdAt = new Date()) {
    this.path = path
    this.createdAt = createdAt
  }
}

/**
 * Attachment Model
 */
export class Attachment {
  constructor(type, pathOrUrl) {
    this.type = type
    this.pathOrUrl = pathOrUrl
  }
}

/**
 * PullRequest Model
 */
export class PullRequest {
  constructor(url) {
    this.url = url
  }
}

/**
 * Commit Model
 */
export class Commit {
  constructor(hash, message) {
    this.hash = hash
    this.message = message
  }
}

/**
 * Diff Model
 */
export class Diff {
  constructor(filePath, diffContent) {
    this.filePath = filePath
    this.diffContent = diffContent
  }
}
