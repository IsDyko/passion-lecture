import apiClient from './apiClient'

export const getComments = (bookId) => apiClient.get(`/books/${bookId}/comments`)
export const addComment = (bookId, content) => apiClient.post(`/books/${bookId}/comments`, { content })
export const updateComment = (bookId, id, content) => apiClient.patch(`/books/${bookId}/comments/${id}`, { content })
export const deleteComment = (bookId, id) => apiClient.delete(`/books/${bookId}/comments/${id}`)

export const getRatings = (bookId) => apiClient.get(`/books/${bookId}/ratings`)
export const addRating = (bookId, value) => apiClient.post(`/books/${bookId}/ratings`, { value })
export const updateRating = (bookId, id, value) => apiClient.patch(`/books/${bookId}/ratings/${id}`, { value })
export const deleteRating = (bookId, id) => apiClient.delete(`/books/${bookId}/ratings/${id}`)
