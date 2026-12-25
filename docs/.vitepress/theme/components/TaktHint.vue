<script setup lang="ts">
import { inject, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { useData } from 'vitepress'
import { arrow, autoUpdate, computePosition, flip, offset, shift } from '@floating-ui/dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'

interface TourController {
  total: number
  register: (step: number, api: { open: () => void; close: () => void }) => void
  unregister: (step: number) => void
  go: (step: number) => void
}

const props = defineProps<{
  title: string
  description: string
  tag?: string
  step?: number
}>()

const { isDark } = useData()
const tour = inject<TourController | null>('taktTour', null)
const id = useId()
const opened = ref(false)
const trigger = ref<HTMLButtonElement>()
const bubble = ref<HTMLElement>()
const pointer = ref<HTMLElement>()
let stop: (() => void) | undefined

function openPopover() {
  try {
    bubble.value?.showPopover()
  } catch {
    // Already open or unsupported
  }
}

function closePopover() {
  try {
    bubble.value?.hidePopover()
  } catch {
    // Already closed
  }
}

function stepBy(delta: number) {
  if (!tour || !props.step) return
  const next = ((props.step - 1 + delta + tour.total) % tour.total) + 1
  closePopover()
  tour.go(next)
}

function toggle(event: Event) {
  stop?.()
  opened.value = (event as ToggleEvent).newState === 'open'
  const anchor = trigger.value
  const tip = bubble.value
  const pin = pointer.value
  if (!anchor || !tip || !pin || !opened.value) return
  stop = autoUpdate(anchor, tip, async () => {
    const { x, y, placement, middlewareData } = await computePosition(anchor, tip, {
      strategy: 'fixed',
      placement: 'bottom',
      middleware: [
        offset(12),
        flip({ padding: 14 }),
        shift({ padding: 14 }),
        arrow({ element: pin, padding: 20 }),
      ],
    })
    tip.style.left = `${Math.round(x)}px`
    tip.style.top = `${Math.round(y)}px`
    tip.dataset.side = placement.split('-')[0]
    if (middlewareData.arrow?.x != null) {
      pin.style.left = `${Math.round(middlewareData.arrow.x)}px`
    }
  })
}

onMounted(() => {
  if (tour && props.step) {
    tour.register(props.step, { open: openPopover, close: closePopover })
  }
})

onBeforeUnmount(() => {
  stop?.()
  if (tour && props.step) {
    tour.unregister(props.step)
  }
})
</script>

<template>
  <button
    ref="trigger"
    type="button"
    :popovertarget="id"
    :aria-expanded="opened"
    :aria-label="title"
  >
    <slot />
    <Teleport to="body">
      <aside
        :id="id"
        ref="bubble"
        popover="auto"
        :class="['hint', { 'is-dark': isDark }]"
        :aria-label="title"
        @toggle="toggle"
      >
        <span ref="pointer" class="pin" aria-hidden="true" />
        <div class="hint-head">
          <span class="hint-tag">
            <span class="hint-dot" aria-hidden="true" />
            {{ tag || 'Интерфейс Takt' }}
          </span>
          <button
            type="button"
            class="hint-close"
            aria-label="Закрыть пояснение"
            @click="closePopover"
          >
            <X :size="15" :stroke-width="2" />
          </button>
        </div>
        <strong>{{ title }}</strong>
        <p>{{ description }}</p>

        <div v-if="tour && step" class="hint-foot">
          <span class="hint-step">0{{ step }} / 0{{ tour.total }}</span>
          <div class="hint-nav">
            <button
              type="button"
              class="hint-nav-btn"
              aria-label="Предыдущий шаг обзора"
              @click="stepBy(-1)"
            >
              <ChevronLeft :size="14" :stroke-width="2" />
            </button>
            <button
              type="button"
              class="hint-nav-btn"
              aria-label="Следующий шаг обзора"
              @click="stepBy(1)"
            >
              <ChevronRight :size="14" :stroke-width="2" />
            </button>
          </div>
        </div>
      </aside>
    </Teleport>
  </button>
</template>

<style scoped>
/* Borderless Liquid Glass Optical Popover */
.hint {
  position: fixed;
  inset: 0 auto auto 0;
  margin: 0;
  width: min(322px, calc(100vw - 24px));
  overflow: visible;
  border-radius: 15px;
  padding: 13px 16px 15px;
  text-align: left;
  font-family: var(--takt-font-sans);
  color: #161613;
  background: linear-gradient(
    180deg,
    rgba(255, 254, 250, 0.89) 0%,
    rgba(247, 244, 237, 0.84) 100%
  );
  backdrop-filter: blur(26px) saturate(1.75);
  -webkit-backdrop-filter: blur(26px) saturate(1.75);
  border: 0;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    0 2px 6px rgba(15, 13, 8, 0.08),
    0 20px 48px -12px rgba(13, 11, 7, 0.28);
}

.hint.is-dark {
  color: #eef1ef;
  background: linear-gradient(
    180deg,
    rgba(30, 38, 37, 0.90) 0%,
    rgba(20, 26, 25, 0.86) 100%
  );
  border: 0;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.14),
    0 4px 10px rgba(0, 0, 0, 0.36),
    0 24px 56px -12px rgba(0, 0, 0, 0.72);
}

.hint:not(:popover-open) {
  display: none;
}

.hint-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.hint-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--takt-font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--takt-accent-text);
}

.hint-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--takt-accent);
  box-shadow: 0 0 0 2px var(--takt-accent-surface);
}

.hint-close,
.hint-nav-btn {
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--takt-text-muted);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, transform 110ms var(--ease-swift);
}

.hint-close {
  margin: -4px -5px 0 0;
}

.hint-close:hover,
.hint-nav-btn:hover {
  background: rgba(20, 20, 18, 0.07);
  color: var(--takt-text-primary);
}

.hint.is-dark .hint-close:hover,
.hint.is-dark .hint-nav-btn:hover {
  background: rgba(255, 255, 255, 0.09);
}

.hint-nav-btn:active {
  transform: scale(0.92);
}

.hint strong {
  display: block;
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 680;
  line-height: 1.32;
  letter-spacing: -0.02em;
  color: inherit;
}

.hint p {
  margin: 6px 0 0;
  color: var(--takt-text-secondary);
  font-size: 13.5px;
  line-height: 1.56;
}

.hint-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  padding-top: 9px;
  border-top: 1px solid var(--takt-border-subtle);
}

.hint-step {
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  font-weight: 560;
  font-variant-numeric: tabular-nums;
  color: var(--takt-text-muted);
}

.hint-nav {
  display: flex;
  align-items: center;
  gap: 2px;
}

.pin {
  position: absolute;
  width: 10px;
  height: 10px;
  transform: rotate(45deg);
  bottom: -5px;
  background: rgba(248, 245, 239, 0.94);
}

.hint.is-dark .pin {
  background: rgba(22, 28, 27, 0.95);
}

.hint[data-side='bottom'] .pin {
  top: -5px;
  bottom: auto;
  background: rgba(254, 253, 249, 0.94);
}

.hint.is-dark[data-side='bottom'] .pin {
  background: rgba(29, 37, 36, 0.95);
}

@media (prefers-reduced-motion: no-preference) {
  .hint:popover-open {
    animation: glass-pop 190ms var(--ease-out);
  }
  @keyframes glass-pop {
    from {
      opacity: 0;
      transform: translateY(4px) scale(0.965);
    }
  }
}
</style>
