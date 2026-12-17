<script setup lang="ts">
import { ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { Menu, Moon, Sun, X } from 'lucide-vue-next'
import TaktMiterMark from './TaktMiterMark.vue'

const { isDark } = useData()
const menuOpen = ref(false)

const navLinks = [
  { label: 'Быстрый старт', href: '/guide/getting-started' },
  { label: 'Рабочий цикл', href: '/guide/workflow' },
  { label: 'Панель SAP', href: '/guide/sap-panel' },
  { label: 'T3 Code', href: '/t3code/' },
  { label: 'Обновления', href: '/changelog' },
]

function toggleTheme() {
  isDark.value = !isDark.value
}

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="takt-lnav">
    <div class="takt-lnav__inner">
      <div class="takt-lnav__left">
        <a :href="withBase('/')" class="takt-lnav__brand" aria-label="Takt — На главную">
          <img
            :src="withBase(isDark ? '/logo-dark.svg' : '/logo-light.svg')"
            alt="Takt"
            class="takt-lnav__logo"
          />
        </a>

        <nav class="takt-lnav__links" aria-label="Основная навигация">
          <a
            v-for="item in navLinks"
            :key="item.label"
            :href="withBase(item.href)"
            class="takt-lnav__link"
          >
            {{ item.label }}
          </a>
        </nav>
      </div>

      <div class="takt-lnav__right">
        <a :href="withBase('/changelog')" class="takt-lnav__version">v1.3.4</a>

        <button
          type="button"
          class="takt-lnav__theme-btn"
          :aria-label="isDark ? 'Переключить на светлую тему (Sichtbeton)' : 'Переключить на тёмную тему (Basalt)'"
          :title="isDark ? 'Светлая тема (Sichtbeton)' : 'Тёмная тема (Basalt)'"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" :size="15" :stroke-width="1.8" />
          <Moon v-else :size="15" :stroke-width="1.8" />
        </button>

        <a
          href="https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.3.4-t3.0.1.16"
          target="_blank"
          rel="noopener noreferrer"
          class="takt-lnav__cta"
        >Скачать</a>

        <button
          type="button"
          class="takt-lnav__burger"
          :aria-expanded="menuOpen"
          aria-label="Открыть меню навигации"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="20" :stroke-width="1.8" />
          <Menu v-else :size="20" :stroke-width="1.8" />
        </button>
      </div>
    </div>

    <div v-if="menuOpen" class="takt-lnav__drawer">
      <nav class="takt-lnav__drawer-nav" aria-label="Мобильная навигация">
        <a
          v-for="item in navLinks"
          :key="item.label"
          :href="withBase(item.href)"
          class="takt-lnav__drawer-link"
          @click="closeMenu"
        >
          {{ item.label }}
        </a>
        <div class="takt-lnav__drawer-foot">
          <span class="takt-lnav__drawer-ver">v1.3.4</span>
          <a :href="withBase('/guide/getting-started')" class="takt-lnav__drawer-cta" @click="closeMenu">
            Быстрый старт →
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.takt-lnav {
  position: relative;
  z-index: 30;
  width: 100%;
  padding: 0 48px;
}

.takt-lnav__inner {
  max-width: 1440px;
  height: 68px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.takt-lnav__left {
  display: flex;
  align-items: center;
  gap: 36px;
}

.takt-lnav__brand {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  color: var(--takt-text-primary);
}

.takt-lnav__logo {
  display: block;
  height: 30px;
  width: auto;
}

.takt-lnav__links {
  display: flex;
  align-items: center;
  gap: 26px;
}

.takt-lnav__link {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-text-secondary);
  text-decoration: none;
  transition: color 150ms ease;
}

.takt-lnav__link:hover {
  color: var(--takt-text-primary);
}

.takt-lnav__right {
  display: flex;
  align-items: center;
  gap: 18px;
}

.takt-lnav__version {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.2px;
  color: var(--takt-text-muted);
  text-decoration: none;
  transition: color 150ms ease;
}

.takt-lnav__version:hover {
  color: var(--takt-text-primary);
}

.takt-lnav__theme-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--takt-text-muted);
  cursor: pointer;
  transition: color 150ms ease, background-color 150ms ease;
}

.takt-lnav__theme-btn:hover {
  color: var(--takt-text-primary);
  background-color: var(--takt-bg-hover);
}

.takt-lnav__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border-radius: var(--takt-radius-pill);
  background-color: var(--takt-accent);
  color: var(--takt-text-on-accent);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  transition: background-color 150ms ease;
}

.takt-lnav__cta:hover {
  background-color: var(--takt-accent-hover);
}

.takt-lnav__burger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--takt-text-primary);
  cursor: pointer;
  padding: 0;
}

.takt-lnav__drawer {
  display: none;
}

@media (max-width: 1279px) {
  .takt-lnav {
    padding: 0 32px;
  }
}

@media (max-width: 900px) {
  .takt-lnav {
    padding: 0 20px;
  }

  .takt-lnav__inner {
    height: 54px;
    padding: 0;
  }

  .takt-lnav__links,
  .takt-lnav__version,
  .takt-lnav__cta {
    display: none;
  }

  .takt-lnav__right {
    gap: 8px;
  }

  .takt-lnav__burger {
    display: inline-flex;
  }

  .takt-lnav__drawer {
    display: block;
    position: absolute;
    left: 0;
    right: 0;
    top: 54px;
    background-color: var(--takt-bg-canvas);
    border-top: 1px solid var(--takt-border-subtle);
    border-bottom: 1px solid var(--takt-border-subtle);
    padding: 16px 20px 20px;
    z-index: 40;
  }

  .takt-lnav__drawer-nav {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .takt-lnav__drawer-link {
    font-size: 15px;
    font-weight: 500;
    line-height: 22px;
    color: var(--takt-text-primary);
    text-decoration: none;
    padding: 4px 0;
  }

  .takt-lnav__drawer-foot {
    margin-top: 8px;
    padding-top: 14px;
    border-top: 1px solid var(--takt-border-subtle);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .takt-lnav__drawer-ver {
    font-family: var(--takt-font-mono);
    font-size: 11px;
    color: var(--takt-text-muted);
  }

  .takt-lnav__drawer-cta {
    display: inline-flex;
    align-items: center;
    padding: 8px 16px;
    border-radius: 999px;
    background-color: var(--takt-accent);
    color: var(--takt-text-on-accent);
    font-size: 13px;
    font-weight: 500;
    text-decoration: none;
  }
}
</style>
