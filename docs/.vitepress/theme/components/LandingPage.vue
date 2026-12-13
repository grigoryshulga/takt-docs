<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import LandingNavbar from './LandingNavbar.vue'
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
let revealObserver: IntersectionObserver | null = null
let rafId: number | null = null
let removeScrollListeners: (() => void) | null = null

onMounted(() => {
  const el = rootRef.value
  if (!el) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // 1. Flat scroll-tint observer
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

  // 2. Subtle first-appearance reveal for sections below hero
  const revealSections = Array.from(el.querySelectorAll<HTMLElement>('section[data-tint]:not([data-tint="hero"])'))
  if (reducedMotion || typeof IntersectionObserver === 'undefined') {
    for (const s of revealSections) s.classList.add('is-revealed')
  } else {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            revealObserver?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    )
    for (const s of revealSections) {
      revealObserver.observe(s)
    }
  }

  // 3. Subtle GPU-accelerated scroll parallax (--takt-p in [-1, 1]) between sections
  if (!reducedMotion) {
    const parallaxTargets = Array.from(
      el.querySelectorAll<HTMLElement>('section[data-tint], footer.takt-efoot')
    )

    const updateParallax = () => {
      rafId = null
      const vh = window.innerHeight || 900
      const isMobile = window.innerWidth <= 768

      for (const node of parallaxTargets) {
        if (isMobile) {
          node.style.setProperty('--takt-p', '0')
          continue
        }
        const rect = node.getBoundingClientRect()
        const center = rect.top + rect.height * 0.5
        // Normalized offset from viewport center, clamped to [-1, 1]
        const raw = (center - vh * 0.5) / (vh * 0.85)
        const clamped = Math.max(-1, Math.min(1, raw))
        node.style.setProperty('--takt-p', clamped.toFixed(4))
      }
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax)
      }
    }

    updateParallax()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    removeScrollListeners = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }
})

onBeforeUnmount(() => {
  tintObserver?.disconnect()
  revealObserver?.disconnect()
  if (rafId !== null) window.cancelAnimationFrame(rafId)
  removeScrollListeners?.()
})
</script>

<template>
  <div ref="rootRef" class="takt-landing" :data-active-tint="activeTint">
    <LandingNavbar />
    <main class="takt-landing__main">
      <LandingHero />
      <LandingT3Carousel />
      <LandingComparison />
      <LandingSapStage />
      <LandingLifecycle />
    </main>
    <EditorialFooter />
  </div>
</template>

<style scoped>
.takt-landing {
  width: 100%;
  min-height: 100vh;
  background-color: var(--takt-tint-hero);
  background-image: var(--takt-paper-grain);
  background-repeat: repeat;
  background-size: 200px 200px;
  background-attachment: fixed;
  transition: background-color 600ms ease;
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

/* Subtle section entrance: already readable by default, glides smoothly into place */
.takt-landing__main :deep(section[data-tint]:not([data-tint='hero'])) {
  opacity: 0.92;
  transition: opacity 520ms cubic-bezier(0.22, 1, 0.36, 1);
}

.takt-landing__main :deep(section[data-tint]:not([data-tint='hero']).is-revealed) {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .takt-landing,
  .takt-landing__main :deep(section[data-tint]) {
    transition: none;
    opacity: 1;
  }
}
</style>
