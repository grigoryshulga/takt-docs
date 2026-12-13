<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'

const { page } = useData()
const route = useRoute()

const sectionLabel = computed(() => {
  if (route.path.includes('/t3code/')) return 'Платформа T3 Code'
  if (route.path.includes('/guide/')) return 'Руководство'
  return 'Справочник'
})

const pageTitle = computed(() => page.value.title || '')
</script>

<template>
  <div v-if="pageTitle" class="takt-doc-breadcrumb" aria-label="Раздел документации">
    <span>{{ sectionLabel }}</span>
    <template v-if="pageTitle !== sectionLabel">
      <span class="takt-doc-breadcrumb-sep">/</span>
      <span>{{ pageTitle }}</span>
    </template>
  </div>
</template>
