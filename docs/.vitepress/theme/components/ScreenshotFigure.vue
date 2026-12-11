<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { Maximize2, X } from 'lucide-vue-next'

const props = defineProps<{
  src: string
  alt: string
  caption: string
  badge?: string
}>()

const open = ref(false)

function openModal() {
  open.value = true
}

function closeModal() {
  open.value = false
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    closeModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <figure class="ade-shot-figure">
    <button
      type="button"
      class="ade-shot-trigger"
      :aria-label="`Увеличить скриншот: ${props.alt}`"
      @click="openModal"
    >
      <img
        :src="withBase(props.src)"
        :alt="props.alt"
        class="ade-shot-img"
        decoding="async"
      />
      <span class="ade-shot-zoom-hint">
        <Maximize2 :size="13" />
        Увеличить
      </span>
    </button>
    <figcaption class="ade-shot-caption">
      <span v-if="props.badge" class="ade-shot-badge">{{ props.badge }}</span>
      <span>{{ props.caption }}</span>
    </figcaption>

    <Teleport to="body">
      <div
        v-if="open"
        class="ade-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="props.alt"
        @click.self="closeModal"
      >
        <div class="ade-lightbox-shell">
          <div class="ade-lightbox-bar">
            <span class="ade-lightbox-title">{{ props.caption }}</span>
            <button
              type="button"
              class="ade-lightbox-close"
              aria-label="Закрыть просмотр"
              @click="closeModal"
            >
              <X :size="16" />
              Закрыть
            </button>
          </div>
          <div class="ade-lightbox-body">
            <img :src="withBase(props.src)" :alt="props.alt" class="ade-lightbox-img" />
          </div>
        </div>
      </div>
    </Teleport>
  </figure>
</template>

<style scoped>
.ade-shot-figure {
  margin: 28px 0;
  border: 0;
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  border-radius: 0;
  background: var(--vp-c-bg-elv);
  overflow: hidden;
  box-shadow: none;
}

.ade-shot-trigger {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: #101313;
  cursor: zoom-in;
  text-align: left;
  overflow: hidden;
}

.ade-shot-img {
  display: block;
  width: 100%;
  height: auto;
}

.ade-shot-zoom-hint {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border-radius: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
  color: #ECEBE7;
  background: #161614;
  border: 1px solid #2F2E2A;
  transition: background 140ms ease, color 140ms ease;
}

.ade-shot-trigger:hover .ade-shot-zoom-hint {
  background: var(--takt-accent);
  color: var(--takt-accent-ink);
  border-color: var(--takt-accent);
}

.ade-shot-caption {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
  padding: 14px 18px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.ade-shot-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 0;
  border: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
  color: var(--ade-dev-fg);
  background: var(--ade-dev-bg);
}

.ade-lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(16, 19, 19, 0.88);
}

.ade-lightbox-shell {
  display: flex;
  flex-direction: column;
  max-width: min(1240px, 96vw);
  max-height: 92vh;
  border-radius: 0;
  border: 1px solid #2F2E2A;
  background: #161614;
  overflow: hidden;
}

.ade-lightbox-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 18px;
  border-bottom: 1px solid #2F2E2A;
  color: #ECEBE7;
  font-size: 13px;
}

.ade-lightbox-title {
  font-weight: 500;
  line-height: 1.4;
}

.ade-lightbox-close {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 0;
  border: 1px solid #2F2E2A;
  background: transparent;
  color: #ECEBE7;
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
}

.ade-lightbox-close:hover {
  background: #2F2E2A;
}

.ade-lightbox-body {
  overflow: auto;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ade-lightbox-img {
  display: block;
  max-width: 100%;
  max-height: calc(92vh - 82px);
  width: auto;
  height: auto;
  border-radius: 0;
}
</style>
