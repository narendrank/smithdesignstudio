import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

const schema = z.object({ email: z.string().email('Enter a valid email address'), password: z.string().min(6, 'Use at least 6 characters') });
type FormValues = z.infer<typeof schema>;

export function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const navigate = useNavigate(); const login = useAuthStore((state) => state.login); const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: '', password: '' } });
  const onSubmit = async (values: FormValues) => { await new Promise((resolve) => window.setTimeout(resolve, 400)); login(values.email); navigate('/account'); };
  const isLogin = mode === 'login';
  return <div className="auth-card"><p className="eyebrow">{isLogin ? 'Welcome back' : 'Join the studio'}</p><h1>{isLogin ? 'Sign in to your account' : 'Create your studio account'}</h1><p className="auth-intro">{isLogin ? 'Keep your favourite pieces close and follow their making.' : 'Save pieces, track future orders, and hear about studio workshops.'}</p><form onSubmit={handleSubmit(onSubmit)} noValidate><label>Email address<input type="email" autoComplete="email" {...register('email')} />{errors.email && <span className="field-error">{errors.email.message}</span>}</label><label>Password<input type="password" autoComplete={isLogin ? 'current-password' : 'new-password'} {...register('password')} />{errors.password && <span className="field-error">{errors.password.message}</span>}</label><button className="button button-indigo form-submit" disabled={isSubmitting}>{isSubmitting ? 'Opening studio…' : isLogin ? 'Sign in' : 'Create account'} <ArrowRight size={15} /></button></form><p className="auth-switch">{isLogin ? 'New to the studio?' : 'Already have an account?'} <Link to={isLogin ? '/signup' : '/login'}>{isLogin ? 'Create an account' : 'Sign in'}</Link></p><p className="fine-print">Mock authentication for this first version.</p></div>;
}
