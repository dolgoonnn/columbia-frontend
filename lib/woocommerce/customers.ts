import { api } from './api'
import { Customer } from './types'

export const customers = {
  get: (id: number) =>
    api.get<Customer>(`/customers/${id}`),

  update: (id: number, data: Partial<Customer>) =>
    api.put<Customer>(`/customers/${id}`, data),

  create: (data: {
    email: string
    username: string
    password: string
    first_name?: string
    last_name?: string
  }) => api.post<Customer>('/customers', data)
}