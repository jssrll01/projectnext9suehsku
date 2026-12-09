import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Upload, RotateCcw, Info } from 'lucide-react'
import TopBar from '../components/TopBar'
import Dropdown from '../components/Dropdown'
import Toggle from '../components/Toggle'
import InstallButton from '../components/InstallButton'
import Confirm from '../components/Confirm'
import SuccessState from '../components/SuccessState'
import RackPanel from '../components/RackPanel'
import { useStore } from '../store/useStore'
import { download, readFile } from '../lib/util'
const o = (...a) => a.map((v) => ({ value: v, label: v }))
const accents = [['#3ddc84', 'green'], ['#e0a63a', 'amber'], ['#3fc1d4', 'cyan'], ['#f2793c', 'orange'], ['#e5677d', 'rose'], ['#a6d84a', 'lime']]
const Row = ({ label, children }) => <div className="setrow"><span>{label}</span>{children}</div>
export default function Settings() {
  const S = useStore()
  const st = S.settings
  const set = S.setSetting
  const file = useRef(null)
  const [reset, setReset] = useState(false)
  const [ok, setOk] = useState(false)
  const restore = async (e) => {
    const f = e.target.files[0]; e.target.value = ''
    if (!f) return
    try { if (S.restore(JSON.parse(await readFile(f)))) { setOk(true); S.haptic() } else S.toast('Not a valid backup file') } catch { S.toast('Restore failed: invalid JSON') }
  }
  const T = ({ k, label }) => <Row label={label}><Toggle on={st[k]} onChange={(v) => set(k, v)} label={label} /></Row>
  return (
    <>
      <TopBar />
      <main className="page stack">
        <RackPanel unit={1} title="appearance">
          <Row label="Theme"><Dropdown label="Theme" value={st.theme} options={o('dark', 'light', 'system')} onChange={(v) => set('theme', v)} /></Row>
          <Row label="Accent"><div className="swatches" role="radiogroup" aria-label="Accent color">{accents.map(([c, n]) => <button type="button" key={c} role="radio" aria-checked={st.accent === c} aria-label={n} className="sw" style={{ '--c': c }} onClick={() => set('accent', c)} />)}</div></Row>
          <Row label="Density"><Dropdown label="Density" value={st.density} options={o('comfortable', 'compact')} onChange={(v) => set('density', v)} /></Row>
          <Row label="Corner style"><Dropdown label="Corner style" value={st.radius} options={o('sharp', 'standard', 'rounded')} onChange={(v) => set('radius', v)} /></Row>
          <Row label="Font size"><Dropdown label="Font size" value={st.size} options={o('small', 'default', 'large')} onChange={(v) => set('size', v)} /></Row>
        </RackPanel>
        <RackPanel unit={2} title="behavior">
          <Row label="Default view"><Dropdown label="Default view" value={st.view} options={o('list', 'grid')} onChange={(v) => set('view', v)} /></Row>
          <Row label="Default sort"><Dropdown label="Default sort" value={st.sort} options={[{ value: 'az', label: 'A-Z' }, { value: 'za', label: 'Z-A' }, { value: 'category', label: 'Category' }, { value: 'recent', label: 'Recently viewed' }, { value: 'saved', label: 'Most saved' }]} onChange={(v) => set('sort', v)} /></Row>
          <Row label="Landing tab"><Dropdown label="Landing tab" value={st.landing} options={[{ value: '/', label: 'Home' }, { value: '/explore', label: 'Explore' }, { value: '/stacks', label: 'Stacks' }, { value: '/saved', label: 'Saved' }]} onChange={(v) => set('landing', v)} /></Row>
          <Row label="Animations"><Dropdown label="Animations" value={st.motion} options={[{ value: 'full', label: 'Full' }, { value: 'system', label: 'System' }, { value: 'reduced', label: 'Reduced' }]} onChange={(v) => set('motion', v)} /></Row>
          <Row label="Toast position"><Dropdown label="Toast position" value={st.toastPos} options={o('bottom', 'top')} onChange={(v) => set('toastPos', v)} /></Row>
          <T k="haptics" label="Haptic feedback" />
          <T k="confirmDelete" label="Confirm before delete" />
        </RackPanel>
        <RackPanel unit={3} title="display">
          <T k="leds" label="LED indicators" /><T k="vents" label="Vent pattern decoration" /><T k="mono" label="Monospace labels" />
          <T k="showUrls" label="Show URLs on cards" /><T k="showCat" label="Show category on cards" />
        </RackPanel>
        <RackPanel unit={4} title="data">
          <div className="actions left">
            <button type="button" className="btn" onClick={() => { download('next-backup.json', JSON.stringify(S.backup(), null, 2)); S.toast('Backup downloaded') }}><Download size={16} aria-hidden="true" />Backup</button>
            <button type="button" className="btn" onClick={() => file.current.click()}><Upload size={16} aria-hidden="true" />Restore</button>
            <button type="button" className="btn danger" onClick={() => (st.confirmDelete ? setReset(true) : S.resetAll())}><RotateCcw size={16} aria-hidden="true" />Reset</button>
          </div>
          <input ref={file} type="file" accept="application/json,.json" hidden onChange={restore} aria-label="Restore backup file" />
          {ok && <div style={{ marginTop: 'var(--sp-4)' }}><SuccessState title="restore complete" hint="Your data is back." /></div>}
        </RackPanel>
        <RackPanel unit={5} title="app">
          <div className="actions left"><InstallButton />
            <button type="button" className="btn" onClick={() => S.setUi('changelog', true)}>What's new</button>
            <Link className="btn" to="/about"><Info size={16} aria-hidden="true" />About</Link></div>
        </RackPanel>
      </main>
      <Confirm open={reset} onClose={() => setReset(false)} title="Reset all data" text="Favorites, stacks, notes and settings will be cleared. You can undo right after." confirmLabel="Reset" onConfirm={() => { setOk(false); S.resetAll() }} />
    </>
  )
}
