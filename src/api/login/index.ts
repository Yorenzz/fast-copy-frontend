import { api } from '@/request'
import type { LoginRequestType } from '@/api/login/types.ts'

export const login = (data: LoginRequestType) => {
  return api.post({
    url: '/login',
    data
  })
}
