import { create } from 'zustand'
import { load, save } from '../lib/storage'
import { items } from '../lib/data'

export const defaults = {
  theme: 'dark', accent: '#3ddc84', density: 'comfortable', radius: 'standard', size: 'default', motion: 'system',
  haptics: true, toastPos: 'bottom', leds: true, vents: true, mono: true, showUrls: true, showCat: true,
  confirmDelete: true, view: 'list', sort: 'az', landing: '/'
}
const KEYS = { favorites: [], collections: [], status: {}, notes: {}, tags: {}, recents: [], views: {}, stacks: [], flags: [], searches: [], compare: [], pinned: [], onboarded: false }
const read = () => Object.fromEntries(Object.entries(KEYS).map(([k, d]) => [k, load(k, d)]))
const uid = () => Math.random().toString(36).slice(2, 9)

export const applySettings = (s) => {
  const d = document.documentElement
  const theme = s.theme === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : s.theme
  d.dataset.theme = theme; d.dataset.radius = s.radius; d.dataset.density = s.density; d.dataset.size = s.size; d.dataset.motion = s.motion
  d.dataset.leds = s.leds ? 'on' : 'off'; d.dataset.vents = s.vents ? 'on' : 'off'; d.dataset.mono = s.mono ? 'on' : 'off'
  d.style.setProperty('--accent', s.accent)
}

export const useStore = create((set, get) => ({
  settings: { ...defaults, ...load('settings', {}) },
  ...read(),
  toasts: [],
  ui: { palette: false, changelog: false },

  patch: (o) => { for (const k in o) save(k, o[k]); set(o) },
  setUi: (k, v) => set((s) => ({ ui: { ...s.ui, [k]: v } })),
  toast: (msg, action) => set((s) => ({ toasts: [...s.toasts.slice(-3), { id: uid(), msg, action }] })),
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  haptic: () => { if (get().settings.haptics) { try { navigator.vibrate && navigator.vibrate(12) } catch { /* unsupported */ } } },
  setSetting: (k, v) => { const settings = { ...get().settings, [k]: v }; save('settings', settings); applySettings(settings); set({ settings }) },

  toggleFavorite: (id) => {
    const f = get().favorites; const on = !f.includes(id)
    get().patch({ favorites: on ? [...f, id] : f.filter((x) => x !== id) })
    get().haptic(); get().toast(on ? 'Saved' : 'Removed from saved')
  },
  setStatus: (id, v) => { const s = { ...get().status }; if (v) s[id] = v; else delete s[id]; get().patch({ status: s }) },
  setNote: (id, v) => { const n = { ...get().notes }; if (v) n[id] = v; else delete n[id]; get().patch({ notes: n }) },
  addTag: (id, t) => { t = t.trim().toLowerCase().slice(0, 24); if (!t) return; const tags = { ...get().tags }; tags[id] = [...new Set([...(tags[id] || []), t])]; get().patch({ tags }) },
  removeTag: (id, t) => { const tags = { ...get().tags }; tags[id] = (tags[id] || []).filter((x) => x !== t); if (!tags[id].length) delete tags[id]; get().patch({ tags }) },
  view: (id) => { const { recents, views } = get(); get().patch({ recents: [id, ...recents.filter((x) => x !== id)].slice(0, 30), views: { ...views, [id]: (views[id] || 0) + 1 } }) },
  addSearch: (q) => { q = q.trim(); if (q.length < 2) return; get().patch({ searches: [q, ...get().searches.filter((x) => x !== q)].slice(0, 8) }) },
  clearSearches: () => get().patch({ searches: [] }),
  toggleList: (key, v) => { const l = get()[key]; get().patch({ [key]: l.includes(v) ? l.filter((x) => x !== v) : [...l, v] }) },
  toggleCompare: (id) => {
    const c = get().compare
    if (c.includes(id)) return get().patch({ compare: c.filter((x) => x !== id) })
    if (c.length >= 3) return get().toast('Compare holds 3 services')
    get().patch({ compare: [...c, id] })
  },

  addStack: (name) => { const id = uid(); get().patch({ stacks: [...get().stacks, { id, name, ids: [], notes: '', date: '' }] }); return id },
  updateStack: (id, p) => get().patch({ stacks: get().stacks.map((s) => (s.id === id ? { ...s, ...p } : s)) }),
  deleteStack: (id) => { const prev = get().stacks; get().patch({ stacks: prev.filter((s) => s.id !== id) }); get().toast('Stack deleted', { label: 'Undo', fn: () => get().patch({ stacks: prev }) }) },
  toggleInStack: (sid, id) => { const s = get().stacks.find((x) => x.id === sid); if (s) get().updateStack(sid, { ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id] }) },
  importStacks: (list) => {
    const valid = new Set(items.map((i) => i.id))
    const out = (Array.isArray(list) ? list : [list]).filter((x) => x && typeof x === 'object' && typeof x.name === 'string').map((x) => ({
      id: uid(), name: x.name.slice(0, 60), ids: (Array.isArray(x.ids) ? x.ids : []).filter((i) => valid.has(i)),
      notes: typeof x.notes === 'string' ? x.notes : '', date: typeof x.date === 'string' ? x.date : ''
    }))
    if (out.length) get().patch({ stacks: [...get().stacks, ...out] })
    return out.length
  },

  addCollection: (name) => { const id = uid(); get().patch({ collections: [...get().collections, { id, name, ids: [] }] }); return id },
  renameCollection: (id, name) => get().patch({ collections: get().collections.map((c) => (c.id === id ? { ...c, name } : c)) }),
  deleteCollection: (id) => { const prev = get().collections; get().patch({ collections: prev.filter((c) => c.id !== id) }); get().toast('Collection deleted', { label: 'Undo', fn: () => get().patch({ collections: prev }) }) },
  toggleInCollection: (cid, id) => get().patch({ collections: get().collections.map((c) => (c.id === cid ? { ...c, ids: c.ids.includes(id) ? c.ids.filter((x) => x !== id) : [...c.ids, id] } : c)) }),

  backup: () => ({ app: 'next', version: 1, settings: get().settings, data: Object.fromEntries(Object.keys(KEYS).map((k) => [k, get()[k]])) }),
  restore: (obj) => {
    if (!obj || obj.app !== 'next' || !obj.data || typeof obj.data !== 'object') return false
    const o = {}
    for (const k in KEYS) if (k in obj.data && typeof obj.data[k] === typeof KEYS[k] && Array.isArray(obj.data[k]) === Array.isArray(KEYS[k])) o[k] = obj.data[k]
    get().patch(o)
    if (obj.settings && typeof obj.settings === 'object') { const settings = { ...defaults, ...obj.settings }; save('settings', settings); applySettings(settings); set({ settings }) }
    return true
  },
  resetAll: () => {
    const snap = get().backup()
    get().patch({ ...KEYS }); save('settings', defaults); applySettings(defaults); set({ settings: { ...defaults } })
    get().toast('All data reset', { label: 'Undo', fn: () => get().restore(snap) })
  },
  reload: () => { const settings = { ...defaults, ...load('settings', {}) }; set({ ...read(), settings }); applySettings(settings) }
}))
