<script setup>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import BookForm from '@/components/BookForm.vue'
</script>
<template>
  <div class="add-page page-shell"><Header /><main class="content">
    <div class="page-heading"><h1>Ajouter un livre</h1><p>Renseignez les informations de votre ouvrage.</p></div>
    <BookForm />
  </main><Footer /></div>
</template>
