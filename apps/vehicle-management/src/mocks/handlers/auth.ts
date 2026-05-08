import { http, HttpResponse } from 'msw'

const USERS = [
  { username: 'admin', password: 'admin123', role: 'admin' as const },
  { username: 'user', password: 'user123', role: 'user' as const },
]

export const authHandlers = [
  http.post('/api/auth/login', async ({ request }) => {
    const body = await request.json() as { username: string; password: string }
    const user = USERS.find(u => u.username === body.username && u.password === body.password)
    if (!user) {
      return HttpResponse.json({ message: '帳號或密碼錯誤' }, { status: 401 })
    }
    return HttpResponse.json({
      token: `mock-token-${user.username}`,
      role: user.role,
      username: user.username,
    })
  }),
]
