<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

interface SapChapter {
  num: string
  title: string
  body: string
  videoSrc?: string
  posterSrc: string
  posterAlt?: string
}

const chapters: SapChapter[] = [
  {
    num: '01',
    title: 'Нативный SAP PR и пост-публикационный ATC',
    body: 'Агент отправляет изменения коммитом в нативный SAP PR (фильтр «SAP PR»). Вы смотрите построчный Diff и сами подтверждаете слияние в DEV без предварительного ATC-блока; пост-ATC сразу проверяет активный код, замечания закрываются follow-up коммитом в тот же PR, а политика off / warn / block ограничивает только дальнейшее продвижение.',
    // #143 video slot: sap-01 <- 03_native_sap_pr_atc_v140 (1920x1080)
    posterSrc: '/media/docs/docs-pr-post-atc-dark.webp',
    posterAlt: 'Нативный SAP PR со статусами проверок и Diff в Takt v1.4.0',
  },
  {
    num: '02',
    title: 'Unified Class Viewer в одном окне',
    body: 'Секции, методы, атрибуты и интерфейсы ABAP-класса собраны в едином компактном представлении без лишних переключений. Фильтры по области видимости, таблица параметров и исходник метода работают рядом с чатом.',
    // #143 video slot: sap-02 <- 01_class_view_v140 (1920x1080, replaces file in-place)
    videoSrc: '/media/sap/sap-02-dependency-order.mp4',
    posterSrc: '/media/sap/sap-02-dependency-order.png',
  },
  {
    num: '03',
    title: 'Обновлённый просмотр таблиц SE16 и DDIC',
    body: 'Переключайтесь между определением полей, доменов и структур DDIC и выборкой данных SE16 с фильтрацией WHERE, лимитом строк и управлением колонками — без переключения в SAP GUI.',
    // #143 video slot: sap-03 <- 02_ddic_table_v140 (1920x1080, replaces file in-place)
    videoSrc: '/media/sap/sap-03-legacy-diff.mp4',
    posterSrc: '/media/sap/sap-03-legacy-diff.png',
  },
  {
    num: '04',
    title: 'Минималистичные интерактивные MCP Apps',
    body: 'Таблицы SE16, наборы данных, результаты ATC и статусы транспортов рендерятся компактно прямо в чате без тяжёлых обёрток — с тонкой рамкой, быстрым сворачиванием и поддержкой светлой и тёмной тем.',
    // #143 video slot: sap-04 <- 04_minimal_mcp_apps_v140 (1920x1080, replaces file in-place)
    videoSrc: '/media/sap/sap-04-radar-st22-unit.mp4',
    posterSrc: '/media/sap/sap-04-radar-st22-unit.png',
  },
]

const activeIndex = ref(0)
const reducedMotion = ref(false)
const activeChapter = computed(() => chapters[activeIndex.value])

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
</script>

<template>
  <section id="sap-stage" class="takt-sap" data-tint="sap">
    <div class="takt-sap__inner">
      <div class="takt-sap__head">
        <h2 class="takt-sap__title">Сделано для реальной разработки в SAP</h2>
        <p class="takt-sap__lead">
          Нативные SAP PR, пост-публикационный ATC, Unified Class Viewer, таблицы SE16/DDIC и
          минималистичные MCP Apps — без переключений в SAP GUI.
        </p>
      </div>

      <div class="takt-sap__stage-grid">
        <div class="takt-sap__rail" role="tablist" aria-label="Возможности Takt для SAP">
          <div
            v-for="(chapter, idx) in chapters"
            :key="chapter.num"
            :class="['takt-sap__item', { 'is-active': activeIndex === idx }]"
          >
            <button
              :id="`sap-stage-tab-${chapter.num}`"
              type="button"
              role="tab"
              :aria-selected="activeIndex === idx"
              :aria-controls="`sap-stage-panel-${chapter.num}`"
              class="takt-sap__chapter-btn"
              @click="activeIndex = idx"
            >
              <span class="takt-sap__indicator" aria-hidden="true">
                <span class="takt-sap__indicator-fill" />
              </span>

              <span class="takt-sap__chapter-content">
                <span class="takt-sap__chapter-title-row">
                  <span class="takt-sap__chapter-num">{{ chapter.num }}</span>
                  <span class="takt-sap__chapter-title">{{ chapter.title }}</span>
                </span>
                <span class="takt-sap__chapter-body-wrap">
                  <span class="takt-sap__chapter-body">
                    {{ chapter.body }}
                  </span>
                </span>
              </span>
            </button>
          </div>
        </div>

        <div
          class="takt-sap__obsidian"
          role="tabpanel"
          :id="`sap-stage-panel-${activeChapter.num}`"
          :aria-labelledby="`sap-stage-tab-${activeChapter.num}`"
        >
          <Transition name="takt-stage-fade" mode="out-in">
            <video
              v-if="activeChapter.videoSrc && !reducedMotion"
              :key="activeChapter.videoSrc"
              :src="withBase(activeChapter.videoSrc)"
              :poster="withBase(activeChapter.posterSrc)"
              :aria-label="activeChapter.posterAlt || activeChapter.title"
              autoplay
              loop
              muted
              playsinline
              preload="metadata"
              class="takt-sap__video"
            />
            <img
              v-else
              :key="activeChapter.posterSrc"
              :src="withBase(activeChapter.posterSrc)"
              :alt="activeChapter.posterAlt || activeChapter.title"
              class="takt-sap__video"
            />
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takt-sap {
  width: 100%;
  padding: 96px 120px;
}

.takt-sap__inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.takt-sap__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
}

.takt-sap__title {
  margin: 0;
  max-width: 640px;
  font-family: var(--takt-font-sans);
  font-size: 36px;
  font-weight: 600;
  line-height: 42px;
  letter-spacing: -1px;
  color: var(--takt-text-primary);
}

.takt-sap__lead {
  margin: 0;
  max-width: 460px;
  font-size: 15px;
  line-height: 25px;
  color: var(--takt-text-secondary);
}

.takt-sap__stage-grid {
  display: flex;
  align-items: center;
  gap: 56px;
}

.takt-sap__rail {
  flex: 0 0 448px;
  width: 448px;
  display: flex;
  flex-direction: column;
  transform: translate3d(0, calc(var(--takt-p, 0) * -10px), 0);
  will-change: transform;
}

.takt-sap__item {
  border-bottom: 1px solid var(--takt-border-subtle);
}

.takt-sap__item:last-child {
  border-bottom: none;
}

.takt-sap__chapter-btn {
  width: 100%;
  display: flex;
  align-items: stretch;
  gap: 18px;
  padding: 18px 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.takt-sap__item.is-active .takt-sap__chapter-btn {
  padding: 22px 0;
}

.takt-sap__indicator {
  position: relative;
  flex: 0 0 2px;
  width: 2px;
  background-color: transparent;
  overflow: hidden;
}

.takt-sap__item.is-active .takt-sap__indicator {
  background-color: var(--takt-border-subtle);
}

.takt-sap__indicator-fill {
  position: absolute;
  left: 0;
  top: 0;
  width: 2px;
  height: 0;
  background-color: var(--takt-accent);
  transition: height 280ms ease;
}

.takt-sap__item.is-active .takt-sap__indicator-fill {
  height: 66%;
}

.takt-sap__chapter-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.takt-sap__chapter-title-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.takt-sap__chapter-num {
  flex-shrink: 0;
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.2px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-sap__item.is-active .takt-sap__chapter-num {
  color: var(--takt-accent-text);
}

.takt-sap__chapter-title {
  font-family: var(--takt-font-sans);
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-sap__chapter-btn:hover .takt-sap__chapter-title {
  color: var(--takt-text-primary);
}

.takt-sap__item.is-active .takt-sap__chapter-title {
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.2px;
  color: var(--takt-text-primary);
}

.takt-sap__chapter-body-wrap {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 300ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 240ms ease;
}

.takt-sap__item.is-active .takt-sap__chapter-body-wrap {
  grid-template-rows: 1fr;
  opacity: 1;
}

.takt-sap__chapter-body {
  display: block;
  overflow: hidden;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: var(--takt-text-secondary);
}

.takt-sap__obsidian {
  position: relative;
  flex: 1;
  max-width: 696px;
  aspect-ratio: 16 / 9;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background-color: #0d0d0c;
  box-shadow: var(--takt-shadow-stage);
  overflow: hidden;
  transform: translate3d(0, calc(var(--takt-p, 0) * 18px), 0);
  will-change: transform;
}

.takt-stage-fade-enter-active,
.takt-stage-fade-leave-active {
  transition:
    opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.takt-stage-fade-enter-from {
  opacity: 0;
  transform: scale(0.99);
}

.takt-stage-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .takt-sap__rail,
  .takt-sap__obsidian {
    transform: none !important;
  }

  .takt-sap__chapter-body-wrap,
  .takt-stage-fade-enter-active,
  .takt-stage-fade-leave-active {
    transition: none;
  }
}

.takt-sap__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (max-width: 1200px) {
  .takt-sap {
    padding: 80px 40px;
  }

  .takt-sap__head {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .takt-sap__stage-grid {
    gap: 36px;
  }

  .takt-sap__rail {
    flex: 0 0 380px;
    width: 380px;
  }
}

@media (max-width: 960px) {
  .takt-sap__stage-grid {
    flex-direction: column;
    align-items: stretch;
  }

  .takt-sap__rail {
    flex: none;
    width: 100%;
  }

  .takt-sap__obsidian {
    max-width: none;
  }
}

@media (max-width: 768px) {
  .takt-sap {
    padding: 48px 20px;
  }

  .takt-sap__inner {
    gap: 28px;
  }

  .takt-sap__title {
    font-size: 26px;
    line-height: 32px;
    letter-spacing: -0.6px;
  }

  .takt-sap__obsidian {
    border-radius: 14px;
  }
}
</style>
