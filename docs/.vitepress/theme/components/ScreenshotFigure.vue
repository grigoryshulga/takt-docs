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
  margin: 22px 0;
  border: 1px solid var(--vp-c-border);
  border-radius: 14px;
  background: var(--vp-c-bg-elv);
  overflow: hidden;
  box-shadow: var(--ade-panel-shadow);
}

.ade-shot-trigger {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: var(--ade-panel-bg);
  cursor: zoom-in;
  text-align: left;
  overflow: hidden;
}

.ade-shot-img {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 220ms ease;
}

.ade-shot-trigger:hover .ade-shot-img {
  transform: scale(1.008);
}

.ade-shot-zoom-hint {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #f8fafc;
  background: rgba(9, 11, 15, 0.82);
  border: 1px solid rgba(148, 163, 184, 0.28);
  backdrop-filter: blur(8px);
  opacity: 0.9;
  transition: opacity 150ms ease, background 150ms ease;
}

.ade-shot-trigger:hover .ade-shot-zoom-hint {
  opacity: 1;
  background: rgba(5, 150, 105, 0.92);
  border-color: rgba(52, 211, 153, 0.55);
}

.ade-shot-caption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 11px 16px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.ade-shot-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
  color: var(--ade-dev-fg);
  background: var(--ade-dev-bg);
  border: 1px solid var(--ade-dev-border);
}

.ade-lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(5, 8, 13, 0.86);
  backdrop-filter: blur(8px);
}

.ade-lightbox-shell {
  display: flex;
  flex-direction: column;
  max-width: min(1240px, 96vw);
  max-height: 92vh;
  border-radius: 14px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: #0b0e14;
  overflow: hidden;
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.7);
}

.ade-lightbox-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.16);
  color: #e2e8f0;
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
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(255, 255, 255, 0.06);
  color: #f8fafc;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
}

.ade-lightbox-close:hover {
  background: rgba(255, 255, 255, 0.14);
}

.ade-lightbox-body {
  overflow: auto;
  padding: 12px;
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
  border-radius: 8px;
}
</style>
