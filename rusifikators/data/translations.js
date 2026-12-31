/**
 * Каталог нейросетевых переводов от Nikitamce
 * ------------------------------------------------------------
 * Чтобы добавить или обновить ссылку, просто вставьте URL в нужное поле
 * внутри массива `links` для соответствующей платформы.
 * Если значение `url` равно `""` или `null`, на сайте отобразится
 * аккуратная неактивная заглушка «Скоро / ссылка не добавлена».
 *
 * Поддерживаемые типы ссылок (`type`):
 *   - "telegram"         — Пост в Telegram-канале (релиз / файлы)
 *   - "telegramComments" — Комментарии / обсуждение в Telegram
 *   - "playground"       — Страница русификатора на PlayGround.ru
 *   - "steam"            — Руководство в Steam
 *   - "gdrive"           — Зеркало на Google Диске
 *   - "yadisk"           — Зеркало на Яндекс Диске
 */

window.CATALOG_DATA = {
  site: {
    brand: "Translate by Nikitamce",
    tagline: "Нейросетевые переводы игр и модов",
    author: "Nikitamce",
    telegramChannel: "https://t.me/TranslatebyNikitamce",
    githubRepo: "https://github.com/Nikitamce/MyUserScripts",
    totalLinesEstimate: "75 000+",
  },

  platformsMeta: {
    pc: { id: "pc", label: "PC (Steam / Windows)", short: "PC", color: "#56a0ff" },
    switch: { id: "switch", label: "Nintendo Switch", short: "Switch", color: "#ff5a6e" },
    android: { id: "android", label: "Android", short: "Android", color: "#3ddc84" },
    "3ds": { id: "3ds", label: "Nintendo 3DS", short: "3DS", color: "#f97316" },
    nds: { id: "nds", label: "Nintendo DS", short: "NDS", color: "#c084fc" },
    n64: { id: "n64", label: "Nintendo 64 / 4K HD", short: "N64 / HD", color: "#facc15" },
    gba: { id: "gba", label: "Game Boy Advance", short: "GBA", color: "#818cf8" },
  },

  items: [
    {
      id: "apollo-justice-trilogy",
      featured: true,
      order: 1,
      title: "Apollo Justice: Ace Attorney Trilogy",
      subtitle: "GS4 · Dual Destinies (GS5) · Spirit of Justice (GS6)",
      category: "game",
      categoryLabel: "Сборник · 3 игры",
      status: "release",
      statusLabel: "Полный релиз",
      version: "v1.1",
      updatedAt: "2026-12-26",
      engine: "RE Engine",
      accent: "#e5484d",
      cover: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2187220/library_hero.jpg",
      cardCover: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2187220/library_hero.jpg",
      logo: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2187220/logo.png",
      coverPosition: "62% 22%",
      shortDesc:
        "Полный литературный нейро-перевод с японского оригинала всей второй трилогии Ace Attorney, включая DLC, викторину, Музей, 2D/3D-текстуры и порт на прошитый Switch.",
      fullDesc:
        "Масштабная локализация сборника из трёх полноценных игр (Apollo Justice, Dual Destinies и Spirit of Justice), всех дополнений, Музея, артбука и студии анимаций. Перевод выполнен с японского оригинала по единому глоссарию с сохранением привычных фанатам имён и адаптацией каламбуров. Оригинальные файлы игры не затрагиваются — мод работает через чистый патч-архив.",
      stats: [
        { label: "Файлов в патче", value: "2 559" },
        { label: "Движок", value: "RE Engine" },
        { label: "Текстуры", value: "70+ 2D/3D" },
        { label: "Охват", value: "100% + DLC" },
      ],
      highlights: [
        "100% текста GS4, GS5 и GS6, включая все DLC-дела, викторины, Музей, музыкальный плеер и студию анимаций",
        "12 пропорциональных кириллических шрифтов Fira Sans Medium / Bold с поддержкой буквы «Ё»",
        "Перерисованные судебные выкрики («Протестую!», «Постой!», «Получай!», «Попался!», «Тишина!»), 2D-улики и 3D-баннеры",
        "Исправлен конфликт вымышленного борджинийского шрифта borujinia.oft.1 — все 85 реплик 3-го дела GS4 отображаются корректно",
        "Чистый KPKA v4 патч-пак без изменения EXE — удаление сводится к удалению одного файла",
      ],
      tags: ["Ace Attorney", "Capcom", "Визуальная новелла", "Детектив", "RE Engine", "GS4", "GS5", "GS6"],
      platforms: [
        {
          id: "pc",
          name: "PC (Steam / Windows)",
          version: "v1.1",
          size: "~163 МБ",
          format: "Патч-пак (.pak)",
          compatibility: "Steam-версия ПК (оригинальные архивы и GS456.exe не изменяются)",
          summary:
            "Полная версия: 100% текста, кириллические шрифты, 70+ локализованных 2D и 3D-текстур, выкрики и фикс борджинийского языка.",
          installSteps: [
            {
              title: "Откройте папку с игрой",
              text: "В Steam нажмите ПКМ по игре → «Управление» → «Просмотреть локальные файлы» (папка с GS456.exe).",
            },
            {
              title: "Распакуйте архив патча",
              text: "Скопируйте файл патча в корневую папку игры рядом с оригинальным re_chunk_000.pak:",
              code: "re_chunk_000.pak.patch_002.pak",
            },
            {
              title: "Запустите игру",
              text: "Выберите английский язык интерфейса (English) — русский перевод активируется автоматически. Достижения Steam продолжают работать.",
            },
          ],
          notes:
            "Для удаления русификатора достаточно удалить файл re_chunk_000.pak.patch_002.pak из корневой папки игры.",
          links: [
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница релиза v1.1",
              url: "https://www.playground.ru/apollo_justice_ace_attorney_trilogy/file/apollo_justice_ace_attorney_trilogy_nejro_rusifikator_teksta_literaturnyj_perevod-1899937",
            },
            {
              type: "telegram",
              label: "Telegram-канал",
              note: "Пост / новости перевода",
              url: "https://t.me/TranslatebyNikitamce",
            },
            {
              type: "telegramComments",
              label: "Комментарии в ТГ",
              note: "Обсуждение и баг-репорты",
              url: "",
            },
            {
              type: "steam",
              label: "Руководство Steam",
              note: "Гайд по установке в Steam",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало для скачивания",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало для скачивания",
              url: "",
            },
          ],
        },
        {
          id: "switch",
          name: "Nintendo Switch (Atmosphère)",
          version: "v1.0 (LayeredFS)",
          size: "2 варианта сборки",
          format: "LayeredFS (.pak)",
          compatibility: "Прошитый Nintendo Switch · Title ID 010020D01B890000 · Апдейт v65536 · Язык American English",
          summary:
            "Проверенный тестерами на реальной консоли порт текстового перевода и шрифтов в готовой структуре LayeredFS. Доступны 2 архива: 1_text_only (2 318 файлов) и 2_text_and_fonts (2 331 файл).",
          installSteps: [
            {
              title: "Проверьте версию игры на консоли",
              text: "Убедитесь, что установлена версия с апдейтом v65536 и выбран язык American English. Правильный Title ID:",
              code: "010020D01B890000",
            },
            {
              title: "Выберите вариант архива",
              text: "Рекомендуется сборка 2_text_and_fonts (текст + кириллические шрифты). Вариант 1_text_only пригодится для тестов без замены шрифтов.",
            },
            {
              title: "Скопируйте папку atmosphere на SD-карту",
              text: "Итоговый путь файла на карте памяти microSD должен выглядеть точно так:",
              code: "atmosphere/contents/010020D01B890000/romfs/re_chunk_000.pak.patch_002.pak",
            },
            {
              title: "Запустите игру",
              text: "Перезапустите игру — Atmosphère подхватит LayeredFS-патч автоматически.",
            },
          ],
          notes:
            "На Switch переведены меню, диалоги, сюжетные скрипты GS4/GS5/GS6 и Музей + шрифты. Графические текстуры (выкрики и 3D-таблички) в консольной сборке пока остаются на английском.",
          links: [
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница файла и комментариев",
              url: "https://www.playground.ru/apollo_justice_ace_attorney_trilogy/file/apollo_justice_ace_attorney_trilogy_nejro_rusifikator_teksta_literaturnyj_perevod-1899937",
            },
            {
              type: "telegram",
              label: "Telegram-канал",
              note: "Пост с файлами для Switch",
              url: "https://t.me/TranslatebyNikitamce",
            },
            {
              type: "telegramComments",
              label: "Комментарии в ТГ",
              note: "Отчёты о работе на Switch",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Архивы для Switch",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Архивы для Switch",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "great-ace-attorney-chronicles",
      featured: true,
      order: 2,
      title: "The Great Ace Attorney Chronicles",
      subtitle: "Adventures & Resolve · Викторианский Лондон и Япония эпохи Мэйдзи",
      category: "game",
      categoryLabel: "Сборник · 2 игры",
      status: "release",
      statusLabel: "Полный релиз",
      version: "v1.0",
      updatedAt: "2026-12-26",
      engine: "MT Framework",
      accent: "#d9a043",
      cover: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1158850/library_hero.jpg",
      cardCover: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1158850/library_hero.jpg",
      logo: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1158850/logo.png",
      coverPosition: "55% 20%",
      shortDesc:
        "Литературный перевод обеих частей с викторианской стилистикой, Шерлоком Холмсом (без западных правок), 7 шрифтами, 125 текстурами и портом 1-й части на Android 13+.",
      fullDesc:
        "Полная локализация дилогии The Great Ace Attorney (Adventures и Resolve), всех 8 интермедий и Музея. Сохранён дух XIX века и оригинальные японские имена (Шерлок Холмс, Айрис Ватсон, Джон Х. Ватсон, Харт Вортекс). ПК-версия собрана как чистый ресурсный мод без DLL и инъекций.",
      stats: [
        { label: "Реплик", value: "11 428" },
        { label: "Файлов", value: "1 431" },
        { label: "Текстур", value: "125 2D/3D" },
        { label: "Шрифтов", value: "7 стилей" },
      ],
      highlights: [
        "Все 10 дел обеих частей, 8 интермедий, диалоги, улики и материалы Музея в аутентичном викторианском стиле",
        "7 викторианских кириллических шрифтов с буквой «Ё» и выверенной типографикой",
        "125 перерисованных 2D и 3D-текстур: выкрики в японском и готическом лондонском стилях, баннеры суда, 10 карточек дел, газеты и 46 рукописных прологов Ватсона",
        "Чистый ресурсный мод (.arc / .gmd / .tex) на ПК — никаких .dll, .exe и конфликтов с антивирусами или ачивками Steam",
        "Отдельная мобильная сборка первой части для Android 13+ (APK + OBB-кэш)",
      ],
      tags: ["Great Ace Attorney", "Capcom", "Шерлок Холмс", "MT Framework", "Детектив", "Android"],
      platforms: [
        {
          id: "pc",
          name: "PC (Steam / Windows)",
          version: "v1.0",
          size: "Ресурсный архив",
          format: "Файлы .arc / .gmd / .tex (без DLL)",
          compatibility: "Steam-версия ПК · Достижения Steam работают",
          summary:
            "Полная локализация обеих частей (Adventures + Resolve), всех 8 интермедий, Музея, 7 шрифтов и 125 текстур без использования сторонних DLL.",
          installSteps: [
            {
              title: "Откройте локальные файлы игры",
              text: "В Steam: ПКМ по The Great Ace Attorney Chronicles → «Управление» → «Просмотреть локальные файлы».",
            },
            {
              title: "Распакуйте архив русификатора",
              text: "Скопируйте содержимое архива в корневую папку игры с подтверждением замены ресурсных файлов (.arc / nativeDX11x64).",
            },
            {
              title: "Запустите игру",
              text: "Выберите английский язык в настройках игры — перевод и перерисованная графика загрузятся сразу.",
            },
          ],
          notes:
            "Мод не содержит .dll или исполняемых патчеров. Чтобы вернуть оригинал, выполните «Проверить целостность файлов игры» в Steam.",
          links: [
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница русификатора для ПК",
              url: "https://www.playground.ru/great_ace_attorney_chronicles/file/the_great_ace_attorney_chronicles_nejro_rusifikator_teksta_literaturnyj_perevod-1901216",
            },
            {
              type: "telegram",
              label: "Telegram-канал",
              note: "Пост с релизом и обновлениями",
              url: "https://t.me/TranslatebyNikitamce",
            },
            {
              type: "telegramComments",
              label: "Комментарии в ТГ",
              note: "Отзывы и баг-репорты",
              url: "",
            },
            {
              type: "steam",
              label: "Руководство Steam",
              note: "Гайд по установке в Steam",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало для ПК",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало для ПК",
              url: "",
            },
          ],
        },
        {
          id: "android",
          name: "Android 13+ (Часть 1)",
          version: "v1.0",
          size: "4.1 МБ APK + 373.4 МБ OBB",
          format: "APK + OBB-кэш",
          compatibility: "Смартфоны и планшеты на Android 13 и выше",
          summary:
            "Мобильная русская сборка первой части The Great Ace Attorney (Adventures). Состоит из двух файлов: установщика APK и файла кэша OBB.",
          installSteps: [
            {
              title: "Установите APK (не запускайте игру)",
              text: "Скачайте и установите файл из поста в Telegram, предварительно разрешив установку из неизвестных источников:",
              code: "The_Great_Ace_Attorney_1_RU_Android13_v1.0.apk",
            },
            {
              title: "Скопируйте OBB-кэш в нужную папку",
              text: "Поместите файл main.12.jp.co.capcom.daigyakusai.obb строго по следующему пути во внутренней памяти устройства:",
              code: "Android/obb/jp.co.capcom.daigyakusai/main.12.jp.co.capcom.daigyakusai.obb",
            },
            {
              title: "Запустите игру",
              text: "Откройте установленное приложение. При первом запуске выдайте необходимые разрешения на доступ к хранилищу.",
            },
          ],
          notes:
            "Важно: имя файла main.12.jp.co.capcom.daigyakusai.obb менять нельзя — иначе Android не подхватит кэш. О проблемах запуска пишите в комментарии к посту с моделью устройства и версией ОС.",
          links: [
            {
              type: "telegram",
              label: "Пост в Telegram (APK + OBB)",
              note: "Скачать файлы прямо в ТГ",
              url: "https://t.me/TranslatebyNikitamce/11",
            },
            {
              type: "telegramComments",
              label: "Комментарии к посту #11",
              note: "Помощь по Android 13+",
              url: "https://t.me/TranslatebyNikitamce/11",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало APK + OBB",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало APK + OBB",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "ace-attorney-investigations",
      featured: true,
      order: 3,
      title: "Ace Attorney Investigations Collection",
      subtitle: "Miles Edgeworth (AAI1) · Prosecutor's Gambit (AAI2)",
      category: "game",
      categoryLabel: "Сборник · 2 игры",
      status: "release",
      statusLabel: "Полный релиз",
      version: "v1.0",
      updatedAt: "2026-12-26",
      engine: "Unity (Addressables)",
      accent: "#b52a48",
      cover: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2401970/library_hero.jpg",
      cardCover: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2401970/library_hero.jpg",
      logo: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2401970/logo.png",
      coverPosition: "58% 22%",
      shortDesc:
        "Более 36 000 переведённых реплик обеих игр про Майлза Эджворта, 3 новых логотипа, 6 выкриков, 3D-улики и сборки для ПК, Nintendo Switch и Android (AAI2).",
      fullDesc:
        "Самый объёмный перевод коллекции: все 5 дел первой части и все 5 дел Prosecutor's Gambit, «Логические шахматы», карточки Логики, Галерея и системные окна. Проведена унификация имён и автовалидация 8 482 записей без единой ошибки, исправлен конфликт шрифта borujinia SDF в Unity и перерисованы все 3 логотипа и 3D-текстуры улик.",
      stats: [
        { label: "Реплик", value: "36 000+" },
        { label: "Дел", value: "5 + 5" },
        { label: "Движок", value: "Unity" },
        { label: "Платформ", value: "PC · Switch · Android" },
      ],
      highlights: [
        "Более 36 000 строк диалогов AAI1 и AAI2, карточки Логики, «Логические шахматы», Галерея и дисклеймеры",
        "Каноничные имена (Майлз Эджворт, Дик Гамшу, Кей Фарадей, Франциска фон Карма) + официальная терминология релиза 2024 года для новичков AAI2",
        "Шрифт Fira Sans и бинарный патч borujinia SDF (перенос 16 борджинийских глифов в безопасную область PUA)",
        "Перегенерированные русские логотипы, все 6 выкриков («Протестую!», «Постой!», «Получай!», «Эврика!», «Не так быстро!», «Отклонено!») и 3D-улики",
        "Отдельные версии для ПК, Nintendo Switch и готовый единый APK второй части для Android 13+",
      ],
      tags: ["Ace Attorney", "Майлз Эджворт", "AAI1", "AAI2", "Unity", "Switch", "Android"],
      platforms: [
        {
          id: "pc",
          name: "PC (Steam / Windows)",
          version: "v1.0",
          size: "Полный пакет текстур и текста",
          format: "Unity Addressables / data.unity3d",
          compatibility: "Steam-версия ПК (Windows)",
          summary:
            "Полный нейро-русификатор обеих игр сборника с перерисованными логотипами, выкриками, 3D-уликами и шрифтами Fira Sans.",
          installSteps: [
            {
              title: "Откройте папку с игрой",
              text: "В Steam: ПКМ по Ace Attorney Investigations Collection → «Управление» → «Просмотреть локальные файлы».",
            },
            {
              title: "Распакуйте архив русификатора",
              text: "Перенесите содержимое архива (включая папку GK12_Data) в корневую директорию игры с заменой файлов.",
            },
            {
              title: "Запустите сборник",
              text: "Выберите английский язык — локализация текста, шрифтов и 2D/3D-графики включится автоматически.",
            },
          ],
          notes:
            "Перед обновлением игры в Steam рекомендуется сохранить резервную копию заменяемых файлов или повторно применить русификатор после патча.",
          links: [
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Релиз для ПК и Switch",
              url: "https://www.playground.ru/ace_attorney_investigations_collection/file/ace_attorney_investigations_collection_nejro_rusifikator_dlya_pk_i_switch-1901284",
            },
            {
              type: "telegram",
              label: "Telegram-канал",
              note: "Обновления и новости",
              url: "https://t.me/TranslatebyNikitamce",
            },
            {
              type: "telegramComments",
              label: "Комментарии в ТГ",
              note: "Обсуждение перевода",
              url: "",
            },
            {
              type: "steam",
              label: "Руководство Steam",
              note: "Гайд по установке в Steam",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало для ПК",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало для ПК",
              url: "",
            },
          ],
        },
        {
          id: "switch",
          name: "Nintendo Switch (Atmosphère)",
          version: "v1.0",
          size: "Патч LayeredFS",
          format: "atmosphere/contents/<TitleID>/romfs",
          compatibility: "Прошитый Nintendo Switch (Atmosphère)",
          summary:
            "Консольная адаптация нейро-русификатора обеих частей Ace Attorney Investigations Collection для прошитого Nintendo Switch.",
          installSteps: [
            {
              title: "Скачайте архив для Nintendo Switch",
              text: "Загрузите архив со страницы PlayGround.ru или зеркала.",
            },
            {
              title: "Скопируйте папку atmosphere в корень SD-карты",
              text: "Распакуйте содержимое так, чтобы файлы русификатора попали в каталог atmosphere/contents/ с Title ID игры.",
            },
            {
              title: "Запустите игру с английским языком",
              text: "После запуска Atmosphère автоматически подгрузит русские ресурсы из romfs.",
            },
          ],
          notes:
            "Если в игре отображаются английские тексты, убедитесь, что язык системы/игры стоит на English и имя папки Title ID соответствует установленному региону.",
          links: [
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Сборка для ПК и Switch",
              url: "https://www.playground.ru/ace_attorney_investigations_collection/file/ace_attorney_investigations_collection_nejro_rusifikator_dlya_pk_i_switch-1901284",
            },
            {
              type: "telegram",
              label: "Telegram-канал",
              note: "Пост с консольной сборкой",
              url: "https://t.me/TranslatebyNikitamce",
            },
            {
              type: "telegramComments",
              label: "Комментарии в ТГ",
              note: "Отзывы тестеров Switch",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало для Switch",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало для Switch",
              url: "",
            },
          ],
        },
        {
          id: "android",
          name: "Android 13+ (AAI2)",
          version: "v1.0",
          size: "~372 МБ",
          format: "Единый APK-файл",
          compatibility: "Android 13+ (всё упаковано в один APK без отдельного кэша)",
          summary:
            "Полная русская сборка Ace Attorney Investigations 2 (Prosecutor's Gambit) для Android 13+ в одном удобном APK-файле.",
          installSteps: [
            {
              title: "Скачайте APK из поста в Telegram",
              text: "Загрузите готовый установочный файл (кэш уже встроен внутрь):",
              code: "AAI2_RU_Android13_v1.0.apk",
            },
            {
              title: "Разрешите установку из неизвестных источников",
              text: "В настройках Android разрешите установку APK для Telegram или вашего файлового менеджера.",
            },
            {
              title: "Установите и запустите игру",
              text: "Нажмите на APK-файл, дождитесь завершения установки и запускайте игру.",
            },
          ],
          notes:
            "Если игра вылетает на старте или после логотипа, напишите в комментариях к посту в Telegram модель смартфона и версию Android — это поможет быстро поправить совместимость.",
          links: [
            {
              type: "telegram",
              label: "Пост в Telegram (APK)",
              note: "Прямой файл AAI2_RU_Android13_v1.0.apk",
              url: "https://t.me/TranslatebyNikitamce/10",
            },
            {
              type: "telegramComments",
              label: "Комментарии к посту #10",
              note: "Обратная связь по Android",
              url: "https://t.me/TranslatebyNikitamce/10",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало APK",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало APK",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "warriors-abyss",
      featured: true,
      order: 4,
      title: "WARRIORS: Abyss",
      subtitle: "Полный русификатор + 2D-графика + обучалки (v1.8.0)",
      category: "game",
      categoryLabel: "Игра · Roguelite",
      status: "release",
      statusLabel: "Полный релиз",
      version: "v1.8.0",
      updatedAt: "2026-12-31",
      engine: "Koei Tecmo Engine",
      accent: "#f97316",
      cover: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3178350/library_hero.jpg",
      cardCover: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3178350/library_hero.jpg",
      logo: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3178350/logo.png",
      coverPosition: "52% 22%",
      shortDesc:
        "Все 9 561 строка с японского оригинала, шрифт Inter SemiBold с автоподгоном, 127 имён героев на баннерах, 58 экранов обучения и установщик с откатом в 1 клик.",
      fullDesc:
        "Комплексная локализация экшен-рогалика WARRIORS: Abyss от Koei Tecmo, доведённая до качества официального перевода: переведён не только весь текст, но и боевые 2D-спрайты, названия построений, 127 баннеров героев и все 58 обучающих скриншотов интерфейса.",
      stats: [
        { label: "Строк текста", value: "9 561" },
        { label: "Имён героев", value: "127 спрайтов" },
        { label: "Обучение", value: "58 экранов" },
        { label: "Архив", value: "16.4 МБ" },
      ],
      highlights: [
        "Все 9 561 строка игры (меню, навыки, эмблемы, реликвии, диалоги, испытания) — перевод с японского оригинала в едином стиле",
        "Новый пропорциональный кириллический шрифт Inter SemiBold вместо широкого стандартного + EXE-патч автоподгона длинных надписей в кнопках и плашках",
        "Переведены 2D-спрайты и баннеры: боевые надписи, 4 локации, 24 заголовка экранов, 30 построений и 127 имён героев",
        "Русифицированы все 58 скриншотов обучения вместе с элементами интерфейса",
        "Удобный автоустановщик install.bat с автоматическим бэкапом оригиналов и откатом в один клик",
      ],
      tags: ["WARRIORS: Abyss", "Koei Tecmo", "Roguelite", "Экшен", "Текстуры", "Автоустановщик"],
      platforms: [
        {
          id: "pc",
          name: "PC (Steam / Windows)",
          version: "v1.8.0",
          size: "16.4 МБ",
          format: "ZIP-архив + install.bat",
          compatibility: "WARRIORS: Abyss v1.8.0 (Steam / Windows)",
          summary:
            "Полный пакет перевода: текст, шрифт Inter SemiBold, EXE-патч автоподгона, 2D-спрайты, 58 экранов обучения и скрипт бэкапа/отката.",
          installSteps: [
            {
              title: "Распакуйте архив в папку с игрой",
              text: "Поместите содержимое WARRIORS_Abyss_RU_v1.8.0.zip прямо в каталог, где находится исполняемый файл:",
              code: "WARRIORSAbyss.exe",
            },
            {
              title: "Запустите автоустановщик",
              text: "Запустите скрипт установки — он сам сделает резервную копию оригиналов и применит все патчи:",
              code: "install.bat",
            },
            {
              title: "Выберите английский язык в игре",
              text: "Запустите игру и убедитесь, что в настройках выбран английский язык — отобразится полная русская локализация.",
            },
          ],
          notes:
            "Установщик автоматически сохраняет бэкап оригинальных файлов — при необходимости перевод можно откатить в один клик.",
          links: [
            {
              type: "telegram",
              label: "Пост в Telegram (ZIP)",
              note: "Скачать WARRIORS_Abyss_RU_v1.8.0.zip",
              url: "https://t.me/TranslatebyNikitamce/16",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница русификатора + текстуры",
              url: "https://www.playground.ru/warriors_abyss/file/warriors_abyss_nejro_rusifikator_tekstury-1901370",
            },
            {
              type: "telegramComments",
              label: "Комментарии к посту #16",
              note: "Вопросы и отзывы",
              url: "https://t.me/TranslatebyNikitamce/16",
            },
            {
              type: "steam",
              label: "Руководство Steam",
              note: "Гайд по установке в Steam",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало ZIP",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало ZIP",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "zelda-hero-of-law",
      featured: true,
      order: 5,
      title: "The Legend of Zelda: Hero of Law",
      subtitle: "«Герой Закона» · Кроссовер Ocarina of Time × Ace Attorney + 4K HD-сборка",
      category: "mod",
      categoryLabel: "Мод · 4K HD-сборка",
      status: "release",
      statusLabel: "Полный релиз",
      version: "v1.21",
      updatedAt: "2026-12-31",
      engine: "Nintendo 64 / RMG 4K",
      accent: "#3b82f6",
      cover: "assets/covers/zelda-hero-of-law.jpg",
      cardCover: "assets/covers/zelda-hero-of-law.jpg",
      logo: null,
      coverPosition: "50% 45%",
      shortDesc:
        "Культовый мод про Линка-адвоката в суде Хайрула: >2 800 реплик, русский логотип «ГЕРОЙ ЗАКОНА», 550+ HD-текстур и готовый 4K-эмулятор RMG.",
      fullDesc:
        "Полная русская локализация и портативная 4K HD-сборка легендарного кроссовера The Legend of Zelda: Ocarina of Time и Ace Attorney от Newer Team. Ничего настраивать не нужно: внутри готовый ROM HeroOfLaw_RUS.z64, настроенный эмулятор RMG (GLideN64) в 2880×2160 с 8× MSAA и собственный HD-текстурпак с идеально чётким векторным шрифтом.",
      stats: [
        { label: "Реплик", value: "2 800+" },
        { label: "HD-текстуры", value: "550+ файлов" },
        { label: "Разрешение", value: "4K (2880×2160)" },
        { label: "Архив", value: "63.9 МБ" },
      ],
      highlights: [
        "Переведены все диалоги, показания, перекрёстные допросы, улики, профили, меню и бонусы (>2 800 реплик)",
        "Полностью локализована графика: титульный логотип «ГЕРОЙ ЗАКОНА», выкрики («ПРОТЕСТУЮ!», «СТОЯТЬ!», «ПОЛУЧАЙ!»), плашки допросов, вердикты и документы",
        "Русский язык включён по умолчанию (оригинальный английский сохранён и переключается на титульном экране)",
        "Портативная 4K HD-сборка на базе RMG (GLideN64): 2880×2160 (4:3), 8× MSAA, 16× AF, апскейл 4xBRZ и 550+ HD-текстур",
        "Управление на клавиатуре уже настроено (WASD/стрелки, Shift — A, Ctrl — B, C — R, X — L, Z — Z, Alt+Enter — полный экран) + поддержка геймпадов",
      ],
      tags: ["Zelda", "Hero of Law", "Ace Attorney", "N64", "4K HD", "Мод", "ROM-хак"],
      platforms: [
        {
          id: "n64",
          name: "Nintendo 64 / PC (Готовая 4K HD-сборка)",
          version: "v1.21 RU",
          size: "63.9 МБ",
          format: "ZIP (ROM .z64 + RMG 4K + HD-текстуры)",
          compatibility: "Windows (готовая портативная сборка) или любой N64-эмулятор / железо (HeroOfLaw_RUS.z64)",
          summary:
            "Распаковал и играешь: внутри готовый русский ROM HeroOfLaw_RUS.z64, преднастроенный эмулятор RMG в 4K и HD-текстурпак на 550+ файлов.",
          installSteps: [
            {
              title: "Скачайте и распакуйте архив",
              text: "Распакуйте архив из поста Telegram в любую удобную папку (желательно без кириллицы в пути):",
              code: "HeroOfLaw_v1.21_RUS_4K_HD_Pack.zip",
            },
            {
              title: "Запустите портативный эмулятор",
              text: "Откройте RMG.exe и выберите файл ROM (или просто перетащите его мышкой на значок RMG.exe):",
              code: "HeroOfLaw_RUS.z64",
            },
            {
              title: "Наслаждайтесь судом Хайрула",
              text: "Клавиатура уже настроена (Alt+Enter — полный экран). Для геймпада подключите контроллер и выберите его в Settings → Input.",
            },
          ],
          notes:
            "Управление на клавиатуре: Стрелки / WASD — навигация · Left Shift — A (подтвердить) · Left Ctrl — B (назад/ускорить) · C — R (Записи дела) · X — L (Давить) · Z — Z (Предъявить) · Enter — Пауза · I/J/K/L — C-кнопки.",
          links: [
            {
              type: "telegram",
              label: "Пост в Telegram (4K-сборка)",
              note: "Скачать HeroOfLaw_v1.21_RUS_4K_HD_Pack.zip",
              url: "https://t.me/TranslatebyNikitamce/19",
            },
            {
              type: "telegramComments",
              label: "Комментарии к посту #19",
              note: "Обсуждение и помощь",
              url: "https://t.me/TranslatebyNikitamce/19",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница файла (если появится)",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало 4K-сборки",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало 4K-сборки",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "layton-vs-phoenix-wright",
      featured: false,
      order: 6,
      title: "Professor Layton vs. Phoenix Wright: Ace Attorney",
      subtitle: "«Профессор Лейтон против Феникс Райт: Ас адвокат»",
      category: "game",
      categoryLabel: "Игра · Кроссовер 3DS",
      status: "beta",
      statusLabel: "Релиз / обсуждение",
      version: "3DS RU",
      updatedAt: "2026-12-26",
      engine: "Level-5 / Capcom 3DS",
      accent: "#a855f7",
      cover: "assets/covers/layton-vs-phoenix.jpg",
      cardCover: "assets/covers/layton-vs-phoenix.jpg",
      logo: null,
      coverPosition: "50% 42%",
      shortDesc:
        "Кроссовер загадок Профессора Лейтона и судебных процессов Феникса Райта для Nintendo 3DS, Citra, Lime3DS и Azahar с локализованной графикой и шрифтами.",
      fullDesc:
        "Перевод культового эксклюзива Nintendo 3DS, объединившего две великие серии детективных приключений. Работает как на реальной прошитой консоли 3DS (через LayeredFS / Luma3DS), так и на современных эмуляторах Citra, Lime3DS и Azahar. В Telegram открыта активная ветка для сбора скриншотов и полировки формулировок.",
      stats: [
        { label: "Платформа", value: "Nintendo 3DS" },
        { label: "Эмуляторы", value: "Citra / Azahar" },
        { label: "Формат", value: "3DS / LayeredFS" },
        { label: "Графика", value: "Локализована" },
      ],
      highlights: [
        "Перевод сюжетной кампании, судебных заседаний Феникса Райта и головоломок Профессора Лейтона",
        "Поддержка кириллических шрифтов, подсказок и локализованной графики",
        "Совместимость с прошитой Nintendo 3DS (Luma3DS) и эмуляторами Citra, Lime3DS, Azahar",
        "Активная ветка в Telegram для быстрых правок по скриншотам игроков",
      ],
      tags: ["Professor Layton", "Ace Attorney", "Nintendo 3DS", "Citra", "Azahar", "Кроссовер"],
      platforms: [
        {
          id: "3ds",
          name: "Nintendo 3DS / Citra / Lime3DS / Azahar",
          version: "Актуальная сборка",
          size: "Смотрите пост в ТГ",
          format: "Патч RomFS / Готовый ROM (.3ds / .cia)",
          compatibility: "Nintendo 3DS (Luma3DS) · ПК / Android (Citra, Lime3DS, Azahar)",
          summary:
            "Версия для реальной консоли и эмуляторов 3DS. Все актуальные правки и обсуждения ведутся в ветке Telegram-канала.",
          installSteps: [
            {
              title: "Получите актуальную сборку",
              text: "Перейдите в ветку перевода в Telegram-канале и скачайте последнюю версию патча или готового образа.",
            },
            {
              title: "Запуск на эмуляторе (Citra / Lime3DS / Azahar)",
              text: "Откройте готовый .3ds-файл напрямую или поместите папку патча RomFS через ПКМ по игре → «Open Mods Location».",
            },
            {
              title: "Запуск на прошитой Nintendo 3DS",
              text: "Включите «Enable game patching» в настройках Luma3DS и скопируйте файлы патча в папку luma/titles/<TitleID>/romfs/ на SD-карте.",
            },
          ],
          notes:
            "Нашли опечатку в загадке, судебной реплике или баг шрифта? Прикладывайте скриншот прямо в комментарии ветки Telegram #14 — так правки выходят максимально быстро!",
          links: [
            {
              type: "telegram",
              label: "Ветка в Telegram (#14)",
              note: "Описание и обсуждение перевода",
              url: "https://t.me/TranslatebyNikitamce/14",
            },
            {
              type: "telegramComments",
              label: "Комментарии и баг-репорты",
              note: "Скинуть скриншот опечатки",
              url: "https://t.me/TranslatebyNikitamce/14",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница файла (заглушка)",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало 3DS-сборки",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало 3DS-сборки",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "layton-unwound-future",
      featured: false,
      order: 7,
      title: "Professor Layton and the Unwound Future",
      subtitle: "«Профессор Лэйтон и Распутанное Будущее» · Nintendo DS",
      category: "game",
      categoryLabel: "Игра · Nintendo DS",
      status: "beta",
      statusLabel: "Релиз / обсуждение",
      version: "NDS RU",
      updatedAt: "2026-12-27",
      engine: "Level-5 NDS",
      accent: "#eab308",
      cover: "assets/covers/layton-unwound-future.jpg",
      cardCover: "assets/covers/layton-unwound-future.jpg",
      logo: null,
      coverPosition: "50% 10%",
      shortDesc:
        "Перевод третьей части приключений Профессора Лэйтона для Nintendo DS: более 165 головоломок, один из самых трогательных сюжетов серии и перерисованная графика.",
      fullDesc:
        "Русская локализация культового финала оригинальной трилогии Professor Layton на Nintendo DS. Особое внимание уделено точности формулировок всех 165+ головоломок и подсказок, чтобы ни одна логическая задача не теряла смысл при переводе, а также адаптации шрифтов и внутриигровой графики.",
      stats: [
        { label: "Головоломок", value: "165+" },
        { label: "Платформа", value: "Nintendo DS" },
        { label: "Эмуляторы", value: "MelonDS / DraStic" },
        { label: "Графика", value: "Перерисована" },
      ],
      highlights: [
        "Полный перевод сюжетных диалогов и всех 165+ логических головоломок с проверкой точности условий",
        "Кириллические пиксельные шрифты, аккуратно вписанные в экраны Nintendo DS",
        "Перерисованная обложка и локализованные элементы интерфейса и графики",
        "Запуск на оригинальной Nintendo DS / DSi / 3DS (TwilightMenu++ / флеш-картридж) и эмуляторах MelonDS, DeSmuME, DraStic, Delta",
      ],
      tags: ["Professor Layton", "Unwound Future", "Nintendo DS", "Головоломки", "NDS", "MelonDS"],
      platforms: [
        {
          id: "nds",
          name: "Nintendo DS / Эмуляторы (MelonDS / DraStic / Delta)",
          version: "Актуальная сборка",
          size: "Смотрите ветку в ТГ",
          format: "ROM (.nds) / Патч",
          compatibility: "Nintendo DS / 3DS (TWiLight Menu++), ПК (MelonDS / DeSmuME), Android (DraStic / MelonDS), iOS (Delta)",
          summary:
            "Русская версия для консоли и эмуляторов Nintendo DS. В ветке Telegram собираются отчёты по номерам загадок для доведения перевода до идеала.",
          installSteps: [
            {
              title: "Скачайте русскую версию .nds",
              text: "Перейдите в ветку перевода в Telegram-канале или на доступное зеркало.",
            },
            {
              title: "Откройте на ПК, телефоне или консоли",
              text: "ПК: MelonDS или DeSmuME · Android: DraStic / MelonDS · iOS: Delta · Консоль: скопируйте .nds на SD-карту (TWiLight Menu++ или R4).",
            },
            {
              title: "Помогите отполировать головоломки",
              text: "Если заметите неточную формулировку в задаче — пришлите номер загадки и скриншот в комментарии ветки #15.",
            },
          ],
          notes:
            "Обратная связь по формулировкам загадок особенно ценна: указывайте номер головоломки и прикладывайте скриншот в Telegram.",
          links: [
            {
              type: "telegram",
              label: "Ветка в Telegram (#15)",
              note: "Описание и обсуждение перевода",
              url: "https://t.me/TranslatebyNikitamce/15",
            },
            {
              type: "telegramComments",
              label: "Комментарии и правки загадок",
              note: "Отправить номер загадки и скрин",
              url: "https://t.me/TranslatebyNikitamce/15",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница файла (заглушка)",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало NDS-сборки",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало NDS-сборки",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "pokemon-turnabout",
      featured: false,
      order: 8,
      title: "Pokémon Turnabout",
      subtitle: "Кроссовер Pokémon Emerald × Phoenix Wright · GBA",
      category: "mod",
      categoryLabel: "ROM-хак · GBA",
      status: "release",
      statusLabel: "Полный релиз",
      version: "v1.0",
      updatedAt: "2026-12-31",
      engine: "GBA (Pokémon Emerald)",
      accent: "#2563eb",
      cover: "assets/covers/pokemon-turnabout.jpg",
      cardCover: "assets/covers/pokemon-turnabout.jpg",
      logo: null,
      coverPosition: "50% 35%",
      shortDesc:
        "Классический кроссовер Pokémon × Phoenix Wright на базе Pokémon Emerald: ~3 200 реплик, пиксельные кириллические шрифты с нуля и выкрики «ПРОТЕСТ!».",
      fullDesc:
        "Вместо привычных битв покемонов вас ждут настоящие судебные заседания в духе Ace Attorney: показания свидетелей, перекрёстные допросы, поиск противоречий и драматичные повороты в зале суда. Полностью кириллизирован как судебный мир Феникса Райта, так и вселенная покемонов.",
      stats: [
        { label: "Реплик", value: "~3 200" },
        { label: "Платформа", value: "GBA" },
        { label: "Шрифты", value: "Пиксельные с нуля" },
        { label: "Размер ROM", value: "32 МБ" },
      ],
      highlights: [
        "Полный литературный перевод (~3 200 реплик): сюжет, диалоги, показания, перекрёстные допросы, материалы дела, профили и меню",
        "Каноничная терминология Ace Attorney: Феникс Райт, Майя Фей, Судья, «Материалы дела», «Перекрёстный допрос» и буква «ё» на месте",
        "Полная кириллизация мира покемонов: виды, приёмы, предметы и регионы без мешанины с латиницей",
        "Пиксельные кириллические шрифты, отрисованные с нуля под оригинальные метрики GBA",
        "Перерисованная графика: облачка выкриков «ПРОТЕСТ!», «СТОЯТЬ!», «ПОЛУЧАЙ!» и баннер вердикта «Невиновна»",
      ],
      tags: ["Pokémon", "Ace Attorney", "GBA", "ROM-хак", "mGBA", "Delta", "RetroArch"],
      platforms: [
        {
          id: "gba",
          name: "Game Boy Advance (ПК / Android / iOS / Консоль)",
          version: "v1.0 RU",
          size: "32 МБ",
          format: "Готовый ROM (.gba)",
          compatibility: "ПК (mGBA) · Android (Pizza Boy / RetroArch) · iOS (Delta) · Реальная GBA / портативки с флеш-картриджем",
          summary:
            "Готовый пропатченный .gba-файл — скачал и сразу запустил в любом эмуляторе или на реальном железе.",
          installSteps: [
            {
              title: "Скачайте .gba-файл из поста Telegram",
              text: "Откройте пост #17 в канале и загрузите прикреплённый ROM-файл.",
            },
            {
              title: "Запустите в эмуляторе Game Boy Advance",
              text: "Рекомендуемые эмуляторы: ПК — mGBA · Android — Pizza Boy / RetroArch · iOS — Delta.",
            },
            {
              title: "Или играйте на реальной портативке",
              text: "Скопируйте .gba на флеш-картридж (EverDrive / EZ-Flash) или любую ретро-портативку (Anbernic, Miyoo, Steam Deck).",
            },
          ],
          notes:
            "Если найдёте опечатку или визуальный баг — пишите в комментарии под постом в Telegram, всё оперативно поправим!",
          links: [
            {
              type: "telegram",
              label: "Пост в Telegram (.gba)",
              note: "Скачать готовый ROM",
              url: "https://t.me/TranslatebyNikitamce/17",
            },
            {
              type: "telegramComments",
              label: "Комментарии к посту #17",
              note: "Обсуждение и правки",
              url: "https://t.me/TranslatebyNikitamce/17",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница файла (заглушка)",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало .gba",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало .gba",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "pokemon-turnabout-at-sea",
      featured: false,
      order: 9,
      title: "Pokémon Investigations: Turnabout At Sea",
      subtitle: "Кроссовер Pokémon × Ace Attorney Investigations (v1.0.2) · GBA",
      category: "mod",
      categoryLabel: "ROM-хак · GBA",
      status: "release",
      statusLabel: "Полный релиз",
      version: "v1.0.2",
      updatedAt: "2026-12-31",
      engine: "GBA (Pokémon Emerald)",
      accent: "#0ea5e9",
      cover: "assets/covers/pokemon-turnabout-at-sea.jpg",
      cardCover: "assets/covers/pokemon-turnabout-at-sea.jpg",
      logo: null,
      coverPosition: "50% 35%",
      shortDesc:
        "Детективное расследование в море с Майлзом Эджвортом и Франциской фон Кармой: ~1 800 реплик, «Доска логики», русский титульный экран и пиксельные шрифты.",
      fullDesc:
        "Стильный детективный ROM-хак в духе Ace Attorney Investigations на базе Pokémon Emerald. Вместе с Майлзом Эджвортом, Франциской фон Кармой и Лукером вам предстоит осматривать локации, собирать улики, ловить подозреваемых на лжи и связывать факты на «Доске логики».",
      stats: [
        { label: "Реплик", value: "~1 800" },
        { label: "Версия", value: "v1.0.2" },
        { label: "Платформа", value: "GBA" },
        { label: "Размер ROM", value: "32 МБ" },
      ],
      highlights: [
        "Полный литературный перевод (~1 800 реплик): сюжет, диалоги, улики, «Доска логики», кастомное главное меню и расширенные настройки",
        "Каноничная терминология Ace Attorney: Майлз Эджворт, Франциска фон Карма, Лукер и фирменный стиль речи с буквой «ё»",
        "Полная кириллизация мира покемонов: виды, способности, предметы и локации полностью на русском",
        "Пиксельные кириллические шрифты, отрисованные с нуля под оригинальные метрики GBA",
        "Перерисованная графика: русский титульный экран («РАССЛЕДОВАНИЯ: ПОВОРОТ В МОРЕ») и главное меню («ПРОДОЛЖИТЬ»)",
      ],
      tags: ["Pokémon", "Ace Attorney Investigations", "Майлз Эджворт", "GBA", "ROM-хак", "mGBA"],
      platforms: [
        {
          id: "gba",
          name: "Game Boy Advance (ПК / Android / iOS / Консоль)",
          version: "v1.0.2 RU",
          size: "32 МБ",
          format: "Готовый ROM (.gba)",
          compatibility: "ПК (mGBA) · Android (Pizza Boy / RetroArch) · iOS (Delta) · Реальная GBA / портативки с флеш-картриджем",
          summary:
            "Готовый русский ROM версии v1.0.2 с перерисованным титульным экраном и пиксельными шрифтами.",
          installSteps: [
            {
              title: "Скачайте .gba-файл из поста Telegram",
              text: "Откройте пост #18 в канале и загрузите прикреплённый ROM-файл.",
            },
            {
              title: "Запустите в эмуляторе Game Boy Advance",
              text: "ПК — mGBA · Android — Pizza Boy / RetroArch · iOS — Delta.",
            },
            {
              title: "Или запустите на портативной консоли",
              text: "Запишите .gba на флеш-картридж для GBA или на карту памяти вашей портативки.",
            },
          ],
          notes:
            "Заметили опечатку или неточность? Напишите в комментариях под постом #18 — обязательно поправим!",
          links: [
            {
              type: "telegram",
              label: "Пост в Telegram (.gba)",
              note: "Скачать готовый ROM v1.0.2",
              url: "https://t.me/TranslatebyNikitamce/18",
            },
            {
              type: "telegramComments",
              label: "Комментарии к посту #18",
              note: "Обсуждение и правки",
              url: "https://t.me/TranslatebyNikitamce/18",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница файла (заглушка)",
              url: "",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало .gba",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало .gba",
              url: "",
            },
          ],
        },
      ],
    },
  ],
};
