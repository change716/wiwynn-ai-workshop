import { useEffect, useState, Fragment } from 'react'
import { ClipboardList, ChevronDown, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { AuditLog as AuditLogType, ActionType, ResourceType } from '@/mocks/data/auditLogs'

const ACTION_LABELS: Record<ActionType, string> = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  LOGIN_FAILED: 'LOGIN_FAILED',
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
}

const RESOURCE_LABELS: Record<ResourceType, string> = {
  vehicle: '車輛',
  employee: '員工',
  session: '工作階段',
}

const ACTION_BADGE: Record<ActionType, string> = {
  LOGIN: 'text-green-600 bg-green-50 border-green-200',
  LOGOUT: 'text-slate-600 bg-slate-50 border-slate-200',
  LOGIN_FAILED: 'text-red-600 bg-red-50 border-red-200',
  CREATE: 'text-blue-600 bg-blue-50 border-blue-200',
  UPDATE: 'text-amber-600 bg-amber-50 border-amber-200',
  DELETE: 'text-red-600 bg-red-50 border-red-200',
}

function formatTimestamp(ts: string): string {
  const d = new Date(ts)
  const y = d.getFullYear()
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  return `${y}/${mo}/${day} ${h}:${m}`
}

interface Filters {
  username: string
  action: string
  resourceType: string
  from: string
  to: string
}

export function AuditLog() {
  const [logs, setLogs] = useState<AuditLogType[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [filters, setFilters] = useState<Filters>({
    username: '',
    action: '',
    resourceType: '',
    from: '',
    to: '',
  })

  async function fetchLogs(f: Filters): Promise<void> {
    const params = new URLSearchParams()
    if (f.username) params.set('username', f.username)
    if (f.action) params.set('action', f.action)
    if (f.resourceType) params.set('resourceType', f.resourceType)
    if (f.from) params.set('from', f.from)
    if (f.to) params.set('to', f.to)

    const data = await fetch(`/api/audit-logs?${params.toString()}`).then(r => r.json()) as AuditLogType[]
    setLogs(data)
  }

  useEffect(() => {
    fetchLogs(filters)
  }, [filters])

  function setFilter<K extends keyof Filters>(key: K, value: string) {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  function handleRowClick(log: AuditLogType) {
    if (log.action !== 'UPDATE') return
    setExpandedId(prev => (prev === log.id ? null : log.id))
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 shadow-sm">
          <ClipboardList className="h-4 w-4 text-white" />
        </div>
        <h2 className="text-2xl font-semibold">稽核紀錄</h2>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 rounded-lg border bg-muted/30 p-3">
        <Input
          placeholder="操作者（模糊搜尋）"
          className="h-8 w-44 bg-background"
          value={filters.username}
          onChange={e => setFilter('username', e.target.value)}
        />
        <Select value={filters.action} onValueChange={v => setFilter('action', v === 'all' ? '' : v)}>
          <SelectTrigger className="h-8 w-40">
            <SelectValue placeholder="動作類型" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部動作</SelectItem>
            <SelectItem value="LOGIN">LOGIN</SelectItem>
            <SelectItem value="LOGOUT">LOGOUT</SelectItem>
            <SelectItem value="LOGIN_FAILED">LOGIN_FAILED</SelectItem>
            <SelectItem value="CREATE">CREATE</SelectItem>
            <SelectItem value="UPDATE">UPDATE</SelectItem>
            <SelectItem value="DELETE">DELETE</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.resourceType} onValueChange={v => setFilter('resourceType', v === 'all' ? '' : v)}>
          <SelectTrigger className="h-8 w-36">
            <SelectValue placeholder="資源類型" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部資源</SelectItem>
            <SelectItem value="vehicle">車輛</SelectItem>
            <SelectItem value="employee">員工</SelectItem>
            <SelectItem value="session">工作階段</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">從</span>
          <input
            type="date"
            className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            value={filters.from}
            onChange={e => setFilter('from', e.target.value)}
          />
          <span className="text-xs text-muted-foreground">至</span>
          <input
            type="date"
            className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            value={filters.to}
            onChange={e => setFilter('to', e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-8" />
              <TableHead>時間</TableHead>
              <TableHead>操作者</TableHead>
              <TableHead>角色</TableHead>
              <TableHead>動作</TableHead>
              <TableHead>資源類型</TableHead>
              <TableHead>資源 ID</TableHead>
              <TableHead>說明</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="py-8 text-center text-muted-foreground">
                  無符合條件的稽核紀錄
                </TableCell>
              </TableRow>
            ) : (
              logs.map(log => (
                <Fragment key={log.id}>
                  <TableRow
                    onClick={() => handleRowClick(log)}
                    className={log.action === 'UPDATE' ? 'cursor-pointer hover:bg-muted/50' : ''}
                  >
                    <TableCell className="text-muted-foreground">
                      {log.action === 'UPDATE' ? (
                        expandedId === log.id
                          ? <ChevronDown className="h-4 w-4" />
                          : <ChevronRight className="h-4 w-4" />
                      ) : null}
                    </TableCell>
                    <TableCell className="font-mono text-xs whitespace-nowrap">
                      {formatTimestamp(log.timestamp)}
                    </TableCell>
                    <TableCell className="font-medium">{log.username}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {log.role === 'admin' ? '管理者' : '一般使用者'}
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded border px-1.5 py-0.5 text-xs font-medium ${ACTION_BADGE[log.action]}`}>
                        {ACTION_LABELS[log.action]}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">
                      {RESOURCE_LABELS[log.resourceType]}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {log.resourceId}
                    </TableCell>
                    <TableCell className="text-sm">{log.detail}</TableCell>
                  </TableRow>
                  {expandedId === log.id && log.snapshot && (
                    <TableRow className="bg-muted/20">
                      <TableCell />
                      <TableCell colSpan={7} className="py-3">
                        <div className="grid grid-cols-2 gap-4 text-xs">
                          <div>
                            <p className="mb-1.5 font-semibold text-muted-foreground uppercase tracking-wide">Before</p>
                            <div className="rounded-md border border-red-200 bg-red-50 p-2.5 space-y-1">
                              {Object.entries(log.snapshot.before).map(([k, v]) => (
                                <div key={k} className="flex gap-2">
                                  <span className="shrink-0 font-medium text-red-700 w-24">{k}</span>
                                  <span className="text-red-900 break-all">{String(v)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="mb-1.5 font-semibold text-muted-foreground uppercase tracking-wide">After</p>
                            <div className="rounded-md border border-green-200 bg-green-50 p-2.5 space-y-1">
                              {Object.entries(log.snapshot.after).map(([k, v]) => (
                                <div key={k} className="flex gap-2">
                                  <span className="shrink-0 font-medium text-green-700 w-24">{k}</span>
                                  <span className="text-green-900 break-all">{String(v)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-xs text-muted-foreground text-right">
        共 {logs.length} 筆紀錄
      </p>
    </div>
  )
}
