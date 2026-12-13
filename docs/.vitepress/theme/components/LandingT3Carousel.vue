<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const { isDark } = useData()

interface ProviderItem {
  name: string
  logo: string
  invertInLight?: boolean
}

interface CarouselSlide {
  num: string
  tabLabel: string
  mobileTitle: string
  mobileDesc: string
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

const slides: CarouselSlide[] = [
  {
    num: '01',
    tabLabel: 'Агенты и модели',
    mobileTitle: '01  Все ваши ИИ-агенты',
    mobileDesc: 'Claude, Codex, Antigravity и OpenCode по вашим подпискам, параллельный запуск через Shift.',
    title: 'Все ваши ИИ-агенты — и совместная работа между ними',
    description:
      'Подключайте Claude Code, Codex, Antigravity, OpenCode и другие агенты по своим подпискам без наценок. Меняйте модель прямо посреди диалога или запускайте помощников параллельно.',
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
    mobileTitle: '02  Параллельные ветки',
    mobileDesc: 'Свой worktree на каждую задачу и откат в 1 клик.',
    title: 'Параллельные ветки и мгновенный откат любого шага',
    description:
      'Каждая задача открывается в изолированной ветке — агенты не затирают файлы друг друга. Каждый шаг фиксируется контрольной точкой, к которой можно вернуться в один клик.',
    bullets: [
      'Свой изолированный worktree на каждую задачу',
      'Построчный diff после каждого действия агента',
      'Откат чата и файлов синхронно без ручного git reset',
    ],
    videoSrc: '/media/t3/t3-02-worktrees-rollback.mp4',
    posterSrc: '/media/t3/t3-02-worktrees-rollback.png',
  },
  {
    num: '03',
    tabLabel: 'Git и инструменты',
    mobileTitle: '03  Git и инструменты',
    mobileDesc: 'Коммиты, PR, встроенный браузер, терминал и команды в одном окне.',
    title: 'Git, браузер, терминал и команды в одном окне',
    description:
      'Коммиты, Pull Request, встроенный браузер и интерактивные графики работают прямо внутри ленты чата. Подключайте файлы через @, навыки через $ и быстрые команды через /.',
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
    mobileTitle: '04  Фон и телефон',
    mobileDesc: 'Фоновые задачи, расписание и доступ с iPhone или Android через защищённый туннель.',
    title: 'Фоновые задачи, расписание и доступ с телефона',
    description:
      'Агенты продолжают работу в фоне и по расписанию, пока вы заняты другим. Подключайтесь к рабочему компьютеру с iPhone или Android через защищённый туннель — без проброса портов.',
    bullets: [
      'Живые статусы: в работе, ждут ответа, завершены',
      'Мобильные клиенты iOS и Android + T3 Connect',
      'Передача активной сессии на другую машину в один клик',
    ],
    videoSrc: '/media/t3/t3-04-background-mobile.mp4',
    posterSrc: '/media/t3/t3-04-background-mobile.png',
  },
]

const activeIndex = ref(0)
const reducedMotion = ref(false)
const mobileTrackRef = ref<HTMLElement | null>(null)

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

function selectSlide(index: number) {
  activeIndex.value = (index + slides.length) % slides.length
}

function prevSlide() {
  selectSlide(activeIndex.value - 1)
}

function nextSlide() {
  selectSlide(activeIndex.value + 1)
}

function onMobileScroll() {
  const el = mobileTrackRef.value
  if (!el) return
  const cardWidth = 316 + 14
  const idx = Math.round(el.scrollLeft / cardWidth)
  if (idx >= 0 && idx < slides.length && idx !== activeIndex.value) {
    activeIndex.value = idx
  }
}

function scrollMobileTo(index: number) {
  activeIndex.value = index
  const el = mobileTrackRef.value
  if (!el) return
  const cardWidth = 316 + 14
  el.scrollTo({ left: index * cardWidth, behavior: reducedMotion.value ? 'auto' : 'smooth' })
}

const trackTransform = computed(() => {
  return `translate3d(calc(-${activeIndex.value} * (var(--t3-slide-w) + var(--t3-slide-gap))), 0, 0)`
})

const peekWrapSlide = computed(() => slides[0])
</script>

<template>
  <section class="takt-t3" data-tint="t3">
    <div class="takt-t3__head">
      <div class="takt-t3__title-row">
        <h2 class="takt-t3__title">
          Форк открытого T3 Code —<br class="takt-t3__br" />
          полноценная среда из коробки
        </h2>
        <p class="takt-t3__lead">
          Более 500 000 разработчиков используют T3 Code каждый день. Takt наследует всю платформу
          целиком и добавляет поверх нативный контур для SAP.
        </p>
      </div>

      <div class="takt-t3__meta-row">
        <ul class="takt-t3__providers" aria-label="Поддерживаемые ИИ-агенты">
          <li v-for="p in providers" :key="p.name" class="takt-t3__provider">
            <img
              :src="withBase(p.logo)"
              :alt="p.name"
              width="18"
              height="18"
              :class="['takt-t3__provider-icon', { 'is-invert-light': p.invertInLight && !isDark }]"
            />
            <span class="takt-t3__provider-name">{{ p.name }}</span>
          </li>
        </ul>

        <div class="takt-t3__ext-links">
          <a href="https://t3.codes" target="_blank" rel="noopener noreferrer" class="takt-t3__ext-link">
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

    <!-- Desktop Controls + Peeking Track -->
    <div class="takt-t3__desktop">
      <div class="takt-t3__controls">
        <div class="takt-t3__tabs" role="tablist" aria-label="Возможности T3 Code">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.num"
            type="button"
            role="tab"
            :aria-selected="activeIndex === idx"
            :class="['takt-t3__tab', { 'is-active': activeIndex === idx }]"
            @click="selectSlide(idx)"
          >
            <span class="takt-t3__tab-row">
              <span class="takt-t3__tab-num">{{ slide.num }}</span>
              <span class="takt-t3__tab-text">{{ slide.tabLabel }}</span>
            </span>
            <span class="takt-t3__tab-underline" aria-hidden="true" />
          </button>
        </div>

        <div class="takt-t3__arrows">
          <button
            type="button"
            class="takt-t3__arrow"
            aria-label="Предыдущий слайд"
            @click="prevSlide"
          >
            <ChevronLeft :size="18" :stroke-width="1.8" />
          </button>
          <button
            type="button"
            class="takt-t3__arrow"
            aria-label="Следующий слайд"
            @click="nextSlide"
          >
            <ChevronRight :size="18" :stroke-width="1.8" />
          </button>
        </div>
      </div>

      <div class="takt-t3__viewport">
        <div class="takt-t3__track" :style="{ transform: trackTransform }">
          <article
            v-for="(slide, idx) in slides"
            :key="slide.num"
            :class="['takt-t3__slide', { 'is-active': activeIndex === idx, 'is-peek': activeIndex !== idx }]"
            @click="activeIndex !== idx ? selectSlide(idx) : undefined"
          >
            <div class="takt-t3__stage">
              <video
                v-if="!reducedMotion"
                :src="withBase(slide.videoSrc)"
                :poster="withBase(slide.posterSrc)"
                autoplay
                loop
                muted
                playsinline
                preload="metadata"
                class="takt-t3__video"
              />
              <img
                v-else
                :src="withBase(slide.posterSrc)"
                :alt="slide.title"
                class="takt-t3__video"
              />
              <span v-if="activeIndex === idx" class="takt-media-badge" aria-hidden="true">
                <span class="takt-media-badge__dot" />
                <span>GIF</span>
              </span>
            </div>

            <div class="takt-t3__copy">
              <h3 class="takt-t3__slide-title">{{ slide.title }}</h3>
              <p class="takt-t3__slide-desc">{{ slide.description }}</p>
              <ul class="takt-t3__bullets">
                <li v-for="bullet in slide.bullets" :key="bullet" class="takt-t3__bullet">
                  <span class="takt-t3__dot" aria-hidden="true" />
                  <span>{{ bullet }}</span>
                </li>
              </ul>
            </div>
          </article>

          <!-- Peeking wrap preview of Slide 01 after Slide 04 -->
          <article
            class="takt-t3__slide is-peek"
            aria-hidden="true"
            @click="selectSlide(0)"
          >
            <div class="takt-t3__stage">
              <img
                :src="withBase(peekWrapSlide.posterSrc)"
                alt=""
                loading="lazy"
                class="takt-t3__video"
              />
            </div>
            <div class="takt-t3__copy">
              <h3 class="takt-t3__slide-title">{{ peekWrapSlide.title }}</h3>
              <p class="takt-t3__slide-desc">{{ peekWrapSlide.description }}</p>
              <ul class="takt-t3__bullets">
                <li v-for="bullet in peekWrapSlide.bullets" :key="bullet" class="takt-t3__bullet">
                  <span class="takt-t3__dot" aria-hidden="true" />
                  <span>{{ bullet }}</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Mobile Peeking Carousel (Figma 1:10952) -->
    <div class="takt-t3__mobile">
      <div class="takt-t3__mobile-head">
        <h2 class="takt-t3__mobile-title">Форк T3 Code из коробки</h2>
        <p class="takt-t3__mobile-lead">
          Свайпайте слайды: мультиагенты, ветки, Git и доступ с телефона.
        </p>
      </div>

      <div ref="mobileTrackRef" class="takt-t3__mobile-track" @scroll.passive="onMobileScroll">
        <article
          v-for="(slide, idx) in slides"
          :key="slide.num"
          :class="['takt-t3__mobile-card', { 'is-active': activeIndex === idx }]"
          @click="scrollMobileTo(idx)"
        >
          <div class="takt-t3__mobile-stage">
            <video
              v-if="!reducedMotion"
              :src="withBase(slide.videoSrc)"
              :poster="withBase(slide.posterSrc)"
              autoplay
              loop
              muted
              playsinline
              preload="metadata"
              class="takt-t3__video"
            />
            <img
              v-else
              :src="withBase(slide.posterSrc)"
              :alt="slide.title"
              class="takt-t3__video"
            />
            <span class="takt-media-badge" aria-hidden="true">
              <span class="takt-media-badge__dot" />
              <span>GIF</span>
            </span>
          </div>
          <h3 class="takt-t3__mobile-card-title">{{ slide.mobileTitle }}</h3>
          <p class="takt-t3__mobile-card-desc">{{ slide.mobileDesc }}</p>
        </article>
      </div>

      <div class="takt-t3__mobile-progress">
        <div class="takt-t3__mobile-bars">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.num"
            type="button"
            :aria-label="`Слайд ${slide.num}`"
            :class="['takt-t3__mobile-bar', { 'is-active': activeIndex === idx }]"
            @click="scrollMobileTo(idx)"
          />
        </div>
        <span class="takt-t3__mobile-counter">{{ slides[activeIndex].num }} / 04</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takt-t3 {
  --t3-slide-w: 1120px;
  --t3-slide-gap: 28px;
  width: 100%;
  padding: 96px 0;
  overflow-x: clip;
}

.takt-t3__head {
  max-width: var(--takt-container-max);
  margin: 0 auto 44px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 28px;
  transform: translate3d(0, calc(var(--takt-p, 0) * -10px), 0);
  will-change: transform;
}

.takt-t3__title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
}

.takt-t3__title {
  margin: 0;
  max-width: 640px;
  font-family: var(--takt-font-sans);
  font-size: 42px;
  font-weight: 600;
  line-height: 48px;
  letter-spacing: -1.2px;
  color: var(--takt-text-primary);
}

.takt-t3__lead {
  margin: 0;
  max-width: 460px;
  font-size: 15px;
  line-height: 25px;
  color: var(--takt-text-secondary);
}

.takt-t3__meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.takt-t3__providers {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

.takt-t3__provider {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.takt-t3__provider-icon {
  width: 18px;
  height: 18px;
  display: block;
  object-fit: contain;
}

.takt-t3__provider-icon.is-invert-light {
  filter: invert(1);
}

.takt-t3__provider-name {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-text-primary);
}

.takt-t3__ext-links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.takt-t3__ext-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-accent-text);
  text-decoration: none;
  transition: color 150ms ease;
}

.takt-t3__ext-link:hover {
  color: var(--takt-accent);
}

/* Desktop Controls */
.takt-t3__controls {
  max-width: var(--takt-container-max);
  margin: 0 auto 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.takt-t3__tabs {
  display: flex;
  align-items: center;
  gap: 28px;
}

.takt-t3__tab {
  display: inline-flex;
  flex-direction: column;
  gap: 8px;
  padding: 4px 0 0;
  border: none;
  background: transparent;
  cursor: pointer;
  white-space: nowrap;
}

.takt-t3__tab-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.takt-t3__tab-num {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.2px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-t3__tab-text {
  font-family: var(--takt-font-sans);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-t3__tab:hover .takt-t3__tab-text {
  color: var(--takt-text-primary);
}

.takt-t3__tab.is-active .takt-t3__tab-num {
  color: var(--takt-accent-text);
}

.takt-t3__tab.is-active .takt-t3__tab-text {
  color: var(--takt-text-primary);
}

.takt-t3__tab-underline {
  display: block;
  width: 100%;
  height: 2px;
  background-color: transparent;
  transition: background-color 180ms ease;
}

.takt-t3__tab.is-active .takt-t3__tab-underline {
  background-color: var(--takt-accent);
}

/* Quiet Ghost Arrows — NO circles, NO borders */
.takt-t3__arrows {
  display: flex;
  align-items: center;
  gap: 10px;
}

.takt-t3__arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--takt-text-secondary);
  cursor: pointer;
  transition: color 150ms ease;
}

.takt-t3__arrow:hover {
  color: var(--takt-text-primary);
}

/* Horizontal Peeking Viewport */
.takt-t3__viewport {
  width: 100%;
  overflow: hidden;
  padding-left: max(40px, calc((100vw - var(--takt-container-max)) / 2));
  padding-top: 4px;
  padding-bottom: 32px;
  transform: translate3d(0, calc(var(--takt-p, 0) * 16px), 0);
  will-change: transform;
}

.takt-t3__track {
  display: flex;
  gap: var(--t3-slide-gap);
  transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.takt-t3__slide {
  flex: 0 0 var(--t3-slide-w);
  display: flex;
  align-items: center;
  gap: 44px;
  padding: 24px 36px 24px 24px;
  border-radius: 24px;
  background-color: var(--takt-bg-surface);
  transition:
    opacity 360ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 360ms ease;
}

.takt-t3__slide.is-active {
  opacity: 1;
  transform: scale(1);
  box-shadow: var(--takt-shadow-slide);
}

.takt-t3__slide.is-peek {
  opacity: 0.42;
  transform: scale(0.985);
  cursor: pointer;
}

.takt-t3__slide.is-peek:hover {
  opacity: 0.64;
  transform: scale(0.992);
}

.takt-t3__stage {
  position: relative;
  flex: 0 0 620px;
  width: 620px;
  aspect-ratio: 1240 / 792;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background-color: #0d0d0c;
  overflow: hidden;
}

.takt-t3__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.takt-media-badge {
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

.takt-media-badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: #d2a348;
}

.takt-t3__copy {
  flex: 1;
  max-width: 396px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.takt-t3__slide-title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: 20px;
  font-weight: 600;
  line-height: 26px;
  letter-spacing: -0.3px;
  color: var(--takt-text-primary);
}

.takt-t3__slide-desc {
  margin: 0;
  font-size: 14px;
  line-height: 21px;
  color: var(--takt-text-secondary);
}

.takt-t3__bullets {
  list-style: none;
  margin: 0;
  padding: 6px 0 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.takt-t3__bullet {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 21px;
  color: var(--takt-text-primary);
}

.takt-t3__dot {
  flex-shrink: 0;
  width: 5px;
  height: 5px;
  margin-top: 8px;
  border-radius: 999px;
  background-color: var(--takt-accent);
}

.takt-t3__mobile {
  display: none;
}

@media (max-width: 1280px) {
  .takt-t3 {
    --t3-slide-w: min(1020px, calc(100vw - 120px));
  }

  .takt-t3__head,
  .takt-t3__controls {
    padding: 0 40px;
  }

  .takt-t3__stage {
    flex: 0 0 54%;
    width: 54%;
  }
}

@media (max-width: 960px) {
  .takt-t3__title-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .takt-t3__slide {
    flex-direction: column;
    align-items: stretch;
    gap: 24px;
    padding: 20px;
  }

  .takt-t3__stage {
    flex: none;
    width: 100%;
  }

  .takt-t3__copy {
    max-width: none;
  }
}

@media (max-width: 768px) {
  .takt-t3 {
    padding: 40px 0 44px;
  }

  .takt-t3__head,
  .takt-t3__desktop {
    display: none;
  }

  .takt-t3__mobile {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .takt-t3__mobile-head {
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .takt-t3__mobile-title {
    margin: 0;
    font-size: 22px;
    font-weight: 600;
    line-height: 26px;
    letter-spacing: -0.4px;
    color: var(--takt-text-primary);
  }

  .takt-t3__mobile-lead {
    margin: 0;
    font-size: 14px;
    line-height: 21px;
    color: var(--takt-text-secondary);
  }

  .takt-t3__mobile-track {
    display: flex;
    gap: 14px;
    padding: 0 20px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .takt-t3__mobile-track::-webkit-scrollbar {
    display: none;
  }

  .takt-t3__mobile-card {
    flex: 0 0 316px;
    scroll-snap-align: start;
    background-color: var(--takt-bg-surface);
    border-radius: 18px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    opacity: 0.56;
    transition: opacity 200ms ease;
  }

  .takt-t3__mobile-card.is-active {
    opacity: 1;
  }

  .takt-t3__mobile-stage {
    position: relative;
    width: 100%;
    aspect-ratio: 288 / 184;
    border-radius: 12px;
    overflow: hidden;
    background-color: #0d0d0c;
  }

  .takt-t3__mobile-card-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 22px;
    letter-spacing: -0.2px;
    color: var(--takt-text-primary);
  }

  .takt-t3__mobile-card-desc {
    margin: 0;
    font-size: 14px;
    line-height: 21px;
    color: var(--takt-text-secondary);
  }

  .takt-t3__mobile-progress {
    padding: 0 20px;
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .takt-t3__mobile-bars {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .takt-t3__mobile-bar {
    height: 3px;
    width: 20px;
    border: none;
    padding: 0;
    border-radius: 2px;
    background-color: var(--takt-border-default);
    cursor: pointer;
    transition: width 200ms ease, background-color 200ms ease;
  }

  .takt-t3__mobile-bar.is-active {
    width: 44px;
    background-color: var(--takt-accent);
  }

  .takt-t3__mobile-counter {
    font-family: var(--takt-font-mono);
    font-size: 11px;
    font-weight: 500;
    color: var(--takt-text-muted);
    font-variant-numeric: tabular-nums;
  }
}

@media (prefers-reduced-motion: reduce) {
  .takt-t3__head,
  .takt-t3__viewport {
    transform: none !important;
  }

  .takt-t3__track,
  .takt-t3__slide {
    transition: none;
  }
}
</style>
