import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ru-RU',
  base: '/sap-ade-docs/',
  title: 'Takt',
  description:
    'Takt — Agentic Workbench for SAP (ERP / EWM): безопасная разработка с ИИ-агентами, Diff, пакетные публикации и Human-in-the-loop',
  appearance: true,
  cleanUrls: true,
  lastUpdated: false,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/sap-ade-docs/favicon.svg' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
      },
    ],
    ['meta', { name: 'theme-color', content: '#ECEBE7' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Takt — Agentic Workbench for SAP (ERP / EWM)' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Агентная среда разработки для SAP ERP и EWM: Human-in-the-loop, предпросмотр Diff «Строкой», пакетные публикации и встроенные инспекторы SAP.',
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
      { text: 'Цикл разработки', link: '/guide/workflow' },
      { text: 'Панель SAP', link: '/guide/sap-panel' },
      { text: 'MCP и навыки', link: '/guide/mcp-and-skills' },
      { text: 'Архитектура', link: '/guide/architecture' },
      {
        text: 'v0.12.1',
        items: [
          { text: 'История релизов', link: '/changelog' },
          { text: 'Частые вопросы (FAQ)', link: '/faq' },
        ],
      },
    ],

    sidebar: [
      {
        text: 'Руководство',
        items: [
          { text: 'Быстрый старт', link: '/guide/getting-started' },
          { text: 'Задача от А до Я и промпты', link: '/guide/walkthrough' },
          { text: 'Безопасный цикл разработки', link: '/guide/workflow' },
          { text: 'Панель SAP и инспекторы', link: '/guide/sap-panel' },
          { text: 'MCP, форматтер и навыки', link: '/guide/mcp-and-skills' },
          { text: 'Архитектура и безопасность', link: '/guide/architecture' },
        ],
      },
      {
        text: 'Справочник',
        items: [
          { text: 'История релизов (v0.9–v0.12.1)', link: '/changelog' },
          { text: 'Частые вопросы (FAQ)', link: '/faq' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/grigoryshulga/sap-ade-docs' },
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Поиск',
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

    footer: {
      message: 'Takt · Agentic Workbench for SAP · v0.12.1',
      copyright: 'Публичная документация Takt (обезличенные примеры DEV / TEST / PRD)',
    },
  },
})
