import { nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

/**
 * Tracks the active button inside a horizontal tab/pill container and exposes
 * CSS custom properties (--pill-x, --pill-w) for a borderless critically-damped
 * gliding indicator without FOUC or hydration jump — including v-if/v-else mounts.
 */
export function useGlidePill(
  containerRef: Ref<HTMLElement | undefined>,
  activeWatch: () => unknown,
  selector = '[aria-pressed="true"], [aria-selected="true"], .is-active'
) {
  const ready = ref(false)
  let observer: ResizeObserver | undefined
  let observedEl: HTMLElement | undefined
  let raf = 0

  function measure() {
    const root = containerRef.value
    if (!root) return
    const active = root.querySelector<HTMLElement>(selector)
    if (!active || !active.offsetWidth) {
      root.style.setProperty('--pill-w', '0px')
      return
    }
    root.style.setProperty('--pill-x', `${active.offsetLeft.toFixed(1)}px`)
    root.style.setProperty('--pill-w', `${active.offsetWidth.toFixed(1)}px`)
    if (!ready.value || !root.hasAttribute('data-glide-ready')) {
      requestAnimationFrame(() => {
        ready.value = true
        root.setAttribute('data-glide-ready', 'true')
      })
    }
  }

  function schedule() {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(measure)
  }

  function bindObserver(el: HTMLElement | undefined) {
    if (observedEl === el) return
    observer?.disconnect()
    observedEl = el
    if (el && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(schedule)
      observer.observe(el)
    }
  }

  onMounted(() => {
    bindObserver(containerRef.value)
    measure()
    document.fonts?.ready.then(schedule)
  })

  watch(containerRef, async (el) => {
    await nextTick()
    bindObserver(el)
    measure()
  })

  watch(activeWatch, async () => {
    await nextTick()
    bindObserver(containerRef.value)
    measure()
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    observer?.disconnect()
  })

  return { ready, refresh: measure }
}
