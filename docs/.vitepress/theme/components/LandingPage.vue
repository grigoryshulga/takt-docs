<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import LandingHero from './LandingHero.vue'
import LandingT3Carousel from './LandingT3Carousel.vue'
import LandingComparison from './LandingComparison.vue'
import LandingSapStage from './LandingSapStage.vue'
import LandingLifecycle from './LandingLifecycle.vue'
import EditorialFooter from './EditorialFooter.vue'

type TintKey = 'hero' | 't3' | 'comparison' | 'sap' | 'lifecycle'

const VALID_TINTS: ReadonlySet<TintKey> = new Set(['hero', 't3', 'comparison', 'sap', 'lifecycle'])

const rootRef = ref<HTMLElement | null>(null)
const activeTint = ref<TintKey>('hero')

let tintObserver: IntersectionObserver | null = null

onMounted(() => {
  const el = rootRef.value
  if (!el) return

  const tintSections = Array.from(el.querySelectorAll<HTMLElement>('[data-tint]'))
  if (typeof IntersectionObserver !== 'undefined' && tintSections.length) {
    const ratios = new Map<Element, number>()

    tintObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let bestSection: Element | null = null
        let bestRatio = 0
        for (const [sec, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestSection = sec
          }
        }
        if (bestSection) {
          const key = bestSection.getAttribute('data-tint') as TintKey | null
          if (key && VALID_TINTS.has(key)) {
            activeTint.value = key
          }
        }
      },
      {
        threshold: [0, 0.15, 0.35, 0.55, 0.75],
        rootMargin: '-12% 0px -28% 0px',
      }
    )

    for (const section of tintSections) {
      tintObserver.observe(section)
    }
  }
})

onBeforeUnmount(() => {
  tintObserver?.disconnect()
})
</script>

<template>
  <div ref="rootRef" class="takt-landing" :data-active-tint="activeTint">
    <main class="takt-landing__main">
      <LandingHero />
      <LandingSapStage />
      <LandingLifecycle />
      <LandingT3Carousel />
      <LandingComparison />
    </main>
    <EditorialFooter />
  </div>
</template>

<style scoped>
.takt-landing {
  font-family: var(--takt-font-sans);
  color: var(--takt-text-primary);
  width: 100%;
  min-height: 100vh;
  overflow-x: clip;
  background-color: var(--takt-tint-hero);
  background-image: var(--takt-paper-grain);
  background-repeat: repeat;
  background-size: 200px 200px;
  background-attachment: fixed;
  transition: background-color 620ms var(--ease-out);
}

.takt-landing[data-active-tint='t3'] {
  background-color: var(--takt-tint-t3);
}

.takt-landing[data-active-tint='comparison'] {
  background-color: var(--takt-tint-comparison);
}

.takt-landing[data-active-tint='sap'] {
  background-color: var(--takt-tint-sap);
}

.takt-landing[data-active-tint='lifecycle'] {
  background-color: var(--takt-tint-lifecycle);
}

.takt-landing__main {
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .takt-landing {
    transition: none;
  }
}
</style>
