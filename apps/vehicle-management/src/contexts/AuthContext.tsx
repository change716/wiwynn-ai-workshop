import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

interface User {
  username: string
  role: 'admin' | 'user'
  token: string
}

interface AuthContextValue {
  user: User | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('auth')
    if (stored) setUser(JSON.parse(stored))
  }, [])

  async function login(username: string, password: string) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    if (!res.ok) {
      const data = await res.json() as { message: string }
      throw new Error(data.message)
    }
    const data = await res.json() as User
    setUser(data)
    localStorage.setItem('auth', JSON.stringify(data))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('auth')
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
