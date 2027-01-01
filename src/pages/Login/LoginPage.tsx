import { AuthForm } from '../../features/auth/AuthForm';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
export default function LoginPage() { useDocumentTitle('Sign In'); return <div className="auth-page"><AuthForm mode="login" /></div>; }
