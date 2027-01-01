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
 *   - "zog"              — Тема / файл на Zone of Games (широкая баннер-кнопка на 2 колонки)
 *   - "boosty"           — Пост / страница на Boosty (широкая баннер-кнопка на 2 колонки)
 *   - "steam"            — Руководство в Steam
 *   - "gdrive"           — Зеркало на Google Диске
 *   - "yadisk"           — Зеркало на Яндекс Диске
 */

window.CATALOG_DATA = {
  site: {
    brand: "Translate by Nikitamce",
    tagline: "Нейросетевые переводы игр, модов и программ",
    author: "Nikitamce",
    telegramChannel: "https://t.me/TranslatebyNikitamce",
    telegramNavPost: "https://t.me/TranslatebyNikitamce/21",
    boostyUrl: "https://boosty.to/nikitamce",
    zogProfileUrl: "https://forum.zoneofgames.ru/profile/1411246-nikitamce/",
    githubRepo: "https://github.com/Nikitamce/MyUserScripts",
    totalLinesEstimate: "80 000+",
  },

  platformsMeta: {
    pc: { id: "pc", label: "PC / Steam Deck", short: "PC / Deck", color: "#56a0ff" },
    switch: { id: "switch", label: "Nintendo Switch", short: "Switch", color: "#ff5a6e" },
    ps3: { id: "ps3", label: "PlayStation 3 / RPCS3", short: "PS3 / RPCS3", color: "#06b6d4" },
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
      cover: "assets/posters/apollo-en.webp",
      cardCover: "assets/posters/apollo-en.webp",
      logo: "assets/logos/apollo-en.webp",
      ruCover: "assets/posters/apollo-ru.webp",
      ruLogo: "assets/logos/apollo-ru.webp",
      coverPosition: "62% 22%",
      ruCoverPosition: "52% 22%",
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
          version: "v1.1 / v1.0 (актуальная)",
          size: "198 МБ (Apollo_Justice_Trilogy_RU_v1.0.zip)",
          format: "ZIP / Патч-пак (.pak)",
          compatibility: "Steam-версия ПК (оригинальные архивы и GS456.exe не изменяются)",
          summary:
            "Полная версия: 100% текста, кириллические шрифты, 70+ локализованных 2D и 3D-текстур, выкрики и фикс борджинийского языка. Актуальный архив в закрепе ТГ — Apollo_Justice_Trilogy_RU_v1.0.zip (198 МБ).",
          installSteps: [
            {
              title: "Откройте папку с игрой",
              text: "В Steam нажмите ПКМ по игре → «Управление» → «Просмотреть локальные файлы» (папка с GS456.exe).",
            },
            {
              title: "Распакуйте архив патча",
              text: "Распакуйте Apollo_Justice_Trilogy_RU_v1.0.zip и скопируйте файл патча в корневую папку игры рядом с оригинальным re_chunk_000.pak:",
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
              type: "telegram",
              label: "Скачать в Telegram (коммент #106)",
              note: "Apollo_Justice_Trilogy_RU_v1.0.zip · 198 МБ (нов.)",
              url: "https://t.me/TranslatebyNikitamce/5?comment=106",
            },
            {
              type: "telegramComments",
              label: "Ветка обсуждения в ТГ (#5)",
              note: "Баг-репорты, опечатки и файлы в комментариях",
              url: "https://t.me/TranslatebyNikitamce/5",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница релиза для ПК",
              url: "https://www.playground.ru/apollo_justice_ace_attorney_trilogy/file/apollo_justice_ace_attorney_trilogy_nejro_rusifikator_teksta_literaturnyj_perevod-1899937",
            },
            {
              type: "steam",
              label: "Руководство Steam",
              note: "Русификатор всей игры Apollo Justice: Ace Attorney Trilogy",
              url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3856323194",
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
            {
              type: "zog",
              label: "Zone of Games — тема русификатора",
              note: "Пост Nikitamce в теме Apollo Justice: Ace Attorney Trilogy на форуме ZoG",
              badge: "Форум ZoG",
              url: "https://forum.zoneofgames.ru/topic/36379-apollo-justice-phoenix-wright-ace-attorney-trilogy/?do=findComment&comment=1359912",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty — эксклюзивные переводы программ и ранний доступ",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
        {
          id: "switch",
          name: "Nintendo Switch (Atmosphère)",
          version: "v1.0 (LayeredFS)",
          size: "13 МБ (RU_Switch_2_text_and_fonts.zip)",
          format: "LayeredFS (.pak)",
          compatibility: "Прошитый Nintendo Switch · Title ID 010020D01B890000 · Апдейт v65536 · Язык American English",
          summary:
            "Проверенный тестерами на реальной консоли порт текстового перевода и шрифтов в готовой структуре LayeredFS. Рекомендуемый актуальный архив — RU_Switch_2_text_and_fonts.zip (13 МБ, текст + шрифты).",
          installSteps: [
            {
              title: "Проверьте версию игры на консоли",
              text: "Убедитесь, что установлена версия с апдейтом v65536 и выбран язык American English. Правильный Title ID:",
              code: "010020D01B890000",
            },
            {
              title: "Скачайте архив сборки",
              text: "Загрузите актуальный архив RU_Switch_2_text_and_fonts.zip (13 МБ) из закреплённого поста #21 или ветки #5:",
              code: "RU_Switch_2_text_and_fonts.zip",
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
              type: "telegram",
              label: "Скачать в Telegram (коммент #107)",
              note: "RU_Switch_2_text_and_fonts.zip · 13 МБ",
              url: "https://t.me/TranslatebyNikitamce/5?comment=107",
            },
            {
              type: "telegramComments",
              label: "Ветка обсуждения в ТГ (#5)",
              note: "Отчёты о работе на Switch и баг-репорты",
              url: "https://t.me/TranslatebyNikitamce/5",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница файла и комментариев",
              url: "https://www.playground.ru/apollo_justice_ace_attorney_trilogy/file/apollo_justice_ace_attorney_trilogy_nejro_rusifikator_teksta_literaturnyj_perevod-1899937",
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
            {
              type: "zog",
              label: "Zone of Games — тема русификатора",
              note: "Пост Nikitamce в теме Apollo Justice: Ace Attorney Trilogy на форуме ZoG",
              badge: "Форум ZoG",
              url: "https://forum.zoneofgames.ru/topic/36379-apollo-justice-phoenix-wright-ace-attorney-trilogy/?do=findComment&comment=1359912",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty — переводы программ и поддержка новых релизов",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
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
      cover: "assets/posters/tgaac-en.webp",
      cardCover: "assets/posters/tgaac-en.webp",
      logo: "assets/logos/tgaac-en.webp",
      ruCover: "assets/posters/tgaac-ru.webp",
      ruLogo: "assets/logos/tgaac-ru.webp",
      coverPosition: "50% 35%",
      ruCoverPosition: "50% 35%",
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
          name: "PC / Steam Deck (Windows / Linux)",
          version: "v1.0 (актуальная)",
          size: "226 МБ (TGAAC_RU_Mod.zip)",
          format: "Файлы .arc / .gmd / .tex (без DLL)",
          compatibility: "Steam-версия ПК (Windows) и Steam Deck / Linux (Proton) · Достижения Steam работают",
          summary:
            "Полная локализация обеих частей (Adventures + Resolve), всех 8 интермедий, Музея, 7 шрифтов и 125 текстур без использования сторонних DLL. Актуальный архив — TGAAC_RU_Mod.zip (226 МБ).",
          installSteps: [
            {
              title: "Откройте локальные файлы игры",
              text: "В Steam (ПК или Steam Deck в режиме рабочего стола): ПКМ по The Great Ace Attorney Chronicles → «Управление» → «Просмотреть локальные файлы».",
            },
            {
              title: "Распакуйте архив русификатора",
              text: "Скопируйте содержимое TGAAC_RU_Mod.zip в корневую папку игры с подтверждением замены ресурсных файлов (.arc / nativeDX11x64):",
              code: "TGAAC_RU_Mod.zip",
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
              type: "telegram",
              label: "Скачать в Telegram (коммент #110)",
              note: "TGAAC_RU_Mod.zip · 226 МБ (нов.)",
              url: "https://t.me/TranslatebyNikitamce/6?comment=110",
            },
            {
              type: "telegramComments",
              label: "Ветка ПК / Steam Deck (#13)",
              note: "Обсуждение, Proton и баг-репорты",
              url: "https://t.me/TranslatebyNikitamce/13",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Страница русификатора для ПК",
              url: "https://www.playground.ru/great_ace_attorney_chronicles/file/the_great_ace_attorney_chronicles_nejro_rusifikator_teksta_literaturnyj_perevod-1901216",
            },
            {
              type: "steam",
              label: "Руководство Steam",
              note: "Нейро-русификатор всей игры включая музей",
              url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3858710919",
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
            {
              type: "zog",
              label: "Zone of Games — архив русификатора",
              note: "Страница файла The Great Ace Attorney Chronicles на Zone of Games",
              badge: "ZoG Архив",
              url: "https://www.zoneofgames.ru/games/great_ace_attorney_chronicles_the/files/14390.html",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty — поддержка новых переводов",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
        {
          id: "3ds",
          name: "Nintendo 3DS (1 и 2 части, LayeredFS)",
          version: "DGS1 + DGS2",
          size: "24 МБ (DGS1 + DGS2_3DS_RU_LayeredFS.zip)",
          format: "LayeredFS (Luma3DS / Citra / Azahar)",
          compatibility: "Прошитая Nintendo 3DS (Luma3DS) и эмуляторы Citra / Lime3DS / Azahar",
          summary:
            "Порт русификатора обеих частей викторианской дилогии (DGS1 и DGS2) для Nintendo 3DS в компактном формате LayeredFS (24 МБ).",
          installSteps: [
            {
              title: "Скачайте архив LayeredFS для 3DS",
              text: "Загрузите архив с переводом обеих частей напрямую из комментария #111:",
              code: "DGS1 + DGS2_3DS_RU_LayeredFS.zip",
            },
            {
              title: "Установите на Nintendo 3DS или эмулятор",
              text: "На прошитой 3DS включите «Enable game patching» в Luma3DS и скопируйте файлы в luma/titles/<TitleID>/romfs/. В Citra / Azahar откройте «Open Mods Location».",
            },
            {
              title: "Сообщите о найденных багах",
              text: "Если заметили зависание или обрезку шрифта — укажите модель устройства/эмулятора и момент сбоя в ветке #6.",
            },
          ],
          notes:
            "Ветка обсуждения и обновлений 3DS-версии — пост #6 в Telegram-канале.",
          links: [
            {
              type: "telegram",
              label: "Скачать в Telegram (коммент #111)",
              note: "DGS1 + DGS2_3DS_RU_LayeredFS.zip · 24 МБ",
              url: "https://t.me/TranslatebyNikitamce/6?comment=111",
            },
            {
              type: "telegramComments",
              label: "Ветка 3DS/DS в Telegram (#6)",
              note: "Тестирование, шрифты и баг-репорты",
              url: "https://t.me/TranslatebyNikitamce/6",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало 3DS-порта",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало 3DS-порта",
              url: "",
            },
            {
              type: "zog",
              label: "Zone of Games — тема The Great Ace Attorney",
              note: "Обсуждение и публикация на форуме ZoG",
              badge: "ZoG",
              url: "https://www.zoneofgames.ru/games/great_ace_attorney_chronicles_the/files/14390.html",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
        {
          id: "android",
          name: "Android 13+ (Часть 1)",
          version: "v1.0",
          size: "378 МБ (APK + main.12...obb)",
          format: "APK + OBB-кэш",
          compatibility: "Смартфоны и планшеты на Android 13 и выше",
          summary:
            "Мобильная русская сборка первой части The Great Ace Attorney (Adventures). Состоит из двух файлов: установщика APK и файла кэша OBB (всего ~378 МБ).",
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
              label: "Скачать в Telegram (пост #11)",
              note: "TGAA1 APK + main.12...obb · 378 МБ",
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
            {
              type: "zog",
              label: "Zone of Games — профиль Nikitamce",
              note: "Все русификаторы автора на форуме ZoG",
              badge: "ZoG",
              url: "https://forum.zoneofgames.ru/profile/1411246-nikitamce/",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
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
      cover: "assets/posters/aai-en.webp",
      cardCover: "assets/posters/aai-en.webp",
      logo: "assets/logos/aai-en.webp",
      ruCover: "assets/posters/aai-ru.webp",
      ruLogo: "assets/logos/aai-ru.webp",
      coverPosition: "50% 30%",
      ruCoverPosition: "50% 30%",
      shortDesc:
        "Более 36 000 переведённых реплик обеих игр про Майлза Эджворта, 3 новых логотипа, 6 выкриков, 3D-улики и сборки для ПК, Nintendo Switch и Android (AAI2).",
      fullDesc:
        "Самый объёмный перевод коллекции: все 5 дел первой части и все 5 дел Prosecutor's Gambit, «Логические шахматы», карточки Логики, Галерея и системные окна. Проведена унификация имён и автовалидация 8 482 записей без единой ошибки, исправлен конфликт шрифта borujinia SDF в Unity и перерисованы все 3 логотипа и 3D-текстуры улик.",
      stats: [
        { label: "Реплик", value: "36 000+" },
        { label: "Дел", value: "5 + 5" },
        { label: "Движок", value: "Unity / NDS" },
        { label: "Платформ", value: "PC · Switch · NDS · Android" },
      ],
      highlights: [
        "Более 36 000 строк диалогов AAI1 и AAI2, карточки Логики, «Логические шахматы», Галерея и дисклеймеры",
        "Каноничные имена (Майлз Эджворт, Дик Гамшу, Кей Фарадей, Франциска фон Карма) + официальная терминология релиза 2024 года для новичков AAI2",
        "Шрифт Fira Sans и бинарный патч borujinia SDF (перенос 16 борджинийских глифов в безопасную область PUA)",
        "Перегенерированные русские логотипы, все 6 выкриков («Протестую!», «Постой!», «Получай!», «Эврика!», «Не так быстро!», «Отклонено!») и 3D-улики",
        "Отдельные версии для ПК (AAIC_RU_Mod.zip), Nintendo Switch, Nintendo DS (AAI2_RU_DS.nds) и Android 13+ (AAI2_RU_Android13_v1.0.apk)",
      ],
      tags: ["Ace Attorney", "Майлз Эджворт", "AAI1", "AAI2", "Unity", "Switch", "Nintendo DS", "Android"],
      platforms: [
        {
          id: "pc",
          name: "PC (Steam / Windows)",
          version: "v1.0",
          size: "353 МБ (AAIC_RU_Mod.zip)",
          format: "ZIP / Unity Addressables",
          compatibility: "Steam-версия ПК (Windows)",
          summary:
            "Полный нейро-русификатор обеих игр сборника с перерисованными логотипами, выкриками, 3D-уликами и шрифтами Fira Sans. Актуальный файл в закрепе ТГ — AAIC_RU_Mod.zip (353 МБ).",
          installSteps: [
            {
              title: "Откройте папку с игрой",
              text: "В Steam: ПКМ по Ace Attorney Investigations Collection → «Управление» → «Просмотреть локальные файлы».",
            },
            {
              title: "Распакуйте архив русификатора",
              text: "Перенесите содержимое AAIC_RU_Mod.zip (включая папку GK12_Data) в корневую директорию игры с заменой файлов:",
              code: "AAIC_RU_Mod.zip",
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
              type: "telegram",
              label: "Скачать в Telegram (коммент #97)",
              note: "AAIC_RU_Mod.zip · 353 МБ",
              url: "https://t.me/TranslatebyNikitamce/4?comment=97",
            },
            {
              type: "telegramComments",
              label: "Ветка обсуждения в ТГ (#4)",
              note: "Баг-репорты, шрифты и правки текста",
              url: "https://t.me/TranslatebyNikitamce/4",
            },
            {
              type: "playground",
              label: "PlayGround.ru",
              note: "Релиз для ПК и Switch",
              url: "https://www.playground.ru/ace_attorney_investigations_collection/file/ace_attorney_investigations_collection_nejro_rusifikator_dlya_pk_i_switch-1901284",
            },
            {
              type: "steam",
              label: "Руководство Steam",
              note: "Нейро-русификатор игры Ace Attorney Investigations Collection",
              url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3858892413",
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
            {
              type: "zog",
              label: "Zone of Games — архив русификатора",
              note: "Страница файла Ace Attorney Investigations Collection на Zone of Games",
              badge: "ZoG Архив",
              url: "https://www.zoneofgames.ru/games/ace_attorney_investigations_collection/files/14391.html",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty — поддержка новых переводов",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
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
              text: "Загрузите архив со страницы PlayGround.ru или из Telegram-канала.",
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
              label: "Навигация в Telegram (#21)",
              note: "Закреп со всеми ссылками канала",
              url: "https://t.me/TranslatebyNikitamce/21",
            },
            {
              type: "telegramComments",
              label: "Ветка обсуждения в ТГ (#4)",
              note: "Отзывы и отчёты игроков",
              url: "https://t.me/TranslatebyNikitamce/4",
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
            {
              type: "zog",
              label: "Zone of Games — архив Investigations",
              note: "Страница файла Ace Attorney Investigations Collection на ZoG",
              badge: "ZoG Архив",
              url: "https://www.zoneofgames.ru/games/ace_attorney_investigations_collection/files/14391.html",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
        {
          id: "nds",
          name: "Nintendo DS (AAI2: Prosecutor's Gambit)",
          version: "Обновлённый порт",
          size: "64 МБ (AAI2_RU_DS.nds)",
          format: "Готовый ROM (.nds)",
          compatibility: "Nintendo DS / 3DS (TWiLight Menu++ / флеш-картридж) · Эмуляторы DraStic, melonDS, DeSmuME, Delta",
          summary:
            "Порт нейросетевого русификатора Ace Attorney Investigations 2: Prosecutor's Gambit на оригинальную Nintendo DS. Актуальный ROM в закрепе ТГ — AAI2_RU_DS.nds (64 МБ).",
          installSteps: [
            {
              title: "Скачайте готовый ROM для Nintendo DS",
              text: "Перейдите в закреп #21 или ветку обсуждения #4 и загрузите свежий файл:",
              code: "AAI2_RU_DS.nds",
            },
            {
              title: "Откройте в эмуляторе или на консоли",
              text: "ПК: melonDS / DeSmuME · Android: DraStic / melonDS · iOS: Delta · Реальное железо: запишите .nds на SD-карту (TWiLight Menu++ или флеш-картридж).",
            },
            {
              title: "Помогите с тестированием порта",
              text: "О любых обрезках шрифта, опечатках или сбоях пишите в комментарии поста #4 со скриншотом и названием эмулятора/устройства.",
            },
          ],
          notes:
            "Скриншоты и короткие видео с багами в ветке #4 сильно ускоряют выпуск исправлений.",
          links: [
            {
              type: "telegram",
              label: "Скачать в Telegram (коммент #108)",
              note: "AAI2_RU_DS.nds · 64 МБ (нов.)",
              url: "https://t.me/TranslatebyNikitamce/4?comment=108",
            },
            {
              type: "telegramComments",
              label: "Ветка NDS в Telegram (#4)",
              note: "Тестирование и баг-репорты",
              url: "https://t.me/TranslatebyNikitamce/4",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало AAI2_RU_DS.nds",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало AAI2_RU_DS.nds",
              url: "",
            },
            {
              type: "zog",
              label: "Zone of Games — архив Investigations",
              note: "Страница русификатора на Zone of Games",
              badge: "ZoG Архив",
              url: "https://www.zoneofgames.ru/games/ace_attorney_investigations_collection/files/14391.html",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
        {
          id: "android",
          name: "Android 13+ (AAI2)",
          version: "v1.0",
          size: "372 МБ (AAI2_RU_Android13_v1.0.apk)",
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
            {
              type: "zog",
              label: "Zone of Games — архив Investigations",
              note: "Страница русификатора на Zone of Games",
              badge: "ZoG Архив",
              url: "https://www.zoneofgames.ru/games/ace_attorney_investigations_collection/files/14391.html",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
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
      cover: "assets/posters/warriors-abyss-en.webp",
      cardCover: "assets/posters/warriors-abyss-en.webp",
      logo: "assets/logos/warriors-abyss-en.webp",
      ruCover: "assets/posters/warriors-abyss-ru.webp",
      ruLogo: "assets/logos/warriors-abyss-ru.webp",
      coverPosition: "50% 45%",
      ruCoverPosition: "50% 45%",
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
              note: "Для этой игры руководство не планируется",
              badge: "Нет",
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
            {
              type: "zog",
              label: "Zone of Games — тема WARRIORS: Abyss",
              note: "Обсуждение и публикация русификатора на форуме ZoG",
              badge: "Форум ZoG",
              url: "https://forum.zoneofgames.ru/topic/81517-warriors-abyss/",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty — поддержка новых переводов",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
      ],
    },

    {
      id: "affinity-ru",
      featured: true,
      order: 5,
      title: "Affinity — Русификатор интерфейса",
      subtitle: "Vector · Pixel · Layout (Affinity by Canva) · Программа для графики",
      category: "app",
      categoryLabel: "Программа · Графика",
      status: "release",
      statusLabel: "Релиз на Boosty",
      version: "RU Pack",
      updatedAt: "2027-01-01",
      engine: "Affinity (Windows)",
      accent: "#5ba818",
      cover: "assets/posters/affinity-en.webp",
      cardCover: "assets/posters/affinity-en.webp",
      logo: "assets/logos/affinity-en.webp",
      ruCover: "assets/posters/affinity-ru.webp",
      ruLogo: "assets/logos/affinity-ru.webp",
      coverPosition: "50% 50%",
      ruCoverPosition: "50% 50%",
      shortDesc:
        "Полная русская локализация нового объединённого графического редактора Affinity (Vector, Pixel, Layout от Canva/Serif) — интерфейс, инструменты, панели и настройки.",
      fullDesc:
        "Первый проект в разделе локализации программ: качественный русский перевод интерфейса объединённого редактора Affinity (Vector Studio, Pixel Studio и Layout Studio). Сохранена профессиональная терминология графического дизайна и вёрстки, аккуратно подогнаны длины строк под интерфейс программы. Релиз доступен на Boosty.",
      stats: [
        { label: "Студии", value: "Vector · Pixel · Layout" },
        { label: "Категория", value: "Программа" },
        { label: "Платформа", value: "Windows (PC)" },
        { label: "Площадка", value: "Boosty" },
      ],
      highlights: [
        "Русский перевод интерфейса всех трёх студий Affinity: векторной графики (Vector), растровой обработки (Pixel) и вёрстки (Layout)",
        "Выверенная профессиональная терминология инструментов, слоёв, режимов наложения, фильтров и экспорта",
        "Аккуратная адаптация строк под элементы меню, всплывающие подсказки и диалоги настроек",
        "Подробная инструкция по установке и актуальные файлы доступны в посте на Boosty",
      ],
      tags: ["Affinity", "Canva", "Serif", "Программа", "Графика", "Дизайн", "Vector", "Pixel", "Layout", "Boosty"],
      platforms: [
        {
          id: "pc",
          name: "PC (Windows)",
          version: "Актуальная сборка",
          size: "Смотрите пост на Boosty",
          format: "Пакет русской локализации Affinity",
          compatibility: "Affinity by Canva (Windows)",
          summary:
            "Полный русификатор интерфейса Affinity для Windows. Актуальные файлы, список изменений и инструкция доступны в посте на Boosty.",
          installSteps: [
            {
              title: "Откройте пост релиза на Boosty",
              text: "Перейдите по кнопке Boosty ниже и скачайте актуальный архив русификатора для вашей версии Affinity.",
            },
            {
              title: "Установите файлы локализации",
              text: "Закройте Affinity, распакуйте архив и примените файлы локализации по инструкции из поста на Boosty.",
            },
            {
              title: "Запустите Affinity на русском языке",
              text: "Откройте программу — интерфейс студий Vector, Pixel и Layout отобразится на русском языке.",
            },
          ],
          notes:
            "На данный момент русификатор Affinity публикуется эксклюзивно на Boosty. Поддерживая проект, вы помогаете выпускать обновления под свежие версии программы и переводы нового софта.",
          links: [
            {
              type: "boosty",
              label: "Скачать русификатор Affinity на Boosty",
              note: "Официальный пост Nikitamce с файлами локализации и инструкцией",
              badge: "Релиз · Boosty",
              url: "https://boosty.to/nikitamce/posts/c6ef1128-f9e8-4da2-9cd5-20103c19c2e1?share=post_link",
            },
            {
              type: "telegram",
              label: "Telegram-канал",
              note: "Новости и обсуждение переводов",
              url: "https://t.me/TranslatebyNikitamce",
            },
            {
              type: "gdrive",
              label: "Google Диск",
              note: "Зеркало (если появится)",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало (если появится)",
              url: "",
            },
          ],
        },
      ],
    },

    {
      id: "zone-of-the-enders-hd-ps3",
      featured: true,
      order: 6,
      title: "Zone of the Enders: HD Edition",
      subtitle: "Этап 1: Лаунчер HD-сборника + Zone of the Enders 1 (PS3 / RPCS3)",
      category: "game",
      categoryLabel: "Игра · PS3 / RPCS3",
      status: "release",
      statusLabel: "Этап 1 · Релиз",
      version: "Stage 1",
      updatedAt: "2026-12-31",
      engine: "PS3 (BLJM60451, v1.00)",
      accent: "#06b6d4",
      cover: "assets/posters/zoe-hd-en.webp",
      cardCover: "assets/posters/zoe-hd-en.webp",
      logo: "assets/logos/zoe-hd-en.webp",
      ruCover: "assets/posters/zoe-hd-ru.webp",
      ruLogo: "assets/logos/zoe-hd-ru.webp",
      coverPosition: "50% 48%",
      ruCoverPosition: "50% 48%",
      shortDesc:
        "Компактный патч-кит (~66 МБ) для японской PS3-версии (BLJM60451, v1.00) с сохранением японской озвучки, русским лаунчером, 12 стр. руководства и полным переводом ZoE 1.",
      fullDesc:
        "Русская локализация японской версии Zone of the Enders: HD Edition (BLJM60451, v1.00) с сохранением оригинальной японской озвучки и полной совместимостью как с реальной PlayStation 3 (CFW / HEN), так и с эмулятором RPCS3. В Этап 1 полностью вошли лаунчер HD-сборника, цифровое руководство и первая часть Zone of the Enders.",
      stats: [
        { label: "Субтитры ZoE 1", value: "1 650 реплик" },
        { label: "Файлов скриптов", value: "458 файлов" },
        { label: "Руководство", value: "12 страниц" },
        { label: "Патч-кит", value: "~66 МБ" },
      ],
      highlights: [
        "Лаунчер HD-сборника: переведены экран предупреждения и вся графика интерфейса («НАЖМИТЕ КНОПКУ START», «СТАРТ», «РУКОВОДСТВО», «ТИТРЫ» и навигация)",
        "Полностью переведены и перевёрстаны все 12 страниц встроенного цифрового руководства по Zone of the Enders 1 (с оригинальными иллюстрациями, схемами и раскладкой ○ — Подтвердить / × — Отмена)",
        "Нативный кириллический шрифт с полноценными буквами «Ё/ё», вписанный в оригинальный формат без правки исполняемых файлов",
        "Полный перевод с японского всех 458 файлов субтитров (1 650 реплик) — сюжетные ролики, боевые переговоры и кодек АДА с сохранением японской озвучки",
        "Полная совместимость с реальной PlayStation 3 (CFW / HEN) и эмулятором RPCS3",
      ],
      tags: ["Zone of the Enders", "Konami", "Kojima", "PS3", "RPCS3", "BLJM60451", "Меха"],
      platforms: [
        {
          id: "ps3",
          name: "PlayStation 3 (CFW / HEN) & RPCS3",
          version: "Этап 1 (BLJM60451 v1.00)",
          size: "66 МБ (ZOE_HD_BLJM60451_RU_Stage1_PatchKit.zip)",
          format: "ZIP / Компактный патч-кит",
          compatibility: "Японская версия Zone of the Enders: HD Edition (BLJM60451, v1.00) · Реальная PS3 (CFW / HEN) и RPCS3",
          summary:
            "Компактный патч-кит (~66 МБ): переведённый лаунчер сборника, 12 страниц цифрового руководства и 100% текста Zone of the Enders 1 с нативным кириллическим шрифтом без правки EBOOT.",
          installSteps: [
            {
              title: "Подготовьте японский образ игры",
              text: "Требуется оригинальная японская версия Zone of the Enders: HD Edition (v1.00) с кодом диска:",
              code: "BLJM60451",
            },
            {
              title: "Скачайте патч-кит из поста #20 в Telegram",
              text: "Откройте пост #20 (или закреп #21) в канале Translate by Nikitamce и загрузите архив (~66 МБ).",
            },
            {
              title: "Примените патч и запустите игру",
              text: "Следуйте инструкции внутри архива для распакованной папки игры — пропатченный образ работает и на реальной PS3 (CFW / HEN), и в эмуляторе RPCS3.",
            },
          ],
          notes:
            "Японская озвучка сохранена полностью. Нативный кириллический шрифт встроен в оригинальный формат ресурсов без модификации исполняемых файлов.",
          links: [
            {
              type: "telegram",
              label: "Скачать в Telegram (пост #20)",
              note: "ZOE_HD_BLJM60451_RU_Stage1_PatchKit.zip · 66 МБ",
              url: "https://t.me/TranslatebyNikitamce/20",
            },
            {
              type: "telegramComments",
              label: "Комментарии к посту #20",
              note: "Обсуждение, PS3 и RPCS3",
              url: "https://t.me/TranslatebyNikitamce/20",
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
              note: "Зеркало патч-кита",
              url: "",
            },
            {
              type: "yadisk",
              label: "Яндекс Диск",
              note: "Зеркало патч-кита",
              url: "",
            },
            {
              type: "zog",
              label: "Zone of Games — профиль Nikitamce",
              note: "Все темы и публикации автора на форуме ZoG",
              badge: "Профиль ZoG",
              url: "https://forum.zoneofgames.ru/profile/1411246-nikitamce/",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
      ],
    },

    {
      id: "zelda-hero-of-law",
      featured: true,
      order: 7,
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
      cover: "assets/posters/hero-of-law-en.webp",
      cardCover: "assets/posters/hero-of-law-en.webp",
      logo: "assets/logos/hero-of-law-en.webp",
      ruCover: "assets/posters/hero-of-law-ru.webp",
      ruLogo: "assets/logos/hero-of-law-ru.webp",
      coverPosition: "50% 45%",
      ruCoverPosition: "50% 45%",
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
              label: "Скачать 4K HD-сборку (пост #19)",
              note: "HeroOfLaw_v1.21_RUS_4K_HD_Pack.zip · 64 МБ",
              url: "https://t.me/TranslatebyNikitamce/19",
            },
            {
              type: "telegram",
              label: "Альтернативный перевод от другого ИИ (#105)",
              note: "HeroOfLaw_RU_архив.zip · 106 МБ",
              url: "https://t.me/TranslatebyNikitamce/19?comment=105",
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
            {
              type: "zog",
              label: "Zone of Games — тема Hero of Law",
              note: "Тема русификатора «Герой Закона» на форуме ZoG",
              badge: "Форум ZoG",
              url: "https://forum.zoneofgames.ru/topic/85315-the-legend-of-zelda-hero-of-law/",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
      ],
    },

    {
      id: "layton-vs-phoenix-wright",
      featured: false,
      order: 8,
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
      cover: "assets/posters/layton-vs-pw-en.webp",
      cardCover: "assets/posters/layton-vs-pw-en.webp",
      logo: "assets/logos/layton-vs-pw-en.webp",
      ruCover: "assets/posters/layton-vs-pw-ru.webp",
      ruLogo: "assets/logos/layton-vs-pw-ru.webp",
      coverPosition: "50% 35%",
      ruCoverPosition: "50% 42%",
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
          version: "Актуальная сборка (.cia)",
          size: "917 МБ (Layton_vs_AceAttorney_RU.cia)",
          format: "Готовый образ (.cia)",
          compatibility: "Nintendo 3DS (Luma3DS / FBI) · ПК / Android (Citra, Lime3DS, Azahar)",
          summary:
            "Готовый локализованный .cia-файл (917 МБ) для реальной консоли Nintendo 3DS и эмуляторов. Актуальные правки и обсуждения ведутся в ветке #14.",
          installSteps: [
            {
              title: "Скачайте готовый .cia из комментария #72",
              text: "Перейдите по прямой ссылке в Telegram и загрузите файл:",
              code: "Layton_vs_AceAttorney_RU.cia",
            },
            {
              title: "Установка на Nintendo 3DS",
              text: "Скопируйте Layton_vs_AceAttorney_RU.cia на SD-карту и установите через FBI (на прошитой 3DS с Luma3DS).",
            },
            {
              title: "Запуск в эмуляторе (Citra / Lime3DS / Azahar)",
              text: "Выберите в меню File → «Install CIA...» и укажите скачанный Layton_vs_AceAttorney_RU.cia.",
            },
          ],
          notes:
            "Нашли опечатку в загадке, судебной реплике или баг шрифта? Прикладывайте скриншот прямо в комментарии ветки Telegram #14 — так правки выходят максимально быстро!",
          links: [
            {
              type: "telegram",
              label: "Скачать .cia в Telegram (коммент #72)",
              note: "Layton_vs_AceAttorney_RU.cia · 917 МБ",
              url: "https://t.me/TranslatebyNikitamce/14?comment=72",
            },
            {
              type: "telegramComments",
              label: "Пост и обсуждение в ТГ (#14)",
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
            {
              type: "zog",
              label: "Zone of Games — тема Layton vs. Phoenix Wright",
              note: "Обсуждение и публикация перевода на форуме ZoG",
              badge: "Форум ZoG",
              url: "https://forum.zoneofgames.ru/topic/85314-professor-layton-vs-phoenix-wright-ace-attorney/",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
      ],
    },

    {
      id: "layton-unwound-future",
      featured: false,
      order: 9,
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
      cover: "assets/posters/layton3-en.webp",
      cardCover: "assets/posters/layton3-en.webp",
      logo: "assets/logos/layton3-en.webp",
      ruCover: "assets/posters/layton3-ru.webp",
      ruLogo: "assets/logos/layton3-ru.webp",
      coverPosition: "50% 48%",
      ruCoverPosition: "50% 48%",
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
          version: "Сборка с фиксом",
          size: "241 МБ (Layton3_RU.nds)",
          format: "Готовый ROM (.nds)",
          compatibility: "Nintendo DS / 3DS (TWiLight Menu++), ПК (MelonDS / DeSmuME), Android (DraStic / MelonDS), iOS (Delta)",
          summary:
            "Готовая русская версия Layton3_RU.nds (241 МБ, с фиксом) для консоли и эмуляторов Nintendo DS. В ветке #15 собираются отчёты по номерам загадок.",
          installSteps: [
            {
              title: "Скачайте русскую версию .nds из комментария #90",
              text: "Перейдите по прямой ссылке в Telegram и загрузите актуальный файл:",
              code: "Layton3_RU.nds",
            },
            {
              title: "Откройте на ПК, телефоне или консоли",
              text: "ПК: MelonDS или DeSmuME · Android: DraStic / MelonDS · iOS: Delta · Консоль: скопируйте Layton3_RU.nds на SD-карту (TWiLight Menu++ или R4).",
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
              label: "Скачать .nds в Telegram (коммент #90)",
              note: "Layton3_RU.nds · 241 МБ (с фиксом)",
              url: "https://t.me/TranslatebyNikitamce/15?comment=90",
            },
            {
              type: "telegramComments",
              label: "Пост и правки загадок (#15)",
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
            {
              type: "zog",
              label: "Zone of Games — тема Unwound Future",
              note: "Пост Nikitamce по переводу на форуме ZoG",
              badge: "Форум ZoG",
              url: "https://forum.zoneofgames.ru/topic/85313-professor-layton-and-the-unwound-future/?do=findComment&comment=1359914",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
      ],
    },

    {
      id: "pokemon-turnabout",
      featured: false,
      order: 10,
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
      cover: "assets/posters/pokemon-turnabout-en.webp",
      cardCover: "assets/posters/pokemon-turnabout-en.webp",
      logo: "assets/logos/pokemon-turnabout-en.webp",
      ruCover: "assets/posters/pokemon-turnabout-ru.webp",
      ruLogo: "assets/logos/pokemon-turnabout-ru.webp",
      coverPosition: "50% 45%",
      ruCoverPosition: "50% 45%",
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
            {
              type: "zog",
              label: "Zone of Games — тема Pokémon Turnabout",
              note: "Тема русификатора на форуме ZoG",
              badge: "Форум ZoG",
              url: "https://forum.zoneofgames.ru/topic/85317-pok%C3%A9mon-turnabout/",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
      ],
    },

    {
      id: "pokemon-turnabout-at-sea",
      featured: false,
      order: 11,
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
      cover: "assets/posters/pokemon-sea-en.webp",
      cardCover: "assets/posters/pokemon-sea-en.webp",
      logo: "assets/logos/pokemon-sea-en.webp",
      ruCover: "assets/posters/pokemon-sea-ru.webp",
      ruLogo: "assets/logos/pokemon-sea-ru.webp",
      coverPosition: "50% 50%",
      ruCoverPosition: "50% 50%",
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
            {
              type: "zog",
              label: "Zone of Games — тема Turnabout At Sea",
              note: "Тема русификатора на форуме ZoG",
              badge: "Форум ZoG",
              url: "https://forum.zoneofgames.ru/topic/85316-pok%C3%A9mon-investigations-turnabout-at-sea/",
            },
            {
              type: "boosty",
              label: "Поддержать автора на Boosty",
              note: "Страница Nikitamce на Boosty",
              badge: "Boosty",
              url: "https://boosty.to/nikitamce",
            },
          ],
        },
      ],
    },
  ],
};
