import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import type { Employee, EmployeeStatus } from '@/mocks/data/employees'

interface EmployeeForm {
  name: string
  department: string
  title: string
  email: string
  status: EmployeeStatus
}

const emptyForm: EmployeeForm = { name: '', department: '', title: '', email: '', status: 'active' }

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null)
  const [editing, setEditing] = useState<Employee | null>(null)
  const [form, setForm] = useState<EmployeeForm>(emptyForm)
  const [errors, setErrors] = useState<Partial<EmployeeForm>>({})

  async function load() {
    const data = await fetch('/api/employees').then(r => r.json()) as Employee[]
    setEmployees(data)
  }

  useEffect(() => { load() }, [])

  function openCreate() {
    setEditing(null)
    setForm(emptyForm)
    setErrors({})
    setDialogOpen(true)
  }

  function openEdit(e: Employee) {
    setEditing(e)
    setForm({ name: e.name, department: e.department, title: e.title, email: e.email, status: e.status })
    setErrors({})
    setDialogOpen(true)
  }

  function validate() {
    const errs: Partial<EmployeeForm> = {}
    if (!form.name.trim()) errs.name = '必填'
    if (!form.department.trim()) errs.department = '必填'
    if (!form.title.trim()) errs.title = '必填'
    if (!form.email.trim()) errs.email = '必填'
    else if (!isValidEmail(form.email)) errs.email = '請輸入有效的 Email 格式'
    return errs
  }

  async function handleSave() {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    if (editing) {
      await fetch(`/api/employees/${editing.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      toast.success('員工資料已更新')
    } else {
      await fetch('/api/employees', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      toast.success('員工新增成功')
    }
    setDialogOpen(false)
    load()
  }

  async function handleDelete() {
    if (!deleteTarget) return
    await fetch(`/api/employees/${deleteTarget.id}`, { method: 'DELETE' })
    toast.success('員工資料已刪除')
    setDeleteTarget(null)
    load()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">員工管理</h2>
        <Button onClick={openCreate}><Plus className="h-4 w-4 mr-2" />新增員工</Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>員工編號</TableHead>
              <TableHead>姓名</TableHead>
              <TableHead>部門</TableHead>
              <TableHead>職稱</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">目前沒有員工資料</TableCell></TableRow>
            ) : employees.map(e => (
              <TableRow key={e.id}>
                <TableCell className="font-mono text-sm">{e.employeeId}</TableCell>
                <TableCell className="font-medium">{e.name}</TableCell>
                <TableCell>{e.department}</TableCell>
                <TableCell>{e.title}</TableCell>
                <TableCell>{e.email}</TableCell>
                <TableCell>
                  <Badge variant={e.status === 'active' ? 'default' : 'secondary'}>
                    {e.status === 'active' ? '在職' : '離職'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => openEdit(e)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteTarget(e)}><Trash2 className="h-4 w-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? '編輯員工' : '新增員工'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {(['name', 'department', 'title', 'email'] as const).map(field => (
              <div key={field} className="space-y-1">
                <Label>{{ name: '姓名', department: '部門', title: '職稱', email: 'Email' }[field]}</Label>
                <Input
                  type={field === 'email' ? 'email' : 'text'}
                  value={form[field]}
                  onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                />
                {errors[field] && <p className="text-xs text-destructive">{errors[field]}</p>}
              </div>
            ))}
            <div className="space-y-1">
              <Label>狀態</Label>
              <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v as EmployeeStatus }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">在職</SelectItem>
                  <SelectItem value="inactive">離職</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>取消</Button>
            <Button onClick={handleSave}>儲存</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog open={!!deleteTarget} onOpenChange={open => !open && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>確認刪除</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">確定要刪除員工 <strong>{deleteTarget?.name}</strong> 嗎？此操作無法復原。</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>取消</Button>
            <Button variant="destructive" onClick={handleDelete}>確認刪除</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
