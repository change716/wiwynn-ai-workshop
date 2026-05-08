export type VehicleStatus = 'available' | 'maintenance' | 'retired'

export interface Vehicle {
  id: string
  plateNumber: string
  brand: string
  model: string
  status: VehicleStatus
  registrationDate: string
}

export const vehicles: Vehicle[] = [
  { id: '1', plateNumber: 'ABC-1234', brand: 'Toyota', model: 'Camry', status: 'available', registrationDate: '2023-01-15' },
  { id: '2', plateNumber: 'DEF-5678', brand: 'Honda', model: 'CR-V', status: 'available', registrationDate: '2023-03-20' },
  { id: '3', plateNumber: 'GHI-9012', brand: 'Ford', model: 'F-150', status: 'maintenance', registrationDate: '2022-11-08' },
  { id: '4', plateNumber: 'JKL-3456', brand: 'BMW', model: '3 Series', status: 'available', registrationDate: '2024-02-01' },
  { id: '5', plateNumber: 'MNO-7890', brand: 'Tesla', model: 'Model 3', status: 'maintenance', registrationDate: '2023-09-14' },
  { id: '6', plateNumber: 'PQR-2345', brand: 'Nissan', model: 'Altima', status: 'retired', registrationDate: '2019-06-30' },
]
