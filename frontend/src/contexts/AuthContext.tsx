import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, AuthContextType } from '../types'
import { api, API_BASE_URL } from '../utils/api'
import { clearAuthToken, getAuthToken, saveAuthToken } from '../utils/authToken'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = getAuthToken()
    if (token) {
      // Verify token with backend
      verifyToken()
    } else {
      setIsLoading(false)
    }
  }, [])

  const verifyToken = async () => {
    try {
      const response = await api.get('/auth/verify')
      setUser(response.data.data.user)
    } catch (error) {
      clearAuthToken()
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string, remember = true) => {
    try {
      const response = await api.post('/auth/login', { email, password })

      const { token, user: userData } = response.data.data

      saveAuthToken(token, remember)
      setUser(userData)
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed')
    }
  }

  const logout = async () => {
    const token = getAuthToken()
    try {
      if (token) await api.post('/auth/logout', {}, { headers: { Authorization: 'Bearer ' + token } })
    } catch {
      window.alert('Signed out on this device. Server-side logout could not be confirmed.')
    } finally {
      if (getAuthToken() === token) {
        clearAuthToken()
        setUser(null)
      }
    }
  }

  const loginWithGoogle = () => {
    // Redirect to Google OAuth
    window.location.href = `${API_BASE_URL}/auth/google`
  }

  const handleGoogleCallback = async (token: string) => {
    try {
      // Store token first
      saveAuthToken(token)

      // Wait a bit to ensure localStorage is updated
      await new Promise(resolve => setTimeout(resolve, 100))

      // Get user profile with explicit token
      const response = await api.get('/auth/profile', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setUser(response.data.data.user)
        return response.data.data.user as User
    } catch (error) {
      clearAuthToken()
      throw new Error('Authentication failed')
    }
  }

  const value: AuthContextType = {
    user,
    login,
    logout,
    loginWithGoogle,
    handleGoogleCallback,
    isLoading,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
