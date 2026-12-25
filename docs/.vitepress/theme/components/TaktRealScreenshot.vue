<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { ArrowUpRight } from 'lucide-vue-next'

const props = defineProps<{
  lightSrc: string
  darkSrc: string
  alt: string
  caption?: string
}>()

const { isDark } = useData()

const src = computed(() => withBase(isDark.value ? props.darkSrc : props.lightSrc))
</script>

<template>
  <figure class="takt-rshot">
    <a
      class="takt-rshot__frame"
      :href="src"
      target="_blank"
      rel="noopener"
      :aria-label="'Увеличить · ' + props.alt"
    >
      <img
        :src="src"
        :alt="props.alt"
        loading="lazy"
        decoding="async"
        class="takt-rshot__img"
      />
      <span class="takt-rshot__badge" aria-hidden="true">
        <ArrowUpRight :size="15" />
      </span>
    </a>
    <figcaption v-if="props.caption" class="takt-rshot__caption">
      <span class="takt-rshot__fig">FIG</span>
      <span>{{ props.caption }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.takt-rshot {
  margin: 24px 0 32px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.takt-rshot__frame {
  position: relative;
  display: block;
  cursor: zoom-in;
  border-radius: 14px;
  border: 0;
  box-shadow: var(--takt-shadow-docs-shot);
  overflow: hidden;
  background-color: var(--takt-bg-surface);
  transition: transform 220ms var(--ease-out);
}

.takt-rshot__img {
  display: block;
  width: 100%;
  height: auto;
}

.takt-rshot__badge {
  position: absolute;
  right: 11px;
  bottom: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: var(--takt-glass-dense);
  backdrop-filter: blur(14px) saturate(1.5);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
  border: 0;
  box-shadow: var(--takt-glass-shadow);
  color: var(--takt-text-primary);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out);
}

.takt-rshot__frame:hover .takt-rshot__badge,
.takt-rshot__frame:focus-visible .takt-rshot__badge {
  opacity: 1;
  transform: translateY(0);
}

.takt-rshot__caption {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 9px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--takt-text-muted);
}

.takt-rshot__fig {
  flex-shrink: 0;
  font-family: var(--takt-font-mono);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: var(--takt-accent-text);
}
</style>
