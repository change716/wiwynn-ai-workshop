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
import type { Vehicle, VehicleStatus } from '@/mocks/data/vehicles'

const statusLabel: Record<VehicleStatus, string> = {
  available: '可用',
  maintenance: '維修中',
  retired: '已報廢',
}

const statusVariant: Record<VehicleStatus, 'default' | 'secondary' | 'destructive'> = {
  available: 'default',
  maintenance: 'secondary',
  retired: 'destructive',
}

interface VehicleForm {
  plateNumber: string
  brand: string
  model: string
  status: VehicleStatus
  registrationDate: string
}

const emptyForm: VehicleForm = { plateNumber: '', brand: '', model: '', status: 'available', registrationDate: new Date().toISOString().slice(0, 10) }

export function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Vehicle | null>(null)
  const [editing, setEditing] = useState<Vehicle | null>(null)
  const [form, setForm] = useState<VehicleForm>(emptyForm)
  const [errors, setErrors] = useState<Partial<VehicleForm>>({})

  async function load() {
    const data = await fetch('/api/vehicles').then(r => r.json()) as Vehicle[]
    setVehicles(data)
  }

  useEffect(() => { load() }, [])

  function openCreate() {
    setEditing(null)
    setForm(emptyForm)
    setErrors({})
    setDialogOpen(true)
  }

  function openEdit(v: Vehicle) {
    setEditing(v)
    setForm({ plateNumber: v.plateNumber, brand: v.brand, model: v.model, status: v.status, registrationDate: v.registrationDate })
    setErrors({})
    setDialogOpen(true)
  }

  function validate() {
    const errs: Partial<VehicleForm> = {}
    if (!form.plateNumber.trim()) errs.plateNumber = '必填'
    if (!form.brand.trim()) errs.brand = '必填'
    if (!form.model.trim()) errs.model = '必填'
    return errs
  }

  async function handleSave() {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    if (editing) {
      await fetch(`/api/vehicles/${editing.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      toast.success('車輛資料已更新')
    } else {
      await fetch('/api/vehicles', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      toast.success('車輛新增成功')
    }
    setDialogOpen(false)
    load()
  }

  async function handleDelete() {
    if (!deleteTarget) return
    await fetch(`/api/vehicles/${deleteTarget.id}`, { method: 'DELETE' })
    toast.success('車輛已刪除')
    setDeleteTarget(null)
    load()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">車輛管理</h2>
        <Button onClick={openCreate}><Plus className="h-4 w-4 mr-2" />新增車輛</Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>車牌號碼</TableHead>
              <TableHead>廠牌</TableHead>
              <TableHead>型號</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead>登記日期</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">目前沒有車輛資料</TableCell></TableRow>
            ) : vehicles.map(v => (
              <TableRow key={v.id}>
                <TableCell className="font-medium">{v.plateNumber}</TableCell>
                <TableCell>{v.brand}</TableCell>
                <TableCell>{v.model}</TableCell>
                <TableCell><Badge variant={statusVariant[v.status]}>{statusLabel[v.status]}</Badge></TableCell>
                <TableCell>{v.registrationDate}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => openEdit(v)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteTarget(v)}><Trash2 className="h-4 w-4" /></Button>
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
            <DialogTitle>{editing ? '編輯車輛' : '新增車輛'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {(['plateNumber', 'brand', 'model'] as const).map(field => (
              <div key={field} className="space-y-1">
                <Label>{{ plateNumber: '車牌號碼', brand: '廠牌', model: '型號' }[field]}</Label>
                <Input value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))} />
                {errors[field] && <p className="text-xs text-destructive">{errors[field]}</p>}
              </div>
            ))}
            <div className="space-y-1">
              <Label>狀態</Label>
              <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v as VehicleStatus }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">可用</SelectItem>
                  <SelectItem value="maintenance">維修中</SelectItem>
                  <SelectItem value="retired">已報廢</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>登記日期</Label>
              <Input type="date" value={form.registrationDate} onChange={e => setForm(f => ({ ...f, registrationDate: e.target.value }))} />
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
          <p className="text-sm text-muted-foreground">確定要刪除車牌 <strong>{deleteTarget?.plateNumber}</strong> 嗎？此操作無法復原。</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>取消</Button>
            <Button variant="destructive" onClick={handleDelete}>確認刪除</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
