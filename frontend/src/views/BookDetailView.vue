<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BookCover from '@/components/BookCover.vue'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import { connectedUser } from '@/stores/userStore'
import {
  getBook,
  getUserBooks,
  addBookUser,
  deleteBookUser,
  deleteBook,
} from '@/services/BookService'
import {
  getComments,
  getRatings,
  addComment,
  updateComment,
  deleteComment,
  addRating,
  updateRating,
  deleteRating,
} from '@/services/ReviewService'
import { apiError } from '@/services/apiClient'

const route = useRoute(),
  router = useRouter()
const book = ref(null),
  comments = ref([]),
  ratings = ref([])
const loading = ref(true),
  error = ref(''),
  libraryError = ref(''),
  reviewError = ref(''),
  reviewSuccess = ref('')
const inLibrary = ref(false),
  libraryReady = ref(false),
  libraryBusy = ref(false),
  reviewBusy = ref(false)
const selectedRating = ref(0),
  hoveredRating = ref(0),
  commentText = ref(''),
  editingComment = ref(null),
  editText = ref('')
const deleteDialog = ref(null),
  deleting = ref(false)
const isAdmin = computed(() => connectedUser.connected && connectedUser.role === 'admin')
const owns = (item) =>
  connectedUser.connected && item.userId != null && String(item.userId) === String(connectedUser.id)
const ownRating = computed(() => ratings.value.find(owns))
const average = computed(() =>
  ratings.value.length
    ? (
        ratings.value.reduce((sum, item) => sum + Number(item.value), 0) / ratings.value.length
      ).toFixed(1)
    : '—',
)
const extractUrl = computed(() => {
  try {
    const url = new URL(book.value?.excerptUrl)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : ''
  } catch {
    return ''
  }
})
let loadVersion = 0,
  libraryVersion = 0
async function loadLibrary() {
  const version = ++libraryVersion,
    id = route.params.id
  libraryReady.value = false
  inLibrary.value = false
  libraryError.value = ''
  if (!connectedUser.connected || !id) return
  try {
    const { data } = await getUserBooks()
    if (version !== libraryVersion) return
    inLibrary.value = data.some((item) => String(item.id) === String(id))
    libraryReady.value = true
  } catch (err) {
    if (version === libraryVersion)
      libraryError.value = apiError(err, 'Impossible de charger votre bibliothèque.')
  }
}
watch(() => [route.params.id, connectedUser.id], loadLibrary, { immediate: true })
watch(
  ownRating,
  (rating) => {
    selectedRating.value = Number(rating?.value ?? 0)
  },
  { immediate: true },
)
watch(
  () => connectedUser.id,
  () => {
    commentText.value = ''
    editingComment.value = null
    reviewError.value = ''
    reviewSuccess.value = ''
  },
)
watch(
  () => route.params.id,
  async (id) => {
    if (!id) return
    const version = ++loadVersion
    loading.value = true
    error.value = ''
    book.value = null
    comments.value = []
    ratings.value = []
    selectedRating.value = 0
    hoveredRating.value = 0
    commentText.value = ''
    editingComment.value = null
    reviewError.value = ''
    reviewSuccess.value = ''
    try {
      const [b, c, r] = await Promise.all([getBook(id), getComments(id), getRatings(id)])
      if (version !== loadVersion) return
      book.value = b.data
      comments.value = c.data
      ratings.value = r.data
    } catch (err) {
      if (version === loadVersion) error.value = apiError(err, 'Impossible de charger le livre.')
    } finally {
      if (version === loadVersion) loading.value = false
    }
  },
  { immediate: true },
)
async function toggleLibrary() {
  if (libraryBusy.value || !libraryReady.value) return
  libraryBusy.value = true
  libraryError.value = ''
  try {
    if (inLibrary.value) await deleteBookUser(book.value.id)
    else await addBookUser(book.value.id)
    await loadLibrary()
  } catch (err) {
    libraryError.value = apiError(err, 'Impossible de modifier votre bibliothèque.')
  } finally {
    libraryBusy.value = false
  }
}
async function reviewAction(action, success) {
  if (!connectedUser.connected || reviewBusy.value) return
  reviewBusy.value = true
  reviewError.value = ''
  reviewSuccess.value = ''
  const id = book.value.id
  try {
    await action(id)
    if (String(route.params.id) === String(id)) reviewSuccess.value = success
  } catch (err) {
    if (String(route.params.id) === String(id))
      reviewError.value = apiError(err, 'Impossible d’enregistrer votre avis.')
  } finally {
    reviewBusy.value = false
  }
}
function saveRating() {
  const value = selectedRating.value,
    existing = ownRating.value
  if (value < 1 || value > 5) return
  return reviewAction(async (id) => {
    const { data } = existing
      ? await updateRating(id, existing.id, value)
      : await addRating(id, value)
    if (String(route.params.id) !== String(id)) return
    ratings.value = existing
      ? ratings.value.map((item) => (item.id === existing.id ? { ...item, ...data } : item))
      : [...ratings.value, data]
  }, 'Votre note a été enregistrée.')
}
function removeRating() {
  const existing = ownRating.value
  if (!existing) return
  return reviewAction(async (id) => {
    await deleteRating(id, existing.id)
    if (String(route.params.id) === String(id))
      ratings.value = ratings.value.filter((item) => item.id !== existing.id)
  }, 'Votre note a été retirée.')
}
function publishComment() {
  const content = commentText.value.trim()
  if (!content) return
  return reviewAction(async (id) => {
    const { data } = await addComment(id, content)
    if (String(route.params.id) !== String(id)) return
    commentText.value = ''
    comments.value = [
      { ...data, user: { id: connectedUser.id, username: connectedUser.username } },
      ...comments.value,
    ]
  }, 'Votre commentaire a été publié.')
}
function saveComment(comment) {
  const content = editText.value.trim()
  if (!content) return
  return reviewAction(async (id) => {
    const { data } = await updateComment(id, comment.id, content)
    if (String(route.params.id) !== String(id)) return
    comments.value = comments.value.map((item) =>
      item.id === comment.id ? { ...item, ...data } : item,
    )
    editingComment.value = null
  }, 'Commentaire modifié.')
}
function removeComment(comment) {
  return reviewAction(async (id) => {
    await deleteComment(id, comment.id)
    if (String(route.params.id) === String(id))
      comments.value = comments.value.filter((item) => item.id !== comment.id)
  }, 'Commentaire supprimé.')
}
async function removeBook() {
  if (!isAdmin.value || deleting.value) return
  deleting.value = true
  libraryError.value = ''
  try {
    await deleteBook(book.value.id)
    deleteDialog.value?.close()
    await router.push({ name: 'books' })
  } catch (err) {
    deleteDialog.value?.close()
    libraryError.value = apiError(err, 'Impossible de supprimer le livre.')
  } finally {
    deleting.value = false
  }
}
function startEditingComment(comment) {
  editingComment.value = comment.id
  editText.value = comment.content
}
</script>
<template>
  <div class="book-detail page-shell">
    <Header />
    <main class="content">
      <RouterLink class="back-link" :to="{ name: 'books' }">← Retour au catalogue</RouterLink>
      <p v-if="loading" class="status-message">Chargement du livre…</p>
      <p v-else-if="error" class="status-message" role="alert">{{ error }}</p>
      <article v-else-if="book">
        <div class="book-content">
          <div class="cover"><BookCover :book="book" eager /></div>
          <div class="book-details">
            <p class="category">{{ book.category?.name || 'Sans catégorie' }}</p>
            <h1>{{ book.title }}</h1>
            <p class="author">
              {{
                [book.author?.firstName, book.author?.lastName].filter(Boolean).join(' ') ||
                'Auteur inconnu'
              }}
            </p>
            <dl class="book-infos">
              <div>
                <dt>Éditeur</dt>
                <dd>{{ book.publisher?.name || 'Non renseigné' }}</dd>
              </div>
              <div>
                <dt>Année d’édition</dt>
                <dd>{{ book.publicationYear }}</dd>
              </div>
              <div>
                <dt>Nombre de pages</dt>
                <dd>{{ book.pagesCount }}</dd>
              </div>
              <div>
                <dt>Note moyenne</dt>
                <dd>
                  <span class="rating-badge"
                    ><span class="stars-inline">★</span><strong>{{ average }}</strong> / 5
                    <span v-if="ratings.length" class="reviews-count"
                      >({{ ratings.length }} avis)</span
                    ></span
                  >
                </dd>
              </div>
            </dl>
            <div class="detail-actions">
              <button
                v-if="connectedUser.connected"
                class="btn btn-primary"
                :disabled="!libraryReady || libraryBusy"
                @click="toggleLibrary"
              >
                {{
                  libraryBusy
                    ? 'En cours…'
                    : inLibrary
                      ? 'Retirer de ma bibliothèque'
                      : 'Ajouter à ma bibliothèque'
                }}
              </button>
              <a
                v-if="extractUrl"
                class="extract-link"
                :href="extractUrl"
                target="_blank"
                rel="noopener noreferrer"
                >Lire l’extrait PDF ↗</a
              >
              <RouterLink
                v-if="isAdmin"
                class="btn btn-secondary"
                :to="{ name: 'update-book', params: { id: book.id } }"
                >Modifier</RouterLink
              >
              <button v-if="isAdmin" class="btn btn-danger" @click="deleteDialog?.showModal()">
                Supprimer du catalogue
              </button>
            </div>
            <p v-if="!connectedUser.connected" class="muted">
              Connectez-vous pour enregistrer ce livre dans votre bibliothèque.
            </p>
            <p v-if="libraryError" class="error" role="alert">{{ libraryError }}</p>
          </div>
        </div>
        <section class="summary">
          <h2>Résumé</h2>
          <p>{{ book.summary || 'Aucun résumé disponible.' }}</p>
        </section>
        <section class="comments">
          <h2>Notes et avis</h2>
          <div v-if="connectedUser.connected" class="review-form-card">
            <h3>{{ ownRating ? 'Modifier votre note' : 'Donner votre note' }}</h3>
            <form @submit.prevent="saveRating">
              <div class="star-rating" role="group" aria-label="Noter sur 5 étoiles">
                <button
                  v-for="star in 5"
                  :key="star"
                  type="button"
                  class="star-button"
                  :class="{
                    filled: (hoveredRating || selectedRating) >= star,
                    active: selectedRating === star,
                  }"
                  :aria-label="`${star} étoile(s)`"
                  :aria-pressed="selectedRating === star"
                  @mouseenter="hoveredRating = star"
                  @mouseleave="hoveredRating = 0"
                  @click="selectedRating = star"
                >
                  ★
                </button>
                <span v-if="selectedRating" class="rating-text"
                  >{{ hoveredRating || selectedRating }} / 5</span
                >
              </div>
              <div class="detail-actions">
                <button class="btn btn-primary" :disabled="reviewBusy || !selectedRating">
                  Enregistrer ma note</button
                ><button
                  v-if="ownRating"
                  type="button"
                  class="btn btn-secondary"
                  :disabled="reviewBusy"
                  @click="removeRating"
                >
                  Retirer ma note
                </button>
              </div>
            </form>
            <form class="comment-form" @submit.prevent="publishComment">
              <label for="comment-text">Votre commentaire</label
              ><textarea
                id="comment-text"
                v-model="commentText"
                rows="3"
                maxlength="2000"
                required
                placeholder="Partagez votre avis sur cet ouvrage…"
              /><button
                class="btn btn-primary submit-button"
                :disabled="reviewBusy || !commentText.trim()"
              >
                Publier
              </button>
            </form>
          </div>
          <p v-else class="muted">Connectez-vous pour noter ce livre ou publier un commentaire.</p>
          <p v-if="reviewError" class="submit-message error" role="alert">{{ reviewError }}</p>
          <p v-if="reviewSuccess" class="submit-message success" role="status">
            {{ reviewSuccess }}
          </p>
          <div class="comments-list">
            <ul v-if="comments.length">
              <li v-for="comment in comments" :key="comment.id">
                <strong>{{ comment.users?.username || 'Utilisateur anonyme' }}</strong>
                <form
                  v-if="editingComment === comment.id"
                  class="comment-form"
                  @submit.prevent="saveComment(comment)"
                >
                  <textarea
                    v-model="editText"
                    rows="3"
                    maxlength="2000"
                    required
                    aria-label="Modifier le commentaire"
                  />
                  <div class="detail-actions">
                    <button class="btn btn-primary" :disabled="reviewBusy || !editText.trim()">
                      Enregistrer</button
                    ><button type="button" class="btn btn-secondary" @click="editingComment = null">
                      Annuler
                    </button>
                  </div>
                </form>
                <template v-else
                  ><p>{{ comment.content }}</p>
                  <div v-if="owns(comment) || isAdmin" class="detail-actions">
                    <button
                      v-if="owns(comment)"
                      class="text-link"
                      :disabled="reviewBusy"
                      @click="startEditingComment(comment)"
                    >
                      Modifier</button
                    ><button
                      class="text-link danger-text"
                      :disabled="reviewBusy"
                      @click="removeComment(comment)"
                    >
                      Supprimer
                    </button>
                  </div></template
                >
              </li>
            </ul>
            <p v-else class="no-comments">Aucun commentaire pour le moment.</p>
          </div>
        </section>
        <dialog
          ref="deleteDialog"
          class="delete-popup"
          @cancel.prevent="!deleting && deleteDialog?.close()"
        >
          <h2>Supprimer ce livre du catalogue ?</h2>
          <p>
            Cette action supprimera aussi ses notes, commentaires et associations aux bibliothèques.
          </p>
          <div class="delete-popup-actions">
            <button class="btn btn-secondary" :disabled="deleting" @click="deleteDialog?.close()">
              Annuler</button
            ><button class="delete-popup-confirm" :disabled="deleting" @click="removeBook">
              Supprimer
            </button>
          </div>
        </dialog>
      </article>
    </main>
    <Footer />
  </div>
</template>
