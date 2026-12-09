import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/600.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/animations.css'
import './styles/components.css'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import { startLockdown } from './lib/lockdown'
import { applySettings, useStore } from './store/useStore'
startLockdown()
applySettings(useStore.getState().settings)
const update = registerSW({
  onNeedRefresh() { useStore.getState().toast('New version ready', { label: 'Reload', fn: () => update(true) }) },
  onOfflineReady() { useStore.getState().toast('Ready to work offline') }
})
createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
