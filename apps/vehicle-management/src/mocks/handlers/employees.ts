import { http, HttpResponse } from 'msw'
import { employees, type Employee } from '../data/employees'

let nextId = employees.length + 1

export const employeeHandlers = [
  http.get('/api/employees', () => {
    return HttpResponse.json([...employees])
  }),

  http.post('/api/employees', async ({ request }) => {
    const body = await request.json() as Omit<Employee, 'id' | 'employeeId'>
    const newEmployee: Employee = {
      id: String(nextId),
      employeeId: `EMP${String(nextId++).padStart(3, '0')}`,
      ...body,
    }
    employees.push(newEmployee)
    return HttpResponse.json(newEmployee, { status: 201 })
  }),

  http.put('/api/employees/:id', async ({ params, request }) => {
    const index = employees.findIndex(e => e.id === params.id)
    if (index === -1) return HttpResponse.json({ message: '找不到員工' }, { status: 404 })
    const body = await request.json() as Partial<Employee>
    employees[index] = { ...employees[index], ...body }
    return HttpResponse.json(employees[index])
  }),

  http.delete('/api/employees/:id', ({ params }) => {
    const index = employees.findIndex(e => e.id === params.id)
    if (index === -1) return HttpResponse.json({ message: '找不到員工' }, { status: 404 })
    employees.splice(index, 1)
    return new HttpResponse(null, { status: 204 })
  }),
]
