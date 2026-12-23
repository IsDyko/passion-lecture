import { reactive } from 'vue'

const storageKey = 'passion-lecture-session'
let saved = null
try { saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null') } catch { /* session invalide */ }

export const connectedUser = reactive({
  id: saved?.user?.id ?? null,
  username: saved?.user?.username ?? '',
  role: saved?.user?.role ?? '',
  token: typeof saved?.token === 'string' ? saved.token : '',
  connected: Boolean(saved?.token && saved?.user?.id != null),
})

function persist() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({
      token: connectedUser.token,
      user: { id: connectedUser.id, username: connectedUser.username, role: connectedUser.role },
    }))
  } catch { /* la session reste disponible en mémoire */ }
}

export function setSession(user, token) {
  const value = typeof token === 'string' ? token : token?.token ?? token?.value
  if (!value || typeof value !== 'string' || user?.id == null) throw new Error('Réponse de connexion invalide')
  Object.assign(connectedUser, { id: user.id, username: user.username ?? '', role: user.role ?? '', token: value, connected: true })
  persist()
}

export function updateSessionUser(user) {
  if (user?.id == null) throw new Error('Profil invalide')
  // Le transformer de profil peut omettre le rôle, déjà reçu à la connexion.
  Object.assign(connectedUser, { id: user.id, username: user.username ?? '', role: user.role ?? connectedUser.role })
  persist()
}

export function clearSession() {
  Object.assign(connectedUser, { id: null, username: '', role: '', token: '', connected: false })
  try { sessionStorage.removeItem(storageKey) } catch { /* stockage indisponible */ }
}
