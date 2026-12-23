import apiClient from './apiClient'

const endpoints = ['authors', 'categories', 'publishers']
function path(resource) {
  if (!endpoints.includes(resource)) throw new Error('Référentiel inconnu')
  return `/${resource}`
}
export const getReferences = (resource) => apiClient.get(path(resource))
export const createReference = (resource, data) => apiClient.post(path(resource), data)
export const updateReference = (resource, id, data) => apiClient.patch(`${path(resource)}/${id}`, data)
export const deleteReference = (resource, id) => apiClient.delete(`${path(resource)}/${id}`)
