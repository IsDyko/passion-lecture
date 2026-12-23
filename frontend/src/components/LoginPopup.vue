<script setup>
import { nextTick, onMounted, reactive, ref } from 'vue'
import { login, signup } from '@/services/userService'
import { apiError } from '@/services/apiClient'

const emit = defineEmits(['close', 'authenticated'])
const user = reactive({ email: '', username: '', password: '', confirmation: '' })
const registering = ref(false)
const error = ref('')
const loading = ref(false)
const dialog = ref(null)
onMounted(async () => { await nextTick(); dialog.value?.showModal() })

function switchMode() {
  registering.value = !registering.value
  error.value = ''
  user.password = ''
  user.confirmation = ''
}
async function submit() {
  if (loading.value) return
  error.value = ''
  if (registering.value && user.password !== user.confirmation) {
    error.value = 'Les mots de passe ne correspondent pas.'
    return
  }
  loading.value = true
  try {
    const credentials = { email: user.email.trim(), password: user.password }
    if (registering.value) await signup({ ...credentials, username: user.username.trim(), password_confirmation: user.confirmation, passwordConfirmation: user.confirmation })
    else await login(credentials)
    emit('authenticated')
  } catch (err) { error.value = apiError(err, 'Impossible de se connecter pour le moment.') }
  finally { loading.value = false }
}
</script>

<template>
  <Teleport to="body">
    <dialog ref="dialog" class="popup" aria-labelledby="login-title" @cancel.prevent="emit('close')" @click.self="emit('close')">
      <div class="popup-body">
        <button type="button" class="close" aria-label="Fermer" @click="emit('close')">×</button>
        <h2 id="login-title">{{ registering ? 'Créer un compte' : 'Connexion' }}</h2>
        <p class="muted">Retrouvez votre bibliothèque personnelle.</p>
        <form @submit.prevent="submit">
          <template v-if="registering">
            <label for="login-username">Nom d’utilisateur</label>
            <input id="login-username" v-model.trim="user.username" autocomplete="username" required minlength="3" maxlength="50" />
          </template>
          <label for="login-email">Adresse e-mail</label>
          <input id="login-email" v-model="user.email" type="email" autocomplete="email" placeholder="nom@exemple.ch" required autofocus />
          <label for="login-password">Mot de passe</label>
          <input id="login-password" v-model="user.password" type="password" :autocomplete="registering ? 'new-password' : 'current-password'" :minlength="registering ? 8 : undefined" maxlength="128" required />
          <template v-if="registering">
            <label for="login-confirmation">Confirmer le mot de passe</label>
            <input id="login-confirmation" v-model="user.confirmation" type="password" autocomplete="new-password" required />
          </template>
          <p v-if="error" class="error" role="alert">{{ error }}</p>
          <button class="btn btn-primary" type="submit" :disabled="loading">{{ loading ? 'Veuillez patienter…' : registering ? 'Créer mon compte' : 'Se connecter' }}</button>
          <button class="text-link" type="button" :disabled="loading" @click="switchMode">{{ registering ? 'Déjà un compte ? Se connecter' : 'Créer un compte' }}</button>
        </form>
      </div>
    </dialog>
  </Teleport>
</template>
