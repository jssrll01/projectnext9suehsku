export const monogram = (n) => {
  const w = n.replace(/[^A-Za-z0-9 ./]/g, ' ').split(/[ ./]+/).filter(Boolean)
  return ((w[0] || '?')[0] + (w[1] ? w[1][0] : (w[0] || '')[1] || '')).toUpperCase()
}
export const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }
export const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
export const download = (name, text, type = 'application/json') => {
  const u = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(u), 1000)
}
export const readFile = (f) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsText(f) })
export const copy = async (t) => {
  try { await navigator.clipboard.writeText(t); return true } catch {
    try { const e = document.createElement('textarea'); e.value = t; document.body.appendChild(e); e.select(); const ok = document.execCommand('copy'); e.remove(); return ok } catch { return false }
  }
}
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'stack'
