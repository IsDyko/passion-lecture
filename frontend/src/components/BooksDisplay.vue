<script setup>
import BookCover from '@/components/BookCover.vue'
defineProps({
  book: {
    type: Object,
    required: true,
  },
  showDate: {
    type: Boolean,
    default: false,
  },
})

// Formate la date ISO en date locale francophone suisse (JJ.MM.AAAA)
const formatDate = (date) => {
  if (!date || Number.isNaN(Date.parse(date))) {
    return 'Date d’ajout inconnue'
  }

  return (
    'Ajouté le ' +
    new Date(date).toLocaleDateString('fr-CH', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      timeZone: 'Europe/Zurich',
    })
  )
}
</script>

<template>
  <div class="book">
    <RouterLink
      class="book-link"
      :to="
        book && book.id != null
          ? { name: 'book-detail', params: { id: book.id } }
          : { name: 'books' }
      "
    >
      <article class="card">
        <div class="cover">
          <BookCover :book="book" />
        </div>

        <div class="info">
          <h3>{{ book.title }}</h3>
          <p>{{ book.author?.firstName }} {{ book.author?.lastName }}</p>
          <p v-if="showDate" class="date">{{ formatDate(book.createdAt) }}</p>
        </div>
      </article>
    </RouterLink>
  </div>
</template>
