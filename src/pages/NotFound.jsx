import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import ErrorState from '../components/ErrorState'
export default function NotFound() { const nav = useNavigate(); return (<><TopBar /><main className="page"><ErrorState title="error 404" hint="That page does not exist." onRetry={() => nav('/')} retryLabel="Return home" /></main></>) }
