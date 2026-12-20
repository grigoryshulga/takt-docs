<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  videoSrc: string
  posterSrc: string
  alt: string
  caption?: string
}>()

const reducedMotion = ref(false)

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
</script>

<template>
  <figure class="takt-rvid">
    <div class="takt-rvid__frame">
      <video
        v-if="!reducedMotion"
        :src="withBase(props.videoSrc)"
        :poster="withBase(props.posterSrc)"
        :aria-label="props.alt"
        autoplay
        loop
        muted
        playsinline
        preload="metadata"
        class="takt-rvid__media"
      />
      <img
        v-else
        :src="withBase(props.posterSrc)"
        :alt="props.alt"
        loading="lazy"
        decoding="async"
        class="takt-rvid__media"
      />
    </div>
    <figcaption v-if="props.caption" class="takt-rvid__caption">
      {{ props.caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
.takt-rvid {
  margin: 20px 0 28px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.takt-rvid__frame {
  position: relative;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background-color: #0d0d0c;
  box-shadow: var(--takt-shadow-docs-shot);
  overflow: hidden;
}

.takt-rvid__media {
  display: block;
  width: 100%;
  height: auto;
}

.takt-rvid__caption {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}
</style>
