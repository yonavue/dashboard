import axios from 'axios'

import { serviceConfig } from '@/services/config'
import { getAccessToken } from '@/services/sessionService'

const http = axios.create({
  baseURL: serviceConfig.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

http.interceptors.request.use((requestConfig) => {
  const accessToken = getAccessToken()

  if (accessToken) {
    requestConfig.headers.set('Authorization', `Bearer ${accessToken}`)
  }

  return requestConfig
})

export { http }
