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
      <span class="takt-rvid__badge" aria-hidden="true">
        <span class="takt-rvid__dot" />
        <span>GIF</span>
      </span>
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

.takt-rvid__badge {
  position: absolute;
  top: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(15, 15, 14, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.2px;
  color: #edf0ee;
}

.takt-rvid__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: #d2a348;
}

.takt-rvid__caption {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}
</style>
