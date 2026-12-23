<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import { connectedUser, updateSessionUser, clearSession } from '@/stores/userStore'
import { updateProfile, deleteProfile, logout } from '@/services/userService'
import { apiError } from '@/services/apiClient'

const router = useRouter()
const username = ref(connectedUser.username)
const busy = ref(false)
const error = ref('')
const success = ref('')
const confirmation = ref(null)
watch(() => connectedUser.connected, (connected) => { if (!connected) router.replace({ name: 'home' }) })
async function save() {
  busy.value = true; error.value = ''; success.value = ''
  try {
    const { data } = await updateProfile({ username: username.value.trim() })
    updateSessionUser(data.user ?? data)
    success.value = 'Profil mis à jour.'
  } catch (err) { error.value = apiError(err, 'Impossible de modifier le profil.') }
  finally { busy.value = false }
}
async function signOut() {
  busy.value = true; error.value = ''
  try { await logout(); await router.replace({ name: 'home' }) }
  catch (err) { error.value = apiError(err, 'Impossible de se déconnecter.') }
  finally { busy.value = false }
}
async function removeAccount() {
  busy.value = true; error.value = ''
  try { await deleteProfile(); confirmation.value?.close(); clearSession(); await router.replace({ name: 'home' }) }
  catch (err) { confirmation.value?.close(); error.value = apiError(err, 'Impossible de supprimer le compte.') }
  finally { busy.value = false }
}
</script>
<template>
  <div class="page-shell"><Header />
    <main class="content">
      <div class="page-heading"><h1>Mon compte</h1><p>Gérez votre profil et votre session.</p></div>
      <form class="book-form account-form" @submit.prevent="save">
        <div class="field"><label for="username">Nom d’utilisateur</label><input id="username" v-model.trim="username" required minlength="3" maxlength="50" /></div>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <p v-if="success" class="submit-message success" role="status">{{ success }}</p>
        <div class="actions"><button class="btn btn-primary" :disabled="busy">Enregistrer</button><button type="button" class="btn btn-secondary" :disabled="busy" @click="signOut">Se déconnecter</button></div>
      </form>
      <section class="account-danger"><h2>Supprimer le compte</h2><p class="muted">Votre bibliothèque personnelle sera supprimée. Cette action est définitive.</p><button class="btn btn-danger" :disabled="busy" @click="confirmation?.showModal()">Supprimer mon compte</button></section>
      <dialog ref="confirmation" class="delete-popup" @cancel.prevent="!busy && confirmation?.close()"><h2>Supprimer définitivement votre compte ?</h2><div class="delete-popup-actions"><button class="btn btn-secondary" :disabled="busy" @click="confirmation?.close()">Annuler</button><button class="delete-popup-confirm" :disabled="busy" @click="removeAccount">Confirmer la suppression</button></div></dialog>
    </main><Footer />
  </div>
</template>
