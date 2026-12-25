<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'

const props = defineProps<{
  zone: 'local' | 'gate' | 'sap'
  stepNum: string
  manualVersion: number
}>()

const emit = defineEmits<{
  (e: 'cycle'): void
}>()

const { isDark } = useData()

const TOTAL_FRAMES = 21 // f00..f15 lid sweep (0°..80°), f16..f20 button press + emerald confirmation
const OPEN_FRAME = 15
const ENGAGED_FRAME = 20

const rootEl = ref<HTMLElement | null>(null)
const canvasEl = ref<HTMLCanvasElement | null>(null)
const canvasReady = ref(false)
const displayFrame = ref(0)

// Animation state (plain mutable values for locked 60fps RAF loop)
let currentPos = 0
let targetPos = 0
let manualOverride = false
let lastManualScrollY = 0
let rafId: number | null = null
let reducedMotion = false
let preloaded = false
let io: IntersectionObserver | null = null
const bitmaps: Array<HTMLImageElement | null> = Array(TOTAL_FRAMES).fill(null)

function frameUrl(idx: number) {
  const n = Math.max(0, Math.min(TOTAL_FRAMES - 1, idx))
  return withBase(`/media/interlock/f${String(n).padStart(2, '0')}.webp`)
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}

function smoothstep(t: number) {
  const c = clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}

function drawFrame(idx: number) {
  const canvas = canvasEl.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let img = bitmaps[idx]
  if (!img || !img.complete || img.naturalWidth === 0) {
    // Fall back to nearest already-decoded frame so scrubbing never flickers
    for (let d = 1; d < TOTAL_FRAMES; d++) {
      const lo = idx - d >= 0 ? bitmaps[idx - d] : null
      if (lo && lo.complete && lo.naturalWidth > 0) {
        img = lo
        break
      }
      const hi = idx + d < TOTAL_FRAMES ? bitmaps[idx + d] : null
      if (hi && hi.complete && hi.naturalWidth > 0) {
        img = hi
        break
      }
    }
  }
  if (!img || !img.complete || img.naturalWidth === 0) return

  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  if (!canvasReady.value) canvasReady.value = true
}

function preloadSequence() {
  if (preloaded || typeof window === 'undefined') return
  preloaded = true
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      if (Math.round(currentPos) === i || !canvasReady.value) {
        drawFrame(Math.round(currentPos))
      }
    }
    img.src = frameUrl(i)
    bitmaps[i] = img
  }
}

function computeScrollTarget(): number {
  const el = rootEl.value
  if (!el || typeof window === 'undefined') return 0
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight || 800
  const centerY = rect.top + rect.height * 0.5
  // Lid begins lifting as unit enters lower 92% of viewport and reaches full 80° by center-reading position (44%)
  const raw = (vh * 0.92 - centerY) / (vh * 0.48)
  return smoothstep(raw) * OPEN_FRAME
}

function zoneTargetFrame(zone: 'local' | 'gate' | 'sap'): number {
  if (zone === 'sap') return ENGAGED_FRAME
  if (zone === 'gate') return OPEN_FRAME
  return 0
}

function scheduleTick() {
  if (rafId !== null || typeof window === 'undefined') return
  rafId = window.requestAnimationFrame(tick)
}

function tick() {
  rafId = null
  const diff = targetPos - currentPos
  if (reducedMotion || Math.abs(diff) < 0.04) {
    currentPos = targetPos
  } else {
    // Critically damped tactile weight — smooths mouse wheel notches cleanly
    currentPos += diff * 0.16
    scheduleTick()
  }
  const rounded = clamp(Math.round(currentPos), 0, TOTAL_FRAMES - 1)
  if (rounded !== displayFrame.value || !canvasReady.value) {
    displayFrame.value = rounded
    drawFrame(rounded)
  }
}

function onScroll() {
  if (reducedMotion) return
  if (manualOverride) {
    // Stay locked to explicit step click until user intentionally scrolls again (> 32px)
    if (Math.abs(window.scrollY - lastManualScrollY) < 32) return
    manualOverride = false
  }
  if (props.zone === 'sap') {
    // Keep button engaged while step 05 is explicitly active; scrolling back up lifts off only when exiting
    targetPos = ENGAGED_FRAME
  } else if (props.zone === 'gate') {
    targetPos = Math.max(OPEN_FRAME * 0.72, computeScrollTarget())
  } else {
    targetPos = computeScrollTarget()
  }
  scheduleTick()
}

// React when user clicks a step, zone, or the hardware itself
watch(
  () => [props.zone, props.manualVersion] as const,
  ([zone, manualVer], prev) => {
    const wasManualClick = prev && manualVer !== prev[1]
    if (wasManualClick) {
      manualOverride = true
      lastManualScrollY = typeof window !== 'undefined' ? window.scrollY : 0
      targetPos = zoneTargetFrame(zone)
    } else if (zone === 'sap') {
      targetPos = ENGAGED_FRAME
    } else if (zone === 'gate') {
      targetPos = OPEN_FRAME
    } else if (!manualOverride) {
      targetPos = reducedMotion ? 0 : computeScrollTarget()
    }
    preloadSequence()
    scheduleTick()
  }
)

const hardwarePhase = computed<'locked' | 'opening' | 'armed' | 'engaged'>(() => {
  if (displayFrame.value >= 17) return 'engaged'
  if (displayFrame.value >= 13) return 'armed'
  if (displayFrame.value >= 2) return 'opening'
  return 'locked'
})

const statusLabel = computed(() => {
  if (hardwarePhase.value === 'engaged') return 'Активировано в DEV · Пост-ATC OK'
  if (hardwarePhase.value === 'armed') return 'Предохранитель открыт · Подтверждение разработчика'
  if (hardwarePhase.value === 'opening') return 'Подготовка SAP PR · Запись заблокирована'
  return 'Предохранитель закрыт · 0 записей в SAP'
})

const actionHint = computed(() => {
  if (props.zone === 'sap') return 'Нажмите, чтобы закрыть крышку'
  if (props.zone === 'gate') return 'Нажмите, чтобы активировать в DEV'
  return 'Нажмите или прокрутите, чтобы открыть крышку'
})

onMounted(() => {
  reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

  if (rootEl.value && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preloadSequence()
          if (!reducedMotion && !manualOverride && props.zone === 'local') {
            targetPos = computeScrollTarget()
            scheduleTick()
          }
          io?.disconnect()
          io = null
        }
      },
      { rootMargin: '640px 0px' }
    )
    io.observe(rootEl.value)
  } else {
    preloadSequence()
  }

  // Sync initial frame cleanly on mount
  targetPos = reducedMotion
    ? zoneTargetFrame(props.zone)
    : props.zone === 'local'
      ? computeScrollTarget()
      : zoneTargetFrame(props.zone)
  currentPos = targetPos
  displayFrame.value = clamp(Math.round(currentPos), 0, TOTAL_FRAMES - 1)

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId !== null) window.cancelAnimationFrame(rafId)
  io?.disconnect()
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  }
})
</script>

<template>
  <div ref="rootEl" class="interlock" :class="[`is-${hardwarePhase}`, { 'is-dark': isDark }]">
    <button
      type="button"
      class="interlock__stage"
      :aria-label="`${statusLabel}. ${actionHint}`"
      @click="emit('cycle')"
    >
      <span class="interlock__viewport" aria-hidden="true">
        <img
          class="interlock__fallback"
          :class="{ 'is-hidden': canvasReady }"
          :src="frameUrl(displayFrame)"
          alt=""
          width="960"
          height="720"
          loading="lazy"
          decoding="async"
        />
        <canvas
          ref="canvasEl"
          class="interlock__canvas"
          width="960"
          height="720"
        />
      </span>
    </button>
  </div>
</template>

<style scoped>
.interlock {
  position: relative;
  isolation: isolate;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Precision Swiss registration dot matrix matching Hero TaktStack */
.interlock::before {
  content: '';
  position: absolute;
  inset: -2% -3%;
  z-index: -1;
  background: radial-gradient(currentColor 0.75px, transparent 1px) center / 18px 18px;
  mask-image: radial-gradient(ellipse 68% 66% at 50% 48%, black 22%, transparent 74%);
  -webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 48%, black 22%, transparent 74%);
  opacity: 0.20;
  pointer-events: none;
}

.interlock__stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  color: var(--takt-text-primary);
  text-align: left;
}

.interlock__viewport {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  user-select: none;
  pointer-events: none;
  transition: transform 280ms var(--ease-out);
}

.interlock__stage:hover .interlock__viewport {
  transform: translateY(-2px);
}

.interlock__stage:active .interlock__viewport {
  transform: scale(0.992);
}

.interlock__fallback,
.interlock__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

.interlock__fallback {
  opacity: 1;
  transition: opacity 140ms ease;
}

.interlock__fallback.is-hidden {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .interlock__viewport {
    transition: none;
  }
}
</style>
