<script setup lang="ts">
import { withBase } from 'vitepress'
import { TAKT_RELEASES_URL, TAKT_VERSION } from '../releaseMeta'
</script>

<template>
  <footer class="takt-efoot">
    <div class="takt-efoot__top-line" aria-hidden="true" />

    <!-- Tier 1: Closing CTA -->
    <div class="takt-efoot__cta-tier">
      <div class="takt-efoot__cta-copy">
        <span class="takt-efoot__eyebrow">Начать работу</span>
        <h2 class="takt-efoot__cta-title">Начните с одного метода</h2>
        <p class="takt-efoot__cta-lead">
          Подключите DEV и попросите агента найти вызовы метода. Для первого знакомства достаточно
          доступа на чтение.
        </p>
      </div>

      <div class="takt-efoot__cta-actions">
        <div class="takt-efoot__cta-btns">
          <a :href="withBase('/guide/getting-started')" class="takt-efoot__primary-btn">
            Быстрый старт →
          </a>
          <a
            :href="TAKT_RELEASES_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="takt-efoot__secondary-link"
          >
            Релизы на GitHub ↗
          </a>
        </div>
        <p class="takt-efoot__cta-meta">Linux · Windows &nbsp;·&nbsp; Открытый код (MIT)</p>
      </div>
    </div>

    <div class="takt-efoot__divider-wrap">
      <div class="takt-efoot__divider" />
    </div>

    <!-- Tier 2: 4-Column Sitemap -->
    <div class="takt-efoot__sitemap">
      <div class="takt-efoot__brand-col">
        <a :href="withBase('/')" class="takt-efoot__brand-logo" aria-label="Takt — На главную">
          <img
            :src="withBase('/logo-dark.svg')"
            alt="Takt"
            width="83"
            height="39"
            class="takt-efoot__logo-img"
          />
        </a>
        <p class="takt-efoot__brand-desc">
          Агентная среда разработки для SAP на базе открытого T3 Code. Чистая типографика, изоляция
          задач и полный контроль публикаций.
        </p>
        <div class="takt-efoot__status">
          <span class="takt-efoot__status-dot" aria-hidden="true" />
          <span>{{ TAKT_VERSION }} · DEV / TEST / PRD</span>
        </div>
      </div>

      <div class="takt-efoot__cols">
        <div class="takt-efoot__col">
          <h3 class="takt-efoot__col-head">Документация</h3>
          <ul class="takt-efoot__col-links">
            <li><a :href="withBase('/guide/getting-started')">Быстрый старт</a></li>
            <li><a :href="withBase('/guide/features')">Возможности Takt</a></li>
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
            <li><a :href="withBase('/t3code/')">Документация T3 Code</a></li>
            <li><a :href="withBase('/changelog')">История обновлений</a></li>
          </ul>
        </div>

        <div class="takt-efoot__col takt-efoot__col--resources">
          <h3 class="takt-efoot__col-head">Ресурсы</h3>
          <ul class="takt-efoot__col-links">
            <li>
              <a :href="TAKT_RELEASES_URL" target="_blank" rel="noopener noreferrer">
                Релизы Takt ↗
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

    <!-- Tier 3: Monumental Brand Floor (official vector wordmark, exact geometry) -->
    <div class="takt-efoot__floor">
      <div class="takt-efoot__floor-inner">
        <svg
          class="takt-efoot__monument"
          viewBox="6 14 127 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g transform="translate(2, 9.6) scale(0.7)">
            <path
              d="M8 8 H24 L40 24 V56 H32 L24 48 V24 H8 Z"
              fill="rgba(244, 242, 237, 0.065)"
            />
            <path d="M32 8 H48 L56 16 V24 H48 Z" fill="rgba(210, 163, 72, 0.16)" />
          </g>
          <path
            d="M60.27 47.4V20.03H51V16.04H74.43V20.03H65.2V47.4Z M79.36 47.94Q76.76 47.94 74.95 47.02Q73.13 46.1 72.21 44.58Q71.29 43.05 71.29 41.26Q71.29 37.72 73.85 35.8Q76.4 33.87 80.57 33.87Q82.45 33.87 83.93 34.16Q85.41 34.45 86.35 34.77V33.74Q86.35 31.14 84.94 29.88Q83.52 28.63 81.2 28.63Q79.45 28.63 78.1 29.35Q76.76 30.06 76.4 31.85H71.65Q71.92 29.44 73.29 27.84Q74.65 26.25 76.72 25.45Q78.78 24.64 81.2 24.64Q86.03 24.64 88.65 27.06Q91.28 29.48 91.28 33.74V39.56Q91.28 41.26 91.48 42.02Q91.68 42.79 92.15 42.99Q92.62 43.19 93.43 43.19H93.65V47.4H92.57Q90.33 47.4 88.83 46.73Q87.33 46.06 86.75 44.04Q85.68 45.7 83.84 46.82Q82.05 47.94 79.36 47.94ZM80.34 44.08Q82.05 44.08 83.26 43.26Q84.47 42.43 85.2 41.06Q85.94 39.69 86.12 38.13Q85.14 37.86 83.79 37.59Q82.45 37.32 81.06 37.32Q78.69 37.32 77.48 38.31Q76.27 39.29 76.27 40.9Q76.27 42.29 77.34 43.19Q78.42 44.08 80.34 44.08Z M100.41 40.5 98.49 37.05 109.82 25.18H115.69ZM95.89 47.4V15.14H100.82V47.4ZM110.99 47.4 102.12 35.93 105.16 32.88 117.08 47.4Z M126.44 47.4Q124.38 47.4 122.95 46.91Q121.52 46.41 120.8 45.03Q120.08 43.64 120.08 40.99V29.35H116.27V25.18H120.08V19.49H125.01V25.18H130.97V29.35H125.01V40.32Q125.01 41.62 125.26 42.23Q125.5 42.83 126.15 43.01Q126.8 43.19 128.06 43.19H130.74V47.4Z"
            fill="rgba(244, 242, 237, 0.06)"
          />
        </svg>

        <div class="takt-efoot__signature">
          <p class="takt-efoot__sig-main">Сделано для инженеров SAP</p>
          <p class="takt-efoot__sig-sub">© 2026 Takt &nbsp;·&nbsp; Форк открытого T3 Code (MIT)</p>
        </div>

        <span class="takt-efoot__mobile-sig">{{ TAKT_VERSION }} · MIT</span>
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
  font-family: var(--takt-font-sans);
}

.takt-efoot__top-line {
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.08);
}

.takt-efoot__cta-tier,
.takt-efoot__divider-wrap,
.takt-efoot__sitemap,
.takt-efoot__floor-inner {
  max-width: calc(var(--takt-container-max) + 96px);
  margin: 0 auto;
  padding-left: 48px;
  padding-right: 48px;
}

.takt-efoot__cta-tier {
  padding-top: 84px;
  padding-bottom: 68px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 48px;
}

.takt-efoot__cta-copy {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 620px;
}

.takt-efoot__eyebrow {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d6a74a;
}

.takt-efoot__cta-title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: clamp(30px, 3.4vw, 42px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: #edf0ee;
}

.takt-efoot__cta-lead {
  margin: 0;
  max-width: 560px;
  font-size: 15.5px;
  line-height: 1.62;
  color: #a6b1af;
}

.takt-efoot__cta-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
  flex-shrink: 0;
}

.takt-efoot__cta-btns {
  display: flex;
  align-items: center;
  gap: 20px;
}

.takt-efoot__primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 24px;
  border-radius: 10px;
  background: linear-gradient(180deg, #ebb23e 0%, #d69c25 100%);
  color: #0e0e0b;
  font-size: 14px;
  font-weight: 660;
  line-height: 18px;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.36);
  transition: background 150ms ease, transform 120ms var(--ease-swift);
}

.takt-efoot__primary-btn:hover {
  background: linear-gradient(180deg, #f3be4e 0%, #e0a730 100%);
}

.takt-efoot__primary-btn:active {
  transform: scale(0.975);
}

.takt-efoot__secondary-link {
  font-size: 13.5px;
  font-weight: 560;
  line-height: 18px;
  color: #edf0ee;
  text-decoration: none;
  white-space: nowrap;
  transition: color 150ms ease;
}

.takt-efoot__secondary-link:hover {
  color: #e3b964;
}

.takt-efoot__cta-meta {
  margin: 0;
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  color: #737f7d;
}

.takt-efoot__divider {
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.08);
}

/* Tier 2 */
.takt-efoot__sitemap {
  padding-top: 56px;
  padding-bottom: 52px;
  display: flex;
  justify-content: space-between;
  gap: 48px;
}

.takt-efoot__brand-col {
  width: 360px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.takt-efoot__brand-logo {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}

.takt-efoot__logo-img {
  display: block;
  width: 83px;
  height: 39px;
}

.takt-efoot__brand-desc {
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 1.58;
  color: #a6b1af;
}

.takt-efoot__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-top: 6px;
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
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
  gap: 64px;
}

.takt-efoot__col {
  width: 186px;
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.takt-efoot__col-head {
  margin: 0;
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #737f7d;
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
  line-height: 20px;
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
  height: 204px;
  overflow: hidden;
}

.takt-efoot__floor-inner {
  position: relative;
  height: 100%;
}

.takt-efoot__monument {
  position: absolute;
  left: 44px;
  bottom: -12px;
  width: 600px;
  height: auto;
  display: block;
  pointer-events: none;
  user-select: none;
}

.takt-efoot__signature {
  position: absolute;
  right: 48px;
  bottom: 32px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.takt-efoot__sig-main {
  margin: 0;
  font-size: 14px;
  color: #a6b1af;
}

.takt-efoot__sig-sub {
  margin: 0;
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  color: #737f7d;
}

.takt-efoot__mobile-sig {
  display: none;
}

@media (max-width: 1279px) {
  .takt-efoot__cta-tier,
  .takt-efoot__divider-wrap,
  .takt-efoot__sitemap,
  .takt-efoot__floor-inner {
    padding-left: 32px;
    padding-right: 32px;
  }
  .takt-efoot__cols {
    gap: 36px;
  }
  .takt-efoot__col {
    width: 156px;
  }
  .takt-efoot__monument {
    left: 28px;
    width: 520px;
  }
  .takt-efoot__signature {
    right: 32px;
  }
}

@media (max-width: 1000px) {
  .takt-efoot__cta-tier,
  .takt-efoot__divider-wrap,
  .takt-efoot__sitemap,
  .takt-efoot__floor-inner {
    padding-left: 20px;
    padding-right: 20px;
  }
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
    gap: 36px;
  }
  .takt-efoot__brand-col {
    width: 100%;
  }
  .takt-efoot__cols {
    flex-wrap: wrap;
    gap: 32px;
  }
  .takt-efoot__signature {
    right: 20px;
  }
}

@media (max-width: 768px) {
  .takt-efoot__cta-tier {
    padding-top: 48px;
    padding-bottom: 36px;
    gap: 24px;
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
  .takt-efoot__sitemap {
    padding-top: 32px;
    padding-bottom: 28px;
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
    height: 108px;
  }
  .takt-efoot__monument {
    left: 18px;
    bottom: -4px;
    width: 242px;
  }
  .takt-efoot__signature {
    display: none;
  }
  .takt-efoot__mobile-sig {
    display: block;
    position: absolute;
    right: 20px;
    bottom: 24px;
    font-family: var(--takt-font-mono);
    font-size: 11.5px;
    color: #737f7d;
  }
}
</style>
