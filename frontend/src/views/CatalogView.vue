<script setup>
import { getBooks } from '@/services/BookService'
import { computed, onMounted, ref } from 'vue'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import BooksDisplay from '../components/BooksDisplay.vue'
import { connectedUser } from '@/stores/userStore'

const books = ref([])
const loading = ref(true)
const error = ref('')
const search = ref('')
const selectedCategory = ref('')
const normalize = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
const categories = computed(() =>
  [...new Set(books.value.map((book) => book.category?.name?.trim() || 'Sans catégorie'))].sort(
    (a, b) => a.localeCompare(b, 'fr'),
  ),
)
const filteredBooks = computed(() =>
  books.value.filter((book) => {
    const author = `${book.author?.firstName ?? ''} ${book.author?.lastName ?? ''}`
    const category = book.category?.name?.trim() || 'Sans catégorie'
    return (
      (!selectedCategory.value || category === selectedCategory.value) &&
      normalize(`${book.title} ${author} ${category}`).includes(normalize(search.value))
    )
  }),
)
const groups = computed(() =>
  categories.value
    .map((category) => ({
      category,
      books: filteredBooks.value.filter(
        (book) => (book.category?.name?.trim() || 'Sans catégorie') === category,
      ),
    }))
    .filter((group) => group.books.length),
)

// Récupération de l'ensemble du catalogue de livres
onMounted(async () => {
  try {
    const response = await getBooks()
    books.value = response.data
  } catch (err) {
    error.value = 'Impossible de charger les livres pour le moment.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="catalog-page page-shell">
    <Header />
    <main class="content">
      <div class="page-header">
        <div class="page-heading">
          <h1>Catalogue</h1>
          <p>Parcourez la collection et trouvez votre prochaine lecture.</p>
        </div>
        <div v-if="connectedUser.role === 'admin'" class="detail-actions">
          <RouterLink class="btn btn-secondary" :to="{ name: 'references' }"
            >Référentiels</RouterLink
          ><RouterLink class="btn btn-primary" :to="{ name: 'add-book' }"
            >Ajouter un livre</RouterLink
          >
        </div>
      </div>
      <div class="catalog-toolbar">
        <label class="search-field">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="1.8" />
            <path d="m16 16 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <input
            v-model="search"
            type="search"
            placeholder="Rechercher un titre, un auteur…"
            aria-label="Rechercher un livre"
          />
        </label>
        <select v-model="selectedCategory" aria-label="Filtrer par catégorie">
          <option value="">Toutes les catégories</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
        <span v-if="!loading && !error" class="result-count" role="status"
          >{{ filteredBooks.length }} livre{{ filteredBooks.length === 1 ? '' : 's' }}</span
        >
      </div>
      <p v-if="loading" class="status-message" role="status">Chargement des livres...</p>
      <p v-else-if="error" class="status-message" role="alert">{{ error }}</p>
      <p v-else-if="!filteredBooks.length" class="status-message">Aucun livre trouvé.</p>
      <template v-else>
        <section v-for="group in groups" :key="group.category" class="category-section">
          <div class="section-heading">
            <h2>{{ group.category }}</h2>
          </div>
          <div class="books-grid">
            <BooksDisplay v-for="book in group.books" :key="book.id" :book="book" />
          </div>
        </section>
      </template>
    </main>
    <Footer />
  </div>
</template>
