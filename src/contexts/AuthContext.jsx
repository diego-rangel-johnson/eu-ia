import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = sessionStorage.getItem('bluma_user')
    if (stored) {
      setUser(JSON.parse(stored))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (data.success) {
        setUser(data.user)
        sessionStorage.setItem('bluma_user', JSON.stringify(data.user))
        sessionStorage.setItem('bluma_token', data.token)
        return { success: true }
      }
      return { success: false, error: data.error }
    } catch {
      return { success: false, error: 'Connection error' }
    }
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('bluma_user')
    sessionStorage.removeItem('bluma_token')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
