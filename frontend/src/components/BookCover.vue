<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({ book: { type: Object, required: true }, eager: Boolean })
const source = computed(() => props.book.coverUrl || '')
const failed = ref(false)
watch(source, () => { failed.value = false })
</script>

<template>
  <img v-if="source && !failed" :src="source" :alt="`Couverture de ${book.title}`"
    :loading="eager ? 'eager' : 'lazy'" referrerpolicy="no-referrer" @error="failed = true" />
  <div v-else class="cover-empty"><span>{{ book.title }}</span></div>
</template>
