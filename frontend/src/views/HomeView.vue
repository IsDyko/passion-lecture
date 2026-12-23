<script setup>
import BookCover from '@/components/BookCover.vue'
import { onMounted, ref } from 'vue'
import BooksDisplay from '../components/BooksDisplay.vue'
import { getBooks } from '@/services/BookService'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

const books = ref([])
const loading = ref(true)
const error = ref('')

// Récupère les livres et les trie par date d'ajout décroissante
onMounted(async () => {
  try {
    const response = await getBooks()
    books.value = [...response.data].reverse().sort((a, b) => {
      const dateA = Date.parse(a.createdAt)
      const dateB = Date.parse(b.createdAt)

      if (Number.isNaN(dateA) && Number.isNaN(dateB)) return 0
      if (Number.isNaN(dateA)) return 1
      if (Number.isNaN(dateB)) return -1

      return dateB - dateA
    })
  } catch (err) {
    error.value = 'Impossible de charger les livres pour le moment.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="home-page page-shell">
    <Header />
    <main class="content home-content">
      <section class="hero">
        <div class="hero-copy">
          <h1>Le plaisir de lire.</h1>
          <p>
            De nouvelles histoires à découvrir, des livres à retrouver et une bibliothèque à
            construire au fil de vos lectures.
          </p>
          <RouterLink class="btn btn-primary" :to="{ name: 'books' }"
            >Explorer le catalogue <span aria-hidden="true">›</span></RouterLink
          >
        </div>
        <div v-if="books.length" class="hero-feature">
          <RouterLink
            :to="{ name: 'book-detail', params: { id: books[0].id } }"
            class="featured-link"
          >
            <div class="featured-cover">
              <BookCover :book="books[0]" eager />
            </div>
            <div class="featured-copy">
              <span class="muted">Dernier ajout</span>
              <h2>{{ books[0].title }}</h2>
              <p>{{ books[0].author?.firstName }} {{ books[0].author?.lastName }}</p>
              <span class="text-link">Voir le livre ›</span>
            </div>
          </RouterLink>
        </div>
      </section>
      <section class="latest-section">
        <div class="section-heading">
          <div>
            <h2>Derniers ajouts</h2>
            <p>Les nouveautés de la bibliothèque.</p>
          </div>
          <RouterLink class="text-link" :to="{ name: 'books' }"
            >Tout voir <span aria-hidden="true">›</span></RouterLink
          >
        </div>
        <p v-if="loading" class="status-message" role="status">Chargement des livres...</p>
        <p v-else-if="error" class="status-message" role="alert">{{ error }}</p>
        <p v-else-if="!books.length" class="status-message">Aucun livre pour le moment.</p>
        <div v-else class="books-grid">
          <BooksDisplay v-for="book in books.slice(0, 5)" :key="book.id" :book="book" show-date />
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>
