import { defineConfig } from 'vitepress'

const rawBase = process.env.VITEPRESS_BASE?.trim() || '/takt-docs/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export default defineConfig({
  lang: 'ru-RU',
  base,
  title: 'Takt',
  description:
    'Агентная среда разработки для SAP: ИИ-агенты, параллельные ветки, построчный Diff, пакетные публикации и полный контроль разработчика.',
  appearance: true,
  cleanUrls: true,
  lastUpdated: false,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap',
      },
    ],
    ['meta', { name: 'theme-color', content: '#F4F2ED' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Takt' }],
    ['meta', { property: 'og:title', content: 'Takt — Агентная среда разработки для SAP' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Агентная среда разработки для SAP на базе открытого T3 Code: ИИ-агенты, параллельные ветки, построчный Diff и публикация под вашим контролем.',
      },
    ],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: 'Takt — Агентная среда разработки для SAP' }],
    [
      'meta',
      {
        name: 'twitter:description',
        content:
          'Агентная среда разработки для SAP на базе открытого T3 Code: ИИ-агенты, параллельные ветки, построчный Diff и публикация под вашим контролем.',
      },
    ],
  ],

  themeConfig: {
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
      alt: 'Takt',
    },
    siteTitle: false,

    nav: [
      { text: 'Быстрый старт', link: '/guide/getting-started' },
      { text: 'Рабочий цикл', link: '/guide/workflow' },
      { text: 'Панель SAP', link: '/guide/sap-panel' },
      { text: 'T3 Code', link: '/t3code/', activeMatch: '/t3code/' },
      { text: 'Обновления', link: '/changelog' },
    ],

    sidebar: [
      {
        text: 'Руководство',
        items: [
          { text: 'Быстрый старт', link: '/guide/getting-started' },
          { text: 'Задача от А до Я', link: '/guide/walkthrough' },
          { text: 'Безопасный цикл разработки', link: '/guide/workflow' },
          { text: 'Панель SAP и инспекторы', link: '/guide/sap-panel' },
          { text: 'Форматтер и правила кода', link: '/guide/mcp-and-skills' },
          { text: 'Архитектура и безопасность', link: '/guide/architecture' },
        ],
      },
      {
        text: 'Платформа T3 Code',
        items: [
          { text: 'Обзор T3 Code', link: '/t3code/' },
          { text: 'ИИ-агенты и субагенты', link: '/t3code/agents' },
          { text: 'Worktree, Git, Diff и PR', link: '/t3code/git-and-worktrees' },
          { text: 'Инструменты, браузер и голос', link: '/t3code/workspace-tools' },
          { text: 'Автоматизация и удалённый доступ', link: '/t3code/remote-and-automation' },
        ],
      },
      {
        text: 'Справочник',
        items: [
          { text: 'История обновлений', link: '/changelog' },
          { text: 'Частые вопросы', link: '/faq' },
        ],
      },
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Поиск по справке',
            buttonAriaLabel: 'Поиск по документации',
          },
          modal: {
            displayDetails: 'Показать подробности',
            resetButtonTitle: 'Сбросить поиск',
            backButtonTitle: 'Закрыть поиск',
            noResultsText: 'Ничего не найдено по запросу',
            footer: {
              selectText: 'выбрать',
              selectKeyAriaLabel: 'Enter',
              navigateText: 'перемещаться',
              navigateUpKeyAriaLabel: 'Стрелка вверх',
              navigateDownKeyAriaLabel: 'Стрелка вниз',
              closeText: 'закрыть',
              closeKeyAriaLabel: 'Escape',
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: 'На этой странице',
    },

    docFooter: {
      prev: 'Предыдущая страница',
      next: 'Следующая страница',
    },

    returnToTopLabel: 'Вернуться наверх',
    sidebarMenuLabel: 'Навигация',
    darkModeSwitchLabel: 'Оформление',
    lightModeSwitchTitle: 'Переключить на светлую тему (Sichtbeton)',
    darkModeSwitchTitle: 'Переключить на тёмную тему (Basalt)',

    notFound: {
      title: 'Страница не найдена',
      quote: 'Запрошенный раздел не найден. Воспользуйтесь локальным поиском или вернитесь на главную.',
      linkLabel: 'На главную',
      linkText: 'Вернуться на главную',
    },
  },
})
