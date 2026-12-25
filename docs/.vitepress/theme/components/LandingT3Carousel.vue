<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { ArrowUpRight, Pause, Play } from 'lucide-vue-next'

const { isDark } = useData()

interface ProviderItem {
  name: string
  logo: string
  invertInLight?: boolean
}

interface ChapterSlide {
  num: string
  tabLabel: string
  title: string
  description: string
  bullets: string[]
  videoSrc: string
  posterSrc: string
}

const providers: ProviderItem[] = [
  { name: 'Claude Code', logo: '/harnesses/claude-ai-icon.svg' },
  { name: 'Codex', logo: '/harnesses/openai_dark.svg', invertInLight: true },
  { name: 'Antigravity', logo: '/harnesses/antigravity.svg' },
  { name: 'OpenCode', logo: '/harnesses/opencode-dark.svg', invertInLight: true },
  { name: 'Grok', logo: '/harnesses/grok-dark.svg', invertInLight: true },
]

const slides: ChapterSlide[] = [
  {
    num: '01',
    tabLabel: 'Агенты и модели',
    title: 'Все ваши ИИ-агенты — и совместная работа между ними',
    description:
      'Подключайте Claude Code, Codex, Antigravity и OpenCode по своим подпискам без наценок. Меняйте модель посреди диалога или запускайте помощников параллельно.',
    bullets: [
      'Один запрос сразу на нескольких моделях через Shift',
      'Независимое ревью другой моделью в отдельной ветке',
      'Четыре уровня прав и защищённые секреты 1Password',
    ],
    videoSrc: '/media/t3/t3-01-multi-agent.mp4',
    posterSrc: '/media/t3/t3-01-multi-agent.png',
  },
  {
    num: '02',
    tabLabel: 'Ветки и откат',
    title: 'Параллельные ветки и мгновенный откат любого шага',
    description:
      'Каждая задача открывается в изолированной ветке — агенты не затирают файлы друг друга. Каждый шаг фиксируется контрольной точкой с возвратом в один клик.',
    bullets: [
      'Свой изолированный worktree на каждую задачу',
      'Построчный diff после каждого действия агента',
      'Синхронный откат чата и файлов без ручного git reset',
    ],
    videoSrc: '/media/t3/t3-02-worktrees-rollback.mp4',
    posterSrc: '/media/t3/t3-02-worktrees-rollback.png',
  },
  {
    num: '03',
    tabLabel: 'Git и инструменты',
    title: 'Git, браузер, терминал и команды в одном окне',
    description:
      'Коммиты, Pull Request, встроенный браузер и графики работают прямо внутри ленты чата. Подключайте файлы через @, навыки через $ и команды через /.',
    bullets: [
      'Нативная работа с GitHub, GitLab, Jira и Linear',
      'Встроенный терминал, превью браузера и диаграммы',
      'Единая строка ввода для файлов @, навыков $ и команд /',
    ],
    videoSrc: '/media/t3/t3-03-composer-tools.mp4',
    posterSrc: '/media/t3/t3-03-composer-tools.png',
  },
  {
    num: '04',
    tabLabel: 'Фон и телефон',
    title: 'Фоновые задачи, расписание и доступ с телефона',
    description:
      'Агенты продолжают работу в фоне и по расписанию, пока вы заняты другим. Подключайтесь к рабочему компьютеру с iPhone или Android через защищённый туннель.',
    bullets: [
      'Живые статусы: в работе, ждут ответа, завершены',
      'Мобильные клиенты iOS и Android + T3 Connect',
      'Передача активной сессии на другую машину в один клик',
    ],
    videoSrc: '/media/t3/t3-04-background-mobile.mp4',
    posterSrc: '/media/t3/t3-04-background-mobile.png',
  },
]

const sectionRef = ref<HTMLElement | null>(null)
const videoEls = ref<Array<HTMLVideoElement | null>>([])
const activeIndex = ref(0)
const isPaused = ref(false)
const isInView = ref(false)
const reducedMotion = ref(false)
const progress = ref(0)

let rafId: number | null = null
let io: IntersectionObserver | null = null

function setVideoRef(el: unknown, idx: number) {
  videoEls.value[idx] = el instanceof HTMLVideoElement ? el : null
}

function stopProgressLoop() {
  if (rafId !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
}

function stepProgress() {
  rafId = null
  const vid = videoEls.value[activeIndex.value]
  if (!vid || reducedMotion.value) return
  if (vid.duration && Number.isFinite(vid.duration) && vid.duration > 0) {
    progress.value = Math.min(1, Math.max(0, vid.currentTime / vid.duration))
  }
  if (!isPaused.value && isInView.value && !vid.paused && !vid.ended) {
    rafId = window.requestAnimationFrame(stepProgress)
  }
}

function syncPlayback(resetActive = false) {
  if (typeof window === 'undefined' || reducedMotion.value) {
    progress.value = 1
    return
  }
  stopProgressLoop()

  videoEls.value.forEach((vid, idx) => {
    if (!vid) return
    if (idx === activeIndex.value) {
      if (resetActive) {
        try {
          vid.currentTime = 0
        } catch {
          // ignore before metadata load
        }
        progress.value = 0
      }
      if (!isPaused.value && isInView.value) {
        const p = vid.play()
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            // Autoplay restricted — fall back to static full bar
            progress.value = 1
          })
        }
        rafId = window.requestAnimationFrame(stepProgress)
      } else {
        vid.pause()
      }
    } else {
      vid.pause()
      if (vid.currentTime > 0) {
        try {
          vid.currentTime = 0
        } catch {
          // ignore
        }
      }
    }
  })
}

function selectSlide(index: number) {
  const next = (index + slides.length) % slides.length
  if (next === activeIndex.value) {
    if (isPaused.value) {
      isPaused.value = false
      syncPlayback(false)
    }
    return
  }
  activeIndex.value = next
}

function togglePause() {
  if (reducedMotion.value) return
  isPaused.value = !isPaused.value
  syncPlayback(false)
}

function onVideoEnded(idx: number) {
  if (idx !== activeIndex.value || isPaused.value || reducedMotion.value) return
  activeIndex.value = (activeIndex.value + 1) % slides.length
}

function onChapterKeydown(event: KeyboardEvent, idx: number) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    selectSlide(idx + 1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    selectSlide(idx - 1)
  }
}

watch(activeIndex, () => {
  syncPlayback(true)
})

onMounted(() => {
  reducedMotion.value = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reducedMotion.value) {
    progress.value = 1
    return
  }

  if (sectionRef.value && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting)
        if (visible !== isInView.value) {
          isInView.value = visible
          syncPlayback(false)
        }
      },
      { threshold: 0.2 }
    )
    io.observe(sectionRef.value)
  } else {
    isInView.value = true
    syncPlayback(true)
  }
})

onBeforeUnmount(() => {
  stopProgressLoop()
  io?.disconnect()
})
</script>

<template>
  <section id="t3" ref="sectionRef" :class="['takt-t3', { 'is-dark': isDark }]" data-tint="t3">
    <div class="takt-t3__inner">
      <div class="takt-t3__head">
        <span class="takt-t3__eyebrow">03 · Платформа T3 Code</span>

        <div class="takt-t3__title-row">
          <h2 class="takt-t3__title">Агенты и ветки T3 Code</h2>
          <p class="takt-t3__lead">
            Takt основан на открытом T3 Code. Запускайте агентов в отдельных ветках, сравнивайте
            решения и возвращайтесь к любому шагу.
          </p>
        </div>

        <div class="takt-t3__meta-row">
          <ul class="takt-t3__providers" aria-label="Поддерживаемые ИИ-агенты">
            <li v-for="p in providers" :key="p.name" class="takt-t3__provider">
              <img
                :src="withBase(p.logo)"
                :alt="p.name"
                width="16"
                height="16"
                :class="['takt-t3__provider-icon', { 'is-invert-light': p.invertInLight && !isDark }]"
              />
              <span class="takt-t3__provider-name">{{ p.name }}</span>
            </li>
          </ul>

          <div class="takt-t3__ext-links">
            <a
              href="https://t3.codes"
              target="_blank"
              rel="noopener noreferrer"
              class="takt-t3__ext-link"
            >
              <span>t3.codes</span>
              <ArrowUpRight :size="13" :stroke-width="1.9" />
            </a>
            <a :href="withBase('/t3code/')" class="takt-t3__ext-link">
              <span>Документация T3 Code</span>
              <ArrowUpRight :size="13" :stroke-width="1.9" />
            </a>
            <a
              href="https://github.com/pingdotgg/t3code"
              target="_blank"
              rel="noopener noreferrer"
              class="takt-t3__ext-link"
            >
              <span>GitHub</span>
              <ArrowUpRight :size="13" :stroke-width="1.9" />
            </a>
          </div>
        </div>
      </div>

      <!-- Monolithic 1200px Swiss Showcase: Screen Left + Vertical Chapter Index Right -->
      <div class="takt-t3__showcase">
        <div class="takt-t3__stage">
          <div
            v-for="(slide, idx) in slides"
            :key="slide.num"
            :class="['takt-t3__frame', { 'is-active': activeIndex === idx }]"
            :aria-hidden="activeIndex !== idx"
          >
            <video
              v-if="!reducedMotion"
              :ref="(el) => setVideoRef(el, idx)"
              :src="withBase(slide.videoSrc)"
              :poster="withBase(slide.posterSrc)"
              muted
              playsinline
              preload="metadata"
              class="takt-t3__video"
              @ended="onVideoEnded(idx)"
            />
            <img
              v-else
              :src="withBase(slide.posterSrc)"
              :alt="slide.title"
              class="takt-t3__video"
            />
          </div>

          <button
            v-if="!reducedMotion"
            type="button"
            :class="['takt-t3__play-btn', { 'is-paused': isPaused }]"
            :aria-label="isPaused ? 'Возобновить воспроизведение' : 'Поставить на паузу'"
            @click="togglePause"
          >
            <Play v-if="isPaused" :size="14" :stroke-width="2" />
            <Pause v-else :size="14" :stroke-width="2" />
          </button>
        </div>

        <div class="takt-t3__chapters" role="tablist" aria-label="Возможности T3 Code">
          <div
            v-for="(slide, idx) in slides"
            :key="slide.num"
            :class="['takt-t3__chapter', { 'is-active': activeIndex === idx }]"
          >
            <span class="takt-t3__rail" aria-hidden="true">
              <span
                v-if="activeIndex === idx"
                class="takt-t3__rail-fill"
                :style="{ transform: `scaleX(${progress})` }"
              />
            </span>

            <button
              :id="`t3-chapter-tab-${slide.num}`"
              type="button"
              role="tab"
              :aria-selected="activeIndex === idx"
              :aria-controls="`t3-chapter-panel-${slide.num}`"
              class="takt-t3__chapter-btn"
              @click="selectSlide(idx)"
              @keydown="onChapterKeydown($event, idx)"
            >
              <span class="takt-t3__chapter-num">{{ slide.num }}</span>
              <span class="takt-t3__chapter-label">{{ slide.tabLabel }}</span>
            </button>

            <div
              :id="`t3-chapter-panel-${slide.num}`"
              role="tabpanel"
              :aria-labelledby="`t3-chapter-tab-${slide.num}`"
              class="takt-t3__chapter-collapse"
            >
              <div class="takt-t3__chapter-inner">
                <div class="takt-t3__chapter-body">
                  <h3 class="takt-t3__chapter-title">{{ slide.title }}</h3>
                  <p class="takt-t3__chapter-desc">{{ slide.description }}</p>
                  <ul class="takt-t3__bullets">
                    <li v-for="bullet in slide.bullets" :key="bullet" class="takt-t3__bullet">
                      <span class="takt-t3__dash" aria-hidden="true" />
                      <span>{{ bullet }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takt-t3 {
  width: 100%;
  padding: clamp(68px, 7.5vw, 108px) 48px;
  border-top: 1px solid var(--takt-border-subtle);
}

.takt-t3__inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.takt-t3__head {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.takt-t3__eyebrow {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--takt-accent-text);
}

.takt-t3__title-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 460px);
  align-items: end;
  gap: 36px;
}

.takt-t3__title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: clamp(30px, 3.4vw, 44px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--takt-text-primary);
}

.takt-t3__lead {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.62;
  color: var(--takt-text-secondary);
}

.takt-t3__meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 24px;
  padding-top: 14px;
  border-top: 1px solid var(--takt-border-subtle);
}

.takt-t3__providers {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 22px;
}

.takt-t3__provider {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.takt-t3__provider-icon {
  width: 16px;
  height: 16px;
  display: block;
  object-fit: contain;
}

.takt-t3__provider-icon.is-invert-light {
  filter: invert(1);
}

.takt-t3__provider-name {
  font-size: 13px;
  font-weight: 560;
  color: var(--takt-text-secondary);
}

.takt-t3__ext-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 22px;
}

.takt-t3__ext-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 580;
  color: var(--takt-accent-text);
  text-decoration: none;
  transition: color 150ms ease;
}

.takt-t3__ext-link:hover {
  color: var(--takt-accent);
}

/* Monolithic Showcase Grid (strictly inside 1200px container) */
.takt-t3__showcase {
  display: grid;
  grid-template-columns: minmax(0, 1.54fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(28px, 3.6vw, 48px);
}

/* Clean Instrument Video Screen (no outer card wrapper) */
.takt-t3__stage {
  position: relative;
  width: 100%;
  aspect-ratio: 1240 / 792;
  border-radius: 18px;
  background-color: #0d0d0c;
  overflow: hidden;
  box-shadow:
    0 24px 56px -22px rgba(15, 14, 10, 0.28),
    0 4px 16px -4px rgba(15, 14, 10, 0.12),
    inset 0 0 0 1px rgba(255, 255, 255, 0.06);
}

.takt-t3.is-dark .takt-t3__stage {
  box-shadow:
    0 28px 68px -20px rgba(0, 0, 0, 0.65),
    inset 0 0 0 1px rgba(255, 255, 255, 0.07);
}

.takt-t3__frame {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(1.012);
  pointer-events: none;
  transition:
    opacity 320ms var(--ease-out),
    transform 420ms var(--ease-out);
}

.takt-t3__frame.is-active {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
  z-index: 1;
}

.takt-t3__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Icon-only Liquid Glass Pause/Play Control */
.takt-t3__play-btn {
  position: absolute;
  right: 14px;
  bottom: 14px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(18, 20, 19, 0.62);
  backdrop-filter: blur(14px) saturate(1.4);
  -webkit-backdrop-filter: blur(14px) saturate(1.4);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 6px 16px -4px rgba(0, 0, 0, 0.42);
  color: rgba(244, 242, 237, 0.88);
  cursor: pointer;
  opacity: 0;
  transition:
    opacity 180ms ease,
    background-color 160ms ease,
    color 160ms ease,
    transform 120ms var(--ease-swift);
}

.takt-t3__stage:hover .takt-t3__play-btn,
.takt-t3__play-btn:focus-visible,
.takt-t3__play-btn.is-paused {
  opacity: 1;
}

.takt-t3__play-btn:hover {
  background: rgba(18, 20, 19, 0.82);
  color: #ffffff;
}

.takt-t3__play-btn:active {
  transform: scale(0.94);
}

/* Swiss Vertical Chapter Index (1px Hairlines + Live 1px Ochre Progress Rail) */
.takt-t3__chapters {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--takt-border-subtle);
}

.takt-t3__chapter {
  position: relative;
}

.takt-t3__rail {
  position: relative;
  display: block;
  width: 100%;
  height: 1px;
  background-color: var(--takt-border-subtle);
  overflow: hidden;
}

.takt-t3__rail-fill {
  position: absolute;
  inset: 0;
  background-color: var(--takt-accent);
  transform-origin: left center;
  will-change: transform;
}

.takt-t3__chapter-btn {
  display: flex;
  align-items: baseline;
  gap: 14px;
  width: 100%;
  padding: 17px 0;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: color 160ms ease;
}

.takt-t3__chapter.is-active .takt-t3__chapter-btn {
  padding-bottom: 10px;
}

.takt-t3__chapter-num {
  flex-shrink: 0;
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--takt-text-muted);
  transition: color 160ms ease;
}

.takt-t3__chapter-label {
  font-family: var(--takt-font-sans);
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--takt-text-muted);
  transition: color 160ms ease;
}

.takt-t3__chapter-btn:hover .takt-t3__chapter-label,
.takt-t3__chapter.is-active .takt-t3__chapter-label {
  color: var(--takt-text-primary);
}

.takt-t3__chapter.is-active .takt-t3__chapter-num {
  color: var(--takt-accent-text);
}

/* Smooth Zero-Jump CSS Grid Accordion Collapse */
.takt-t3__chapter-collapse {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 320ms var(--ease-out),
    opacity 240ms ease;
}

.takt-t3__chapter.is-active .takt-t3__chapter-collapse {
  grid-template-rows: 1fr;
  opacity: 1;
}

.takt-t3__chapter-inner {
  min-height: 0;
  overflow: hidden;
}

.takt-t3__chapter-body {
  display: flex;
  flex-direction: column;
  gap: 11px;
  padding: 0 0 22px 28px;
}

.takt-t3__chapter-title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: 18px;
  font-weight: 660;
  line-height: 1.28;
  letter-spacing: -0.025em;
  color: var(--takt-text-primary);
}

.takt-t3__chapter-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.58;
  color: var(--takt-text-secondary);
}

.takt-t3__bullets {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.takt-t3__bullet {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  line-height: 1.48;
  color: var(--takt-text-primary);
}

.takt-t3__dash {
  flex-shrink: 0;
  width: 9px;
  height: 1px;
  margin-top: 9px;
  background-color: var(--takt-accent);
}

@media (hover: none) {
  .takt-t3__play-btn {
    opacity: 0.85;
  }
}

@media (max-width: 1279px) {
  .takt-t3 {
    padding-inline: 32px;
  }
}

@media (max-width: 1000px) {
  .takt-t3 {
    padding-inline: 20px;
  }
  .takt-t3__title-row {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .takt-t3__showcase {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .takt-t3__stage {
    border-radius: 14px;
  }
}

@media (max-width: 640px) {
  .takt-t3__inner {
    gap: 28px;
  }
  .takt-t3__chapter-body {
    padding-left: 0;
  }
  .takt-t3__providers {
    gap: 12px 16px;
  }
  .takt-t3__ext-links {
    gap: 12px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .takt-t3__frame,
  .takt-t3__chapter-collapse,
  .takt-t3__play-btn {
    transition: none;
  }
}
</style>
