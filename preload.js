import { contextBridge, ipcRenderer } from 'electron'

console.log('🔧 Preload script starting...')
console.log('Current location:', window.location.href)

try {
  contextBridge.exposeInMainWorld('electron', {
    ipcRenderer: ipcRenderer,
    jira: {
      getTicket: (ticketId) => {
        console.log('Calling jira:getTicket with:', ticketId)
        return ipcRenderer.invoke('jira:getTicket', ticketId)
      },
      logWork: (ticketId, timeSpent, comment) => {
        console.log('Calling jira:logWork with:', ticketId, timeSpent, comment)
        return ipcRenderer.invoke('jira:logWork', ticketId, timeSpent, comment)
      }
    }
  })

  console.log('✅ Electron APIs exposed successfully')
  console.log('Available APIs:', Object.keys(window.electron || {}))
} catch (error) {
  console.error('❌ Failed to expose Electron APIs:', error)
}
