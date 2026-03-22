import { IssueJiraData } from '../models/IssueModels.js'

/**
 * JiraService - Handles Jira operations
 */
export class JiraService {
  constructor(baseUrl, auth = {}) {
    this.baseUrl = baseUrl
    this.auth = auth
  }

  async getTicket(ticketId) {
    return new IssueJiraData(ticketId, '')
  }

  async searchTickets(jql) {
    return []
  }

  async logWork(ticketId, timeSpent, comment = '') {
    return null
  }
}
