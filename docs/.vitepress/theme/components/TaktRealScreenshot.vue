<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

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
    <div class="takt-rshot__frame">
      <img
        :src="src"
        :alt="props.alt"
        loading="lazy"
        decoding="async"
        class="takt-rshot__img"
      />
    </div>
    <figcaption v-if="props.caption" class="takt-rshot__caption">
      {{ props.caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
.takt-rshot {
  margin: 20px 0 28px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.takt-rshot__frame {
  border-radius: 14px;
  border: 1px solid var(--takt-border-default);
  box-shadow: var(--takt-shadow-docs-shot);
  overflow: hidden;
  background-color: var(--takt-bg-surface);
}

.takt-rshot__img {
  display: block;
  width: 100%;
  height: auto;
}

.takt-rshot__caption {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}
</style>
