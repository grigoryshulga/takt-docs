<script setup lang="ts">
import { ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { Layers, ChevronsDownUp, ArrowDownRight } from 'lucide-vue-next'

const { isDark } = useData()
const open = ref(false)
const layers = ['base', 'core', 'lid'] as const

const callouts = [
  { id: '01', label: 'Задача и SAP PR', sub: 'Чат · Diff · Ревью', href: '#lifecycle', pos: 'top' },
  { id: '02', label: 'Слой SAP', sub: 'ADT · DDIC · ATC · CTS', href: '#sap-stage', pos: 'mid' },
  { id: '03', label: 'Основа T3 Code', sub: 'Worktree · Модели · Откат', href: '#t3', pos: 'bot' },
] as const

function trackPointer(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  const button = event.currentTarget as HTMLButtonElement
  const box = button.getBoundingClientRect()
  const offset = (event.clientX - box.left) / box.width - 0.5
  button.style.setProperty('--offset', (offset * 24).toFixed(1) + 'px')
  button.style.setProperty('--light', (50 + offset * 90).toFixed(1) + '%')
}

function resetPointer(event: PointerEvent) {
  const button = event.currentTarget as HTMLButtonElement
  button.style.setProperty('--offset', '0px')
  button.style.setProperty('--light', '50%')
}
</script>

<template>
  <div class="stack" :class="{ open, 'is-dark': isDark }" @keydown.esc="open = false">
    <button
      type="button"
      class="stage-btn"
      :aria-expanded="open"
      aria-controls="stack-links"
      @pointermove="trackPointer"
      @pointerleave="resetPointer"
      @click="open = !open"
    >
      <span class="assembly" aria-hidden="true">
        <img
          v-for="layer in layers"
          :key="layer"
          :class="layer"
          alt=""
          :src="withBase('/media/assembly/' + layer + '.webp')"
          width="1200"
          height="800"
          decoding="async"
        />
      </span>
      <span class="caption">
        <component :is="open ? ChevronsDownUp : Layers" :size="14" :stroke-width="2" />
        <span>{{ open ? 'Собрать слои' : 'Разобрать по слоям' }}</span>
      </span>
    </button>

    <nav id="stack-links" v-show="open" class="callouts" aria-label="Слои архитектуры Takt">
      <a
        v-for="item in callouts"
        :key="item.id"
        :href="item.href"
        :class="['callout', `is-${item.pos}`]"
      >
        <span class="callout-num">{{ item.id }}</span>
        <span class="callout-text">
          <strong>{{ item.label }}</strong>
          <small>{{ item.sub }}</small>
        </span>
        <ArrowDownRight :size="13" :stroke-width="2" class="callout-arrow" />
      </a>
    </nav>
  </div>
</template>

<style scoped>
.stack {
  position: relative;
  isolation: isolate;
}

/* Precision Swiss technical registration dot grid */
.stack::before {
  content: '';
  position: absolute;
  inset: -4% -6%;
  z-index: -1;
  background: radial-gradient(currentColor 0.75px, transparent 1px) center / 18px 18px;
  mask-image: radial-gradient(ellipse 68% 66% at 50% 48%, black 22%, transparent 74%);
  -webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 48%, black 22%, transparent 74%);
  opacity: 0.22;
  pointer-events: none;
}

.stage-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  color: var(--takt-text-primary);
}

.assembly {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1.12;
}

/* Grounded studio shadow underneath the chassis */
.assembly::before {
  content: '';
  position: absolute;
  width: 66%;
  left: 17%;
  bottom: 10%;
  height: 24%;
  background: radial-gradient(ellipse, rgba(24, 18, 9, 0.34), transparent 72%);
  filter: blur(18px);
  border-radius: 50%;
  transition: opacity 420ms var(--ease-out), transform 420ms var(--ease-out);
}

.stack.is-dark .assembly::before {
  background: radial-gradient(ellipse, rgba(0, 0, 0, 0.72), transparent 72%);
}

img {
  position: absolute;
  width: 86%;
  height: auto;
  top: 17%;
  left: 7%;
  pointer-events: none;
  user-select: none;
}

.base {
  transform: translateY(20%);
  filter: drop-shadow(0 12px 14px rgba(12, 12, 10, 0.24));
}

.core {
  transform: translateY(0%);
  filter: drop-shadow(0 16px 14px rgba(56, 26, 2, 0.28));
}

.lid {
  transform: translateY(-20%);
  filter: drop-shadow(0 15px 14px rgba(18, 16, 12, 0.22));
}

.stack.is-dark .base {
  filter: drop-shadow(0 14px 18px rgba(0, 0, 0, 0.56));
}

.stack.is-dark .core {
  filter: drop-shadow(0 16px 18px rgba(0, 0, 0, 0.52));
}

.stack.is-dark .lid {
  filter: drop-shadow(0 14px 16px rgba(0, 0, 0, 0.50));
}

/* Liquid Glass Interactive Pill Caption */
.caption {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
  padding: 8px 15px;
  border-radius: var(--takt-radius-pill);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--takt-text-secondary);
  background: var(--takt-glass);
  backdrop-filter: blur(16px) saturate(1.5);
  -webkit-backdrop-filter: blur(16px) saturate(1.5);
  border: 0;
  box-shadow: var(--takt-glass-shadow);
}

.stage-btn:hover .caption,
.stage-btn:focus-visible .caption,
.open .caption {
  color: var(--takt-text-primary);
  background: var(--takt-glass-dense);
}

/* Exploded Layer Callout Pills (Borderless Frosted Glass) */
.callout {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 12px 8px 9px;
  border-radius: var(--takt-radius-lg);
  background: var(--takt-glass-dense);
  backdrop-filter: blur(20px) saturate(1.65);
  -webkit-backdrop-filter: blur(20px) saturate(1.65);
  border: 0;
  box-shadow: var(--takt-glass-shadow);
  color: var(--takt-text-primary);
  text-decoration: none;
  white-space: nowrap;
}

.callout:hover {
  color: var(--takt-accent-text);
  transform: translateY(-1px);
}

.callout-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--takt-accent-surface);
  color: var(--takt-accent-text);
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  font-weight: 650;
}

.callout-text {
  display: flex;
  flex-direction: column;
  line-height: 1.18;
}

.callout-text strong {
  font-size: 12.5px;
  font-weight: 650;
  letter-spacing: -0.015em;
}

.callout-text small {
  font-family: var(--takt-font-mono);
  font-size: 10px;
  color: var(--takt-text-muted);
}

.callout-arrow {
  color: var(--takt-text-muted);
  transition: transform 160ms var(--ease-out), color 160ms ease;
}

.callout:hover .callout-arrow {
  color: var(--takt-accent-text);
  transform: translate(1.5px, 1.5px);
}

.callout.is-top { right: 0; top: 6%; }
.callout.is-mid { left: 0; top: 41%; }
.callout.is-bot { right: 0; top: 72%; }

.open .lid { transform: translateY(-33%); }
.open .base { transform: translateY(33%); }
.open .assembly::before { opacity: 0.55; transform: scale(1.06); }

@media (prefers-reduced-motion: no-preference) {
  img {
    transition: transform 520ms var(--ease-out);
  }
  .caption,
  .callout {
    transition:
      background-color 180ms ease,
      border-color 180ms ease,
      color 180ms ease,
      transform 180ms var(--ease-out),
      box-shadow 180ms ease;
  }
  .stage-btn:active .caption {
    transform: scale(0.97);
  }
  .callout {
    animation: callout-in 320ms var(--ease-out) both;
  }
  .callout.is-mid { animation-delay: 55ms; }
  .callout.is-bot { animation-delay: 110ms; }
  @keyframes callout-in {
    from {
      opacity: 0;
      transform: translateY(6px) scale(0.97);
    }
  }
  @starting-style {
    .stack .lid { transform: translateY(-32%); }
  }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .stack:not(.open) .stage-btn:hover .lid {
    transform: translate(var(--offset, 0px), -25%);
  }
  .stack:not(.open) .stage-btn:hover .base {
    transform: translate(calc(-1 * var(--offset, 0px)), 25%);
  }
  .stage-btn:hover .caption {
    background:
      radial-gradient(circle at var(--light, 50%) 0%, rgba(255, 255, 255, 0.45), transparent 68%),
      var(--takt-glass-dense);
  }
  .stack.is-dark .stage-btn:hover .caption {
    background:
      radial-gradient(circle at var(--light, 50%) 0%, rgba(255, 255, 255, 0.14), transparent 68%),
      var(--takt-glass-dense);
  }
}

@media (max-width: 520px) {
  .callout {
    padding: 6px 9px 6px 7px;
    gap: 7px;
  }
  .callout-text small {
    display: none;
  }
}
</style>
