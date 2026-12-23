import axios from 'axios'
import { connectedUser, clearSession } from '@/stores/userStore'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  timeout: 15000,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  if (connectedUser.token) config.headers.Authorization = `Bearer ${connectedUser.token}`
  return config
})

apiClient.interceptors.response.use(
  (response) => {
    if (response.data?.data !== undefined) {
      response.data = response.data.data
    }

    return response
  },
  (error) => {
    if (
      error.response?.status === 401 &&
      connectedUser.token &&
      error.config?.headers?.Authorization === `Bearer ${connectedUser.token}`
    )
      clearSession()
    return Promise.reject(error)
  },
)

export function apiError(error, fallback = 'Une erreur est survenue.') {
  const status = error.response?.status
  if (!error.response)
    return 'Impossible de joindre le serveur. Vérifiez que le backend est démarré.'
  if (status === 401) return 'Identifiants incorrects ou session expirée.'
  if (status === 403) return 'Vous n’avez pas les permissions nécessaires.'
  if (status === 422) {
    const errors = error.response.data?.errors
    if (Array.isArray(errors))
      return (
        errors
          .map((e) => e.message)
          .filter(Boolean)
          .join(' · ') || 'Vérifiez les champs du formulaire.'
      )
    return 'Vérifiez les champs du formulaire.'
  }
  if (status === 409 || status === 404)
    return (
      error.response.data?.message ||
      (status === 404
        ? 'Ressource introuvable.'
        : 'Cette action entre en conflit avec les données existantes.')
    )
  return fallback
}
export default apiClient
