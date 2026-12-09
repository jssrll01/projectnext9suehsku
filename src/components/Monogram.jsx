import { monogram } from '../lib/util'
export default function Monogram({ name }) {
  let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 97
  return <span className="mtile" aria-hidden="true" style={{ '--t': 10 + (h % 20) + '%' }}>{monogram(name)}</span>
}
