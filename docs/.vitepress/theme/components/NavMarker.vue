<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const marker = ref<HTMLElement>()
const progress = ref(0)
let observer: ResizeObserver | undefined
let menu: HTMLElement | null = null
let raf = 0

const isHome = computed(() => {
  const p = route.path
  return p === '/' || p === '/takt-docs/' || p === '/index.html' || p === '/takt-docs/index.html'
})

function syncScroll() {
  if (typeof window === 'undefined') return
  const y = window.scrollY
  document.documentElement.toggleAttribute('data-takt-scrolled', y > 14)

  if (isHome.value) {
    progress.value = 0
    return
  }
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 40 ? Math.min(1, Math.max(0, y / max)) : 0
}

function position() {
  const line = marker.value
  if (!line || !menu) return
  const parent = line.parentElement
  if (!parent) return
  const current = menu.querySelector<HTMLElement>('.VPNavBarMenuLink.active, .active')
  if (!current || !current.offsetWidth) {
    line.style.opacity = '0'
    return
  }
  const left = current.getBoundingClientRect().left - parent.getBoundingClientRect().left
  line.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`
  line.style.width = `${current.offsetWidth.toFixed(1)}px`
  line.style.opacity = '1'
}

function schedulePosition() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    position()
    syncScroll()
  })
}

onMounted(() => {
  syncScroll()
  window.addEventListener('scroll', syncScroll, { passive: true })

  menu = marker.value?.parentElement?.querySelector('.VPNavBarMenu') ?? null
  if (menu && marker.value?.parentElement) {
    observer = new ResizeObserver(schedulePosition)
    observer.observe(menu)
    observer.observe(marker.value.parentElement)
    schedulePosition()
    document.fonts?.ready.then(schedulePosition)
  }
})

watch(() => route.path, schedulePosition, { flush: 'post' })

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  observer?.disconnect()
  window.removeEventListener('scroll', syncScroll)
  document.documentElement.removeAttribute('data-takt-scrolled')
})
</script>

<template>
  <span ref="marker" class="nav-marker" aria-hidden="true" />
  <span
    v-if="!isHome && progress > 0.005"
    class="read-rail"
    aria-hidden="true"
    :style="{ transform: `scaleX(${progress.toFixed(4)})` }"
  />
  <!-- Zero-JS Progressive Blur Curtain below scrolled frosted glass header -->
  <div class="takt-pblur" aria-hidden="true">
    <span class="takt-pblur__l1" />
    <span class="takt-pblur__l2" />
    <span class="takt-pblur__l3" />
    <span class="takt-pblur__l4" />
  </div>
</template>

<style scoped>
.nav-marker {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 1px;
  width: 0;
  opacity: 0;
  background: var(--takt-accent);
  pointer-events: none;
  transition:
    transform 280ms var(--ease-out),
    width 280ms var(--ease-out),
    opacity 180ms ease;
}

.read-rail {
  position: fixed;
  left: 0;
  top: calc(var(--vp-nav-height) - 1px);
  width: 100%;
  height: 1px;
  background: var(--takt-accent);
  opacity: 0.72;
  transform-origin: left center;
  pointer-events: none;
  z-index: 42;
}

@media (max-width: 767px) {
  .nav-marker {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-marker {
    transition: none;
  }
}
</style>
