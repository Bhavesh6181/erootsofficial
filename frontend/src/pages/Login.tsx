import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ArrowRight, Eye, EyeOff, Github, Lock, Mail } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { API_BASE_URL } from '../utils/api'

interface LoginData { email: string; password: string; remember: boolean }

export default function Login() {
  const { user, login, logout, isLoading, loginWithGoogle } = useAuth()
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [googleEnabled, setGoogleEnabled] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_BASE_URL}/auth/providers`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => setGoogleEnabled(data?.data?.google?.enabled === true))
      .catch(() => {})
    return () => controller.abort()
  }, [])
  const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({ defaultValues: { remember: true } })
  const submit = async (data: LoginData) => {
    setSubmitting(true)
    setError('')
    setNotice('')
    try { await login(data.email, data.password, data.remember) }
    catch (err) { setError(err instanceof Error ? err.message : 'Login failed. Please try again.') }
    finally { setSubmitting(false) }
  }
  const help = (message: string) => { setNotice(message); setError('') }

  return <div className="login-page">
    <Helmet><title>Sign in | Eroots Technology</title></Helmet>
    <div className="login-card">
      <div className="login-heading">
        <Link to="/" className="login-brand" aria-label="Eroots Technology home">
          <img src="/images/eroots-logo.png" alt="" />
          <span><strong>Eroots</strong><small>Technology</small></span>
        </Link>
        <h1>{user ? 'Your account' : 'Sign in.'}</h1>
        {!user && <p>Access your Eroots account and engineering dashboard.</p>}
      </div>
      {isLoading ? <p>Loading your account…</p> : user ? <div className="login-account">
        <p>Signed in as {user.email}</p>
        <Link className="login-submit" to={user.role === 'admin' ? '/admin' : '/my-orders'}>{user.role === 'admin' ? 'Admin dashboard' : 'My orders'} <ArrowRight size={18} /></Link>
        <button type="button" className="login-text-button" onClick={() => void logout()}>Sign out</button>
      </div> : <form onSubmit={handleSubmit(submit)}>
        <div className="login-field">
          <label htmlFor="login-email">Email address</label>
          <div className="login-input"><Mail size={18} aria-hidden="true" />
            <input id="login-email" type="email" placeholder="info@erootstech.com" autoComplete="email"
              {...register('email', { required: 'Email is required' })} />
          </div>
          {errors.email && <small role="alert">{errors.email.message}</small>}
        </div>
        <div className="login-field">
          <div className="login-label-row"><label htmlFor="login-password">Password</label>
            <button type="button" className="login-text-button" onClick={() => help('For password recovery, please contact Eroots support.')}>Forgot password?</button></div>
          <div className="login-input"><Lock size={18} aria-hidden="true" />
            <input id="login-password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password"
              autoComplete="current-password" {...register('password', { required: 'Password is required' })} />
            <button type="button" className="login-eye" aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          {errors.password && <small role="alert">{errors.password.message}</small>}
        </div>
        <label className="login-remember"><input type="checkbox" {...register('remember')} /> Remember me</label>
        {error && <small role="alert">{error}</small>}
        <button type="submit" className="login-submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in'} <ArrowRight size={18} /></button>
        <div className="login-divider"><span>or continue with</span></div>
        <div className="login-social">
          <button type="button" onClick={() => googleEnabled ? loginWithGoogle() : help('Google sign-in is currently unavailable.')}>
            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
              <path fill="#4285F4" d="M22 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.6a5 5 0 0 1-2.2 3.3v2.8h3.6c2-1.9 3-4.6 3-8.1z"/>
              <path fill="#34A853" d="M12 22c2.8 0 5.2-.9 7-2.5l-3.6-2.8c-.9.6-2 1-3.4 1-2.7 0-5-1.8-5.8-4.3H2.5v2.9A10.6 10.6 0 0 0 12 22z"/>
              <path fill="#FBBC05" d="M6.2 13.4a6.4 6.4 0 0 1 0-4.2V6.3H2.5a10.5 10.5 0 0 0 0 10z"/>
              <path fill="#EA4335" d="M12 4.9c1.5 0 2.8.5 3.8 1.5l3.2-3.2A10 10 0 0 0 12 1a10.6 10.6 0 0 0-9.5 5.3l3.7 2.9C7 6.7 9.3 4.9 12 4.9z"/>
            </svg> Google
          </button>
          <button type="button" onClick={() => help('GitHub sign-in is currently unavailable.')}><Github size={19} /> GitHub</button>
        </div>
        <p className="login-create">Don’t have an account? <button type="button" className="login-text-button"
          onClick={() => help('To request an Eroots account, please contact Eroots support.')}>Create account</button></p>
        {notice && <p className="login-notice" role="status">{notice} {notice.includes('contact') && <Link to="/contact">Contact support</Link>}</p>}
      </form>}
    </div>
  </div>
}
