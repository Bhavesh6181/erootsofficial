import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { api } from '../utils/api'

export default function ResetAdminPassword() {
  const [token] = useState(() => new URLSearchParams(window.location.hash.slice(1)).get('token') || '')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [message, setMessage] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  useEffect(() => { window.history.replaceState(null, '', window.location.pathname) }, [])
  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (password !== confirm) { setMessage('Passwords do not match.'); return }
    setBusy(true)
    try {
      await api.post('/auth/reset-password', { token, password })
      setDone(true)
      setMessage('Password updated. You can now sign in.')
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Unable to reset password.')
    } finally { setBusy(false) }
  }
  return <div className="login-page">
    <Helmet><title>Reset admin password | Eroots</title><meta name="robots" content="noindex, nofollow" /></Helmet>
    <div className="login-card">
      <h1>Reset password</h1>
      {!token ? <p>This reset link is missing or invalid. Request a new link from admin login.</p> : !done &&
        <form onSubmit={submit}>
          <label>New password<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} /></label>
          <label>Confirm password<input type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={e => setConfirm(e.target.value)} /></label>
          <button type="submit" className="login-submit" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</button>
        </form>}
      {message && <p role="status">{message}</p>}
      <Link className="login-text-button" to="/admin">Back to admin login</Link>
    </div>
  </div>
}
