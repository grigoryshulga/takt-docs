<script setup lang="ts">
import { TAKT_RELEASES_URL, TAKT_VERSION } from '../releaseMeta'

interface ReleaseSection {
  heading: string
  items: string[]
}

interface ReleaseItem {
  version: string
  subtitle: string
  meta?: string
  title: string
  releaseUrl?: string
  isCurrent?: boolean
  sections?: ReleaseSection[]
  bullets?: string[]
}

const releases: ReleaseItem[] = [
  {
    version: TAKT_VERSION,
    subtitle: 'Актуальная версия',
    meta: 'Takt 1.5.0  ·  Sidecar v1.5.0  ·  T3 Code 0.1.17',
    title: 'Код, ревью и тесты в одном SAP PR',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.5.0-t3.0.1.17',
    isCurrent: true,
    sections: [
      {
        heading: 'Возможности',
        items: [
          'В SAP PR собраны обзор, изменения ABAP, коммиты, ревью, маркеры ATC, тесты ABAP Unit и восстановление публикации.',
          'Takt учитывает отдельные методы при подготовке правок и поиске пересечений. Агент может получить нужный фрагмент через sap_outline.',
          'В чате появились поиск использований, история версий, блокировки и реализации BAdI.',
          'Добавлены создание, изменение и удаление классов сообщений MSAG и запись реализаций BAdI (ENHO, BADI_IMPL).',
        ],
      },
      {
        heading: 'Улучшения',
        items: [
          'Упрощены настройки профилей и ландшафта. Исправлены выбор трекера Jira и загрузка вложений в SAP-проектах.',
        ],
      },
    ],
  },
  {
    version: 'v1.4.9',
    subtitle: 'Предыдущая версия',
    meta: 'Takt 1.4.9  ·  Sidecar v1.4.10  ·  PR Merge  ·  SAP Search',
    title: 'Takt 1.4.9: надёжное слияние PR и стабильный поиск объектов SAP',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.4.9-t3.0.1.17',
    isCurrent: false,
    sections: [
      {
        heading: 'Fixed',
        items: [
          'Удержание ожидания при слиянии PR: кнопки слияния и действий PR остаются в состоянии ожидания до получения свежих данных, чтобы не провоцировать повторное нажатие.',
          'Стабильный поиск в репозитории SAP: исправлено отображение результатов поиска объектов при переключении вкладок репозитория.',
        ],
      },
    ],
  },
  {
    version: 'v1.4.8',
    subtitle: 'Предыдущая версия',
    meta: 'Takt 1.4.8  ·  Sidecar v1.4.10  ·  SAP Sessions  ·  Push Reporting',
    title: 'Takt 1.4.8: надёжные повторы при нехватке SAP-сессий и корректные отчёты о заливке',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.4.8-t3.0.1.17',
    isCurrent: false,
    sections: [
      {
        heading: 'Fixed',
        items: [
          'Устойчивость к лимиту SAP-сессий: при временной нехватке свободных подключений Takt автоматически выжидает паузу по рекомендации сервера и повторяет запрос вместо мгновенной ошибки.',
          'Корректная отправка отчётов о заливке: итоги публикаций (включая слияние SAP PR) надёжно доходят до сервера с авторизацией выбранного профиля, а номер отчёта сохраняется для разбора инцидентов.',
          'Точная версия клиента в запросах: все обращения к серверу SAP теперь передают фактическую версию установленного Takt и единое имя клиента.',
        ],
      },
      {
        heading: 'Changed',
        items: [
          'Ядро и встроенные навыки обновлены до takt-core v1.4.10.',
        ],
      },
    ],
  },
  {
    version: 'v1.4.7',
    subtitle: 'Предыдущая версия',
    meta: 'Takt 1.4.7  ·  Sidecar v1.4.9  ·  SAP PR  ·  CTS  ·  Recovery',
    title: 'Takt 1.4.7: повышенная надёжность публикаций в SAP и защита от повторной записи',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.4.7-t3.0.1.17',
    isCurrent: false,
    sections: [
      {
        heading: 'Fixed',
        items: [
          'Честное подтверждение транспорта (CTS): публикация теперь завершается только после подтверждения, что изменённые объекты действительно попали в нужный транспортный запрос SAP.',
          'Защита от дублей при обрыве связи: при потере ответа от SAP система фиксирует незавершённую публикацию и не допускает повторного создания транспорта или скрытого повтора записи до сверки с SAP.',
          'Фиксация утверждённого кода: одобренные изменения защищены от незаметной подмены при автосинхронизации, а ошибка чтения не откатывает публикацию к устаревшей версии.',
          'Надёжные проверки и эксклюзивная публикация: перед записью выполняется полноценная проверка синтаксиса и правил архитектуры, а два запуска публикации одного PR больше не мешают друг другу.',
          'Понятное восстановление после сбоя: исправлено отображение счётчиков шагов в статусе публикации и скрыт небезопасный повтор, когда требуется сверка с SAP.',
        ],
      },
      {
        heading: 'Changed',
        items: [
          'Ядро и встроенные навыки обновлены до takt-core v1.4.9 (Волна 1 надёжности публикаций SAP PR).',
        ],
      },
    ],
  },
  {
    version: 'v1.4.1',
    subtitle: 'Предыдущая версия',
    meta: 'Takt 1.4.1  ·  Sidecar v1.4.3  ·  SAP PR  ·  Class Parameters  ·  Remote Profiles',
    title: 'Takt 1.4.1: параметры методов классов, diff из steps, статус «Одобрено» в SAP PR и переключатель remote-профиля',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.4.1-t3.0.1.16',
    isCurrent: false,
    sections: [
      {
        heading: 'Fixed',
        items: [
          'Статус «Одобрено» в SAP PR: нормализованы актёры ревью в адаптере, чтобы после подтверждения одобрения вместо серой кнопки «Одобрить» отображался статус «Одобрено».',
          'Параметры методов в Unified Class Viewer: в sidecar v1.4.3 добавлено обогащение голых деклараций методов и событий из исходников CLAS и INTF (DEV / TEST / PRD) с graceful fallback.',
          'Diff, схема steps и метаданные SAP PR: извлечение diff и touchedObjects из steps[], строгая валидация схемы до коммита и обновление title/body при повторном коммите.',
          'Создание подзадачи транспорта без ложного preflight: пропущена проверка OWN_TASK_REQUIRED для sap_create_transport_task и добавлена клиентская идемпотентность.',
          'Stacked PR и дедупликация уведомлений: проверка syntax_arch для дочерних PR отложена до мержа родителя, повторные уведомления о провале проверок PR дедуплицируются в UI и sidecar.',
          'Переключатель SAP-профиля на remote-окружениях: восстановлены загрузка статуса и scope настроек для переключателя профиля треда на подключённых remote-окружениях.',
        ],
      },
      {
        heading: 'Changed',
        items: [
          'Sidecar и контракты обновлены до takt-core v1.4.3 (включая встроенный skillsbundle v1.4.3).',
        ],
      },
    ],
  },
  {
    version: 'v1.4.0',
    subtitle: 'Предыдущая версия',
    meta: 'Takt 1.4.0  ·  Native SAP PR  ·  Post-Publish ATC  ·  Thread Profile  ·  Unified Class & SE16',
    title: 'Takt 1.4.0: нативные SAP PR, пост-публикационный ATC, профиль треда, Unified Class Viewer и минималистичные MCP Apps',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.4.0-t3.0.1.16',
    isCurrent: false,
    sections: [
      {
        heading: 'Added',
        items: [
          'Нативные SAP PR и единый цикл изменений: фильтр «SAP PR» в панели Pull Request, работа агента через sap_pr_commit и sap_pr_status при исключительно ручном слиянии человеком, follow-up коммиты в тот же PR и стеки зависимостей.',
          'Пост-публикационный ATC: первичная запись в DEV выполняется без предварительного ATC-барьера, после активации автоматически проверяется активный код в SAP; замечания закрываются follow-up коммитом в тот же PR с повторным прогоном того же варианта. Политика off / warn / block ограничивает только дальнейшее продвижение и дочерние PR.',
          'Переключение SAP-профиля на уровне треда: привязка и смена профиля прямо в контексте треда без перезапуска (включая MCP-инструмент sap_bind_system) с fallback на список доступных профилей.',
          'Settings / SAP (5 разделов): «Профили и ландшафт» (DEV / TEST / PRD), «Проверки SAP PR», «Автоматизация и агент», «Отчётность об ошибках» (настройка транспорта glab, санитайзер перед отправкой и нативное подтверждение черновика баг-репорта в чате) и «Дополнительно».',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Unified Class Viewer и обновлённый просмотр таблиц SE16/DDIC: единое компактное представление классов (секции и методы без лишних переключений) и переработанный просмотр таблиц, полей и структур DDIC.',
          'Минималистичные интерактивные MCP Apps: компактный нативный рендер результатов инструментов прямо в чате без тяжёлых обёрток.',
          'Упрощённая правая панель SAP: вместо устаревших очередей оставлены две рабочие вкладки — «Объекты» и «Транспорты».',
          'Встроенный skillsbundle: 16 встроенных навыков Takt под URI skill://takt/* (включая takt-workflow, takt-abap-coding и takt-investigation) с актуальным циклом разработки.',
        ],
      },
      {
        heading: 'Removed',
        items: [
          'Удалены устаревшая отдельная панель и старые очереди подтверждений: все изменения кода и DDIC идут строго через нативные SAP PR.',
        ],
      },
    ],
  },
  {
    version: 'v1.3.4',
    subtitle: 'Takt 1.3.4',
    meta: 'Takt 1.3.4  ·  DDIC Definitions  ·  takt-* Skills  ·  Sidecar on Demand',
    title: 'Takt 1.3.4: определения DDIC из поиска, скиллы takt-* и загрузка sidecar без бинарников в Git',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.3.4-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Определения DDIC из списка объектов: у записей TTYP, TABL, STRU, DTEL и DOMA появились действия «Код» и «Определение», а само определение открывается с переходами к строкам, полям и домену (#79).',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Скиллы Takt под именем takt-*: пять встроенных MCP-скиллов переименованы; новые worktree получают takt-abap-coding и takt-worktree, legacy-папки безопасно мигрируют с сохранением пользовательских файлов, а прежние алиасы skill://sap-ade/* продолжают работать (#101).',
          'Sidecar без бинарников в Git: sidecar.lock.json описывает три целевые платформы (linux-x64, win32-x64, darwin-arm64), а ensure-sidecar скачивает и сверяет по SHA-256 нужный бинарник из GitLab GPR или GitHub prerelease (#102).',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Чистая миграция legacy-скиллов и надёжная проверка sidecar.lock.json: статус очистки согласован с удалением временных артефактов, учтены замечания ревью и обновлён пример синхронизации workflow.',
        ],
      },
    ],
  },
  {
    version: 'v1.3.3',
    subtitle: 'Takt 1.3.3',
    meta: 'Takt 1.3.3  ·  Partial-Write Reconcile  ·  Diff History  ·  RU Docs',
    title: 'Takt 1.3.3: сверка частичной записи с SAP/CTS, единая навигация в Diff и русскоязычные README',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.3.3-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Сверка частичной записи с SAP и CTS: при обрыве или отмене батча на этапе записи в DEV карточка истории предупреждает о возможной частичной записи, показывает созданный транспорт и проблемный шаг, а также позволяет сверить исходники и безопасно дозалить оставшиеся шаги без дублирования.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Единая история навигации к Diff: кнопки истории «Назад» и «Вперёд» объединены с переходами панели SAP без дублирующей стрелки возврата.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Документация экосистемы на русском: переведены и актуализированы README.md во всех активных репозиториях Takt.',
        ],
      },
    ],
  },
  {
    version: 'v1.3.2',
    subtitle: 'Takt 1.3.2',
    meta: 'Takt 1.3.2  ·  Open SAP PRs in Pending  ·  Publish CTA  ·  Faster CI',
    title: 'Takt 1.3.2: открытые SAP PR в очереди изменений, автоскрытие уведомлений и ускорение CI',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.3.2-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Открытые SAP PR в очереди изменений: карточки открытых запросов на перенос отображаются сразу со сквозным счётчиком, переходом в diff и поддержкой ссылок sap://pr/<N>.',
          'Проектные инструкции для агентов: во всех репозиториях Takt добавлены структурированные скиллы по разработке, проверкам и дизайн-макетам.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Понятная кнопка активации: подпись подтверждения в окне Diff изменена на «Опубликовать в SAP».',
          'Статусные баннеры и CI: короткие статусные уведомления в панели SAP автоскрываются или закрываются по кнопке ×, ускорены сборки и браузерные проверки CI.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Адаптивные фильтры SE16 и карточки ошибок: панель фильтров больше не перекрывает строки таблицы на узких экранах, а кнопка «Подробнее» показывается только при обрезке текста.',
          'Ссылки автообновления и стабильность обзора класса: исправлен переход к списку изменений по составному тегу релиза и добавлена защита в инспекторе класса.',
        ],
      },
    ],
  },
  {
    version: 'v1.3.1',
    subtitle: 'Takt 1.3.1',
    meta: 'Takt 1.3.1  ·  Collapsible MCP Apps  ·  Local Mode Skills  ·  Preflight Diagnostics',
    title: 'Takt 1.3.1: сворачиваемые карточки MCP App, материализация навыков в локальном режиме и доставка табличных виджетов',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.3.1-t3.0.1.16',
    sections: [
      {
        heading: 'Improved',
        items: [
          'Сворачиваемые карточки MCP App: единая рамка 1px, единственная кнопка полноэкранного режима и сворачивание в ленте чата без перезагрузки содержимого.',
          'Навык ABAP 7.02 в локальном режиме: очищенный от внешних CLI-ссылок abap-coding материализуется в .agents/skills/ как в worktree, так и в локальном репозитории.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Виджеты таблиц и наборов данных: корректный рендер по showWidget: true во всех моделях, включая Antigravity, и единый режим подавления fallback-карточек.',
          'Транспортные задачи и стабильность: preflight-валидация OPERATION_UNSUPPORTED с переходом к SE09/SE10, изоляция списков SAP PR по профилям, обновление вкладки коммитов и стабильность запуска sidecar.',
        ],
      },
    ],
  },
  {
    version: 'v1.3.0',
    subtitle: 'Takt 1.3.0',
    meta: 'Takt 1.3.0  ·  Native SAP PR  ·  Flat UI Redesign  ·  Bug Reporting',
    title: 'Takt 1.3.0: нативные SAP PR со стеками и фоновым мержем, плоский редизайн и отправка отчётов об ошибках',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.3.0-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Нативные SAP PR: провайдер со стеками зависимостей, фоновый MergeRunner (Auto-Reconcile и Auto-Resume), карточка-якорь в чате, вкладка коммитов с покоммитным diff и настройка стиля описаний prWritingStyle.',
          'Отправка отчётов об ошибках: кнопка «Делиться ошибками» в интерфейсе с предпросмотром и публикацией через локальный CLI.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Плоский редизайн и состояния загрузки: единые плоские и loading-примитивы во всех панелях SAP ADE, устранение лишних повторных запросов и очистка подписей окружений под DEV / TEST / PRD.',
          'Публикация и проверка классов: ускоренный preflight и нормализация readback-сравнения ABAP-классов с сохранением литералов и комментариев.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Исправлены правила линтинга effect-tsgo для интерфейса отправки ошибок и интеграционные сценарии жизненного цикла SAP PR.',
        ],
      },
    ],
  },
  {
    version: 'v1.2.5',
    subtitle: 'Takt 1.2.5',
    meta: 'Takt 1.2.5  ·  sap_check & Class Parts  ·  Opt-in Widgets  ·  Jira/GitLab/CTS',
    title: 'Takt 1.2.5: проверка sap_check без TR, алиасы TADIR, opt-in виджеты и сосуществование Jira/GitLab/CTS',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.5-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Совместное использование Jira, GitLab и SAP CTS в read_issue и link_issue; поддержка алиасов типов SAP (TADIR) в инструментах и интерфейсе.',
          'Отображение статуса и дедупликация предупреждений о пересечениях в worktree, а также санитизация итогов транспортного diff.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Виджеты предпросмотра таблиц переведены в режим opt-in (showWidget); авто-сообщения в чате стали чище и компактнее.',
          'Защита запросов: ограничение WHERE-условий до 72 байт UTF-8 в выборках и подсказках скиллов.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Поддержана проверка sap_check без открытого транспортного запроса и синхронизация чекпоинтов после подтверждения (post-confirm).',
          'Исправлена обработка частей пулов классов и ревью методов в Git worktree.',
        ],
      },
    ],
  },
  {
    version: 'v1.2.4',
    subtitle: 'Takt 1.2.4',
    meta: 'Takt 1.2.4  ·  Withdraw & Supersedes  ·  PR#N  ·  Compact MCP Apps  ·  Reconcile Fix',
    title: 'Takt 1.2.4: отзыв и замена публикаций (PR#N), компактные виджеты MCP Apps и фикс повторной сверки',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.4-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Отзыв и атомарная замена pending-публикаций агентом (withdraw + supersedes): сквозная нумерация PR#N, бейдж обновления и время в углу карточки; сворачиваемый Markdown-блок «Описание изменений» (PR Body) в Diff SAP и мгновенный read-only режим для отозванных/заменённых PR («Заменено на PR#2» / «PR#1 отозван агентом»).',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Упрощение карточек публикаций и истории: удалён раскрываемый блок «Шаги» на активной карточке, скрыты списки ABAP-объектов и метаданные объектов на карточках; обновлён регламент скиллов по PR#N, отзыву/замене и описанию изменений.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Компактные ошибки и распознавание обрезанного вывода во всех 6 MCP App виджетах: подсказка и закрытые подробности вместо длинного сырого JSON.',
          'Разблокировка повторной сверки («Требуется сверка») для новых заявок на публикацию: согласован контракт id/name/транспорта в reconcileReview, исправлена классификация RPC и детерминированный отказ, а в баннере сверки теперь отображается конкретная блокирующая заявка и её диагностика.',
        ],
      },
    ],
  },
  {
    version: 'v1.2.3',
    subtitle: 'Takt 1.2.3',
    meta: 'Takt 1.2.3  ·  MCP Apps & sap://  ·  CTS Header & localSource  ·  Diff UI',
    title: 'Takt 1.2.3: фиксы MCP Apps и sap://, CTS-членство, localSource > 24 KiB и Diff UI',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.3-t3.0.1.16',
    sections: [
      {
        heading: 'Improved',
        items: [
          'Бенчмарк и скилл sap-data-explorer: добавлен on-demand A/B бенчмарк-раннер для оценки метрик и крупных выборок; уточнены правила скилла sap-data-explorer по suppressWidget, materialize и работе со значениями доменов.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'MCP Apps и sap://-ссылки: открытие sap://-ссылок через ui/open-link в table_preview, transport_status и publish_batch, исправление авто-высоты inline-виджетов и синхронного выхода из полноэкранного режима, а также fallback привязанного профиля при неоднозначных ?env= ссылках.',
          'CTS-транспорты и localSource: устранение ложного TRANSPORT_READBACK_MISMATCH при записи объектов в шапку изменяемого запроса, паритет dryRun в sap_propose_local_changes, поддержка localSource > 24 KiB и корректная обработка неподдерживаемой операции создания подзадачи.',
          'UI Diff-просмотрщика и сайдбара: удаление дублирующего бейджа транспорта в строках тредов сайдбара, устранение наезда элементов в SapDiffToolbar на узких экранах и корректная очистка последнего inline-комментария в SapDiffCodeView.',
        ],
      },
    ],
  },
  {
    version: 'v1.2.2',
    subtitle: 'Takt 1.2.2',
    meta: 'Takt 1.2.2  ·  Data Compose & XLSX  ·  Flexible ATC Gate  ·  CTS Rename',
    title: 'Takt 1.2.2: композиция выборок и XLSX, гибкий ATC-гейт, переименование CTS и фиксы v1.2.1',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.2-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Движок сложных выборок и композиции данных: материализация выборок sap_dataset_query(materialize: true), композиция sap_dataset_compose, подавление лишнего рендера виджетов (suppressWidget), pure-Go экспорт .xlsx, lineage в ui://sap-ade/data-explorer и отдельный MCP-скилл sap-data-explorer.',
          'Гибкий ATC-гейт: настройка порога (Выкл / P1 / P2 / P3) и реакции (Предупреждение / Блок) в настройках и синхронизации профилей.',
          'Переименование описаний транспортных запросов: операция sap_update_transport_description и предпросмотр изменения описания в карточке подтверждения.',
          'Нативная синхронизация настроек SAP и sap_report_bug: панель области видимости, индикатор смешанных настроек, чистый экспорт и инструмент отправки баг-репортов.',
          'Поддержка localSource для частей пула классов и идентификация клиента takt.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Двухскоростной GitLab CI: быстрые проверки sap-ade:gates и sap-ade:test на MR, полный браузерный E2E автоматически после слияния в sap-ade/main.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Надёжность батчей и preflight: снятие deadlock для батчей удалённых worktree, атомарное завершение batch.state, устранение ложных Cycle warnings и deferredSyntax при dependsOn, автоочистка устаревших карточек публикации и read-only SAP Diff на терминальных батчах.',
          'ABAP-форматтер, sap:// ссылки и диагностика: выравнивание TYPE / OPTIONAL / DEFAULT в METHODS, нормализация include-суффиксов и ?env= в sap://, защита от ложно-зелёных прогонов sap_run_unit_tests, схема sap_get_object_versions.',
          'Исправления приёмки v1.2.1: открытие DDIC-структур в режиме STRU из поиска, удаление дубля sha256: и служебных ключей в снимках Settings Sync, открытие SAP-запросов из шапки Issue.',
        ],
      },
    ],
  },
  {
    version: 'v1.2.1',
    subtitle: 'Takt 1.2.1',
    meta: 'Takt 1.2.1  ·  SAP Data Engine  ·  Settings Sync  ·  CTS Chip Viewer',
    title: 'Takt 1.2.1: SAP Data Engine, Data Explorer / Benchmark, синхронизация настроек и фиксы v1.2.0',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.1-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'SAP Data Engine и Data Explorer / Benchmark: анализ индексов и профилирование запросов, интерактивные MCP Apps-виджеты data-explorer и benchmark в панели SAP.',
          'Умное владение при пересечении веток и Zero Human Proxying: серверное отслеживание пересечений веток, переходы владения и передача контекста агенту без ручного проксирования.',
          'Синхронизация настроек и профилей SAP: экспорт и импорт версионированных снимков настроек и ландшафтных профилей DEV / TEST / PRD без секретов между машинами.',
          'Просмотрщик CTS-запроса по клику на чип: быстрое открытие состава и статуса транспортного запроса в правой панели.',
          'Поддержка MCP Apps в AntigravityAdapterV2 / ACP и анонимизированная телеметрия.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Исправления приёмки v1.2.0: устранена ошибка abaplintWorker при Go to Definition, исправлено определение DDIC-структур в карточках и отображение кликабельных фреймов стека дампов ST22.',
          'Стабильность CI и тестов: синхронизация каталога MCP для смены пакета, детерминированные часы в тестах бенчмарка и структурные проверки бандла скиллов.',
        ],
      },
    ],
  },
  {
    version: 'v1.2.0',
    subtitle: 'Takt 1.2',
    meta: 'Takt 1.2  ·  Go to Definition  ·  Cross-Env Diff  ·  ABAP Unit & ST22',
    title: 'Takt 1.2: гибридная ABAP-навигация, Cross-Env Diff, ABAP Unit UI, ST22 и редактор описаний класса',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.0-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Гибридный Go to Definition и история навигации: переход к определению ABAP-символов через @abaplint/core Worker и удалённую ADT-навигацию с историей Назад / Вперёд.',
          'Outline, Breadcrumbs, SM12 lock badge и локальные DDIC-карточки: дерево структуры ABAP-объекта, навигационная цепочка, индикатор блокировок SM12 и карточки локальных DDIC-типов.',
          'Cross-Env Diff (DEV / TEST / PRD) и Hover-расшифровка: сравнение исходников между окружениями ландшафта и всплывающие подсказки с сигнатурами, текстами сообщений T100 и TEXT-xxx.',
          'ABAP Unit UI и кликабельный стек ST22: запуск и просмотр результатов модульных тестов ABAP Unit в панели, а также переход по строкам стека дампов ST22.',
          'Управление пакетами (DEVC) и публикация: инспектор пакета, диалог смены пакета объекта и предпросмотр публикации с приоритетом DEVC.',
          'Встроенный редактор описаний класса (DESCRIPTIONS_SUB) в «Обзоре класса» и неблокирующий оверлейный прогресс проверки карточки.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Ускорение CI и релизных пайплайнов: оптимизированы кэширование, параллельные сборки и быстрый выпуск дистрибутивов.',
          'Отложенная синхронизация abaplint Worker: файлы синхронизируются в воркер только при первом действии навигации, ускоряя открытие редактора.',
        ],
      },
    ],
  },
  {
    version: 'v1.1.0',
    subtitle: 'Takt 1.1',
    meta: 'Takt 1.1  ·  DEV / TEST / PRD  ·  ATC Checks  ·  CTS Inspector',
    title: 'Takt 1.1: ландшафтные профили DEV/TEST/PRD, ATC Checks, CTS Inspector и Zero Human Proxying',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.1.0-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Ландшафтные профили DEV / TEST / PRD: единый профиль описывает весь SAP-ландшафт с отдельными подключениями и правами для DEV, TEST и PRD, быстрым кросс-окруженческим переключателем в панели и маршрутизацией вызовов по targetEnv.',
          'Сквозные ATC-проверки: запуск и просмотр результатов ATC прямо в интерфейсе и через интерактивный MCP Apps-виджет, проверка перед продвижением и навык abap-atc-fix для исправления замечаний.',
          'Расширенный поиск и инспектор CTS-запросов: поиск своих и чужих транспортных запросов с фильтрами, просмотр состава объектов и зависимостей в единой панели.',
          'Zero Human Proxying: действия из SAP-интерфейса и выбранный контекст передаются агенту напрямую без ручного копирования в чат.',
          'Политика auto-settle и мгновенное обновление SAP-панели при открытии первого треда.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Унификация UI-кита и токенов: компоненты, типографика, отступы и панели SAP ADE приведены к единой дизайн-системе в светлой и тёмной темах.',
          'Релизный пайплайн Go sidecar и Desktop: автоматическая сборка 5 платформенных бинарей sidecar v1.1.0 со свежим skillsbundle и прямая загрузка дистрибутивов в Draft Release.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Устранены ложные ошибки UNVERIFIED_RESULT при большом объёме блокировок (occupancy > 16 КБ) за счёт сохранения writeState и ограничения объёма отчёта.',
          'Обеспечена строгая взаимоисключаемость payload в sap.atc.check (objects[] vs transportRequest), дедупликация E071, поиск чужих CTS по query/владельцу и адаптивная вёрстка узкой панели «Обзора класса».',
        ],
      },
    ],
  },
  {
    version: 'v1.0.0',
    subtitle: 'Takt 1.0',
    meta: 'Takt 1.0  ·  T3 Code v0.1.16  ·  MCP Apps  ·  FINOS CALM',
    title: 'Takt 1.0: бренд Takt Classic, MCP Apps, контроль архитектуры и T3 Code v0.1.16',
    releaseUrl: 'https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.0.0-t3.0.1.16',
    sections: [
      {
        heading: 'Added',
        items: [
          'Интерактивные theme-agnostic виджеты MCP Apps прямо в ленте чата: предпросмотр и публикация пакета изменений, статус транспорта и просмотр таблиц в светлой и тёмной темах при строгом сохранении барьера подтверждения человеком перед записью в DEV.',
          'Контроль архитектуры через sap-architecture.json в формате FINOS CALM: схема, эталонный пример и проверки в библиотеке навыков takt-skills для соблюдения архитектурных границ проекта.',
          'Автоматическая группировка тредов (Thread Groups) по задачам и транспортным запросам CTS, а также SAP-телеметрия в панели субагентов (индикаторы системы, блокировок и активных задач).',
          'Сборки v1.0.0 для Windows x64 (.exe), Linux x64 (.AppImage и .deb) и macOS Apple Silicon (.dmg и .zip) с файлами контрольных сумм SHA256SUMS и автообновлением через latest*.yml.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Завершён полный UI-полиш панели SAP и темы Takt Classic (Sichtbeton Light + Basalt Dark, wordmark Host Grotesk Medium 500, 11 языков локализации).',
          'Карточка подтверждения пакета изменений стала чище: убраны толстые левые бордеры, шаги пакета по умолчанию свёрнуты для быстрого обзора, упрощён Diff-тулбар и заголовки фрагментов.',
          'Инспектор таблиц SE16 переведён в компактный однострочный режим, улучшена читаемость inline-комментариев в Diff и предупреждений радара пересечений.',
          'Пересобраны все 5 платформенных бинарных сборок Go sidecar sap-ade-core из актуального релиза takt-core v1.0.0.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Устранены визуальные регрессии приёмки в карточке пакетной публикации, Diff-тулбаре, inline-комментариях, инспекторе SE16 и радаре пересечений между параллельными worktree.',
          'Унифицирована работа светлой и тёмной темы для встроенных виджетов MCP Apps без утечек цветов и контраста.',
        ],
      },
      {
        heading: 'Upstream Sync',
        items: [
          'База платформы синхронизирована с релизом T3 Code v0.1.16 при сохранении минимальной поверхности интеграционных швов контура SAP.',
          'Сопутствующие компоненты экосистемы выпущены синхронным тегом v1.0.0: takt, takt-core, takt-skills и takt-docs.',
        ],
      },
    ],
  },
  {
    version: 'v0.13.0',
    subtitle: 'Ребрендинг',
    meta: 'Бренд  ·  Оформление  ·  11 языков',
    title: 'Ребрендинг в Takt и встроенная тема Takt Classic',
    bullets: [
      'Фирменный знак #6 Takt Miter и логотип Host Grotesk Medium во всех клиентах, иконках приложений и установщиках при полной совместимости профилей.',
      'Встроенная тема Takt Classic (Sichtbeton Light + Basalt Dark) с единой подсветкой ABAP и отличий в панели SAP и адаптивным терминалом.',
      'Единая линейка репозиториев экосистемы: takt, takt-core, takt-skills, takt-orca-plugin и takt-docs.',
    ],
  },
  {
    version: 'v0.12.1',
    subtitle: 'Интерфейс и ST22',
    meta: 'Сравнение кода  ·  Дампы ST22  ·  Тихий интерфейс',
    title: 'Удобное сравнение кода, полный контекст и выборка ST22',
    bullets: [
      'Уведомление об отложенной проверке зависимых объектов перенесено в нижнюю панель над кнопкой активации, чтобы не перекрывать код.',
      'Компактный построчный режим сравнения со скрытым деревом файлов по умолчанию и быстрым переключением в полный контекст.',
      'В «Дампах ST22» появилась выборка по всем пользователям с переключателем «Все / Мои» (DEVUSER) и тихие уведомления только об ошибках.',
    ],
  },
  {
    version: 'v0.12.0',
    subtitle: 'Пакеты и код',
    meta: 'Пакетная публикация  ·  Форматтер  ·  Помощники',
    title: 'Единый пакет с автосозданием запроса и точечное форматирование',
    bullets: [
      'Точечное выравнивание кода: форматирует многострочные вызовы и запросы к БД, не переписывая весь старый класс целиком.',
      'Кнопка продолжения пакета с прерванного шага после сверки с SAP — без повторного создания транспортного запроса E01K900142.',
      'Автоматический доступ к инструментам SAP у дочерних агентов и мгновенное уведомление в чат сразу после активации.',
    ],
  },
  {
    version: 'v0.11.0',
    subtitle: 'Панель SAP',
    meta: 'Панель SAP  ·  Снимки версий  ·  Транспорты',
    title: 'Компактная панель SAP, шкала версий и чистый список запросов',
    bullets: [
      'Правая панель SAP объединяет объекты, запросы, быстрый поиск и дампы ST22.',
      'Локальные снимки публикаций хранятся аккуратно без засорения Git, с быстрым просмотром отличий каждого шага.',
      'Служебные транспортные копии автоматически скрыты из списка выбора по умолчанию.',
    ],
  },
  {
    version: 'v0.10.1',
    subtitle: 'Структура класса',
    meta: 'Структура класса  ·  Стабильность  ·  Сборка',
    title: 'Новая компоновка «Структуры класса» и исправление истории',
    bullets: [
      'Двухколоночная компоновка «Структуры класса» (34% / 66%): дерево компонентов слева и исходник метода до самого низа экрана справа без лишних внутренних скроллов.',
      'Устранено падение при отображении записей истории публикаций с нестандартными статусами и шагами.',
    ],
  },
  {
    version: 'v0.10.0',
    subtitle: 'База',
    meta: 'Подтверждение пакетов  ·  Таблицы SE16  ·  Сверка',
    title: 'Пакетная публикация под контролем и встроенные инспекторы SE16',
    bullets: [
      'Пошаговое подтверждение публикаций с построчными комментариями агенту на доработку и окном сверки с системой разработки.',
      'Встроенные инспекторы структур словаря данных, табличных данных SE16 и поиска мест использования прямо внутри Takt.',
    ],
  },
  {
    version: 'v0.9.0',
    subtitle: 'Фундамент',
    meta: 'Ядро SAP  ·  Привязка систем  ·  Контроль записи',
    title: 'Базовый контур Takt и безопасное подключение к SAP',
    bullets: [
      'Локальный мост между клиентом, MCP-сервером sap-ade и SAP ERP / EWM с обязательным подтверждением разработчика.',
      'Первые инспекторы чтения исходников и словаря данных, привязка профилей DEV / TEST / PRD к локальным Git worktree.',
    ],
  },
]
</script>

<template>
  <div class="takt-cl">
    <div class="takt-cl__container">
      <header class="takt-cl__header">
        <div class="takt-cl__title-block">
          <h1 class="takt-cl__title">История обновлений Takt</h1>
          <p class="takt-cl__lead">Хронология релизов и ключевых изменений среды разработки.</p>
        </div>
        <div class="takt-cl__header-line" aria-hidden="true" />
      </header>

      <div class="takt-cl__feed">
        <article
          v-for="(rel, idx) in releases"
          :key="rel.version"
          :class="['takt-cl__entry', { 'is-first': idx === 0, 'is-current': rel.isCurrent }]"
        >
          <div class="takt-cl__version-col">
            <div class="takt-cl__version-line">
              <span v-if="rel.isCurrent" class="takt-cl__current-dot" aria-hidden="true" />
              <span :class="['takt-cl__version', { 'is-accent': rel.isCurrent }]">
                {{ rel.version }}
              </span>
            </div>
            <span class="takt-cl__subtitle">{{ rel.subtitle }}</span>
            <a
              v-if="rel.releaseUrl"
              :href="rel.releaseUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="takt-cl__release-link"
            >
              {{ rel.isCurrent ? 'Релизы на GitHub ↗' : 'Скачать на GitHub ↗' }}
            </a>
          </div>

          <div class="takt-cl__notes">
            <p v-if="rel.meta" class="takt-cl__meta">{{ rel.meta }}</p>
            <h2 class="takt-cl__entry-title">{{ rel.title }}</h2>

            <div v-if="rel.sections" class="takt-cl__sections">
              <section
                v-for="sec in rel.sections"
                :key="sec.heading"
                class="takt-cl__section"
              >
                <h3 class="takt-cl__section-head">{{ sec.heading }}</h3>
                <ul class="takt-cl__bullets">
                  <li v-for="item in sec.items" :key="item" class="takt-cl__bullet">
                    <span
                      :class="['takt-cl__dot', { 'is-accent': rel.isCurrent }]"
                      aria-hidden="true"
                    />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </section>
            </div>

            <ul v-else-if="rel.bullets" class="takt-cl__bullets">
              <li v-for="bullet in rel.bullets" :key="bullet" class="takt-cl__bullet">
                <span :class="['takt-cl__dot', { 'is-accent': rel.isCurrent }]" aria-hidden="true" />
                <span>{{ bullet }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.takt-cl {
  width: 100%;
  background-color: var(--takt-bg-canvas);
  background-image: var(--takt-paper-grain);
  background-repeat: repeat;
  background-size: 200px 200px;
  background-attachment: fixed;
  min-height: calc(100vh - 140px);
}

.takt-cl__container {
  max-width: 980px;
  margin: 0 auto;
  padding: 68px 24px 88px;
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.takt-cl__header {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.takt-cl__title-block {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.takt-cl__title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: 36px;
  font-weight: 600;
  line-height: 42px;
  letter-spacing: -1px;
  color: var(--takt-text-primary);
}

.takt-cl__lead {
  margin: 0;
  max-width: 760px;
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  letter-spacing: -0.1px;
  color: var(--takt-text-secondary);
}

.takt-cl__header-line {
  width: 100%;
  height: 1px;
  background-color: var(--takt-border-subtle);
}

.takt-cl__feed {
  display: flex;
  flex-direction: column;
}

.takt-cl__entry {
  display: flex;
  gap: 56px;
  padding: 40px 0;
  border-top: 1px solid var(--takt-border-subtle);
}

.takt-cl__entry.is-first {
  border-top: none;
  padding-top: 4px;
}

.takt-cl__version-col {
  flex: 0 0 184px;
  width: 184px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.takt-cl__version-line {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.takt-cl__current-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background-color: var(--takt-accent);
  flex-shrink: 0;
}

.takt-cl__version {
  font-family: var(--takt-font-mono);
  font-size: 18px;
  font-weight: 500;
  line-height: 24px;
  color: var(--takt-text-primary);
  font-variant-numeric: tabular-nums;
}

.takt-cl__version.is-accent {
  font-weight: 700;
  color: var(--takt-accent-text);
}

.takt-cl__subtitle {
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}

.takt-cl__release-link {
  margin-top: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 17px;
  color: var(--takt-accent-text);
  text-decoration: none;
  transition: color 150ms ease;
}

.takt-cl__release-link:hover {
  color: var(--takt-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.takt-cl__notes {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.takt-cl__meta {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}

.takt-cl__entry-title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: 20px;
  font-weight: 600;
  line-height: 26px;
  letter-spacing: -0.3px;
  color: var(--takt-text-primary);
}

.takt-cl__sections {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 4px;
}

.takt-cl__section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.takt-cl__section-head {
  margin: 0;
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--takt-text-muted);
}

.takt-cl__bullets {
  list-style: none;
  margin: 0;
  padding: 2px 0 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.takt-cl__bullet {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 15px;
  line-height: 25px;
  color: var(--takt-text-secondary);
}

.takt-cl__dot {
  flex-shrink: 0;
  width: 4px;
  height: 4px;
  margin-top: 10px;
  border-radius: 999px;
  background-color: var(--takt-text-muted);
}

.takt-cl__dot.is-accent {
  background-color: var(--takt-accent);
}

@media (max-width: 768px) {
  .takt-cl__container {
    padding: 40px 20px 64px;
    gap: 32px;
  }

  .takt-cl__title {
    font-size: 28px;
    line-height: 34px;
  }

  .takt-cl__lead {
    font-size: 15px;
    line-height: 24px;
  }

  .takt-cl__entry {
    flex-direction: column;
    gap: 16px;
    padding: 28px 0;
  }

  .takt-cl__version-col {
    flex: none;
    width: auto;
  }
}
</style>
