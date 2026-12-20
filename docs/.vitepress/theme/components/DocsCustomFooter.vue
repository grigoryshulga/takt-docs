<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import TaktMiterMark from './TaktMiterMark.vue'
import { TAKT_VERSION } from '../releaseMeta'

const route = useRoute()

const isHome = computed(() => {
  const p = route.path
  return p === '/' || p === '/takt-docs/' || p === '/index.html' || p === '/takt-docs/index.html'
})

const isChangelog = computed(() => route.path.includes('/changelog'))
</script>

<template>
  <footer v-if="!isHome" class="takt-docs-footer">
    <div class="takt-docs-footer-inner">
      <div class="takt-docs-footer-left">
        <TaktMiterMark :size="18" variant="auto" />
        <span v-if="isChangelog">
          Takt Docs &nbsp;·&nbsp; История обновлений &nbsp;·&nbsp; Форк открытого T3 Code (MIT) &nbsp;·&nbsp; {{ TAKT_VERSION }}
        </span>
        <span v-else>
          Takt Docs &nbsp;·&nbsp; Форк открытого T3 Code (MIT) &nbsp;·&nbsp; {{ TAKT_VERSION }}
        </span>
      </div>

      <nav class="takt-docs-footer-right" aria-label="Ссылки футера документации">
        <a :href="withBase('/guide/getting-started')">Быстрый старт</a>
        <a :href="withBase('/guide/workflow')">Рабочий цикл</a>
        <a :href="withBase('/guide/sap-panel')">Панель SAP</a>
        <a v-if="!isChangelog" :href="withBase('/changelog')">Обновления</a>
        <a href="https://t3.codes" target="_blank" rel="noopener noreferrer">t3.codes ↗</a>
      </nav>
    </div>
  </footer>
</template>
