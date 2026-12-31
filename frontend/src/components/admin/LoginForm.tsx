import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../contexts/AuthContext'
import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import GoogleLoginButton from '../GoogleLoginButton'
import { API_BASE_URL } from '../../utils/api'
import { api } from '../../utils/api'

interface LoginFormData {
  email: string
  password: string
}

interface LoginFormProps {
  setIsLoading: (loading: boolean) => void
}

const LoginForm: React.FC<LoginFormProps> = ({ setIsLoading }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [googleEnabled, setGoogleEnabled] = useState(false)
  const [forgot, setForgot] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetMessage, setResetMessage] = useState('')
  const [sendingReset, setSendingReset] = useState(false)
  const { login } = useAuth()

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_BASE_URL}/auth/providers`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => setGoogleEnabled(data?.data?.google?.enabled === true))
      .catch(() => {})
    return () => controller.abort()
  }, [])
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>()

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    try {
      await login(data.email, data.password)
      toast.success('Login successful!')
    } catch (error: any) {
      toast.error(error.message || 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const requestReset = async (event: React.FormEvent) => {
    event.preventDefault()
    setSendingReset(true)
    setResetMessage('')
    try {
      const response = await api.post('/auth/forgot-password', { email: resetEmail })
      setResetMessage(response.data.message)
    } catch (error: any) {
      setResetMessage(error.response?.data?.message || 'Unable to request a reset link. Please try again.')
    } finally { setSendingReset(false) }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-2xl shadow-xl p-8"
    >
      {forgot ? <form onSubmit={requestReset} className="space-y-4">
        <h3 className="text-xl font-semibold">Reset admin password</h3>
        <label className="block text-sm font-semibold">Admin email
          <input type="email" required value={resetEmail} onChange={event => setResetEmail(event.target.value)}
            placeholder="info@erootstech.com" autoComplete="email" className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3" />
        </label>
        {resetMessage && <p role="status" className="text-sm text-gray-700">{resetMessage}</p>}
        <button type="submit" disabled={sendingReset} className="w-full btn-primary">{sendingReset ? 'Sending…' : 'Send reset link'}</button>
        <button type="button" className="text-sm text-blue-700" onClick={() => { setForgot(false); setResetMessage('') }}>Back to sign in</button>
      </form> : <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              type="email"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
              placeholder="info@erootstech.com"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-gray-900 mb-2">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              type={showPassword ? 'text' : 'password'}
              className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>
        <button type="button" className="text-sm text-blue-700" onClick={() => setForgot(true)}>Forgot password?</button>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full btn-primary"
        >
          Sign In
        </motion.button>
      </form>}

      {googleEnabled && !forgot && <>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">Or continue with</span>
        </div>
      </div>

      <GoogleLoginButton className="w-full" size="md" text="Sign in with Google" />
      </>}
      {!googleEnabled && !forgot && <p className="mt-4 text-sm text-gray-500" role="status">
        Google sign-in is unavailable until OAuth credentials are configured.
      </p>}
    </motion.div>
  )
}

export default LoginForm
