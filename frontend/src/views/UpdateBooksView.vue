<script setup>
import { useRoute } from 'vue-router'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import BookForm from '@/components/BookForm.vue'
const route = useRoute()
</script>
<template>
  <div class="update-books-page page-shell"><Header /><main class="content">
    <div class="page-heading"><h1>Modifier un livre</h1><p>Actualisez les informations de cet ouvrage.</p></div>
    <BookForm :key="route.params.id" :book-id="route.params.id" />
  </main><Footer /></div>
</template>
