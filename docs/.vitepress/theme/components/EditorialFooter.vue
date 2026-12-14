<script setup lang="ts">
import { withBase } from 'vitepress'
import TaktMiterMark from './TaktMiterMark.vue'
</script>

<template>
  <footer class="takt-efoot">
    <div class="takt-efoot__top-line" aria-hidden="true" />

    <!-- Tier 1: Closing CTA -->
    <div class="takt-efoot__cta-tier">
      <div class="takt-efoot__cta-copy">
        <h2 class="takt-efoot__cta-title">Попробуйте Takt на вашей системе разработки</h2>
        <p class="takt-efoot__cta-lead">
          Готовый Git-репозиторий не нужен — Takt сам выгрузит нужные объекты из DEV/100, соберёт
          чистую историю и откроет все ваши ИИ-агенты.
        </p>
      </div>

      <div class="takt-efoot__cta-actions">
        <div class="takt-efoot__cta-btns">
          <a :href="withBase('/guide/getting-started')" class="takt-efoot__primary-btn">
            Быстрый старт →
          </a>
          <a
            href="https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.0-t3.0.1.16"
            target="_blank"
            rel="noopener noreferrer"
            class="takt-efoot__secondary-link"
          >
            Скачать v1.2.0 ↗
          </a>
        </div>
        <p class="takt-efoot__cta-meta">macOS · Linux · Windows &nbsp;·&nbsp; Открытый код (MIT)</p>
      </div>
    </div>

    <div class="takt-efoot__divider-wrap">
      <div class="takt-efoot__divider" />
    </div>

    <!-- Tier 2: 4-Column Sitemap -->
    <div class="takt-efoot__sitemap">
      <div class="takt-efoot__brand-col">
        <a :href="withBase('/')" class="takt-efoot__brand-logo">
          <TaktMiterMark :size="24" variant="dark" />
          <span class="takt-efoot__wordmark">Takt</span>
        </a>
        <p class="takt-efoot__brand-desc">
          Агентная среда разработки для SAP на базе открытого T3 Code. Чистая типографика, изоляция
          задач и полный контроль публикаций.
        </p>
        <div class="takt-efoot__status">
          <span class="takt-efoot__status-dot" aria-hidden="true" />
          <span>v1.2.0 · Актуальный релиз · DEV / TEST / PRD</span>
        </div>
      </div>

      <div class="takt-efoot__cols">
        <div class="takt-efoot__col">
          <h3 class="takt-efoot__col-head">Документация</h3>
          <ul class="takt-efoot__col-links">
            <li><a :href="withBase('/guide/getting-started')">Быстрый старт</a></li>
            <li><a :href="withBase('/guide/workflow')">Рабочий цикл</a></li>
            <li><a :href="withBase('/guide/sap-panel')">Панель SAP</a></li>
            <li><a :href="withBase('/faq')">Частые вопросы</a></li>
          </ul>
        </div>

        <div class="takt-efoot__col">
          <h3 class="takt-efoot__col-head">Платформа</h3>
          <ul class="takt-efoot__col-links">
            <li><a href="#comparison">Сравнение подходов</a></li>
            <li>
              <a href="https://t3.codes" target="_blank" rel="noopener noreferrer">
                Основа T3 Code ↗
              </a>
            </li>
            <li><a :href="withBase('/t3code/')">Документация T3 Code ↗</a></li>
            <li><a :href="withBase('/changelog')">История обновлений</a></li>
          </ul>
        </div>

        <div class="takt-efoot__col takt-efoot__col--resources">
          <h3 class="takt-efoot__col-head">Ресурсы</h3>
          <ul class="takt-efoot__col-links">
            <li>
              <a
                href="https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.0-t3.0.1.16"
                target="_blank"
                rel="noopener noreferrer"
              >
                Скачать v1.2.0 ↗
              </a>
            </li>
            <li>
              <a
                href="https://github.com/grigoryshulga/takt"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Takt ↗
              </a>
            </li>
            <li>
              <a
                href="https://github.com/grigoryshulga/takt-docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Takt Docs ↗
              </a>
            </li>
            <li>
              <a
                href="https://github.com/pingdotgg/t3code"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub T3 Code ↗
              </a>
            </li>
            <li>
              <a
                href="https://github.com/pingdotgg/t3code/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
              >
                Лицензия MIT
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tier 3: Monumental Semi-Cropped Brand Floor -->
    <div class="takt-efoot__floor">
      <div class="takt-efoot__floor-inner">
        <div class="takt-efoot__monument" aria-hidden="true">
          <TaktMiterMark :size="196" variant="monumental" class="takt-efoot__monument-mark" />
          <span class="takt-efoot__monument-text">Takt</span>
        </div>

        <div class="takt-efoot__signature">
          <p class="takt-efoot__sig-main">Сделано для инженеров SAP</p>
          <p class="takt-efoot__sig-sub">© 2026 Takt &nbsp;·&nbsp; Форк открытого T3 Code (MIT)</p>
        </div>

        <span class="takt-efoot__mobile-sig">v1.2.0 · MIT</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.takt-efoot {
  width: 100%;
  background-color: var(--takt-footer-bg);
  color: #edf0ee;
  overflow: hidden;
}

.takt-efoot__top-line {
  width: 100%;
  height: 1px;
  background-color: transparent;
}

:global(.dark) .takt-efoot__top-line {
  background-color: rgba(255, 255, 255, 0.08);
}

.takt-efoot__cta-tier {
  max-width: 1440px;
  margin: 0 auto;
  padding: 96px 120px 76px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 48px;
}

.takt-efoot__cta-copy {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 640px;
}

.takt-efoot__cta-title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: 36px;
  font-weight: 600;
  line-height: 42px;
  letter-spacing: -1px;
  color: #edf0ee;
}

.takt-efoot__cta-lead {
  margin: 0;
  max-width: 580px;
  font-size: 15px;
  line-height: 25px;
  color: #a6b1af;
}

.takt-efoot__cta-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 16px;
  flex-shrink: 0;
}

.takt-efoot__cta-btns {
  display: flex;
  align-items: center;
  gap: 24px;
}

.takt-efoot__primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 24px;
  border-radius: 999px;
  background-color: #d2a348;
  color: #0b0e0e;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 150ms ease;
}

.takt-efoot__primary-btn:hover {
  background-color: #dfb560;
}

.takt-efoot__secondary-link {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: #edf0ee;
  text-decoration: none;
  white-space: nowrap;
  transition: color 150ms ease;
}

.takt-efoot__secondary-link:hover {
  color: #dfb560;
}

.takt-efoot__cta-meta {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: #737f7d;
}

.takt-efoot__divider-wrap {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 120px;
}

.takt-efoot__divider {
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.08);
}

/* Tier 2 */
.takt-efoot__sitemap {
  max-width: 1440px;
  margin: 0 auto;
  padding: 64px 120px 56px;
  display: flex;
  justify-content: space-between;
  gap: 48px;
}

.takt-efoot__brand-col {
  width: 360px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.takt-efoot__brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.takt-efoot__wordmark {
  font-family: var(--takt-font-sans);
  font-size: 17px;
  font-weight: 500;
  line-height: 22px;
  letter-spacing: -0.35px;
  color: #edf0ee;
}

.takt-efoot__brand-desc {
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 21px;
  color: #a6b1af;
}

.takt-efoot__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-top: 6px;
  font-size: 12px;
  line-height: 17px;
  color: #737f7d;
}

.takt-efoot__status-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background-color: #4fc3a1;
  flex-shrink: 0;
}

.takt-efoot__cols {
  display: flex;
  gap: 72px;
}

.takt-efoot__col {
  width: 192px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.takt-efoot__col-head {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: #edf0ee;
}

.takt-efoot__col-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.takt-efoot__col-links a {
  font-size: 14px;
  line-height: 21px;
  color: #a6b1af;
  text-decoration: none;
  transition: color 150ms ease;
}

.takt-efoot__col-links a:hover {
  color: #edf0ee;
}

/* Tier 3: Monumental Brand Floor */
.takt-efoot__floor {
  width: 100%;
  height: 224px;
  overflow: hidden;
}

.takt-efoot__floor-inner {
  position: relative;
  max-width: 1440px;
  height: 100%;
  margin: 0 auto;
  padding: 0 120px;
}

.takt-efoot__monument {
  position: absolute;
  left: 104px;
  top: 36px;
  display: flex;
  align-items: flex-start;
  pointer-events: none;
  user-select: none;
  transform: translate3d(0, calc(max(0, var(--takt-p, 0)) * 28px), 0);
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .takt-efoot__monument {
    transform: none !important;
  }
}

.takt-efoot__monument-text {
  margin-left: -4px;
  margin-top: 8px;
  font-family: var(--takt-font-sans);
  font-weight: 500;
  font-size: 236px;
  line-height: 196px;
  letter-spacing: -0.05em;
  color: rgba(245, 242, 237, 0.055);
}

.takt-efoot__signature {
  position: absolute;
  right: 120px;
  top: 140px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.takt-efoot__sig-main {
  margin: 0;
  font-size: 14px;
  line-height: 21px;
  color: #a6b1af;
}

.takt-efoot__sig-sub {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: #737f7d;
}

.takt-efoot__mobile-sig {
  display: none;
}

@media (max-width: 1200px) {
  .takt-efoot__cta-tier,
  .takt-efoot__divider-wrap,
  .takt-efoot__sitemap,
  .takt-efoot__floor-inner {
    padding-left: 40px;
    padding-right: 40px;
  }

  .takt-efoot__cols {
    gap: 36px;
  }

  .takt-efoot__col {
    width: 156px;
  }

  .takt-efoot__monument {
    left: 28px;
  }

  .takt-efoot__signature {
    right: 40px;
  }
}

@media (max-width: 960px) {
  .takt-efoot__cta-tier {
    flex-direction: column;
    align-items: flex-start;
    gap: 28px;
  }

  .takt-efoot__cta-actions {
    align-items: flex-start;
  }

  .takt-efoot__sitemap {
    flex-direction: column;
    gap: 40px;
  }

  .takt-efoot__brand-col {
    width: 100%;
  }

  .takt-efoot__cols {
    flex-wrap: wrap;
    gap: 32px;
  }
}

@media (max-width: 768px) {
  .takt-efoot__cta-tier {
    padding: 44px 20px 36px;
    gap: 24px;
  }

  .takt-efoot__cta-title {
    font-size: 22px;
    line-height: 26px;
    letter-spacing: -0.4px;
  }

  .takt-efoot__cta-lead {
    font-size: 14px;
    line-height: 21px;
  }

  .takt-efoot__cta-actions,
  .takt-efoot__cta-btns {
    width: 100%;
  }

  .takt-efoot__primary-btn {
    width: 100%;
    height: 44px;
    padding: 0 20px;
  }

  .takt-efoot__secondary-link,
  .takt-efoot__cta-meta {
    display: none;
  }

  .takt-efoot__divider-wrap {
    padding: 0 20px;
  }

  .takt-efoot__sitemap {
    padding: 32px 20px 28px;
  }

  .takt-efoot__brand-col {
    display: none;
  }

  .takt-efoot__cols {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    width: 100%;
  }

  .takt-efoot__col {
    width: auto;
    gap: 10px;
  }

  .takt-efoot__col--resources {
    display: none;
  }

  .takt-efoot__floor {
    height: 118px;
  }

  .takt-efoot__floor-inner {
    padding: 0 20px;
  }

  .takt-efoot__monument {
    left: 16px;
    top: 34px;
  }

  .takt-efoot__monument-mark {
    width: 70px !important;
    height: 70px !important;
  }

  .takt-efoot__monument-text {
    font-size: 92px;
    line-height: 82px;
    margin-top: -2px;
    margin-left: 4px;
  }

  .takt-efoot__signature {
    display: none;
  }

  .takt-efoot__mobile-sig {
    display: block;
    position: absolute;
    right: 20px;
    top: 82px;
    font-size: 12px;
    line-height: 17px;
    color: #737f7d;
  }
}
</style>
