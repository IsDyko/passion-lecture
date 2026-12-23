<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import BookCover from '@/components/BookCover.vue'
import Footer from '@/components/Footer.vue'
import Header from '@/components/Header.vue'
import { getUserBooks, deleteBookUser } from '@/services/BookService'
import { connectedUser } from '@/stores/userStore'
import { apiError } from '@/services/apiClient'

const router = useRouter()
const books = ref([]),
  loading = ref(true),
  error = ref(''),
  removing = ref(null)
watch(
  () => connectedUser.connected,
  (connected) => {
    if (!connected) router.replace({ name: 'home' })
  },
)
onMounted(async () => {
  try {
    books.value = (await getUserBooks()).data
  } catch (err) {
    error.value = apiError(err, 'Impossible de charger vos livres.')
  } finally {
    loading.value = false
  }
})
async function remove(book) {
  if (removing.value !== null) return
  removing.value = book.id
  error.value = ''
  try {
    await deleteBookUser(book.id)
    books.value = books.value.filter((item) => item.id !== book.id)
  } catch (err) {
    error.value = apiError(err, 'Impossible de retirer ce livre.')
  } finally {
    removing.value = null
  }
}
</script>
<template>
  <div class="mybooks-page page-shell">
    <Header />
    <main class="content">
      <div class="page-header">
        <div>
          <h1>Mes livres</h1>
          <p class="muted">Votre collection personnelle, au même endroit.</p>
        </div>
        <RouterLink class="btn btn-primary" :to="{ name: 'books' }"
          >Explorer le catalogue</RouterLink
        >
      </div>
      <p v-if="loading" class="status-message">Chargement de vos livres…</p>
      <p v-if="error" class="status-message" role="alert">{{ error }}</p>
      <div v-if="!loading && !books.length && !error" class="empty-state">
        <p>Vous n’avez pas encore de livre enregistré.</p>
        <RouterLink class="btn btn-secondary" :to="{ name: 'books' }"
          >Découvrir les livres</RouterLink
        >
      </div>
      <section v-if="books.length" class="books-grid">
        <article v-for="book in books" :key="book.id" class="card">
          <RouterLink class="card-cover-link" :to="{ name: 'book-detail', params: { id: book.id } }"
            ><div class="cover"><BookCover :book="book" /></div
          ></RouterLink>
          <div class="card-body">
            <h3>{{ book.title }}</h3>
            <p class="author">{{ book.author?.firstName }} {{ book.author?.lastName }}</p>
            <div class="card-actions">
              <button
                type="button"
                class="btn btn-secondary"
                :disabled="removing !== null"
                @click="remove(book)"
              >
                {{ removing === book.id ? 'Retrait…' : 'Retirer de ma liste' }}
              </button>
            </div>
          </div>
        </article>
      </section>
    </main>
    <Footer />
  </div>
</template>
