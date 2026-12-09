export const load = (k, d) => { try { const v = localStorage.getItem('next:' + k); return v ? JSON.parse(v) : d } catch { return d } }
export const save = (k, v) => { try { localStorage.setItem('next:' + k, JSON.stringify(v)) } catch { /* storage unavailable */ } }
