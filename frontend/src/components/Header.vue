<script setup>
import { ref } from 'vue'
import LoginPopup from '@/components/LoginPopup.vue'
import { connectedUser } from '@/stores/userStore'

defineProps({
  connected: { type: Boolean, default: undefined },
  username: { type: String, default: undefined },
})

const emit = defineEmits(['open-login'])
const showLogin = ref(false)

const onLoginSuccess = () => { showLogin.value = false }

// Ouvre la popup de connexion
const openLogin = () => {
  showLogin.value = true
  emit('open-login')
}
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <RouterLink :to="{ name: 'home' }" class="brand-link" aria-label="Passion Lecture — accueil">
        <svg class="brand-mark" width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 8.5C12.5 5.5 7.5 5.5 3.5 7v17c4-1.5 9-1.5 12.5 1.5 3.5-3 8.5-3 12.5-1.5V7C24.5 5.5 19.5 5.5 16 8.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M16 8.5v17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <span>Passion Lecture</span>
      </RouterLink>
      <nav class="topbar-nav" aria-label="Navigation principale">
        <RouterLink class="topbar-link" :to="{ name: 'home' }">Accueil</RouterLink>
        <RouterLink class="topbar-link" :to="{ name: 'books' }">Catalogue</RouterLink>
        <RouterLink v-if="connected ?? connectedUser.connected" class="topbar-link" :to="{ name: 'mybooks' }">Mes livres</RouterLink>
      </nav>
      <RouterLink v-if="connectedUser.connected" class="user-link" :to="{ name: 'account' }">
        <span class="avatar" aria-hidden="true">{{ (username ?? connectedUser.username ?? '?').slice(0, 1).toUpperCase() }}</span>
        <span class="user-name">{{ username ?? connectedUser.username }}</span>
      </RouterLink>
      <button v-else type="button" class="login-link" @click="openLogin">Connexion</button>
    </div>
    <LoginPopup v-if="showLogin" @close="showLogin = false" @authenticated="onLoginSuccess" />
  </header>
</template>
