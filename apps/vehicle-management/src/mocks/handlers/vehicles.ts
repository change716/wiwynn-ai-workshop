import { http, HttpResponse } from 'msw'
import { vehicles, type Vehicle } from '../data/vehicles'

let nextId = vehicles.length + 1

export const vehicleHandlers = [
  http.get('/api/vehicles', () => {
    return HttpResponse.json([...vehicles])
  }),

  http.post('/api/vehicles', async ({ request }) => {
    const body = await request.json() as Omit<Vehicle, 'id'>
    const newVehicle: Vehicle = { id: String(nextId++), ...body }
    vehicles.unshift(newVehicle)
    return HttpResponse.json(newVehicle, { status: 201 })
  }),

  http.put('/api/vehicles/:id', async ({ params, request }) => {
    const index = vehicles.findIndex(v => v.id === params.id)
    if (index === -1) return HttpResponse.json({ message: '找不到車輛' }, { status: 404 })
    const body = await request.json() as Partial<Vehicle>
    vehicles[index] = { ...vehicles[index], ...body }
    return HttpResponse.json(vehicles[index])
  }),

  http.delete('/api/vehicles/:id', ({ params }) => {
    const index = vehicles.findIndex(v => v.id === params.id)
    if (index === -1) return HttpResponse.json({ message: '找不到車輛' }, { status: 404 })
    vehicles.splice(index, 1)
    return new HttpResponse(null, { status: 204 })
  }),
]
