export default function Skeleton({ rows = 7 }) {
  return (<div className="page stack" aria-busy="true" aria-label="Loading"><div className="skel" style={{ height: 28, width: '60%' }} /><div className="skel" style={{ height: 44 }} />{Array.from({ length: rows }, (_, i) => <div className="skel" key={i} />)}</div>)
}
