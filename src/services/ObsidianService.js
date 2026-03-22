import { Note } from '../models/IssueModels.js'

/**
 * ObsidianService - Handles Obsidian vault operations
 */
export class ObsidianService {
  constructor(vaultPath) {
    this.vaultPath = vaultPath
  }

  async openNote(notePath) {
    return null
  }

  async createNote(title, content = '') {
    return new Note(`${title}.md`)
  }

  async updateNote(notePath, content) {
    return true
  }

  async listNotes(dir = '') {
    return []
  }

  async deleteNote(notePath) {
    return true
  }
}
