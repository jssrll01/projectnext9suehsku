import raw from '../data/next.json'
export const meta = { project: raw.project, description: raw.description, total: raw.items.length }
export const items = raw.items
export const categories = raw.categories
export const byId = new Map(items.map((i) => [i.id, i]))
export const counts = items.reduce((a, i) => ((a[i.category] = (a[i.category] || 0) + 1), a), {})
export const catSlug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const catBySlug = (s) => categories.find((c) => catSlug(c) === s)
const index = items.map((i) => ({ i, k: (i.name + ' ' + i.slug + ' ' + i.category + ' ' + i.url).toLowerCase() }))
export const search = (q) => { const s = q.trim().toLowerCase(); return s ? index.filter((x) => x.k.includes(s)).map((x) => x.i) : items }
export const bySlug = (slug) => items.find((i) => i.slug === slug)
export const related = (item, n = 4) => items.filter((i) => i.category === item.category && i.id !== item.id).slice(0, n)
