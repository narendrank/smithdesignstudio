import { AuthForm } from '../../features/auth/AuthForm';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
export default function SignupPage() { useDocumentTitle('Sign Up'); return <div className="auth-page"><AuthForm mode="signup" /></div>; }
