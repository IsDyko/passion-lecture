<script setup>
import { ref, computed, watch } from 'vue'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import {
  getReferences,
  createReference,
  updateReference,
  deleteReference,
} from '@/services/ReferenceService'
import { apiError } from '@/services/apiClient'
const resources = [
  { id: 'authors', label: 'Auteurs' },
  { id: 'categories', label: 'Catégories' },
  { id: 'publishers', label: 'Éditeurs' },
]
const resource = ref('authors'),
  items = ref([]),
  editing = ref(null),
  removing = ref(null),
  dialog = ref(null)
const loading = ref(true),
  busy = ref(false),
  error = ref(''),
  name = ref(''),
  firstname = ref(''),
  lastname = ref('')
const isAuthor = computed(() => resource.value === 'authors')
function reset() {
  editing.value = null
  name.value = ''
  firstname.value = ''
  lastname.value = ''
}
function label(item) {
  return isAuthor.value ? `${item.firstName ?? ''} ${item.lastName ?? ''}`.trim() : item.name
}
let version = 0
async function load() {
  const current = ++version
  loading.value = true
  error.value = ''
  items.value = []
  reset()
  try {
    const { data } = await getReferences(resource.value)
    if (current === version) items.value = data
  } catch (err) {
    if (current === version) error.value = apiError(err, 'Impossible de charger le référentiel.')
  } finally {
    if (current === version) loading.value = false
  }
}
watch(resource, load, { immediate: true })
function edit(item) {
  editing.value = item.id
  name.value = item.name ?? ''
  firstname.value = item.firstName ?? ''
  lastname.value = item.lastName ?? ''
}
async function save() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  const payload = isAuthor.value
    ? { firstname: firstname.value.trim(), lastname: lastname.value.trim() }
    : { name: name.value.trim() }
  try {
    if (editing.value !== null) await updateReference(resource.value, editing.value, payload)
    else await createReference(resource.value, payload)
    await load()
  } catch (err) {
    error.value = apiError(err, 'Impossible d’enregistrer cet élément.')
  } finally {
    busy.value = false
  }
}
function askRemove(item) {
  removing.value = item
  dialog.value?.showModal()
}
async function remove() {
  if (!removing.value || busy.value) return
  busy.value = true
  error.value = ''
  try {
    await deleteReference(resource.value, removing.value.id)
    dialog.value?.close()
    removing.value = null
    await load()
  } catch (err) {
    dialog.value?.close()
    removing.value = null
    error.value = apiError(err, 'Impossible de supprimer cet élément.')
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <div class="page-shell">
    <Header />
    <main class="content">
      <RouterLink class="back-link" :to="{ name: 'books' }">← Retour au catalogue</RouterLink>
      <div class="page-heading">
        <h1>Référentiels</h1>
        <p>Gérez les auteurs, catégories et éditeurs du catalogue.</p>
      </div>
      <div class="reference-tabs" role="group" aria-label="Référentiel à gérer">
        <button
          v-for="item in resources"
          :key="item.id"
          class="btn"
          :class="resource === item.id ? 'btn-primary' : 'btn-secondary'"
          :aria-pressed="resource === item.id"
          :disabled="busy"
          @click="resource = item.id"
        >
          {{ item.label }}
        </button>
      </div>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <form class="book-form reference-form" @submit.prevent="save">
        <h2>{{ editing === null ? 'Ajouter' : 'Modifier' }}</h2>
        <div v-if="isAuthor" class="fields">
          <div class="field">
            <label for="firstname">Prénom</label
            ><input id="firstname" v-model.trim="first_name" required maxlength="100" />
          </div>
          <div class="field">
            <label for="lastname">Nom</label
            ><input id="lastname" v-model.trim="lastname" required maxlength="100" />
          </div>
        </div>
        <div v-else class="field">
          <label for="name">Nom</label
          ><input id="name" v-model.trim="name" required maxlength="100" />
        </div>
        <div class="detail-actions">
          <button class="btn btn-primary" :disabled="busy || loading">Enregistrer</button
          ><button
            v-if="editing !== null"
            type="button"
            class="btn btn-secondary"
            :disabled="busy"
            @click="reset"
          >
            Annuler
          </button>
        </div>
      </form>
      <p v-if="loading" class="status-message">Chargement…</p>
      <p v-else-if="!items.length" class="status-message">Aucun élément.</p>
      <div v-else class="reference-list">
        <div v-for="item in items" :key="item.id" class="reference-row">
          <strong>{{ label(item) }}</strong>
          <div class="detail-actions">
            <button class="text-link" :disabled="busy" @click="edit(item)">Modifier</button
            ><button class="text-link danger-text" :disabled="busy" @click="askRemove(item)">
              Supprimer
            </button>
          </div>
        </div>
      </div>
      <dialog ref="dialog" class="delete-popup" @cancel.prevent="!busy && dialog?.close()">
        <h2>Supprimer cet élément ?</h2>
        <p>
          {{ removing ? label(removing) : '' }}. La suppression peut être refusée si des livres y
          sont associés.
        </p>
        <div class="delete-popup-actions">
          <button class="btn btn-secondary" :disabled="busy" @click="dialog?.close()">
            Annuler</button
          ><button class="delete-popup-confirm" :disabled="busy" @click="remove">Supprimer</button>
        </div>
      </dialog>
    </main>
    <Footer />
  </div>
</template>
