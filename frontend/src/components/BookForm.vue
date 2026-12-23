<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  addBook,
  updateBook,
  getBook,
  getAuthors,
  getCategories,
  getPublishers,
} from '@/services/BookService'
import { apiError } from '@/services/apiClient'
import BookCover from '@/components/BookCover.vue'
import { connectedUser } from '@/stores/userStore'

const props = defineProps({ bookId: { type: [String, Number], default: null } })
const router = useRouter()
const editing = computed(() => props.bookId != null)
const book = reactive({
  title: '',
  authorId: '',
  categoryId: '',
  publisherId: '',
  pagesCount: '',
  publicationYear: '',
  excerptUrl: '',
  coverUrl: '',
  summary: '',
})
const authors = ref([]),
  categories = ref([]),
  publishers = ref([])
const loading = ref(true),
  saving = ref(false),
  ready = ref(false),
  error = ref('')
const initialUrls = reactive({ coverUrl: '', excerptUrl: '' })
onMounted(async () => {
  try {
    const [a, c, p, existing] = await Promise.all([
      getAuthors(),
      getCategories(),
      getPublishers(),
      editing.value ? getBook(props.bookId) : Promise.resolve(null),
    ])
    authors.value = a.data
    categories.value = c.data
    publishers.value = p.data
    if (existing) {
      for (const key of Object.keys(book)) book[key] = existing.data[key] ?? ''
      book.authorId = existing.data.authorId ?? existing.data.author?.id ?? ''
      book.categoryId = existing.data.categoryId ?? existing.data.category?.id ?? ''
      book.publisherId = existing.data.publisherId ?? existing.data.publisher?.id ?? ''
      initialUrls.coverUrl = book.coverUrl
      initialUrls.excerptUrl = book.excerptUrl
    }
    ready.value = true
  } catch (err) {
    error.value = apiError(err, 'Impossible de charger le formulaire.')
  } finally {
    loading.value = false
  }
})
async function save() {
  if (saving.value || !ready.value || connectedUser.role !== 'admin') return
  error.value = ''
  saving.value = true
  try {
    const payload = {
      title: book.title.trim(),
      summary: book.summary.trim(),
      pagesCount: Number(book.pagesCount),
      publicationYear: Number(book.publicationYear),
      authorId: Number(book.authorId),
      categoryId: Number(book.categoryId),
      publisherId: Number(book.publisherId),
    }
    for (const key of ['coverUrl', 'excerptUrl']) {
      const value = book[key].trim()
      if (value && (!editing.value || value !== initialUrls[key])) payload[key] = value
      // Le validator actuel accepte les URL facultatives, pas nécessairement null.
      else if (!value && editing.value && initialUrls[key])
        throw new Error(
          'La suppression d’une URL nécessite que le validator du backend accepte null. Laissez l’URL existante ou remplacez-la.',
        )
    }
    const { data } = editing.value
      ? await updateBook(props.bookId, payload)
      : await addBook(payload)
    await router.push({
      name: 'book-detail',
      params: { id: editing.value ? props.bookId : data.id },
    })
  } catch (err) {
    error.value = err.response ? apiError(err, 'Impossible d’enregistrer le livre.') : err.message
  } finally {
    saving.value = false
  }
}
</script>
<template>
  <p v-if="loading" class="status-message">Chargement du formulaire…</p>
  <p v-if="error" class="error" role="alert">{{ error }}</p>
  <form v-if="ready" class="book-form" @submit.prevent="save">
    <div class="form-top">
      <div class="form-cover-preview"><BookCover :book="book" /></div>
      <div class="fields">
        <div class="field field-wide">
          <label for="title">Titre</label
          ><input id="title" v-model.trim="book.title" required maxlength="255" />
        </div>
        <div class="field">
          <label for="author">Auteur</label
          ><select id="author" v-model="book.authorId" required>
            <option value="" disabled>Choisir un auteur</option>
            <option v-for="author in authors" :key="author.id" :value="author.id">
              {{ author.firstName }} {{ author.lastName }}
            </option>
          </select>
        </div>
        <div class="field">
          <label for="category">Catégorie</label
          ><select id="category" v-model="book.categoryId" required>
            <option value="" disabled>Choisir une catégorie</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
        </div>
        <div class="field">
          <label for="publisher">Éditeur</label
          ><select id="publisher" v-model="book.publisherId" required>
            <option value="" disabled>Choisir un éditeur</option>
            <option v-for="publisher in publishers" :key="publisher.id" :value="publisher.id">
              {{ publisher.name }}
            </option>
          </select>
        </div>
        <div class="field">
          <label for="pages">Nombre de pages</label
          ><input
            id="pages"
            v-model.number="book.pagesCount"
            type="number"
            min="1"
            step="1"
            required
          />
        </div>
        <div class="field">
          <label for="year">Année d’édition</label
          ><input
            id="year"
            v-model.number="book.publicationYear"
            type="number"
            min="1"
            max="65535"
            step="1"
            required
          />
        </div>
        <div class="field field-wide">
          <label for="cover">URL de la couverture</label
          ><input
            id="cover"
            v-model.trim="book.coverUrl"
            type="url"
            placeholder="https://…"
            pattern="https?://.*"
            :required="editing && !!initialUrls.coverUrl"
          />
        </div>
        <div class="field field-wide">
          <label for="excerpt">URL de l’extrait (PDF)</label
          ><input
            id="excerpt"
            v-model.trim="book.excerptUrl"
            type="url"
            placeholder="https://…"
            pattern="https?://.*"
            :required="editing && !!initialUrls.excerptUrl"
          />
        </div>
      </div>
    </div>
    <div class="form-bottom">
      <label for="summary">Résumé</label
      ><textarea id="summary" v-model.trim="book.summary" rows="6" required />
    </div>
    <p v-if="!authors.length || !categories.length || !publishers.length" class="muted">
      Créez d’abord les auteurs, catégories et éditeurs manquants.
    </p>
    <RouterLink class="text-link" :to="{ name: 'references' }"
      >Gérer les auteurs, catégories et éditeurs</RouterLink
    >
    <div class="actions">
      <button
        class="btn btn-primary"
        :disabled="saving || !authors.length || !categories.length || !publishers.length"
      >
        {{ saving ? 'Enregistrement…' : editing ? 'Enregistrer' : 'Ajouter au catalogue' }}</button
      ><RouterLink
        class="btn btn-secondary"
        :to="editing ? { name: 'book-detail', params: { id: bookId } } : { name: 'books' }"
        >Annuler</RouterLink
      >
    </div>
  </form>
</template>
