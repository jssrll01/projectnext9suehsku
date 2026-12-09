export default function StatusLed({ status = 'on' }) { return <span className={`led ${status === 'on' ? '' : status}`} role="img" aria-label={`status ${status}`} /> }
