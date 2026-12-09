let ev = null
let installed = matchMedia('(display-mode: standalone)').matches
const subs = new Set()
const emit = () => subs.forEach((f) => f())
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ev = e; emit() })
addEventListener('appinstalled', () => { ev = null; installed = true; emit() })
export const canInstall = () => !!ev && !installed
export const promptInstall = async () => { if (!ev) return; ev.prompt(); try { await ev.userChoice } catch { /* dismissed */ } ev = null; emit() }
export const subscribe = (f) => { subs.add(f); return () => subs.delete(f) }
