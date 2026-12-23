import apiClient from './apiClient'

export const getBooks = () => apiClient.get('/books')
export const getBook = (id) => apiClient.get(`/books/${id}`)
export const addBook = (book) => apiClient.post('/books', book)
export const updateBook = (id, book) => apiClient.patch(`/books/${id}`, book)
export const deleteBook = (id) => apiClient.delete(`/books/${id}`)

export const getUserBooks = () => apiClient.get('/account/books')
export const addBookUser = (bookId) => apiClient.post(`/account/books/${bookId}`)
export const deleteBookUser = (bookId) => apiClient.delete(`/account/books/${bookId}`)

export const getAuthors = () => apiClient.get('/authors')
export const getCategories = () => apiClient.get('/categories')
export const getPublishers = () => apiClient.get('/publishers')
