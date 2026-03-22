import { contextBridge, ipcRenderer } from 'electron'

console.log('Preload script running...')

contextBridge.exposeInMainWorld('electron', {
  ipcRenderer: ipcRenderer,
  jira: {
    getTicket: (ticketId) => ipcRenderer.invoke('jira:getTicket', ticketId),
    logWork: (ticketId, timeSpent, comment) => ipcRenderer.invoke('jira:logWork', ticketId, timeSpent, comment)
  }
})

console.log('Electron APIs exposed:', window.electron)
