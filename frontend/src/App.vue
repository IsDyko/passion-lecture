<script setup>
import { watch } from 'vue'
import { useRouter } from 'vue-router'
import { connectedUser } from '@/stores/userStore'
const router = useRouter()
watch(() => connectedUser.connected, (connected) => {
  if (!connected && (router.currentRoute.value.meta.requiresAuth || router.currentRoute.value.meta.requiresAdmin)) router.replace({ name: 'home' })
})
</script>
<template>
  <RouterView />
</template>
