import apiClient from './apiClient'
import { connectedUser, setSession, clearSession, updateSessionUser } from '@/stores/userStore'

export async function login(credentials) {
  const { data } = await apiClient.post('/auth/login', credentials)
  setSession(data.user, data.token)
}

export async function signup(credentials) {
  const { data } = await apiClient.post('/auth/signup', credentials)
  setSession(data.user, data.token)
}

export async function logout() {
  try { await apiClient.post('/auth/logout') }
  catch (error) { if (error.response?.status !== 401) throw error }
  clearSession()
}

export async function restoreSession() {
  if (!connectedUser.token) return
  try {
    const { data } = await apiClient.get('/account/profile')
    updateSessionUser(data.user ?? data)
  } catch (error) {
    if (error.response?.status === 401 || error.response?.status === 403) clearSession()
    // En cas de panne réseau, la session peut être réessayée sans perdre le token.
  }
}

export const getProfile = () => apiClient.get('/account/profile')
export const updateProfile = (data) => apiClient.patch('/account/profile', data)
export const deleteProfile = () => apiClient.delete('/account/profile')
