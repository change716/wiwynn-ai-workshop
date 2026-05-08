import { http, HttpResponse } from 'msw'
import { auditLogs } from '../data/auditLogs'

export const auditLogHandlers = [
  http.get('/api/audit-logs', ({ request }) => {
    const url = new URL(request.url)
    const username = url.searchParams.get('username') ?? ''
    const action = url.searchParams.get('action') ?? ''
    const resourceType = url.searchParams.get('resourceType') ?? ''
    const from = url.searchParams.get('from') ?? ''
    const to = url.searchParams.get('to') ?? ''

    let result = [...auditLogs]

    if (username) {
      result = result.filter(log => log.username.includes(username))
    }
    if (action) {
      result = result.filter(log => log.action === action)
    }
    if (resourceType) {
      result = result.filter(log => log.resourceType === resourceType)
    }
    if (from) {
      const fromDate = new Date(`${from}T00:00:00.000Z`)
      result = result.filter(log => new Date(log.timestamp) >= fromDate)
    }
    if (to) {
      const toDate = new Date(`${to}T23:59:59.999Z`)
      result = result.filter(log => new Date(log.timestamp) <= toDate)
    }

    result.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    return HttpResponse.json(result)
  }),
]
