export type EmployeeStatus = 'active' | 'inactive'

export interface Employee {
  id: string
  employeeId: string
  name: string
  department: string
  title: string
  email: string
  status: EmployeeStatus
}

export const employees: Employee[] = [
  { id: '1', employeeId: 'EMP001', name: '王小明', department: '工程部', title: '工程師', email: 'wang@example.com', status: 'active' },
  { id: '2', employeeId: 'EMP002', name: '李小華', department: '業務部', title: '業務專員', email: 'li@example.com', status: 'active' },
  { id: '3', employeeId: 'EMP003', name: '陳小芳', department: '人資部', title: 'HR 主管', email: 'chen@example.com', status: 'active' },
  { id: '4', employeeId: 'EMP004', name: '林大偉', department: '工程部', title: '資深工程師', email: 'lin@example.com', status: 'active' },
  { id: '5', employeeId: 'EMP005', name: '張美玲', department: '財務部', title: '財務專員', email: 'zhang@example.com', status: 'inactive' },
]
