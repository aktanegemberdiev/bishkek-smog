/**
 * All user-facing copy in Russian (ru), Kyrgyz (ky) and English (en).
 * `ru` is the master shape — `ky` and `en` are type-checked against it, so a
 * missing key is a compile error. `npm run check:i18n` additionally verifies
 * array lengths, placeholders and the absence of emoji.
 */

export type Lang = 'ru' | 'ky' | 'en';
export const LANGS: readonly Lang[] = ['ru', 'ky', 'en'];
/** Short code shown in the UI (Kyrgyz is "KG", its HTML lang is "ky"). */
export const LANG_CODE: Record<Lang, string> = { ru: 'RU', ky: 'KG', en: 'EN' };
export const LANG_NAME: Record<Lang, string> = { ru: 'Русский', ky: 'Кыргызча', en: 'English' };

/** Shown in the website footer only (never on the Story card). */
export const AUTHOR = 'Aktan Egemberdiev Kubatovich';

type DeepStr<T> = T extends string ? string : T extends (infer U)[] ? DeepStr<U>[] : { [K in keyof T]: DeepStr<T[K]> };

const ru = {
  meta: {
    title: 'Бишкек Дышит — смог разрушает легкие молча',
    description:
      'Бишкекский смог не болит. Он разрушает легкие молча. Посмотрите, что зимний воздух делает с вами, вашими детьми и родителями.',
  },
  app: {
    title: 'Бишкек Дышит',
    langSwitch: 'Язык сайта',
  },
  units: {
    cig: ['сигарета', 'сигареты', 'сигарет'],
    pack: ['пачка', 'пачки', 'пачек'],
  },
  hero: {
    pill: 'Бишкек, зима • Типичный уровень сейчас: ~{cigs} {cigWord} в день',
    pillNote: 'Типичный зимний уровень для этого часа по диапазонам городских станций. Это расчет, а не онлайн-данные.',
    headline1: 'Бишкекский смог не болит.',
    headline2: 'Он разрушает легкие молча.',
    sub: 'Посмотри, что зимний воздух делает с тобой, твоими детьми и родителями — даже если кажется, что вы уже привыкли.',
    lungsLabel: 'Сколько зим в Бишкеке',
    stages: [
      {
        label: 'Чистые',
        caption:
          'Так выглядят легкие, которые дышат чистым горным воздухом, как в Ала-Арче. Они розовые, упругие и дышат глубоко и спокойно.',
      },
      {
        label: '1 зима',
        caption:
          'Нижние доли уже тронул серый налет, а бронхи слегка покраснели. Ты списываешь это на упрямую зимнюю простуду, хотя дыхательные пути уже воспалены.',
      },
      {
        label: '3 зимы',
        caption:
          'Сажа оседает глубже, дыхание становится короче и тяжелее. Ты не чувствуешь боли, потому что в легочной ткани почти нет болевых рецепторов — сажа копится молча.',
      },
      {
        label: '5+ зим',
        caption:
          'Мельчайшие частицы PM2.5 проходят прямо в кровь. Организм живет в тихом хроническом воспалении, даже когда кажется, что все нормально.',
      },
    ],
  },
  persona: {
    child: 'Ребенок',
    adult: 'Взрослый',
    senior: 'Родители 60+',
  },
  sim: {
    title: 'Что смог делает внутри',
    subtitle: 'Выберите человека и одну ситуацию — остальное покажем.',
    tabsLabel: 'Кого вы защищаете',
    presetsLabel: 'Уточните',
    blameTitle: 'То, что ты списываешь на другое',
    insideTitle: 'Что происходит внутри незаметно',
    lungs: 'Легкие',
    blood: 'Кровь и сердце',
    years: 'Со временем',
    closing: 'По скрытой нагрузке на организм это как ~{packs} {packWord} сигарет {period} — даже если вы никогда не курили.',
    presets: {
      child: [
        {
          label: 'Малыш (1–5)',
          period: 'за 1 зиму',
          blame: [
            'Кашель на 2–3 недели — «слабый иммунитет»',
            'Постоянные сопли и красные глаза — «садик, подхватил»',
            'Капризы и беспокойный сон — «сбился режим»',
          ],
          lungs: 'Легкие только растут: мелкие частицы оседают в бронхах и мешают им развиваться полноценно.',
          blood: 'Малыш дышит чаще и ближе к земле, где воздух грязнее, — частиц попадает больше, чем во взрослого.',
          years: 'Каждая зима уменьшает запас здоровья легких, который потом уже не нарастить.',
        },
        {
          label: 'Школьник',
          period: 'за 8 зим',
          blame: [
            'Затяжной кашель после простуды — «слабый иммунитет»',
            'Вялость и головная боль к вечеру — «много уроков»',
            'Одышка на физкультуре — «не любит бегать»',
          ],
          lungs: 'Бронхи постоянно раздражены сажей, поэтому кашель и хрипы возвращаются каждую зиму.',
          blood: 'Мелкие частицы попадают в кровь и держат сосуды в напряжении, пока ребенок растет.',
          years: 'Хуже внимание и память, выше риск астмы и аллергии — ущерб копится год за годом.',
        },
        {
          label: 'Подросток',
          period: 'за 13 зим',
          blame: [
            'Усталость и туман в голове — «подростковая лень»',
            'Одышка при беге — «не в форме»',
            'Сухой кашель по утрам — «просто горло пересохло»',
          ],
          lungs: 'Легкие почти сформировались, но уже со следом зим: часть ткани работает хуже, чем должна.',
          blood: 'Каждая зима нагружает сердце и сосуды, хотя пульс и давление пока кажутся нормальными.',
          years: 'Во взрослую жизнь он входит с меньшим запасом легких, чем мог бы.',
        },
      ],
      adult: [
        {
          label: '1–2 зимы',
          period: 'за 1–2 зимы',
          blame: [
            'Першение и сухой кашель — «просто простыл»',
            'Тяжелая голова к вечеру — «много работы»',
            'Красные сухие глаза — «из-за экрана»',
          ],
          lungs: 'Слизистая бронхов воспалена, но ткань еще способна восстановиться летом.',
          blood: 'Частицы попадают в кровь, давление и пульс чаще «скачут», хотя вы этого не замечаете.',
          years: 'Пока это обратимо: чем раньше вы снижаете дозу, тем меньше следа остается.',
        },
        {
          label: '3–5 зим',
          period: 'за 3–5 зим',
          blame: [
            'Утренний туман в голове — «не выспался»',
            'Разбитость после сна — «стресс на работе»',
            'Першение в горле, которое не уходит, — «сквозняк»',
          ],
          lungs: 'Сажа понемногу оседает глубоко в легких, и запас дыхания становится меньше.',
          blood: 'Организм живет в тихом воспалении: сосуды жестче, давление и пульс нестабильнее.',
          years: 'Каждая зима добавляет риск гипертонии, инфаркта и хронического бронхита.',
        },
        {
          label: 'Всю жизнь здесь',
          period: 'за 10 зим',
          blame: [
            'Одышка на лестнице — «возраст и вес»',
            'Постоянная усталость — «такая жизнь»',
            'Утренний кашель — «так у всех»',
          ],
          lungs: 'Годы сажи оставляют след в тканях: легкие хуже растягиваются и хуже отдают кислород.',
          blood: 'Хроническое воспаление изнашивает сосуды и сердце, даже если анализы пока в норме.',
          years: 'Выше риск ХОБЛ, инсульта, инфаркта и ускоренного старения мозга.',
        },
      ],
      senior: [
        {
          label: 'Почти дома',
          period: 'за 1 зиму',
          blame: [
            'Вечерние скачки давления — «погода»',
            'Звон в ушах — «возраст»',
            'Тяжесть в груди по вечерам — «меняется погода»',
          ],
          lungs: 'Даже в закрытой квартире смог просачивается через щели, особенно по вечерам.',
          blood: 'Мелкие частицы делают кровь гуще, и сердцу приходится работать с большей нагрузкой.',
          years: 'Тихо растет риск сердечной недостаточности и обострений хронических болезней.',
        },
        {
          label: 'Гуляют каждый день',
          period: 'за 1 зиму',
          blame: [
            'Одышка на прогулке — «возраст»',
            'Головокружение и слабость к вечеру — «устали»',
            'Давление скачет после улицы — «магнитные бури»',
          ],
          lungs: 'Каждая прогулка в смог — глубокий вдох частиц, которые оседают в ослабевших легких.',
          blood: 'К вечеру сосуды перегружены: растет риск аритмии, инсульта и инфаркта.',
          years: 'Ущерб легким и сердцу копится тихо, и врачи часто объясняют его просто возрастом.',
        },
        {
          label: 'Давление / сердце',
          period: 'за 1 зиму',
          blame: [
            'Вечерние скачки давления — «погода»',
            'Звон в ушах и тяжесть в груди — «возраст»',
            'Отеки ног и одышка — «устали»',
          ],
          lungs: 'Запас дыхания и так меньше обычного, а каждый смоговый вечер отнимает его еще.',
          blood: 'Мелкие частицы перегружают сердце и сосуды: в пик смога растет риск приступа.',
          years: 'Каждая зима повышает риск госпитализации, инсульта и сердечной недостаточности.',
        },
      ],
    },
  },
  share: {
    title: 'Покажите близким, что вы увидели',
    langLabel: 'Язык текста',
    previewLabel: 'Текст публикации',
    copy: 'Копировать',
    copied: 'Текст скопирован',
    stories: 'Instagram Stories',
    threads: 'Threads',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    fbToast: 'Текст скопирован — вставьте его в пост Facebook',
    text: '{persona} · {preset}: по скрытой нагрузке зимний смог Бишкека — как ~{packs} {packWord} сигарет {period}, без единой выкуренной.',
    slogan: 'Мы привыкли к смогу. Наш организм — нет.',
  },
  story: {
    title: 'Карточка для Stories',
    generating: 'Создаем карточку…',
    share: 'Поделиться',
    download: 'Скачать PNG',
    close: 'Закрыть',
    saved: 'Изображение сохранено',
    error: 'Не удалось создать карточку',
    previewAlt: 'Предпросмотр карточки для Stories',
    city: 'Бишкек',
    hidden: {
      child: 'Кашель на три недели — это не слабый иммунитет.',
      adult: 'Туман в голове по утрам — это не усталость.',
      senior: 'Давление скачет не из-за погоды.',
    },
    packs: 'Скрытая нагрузка — как ~{packs} {packWord} сигарет {period}',
  },
  traps: {
    title: '3 ловушки Бишкека',
    hint: 'Листайте вбок',
    pagination: 'Ловушка',
    items: [
      {
        title: 'Форточка перед сном',
        body: 'С 19:00 до 09:00 смог на пике: топятся печи, ветра нет, а инверсия прижимает дым к земле. Проветривать в это время — значит впускать смог в спальню.',
      },
      {
        title: 'Миф о голубой маске',
        body: 'Частица PM2.5 в 30 раз тоньше человеческого волоса. Медицинская маска и шарф ее не держат: воздух идет по краям и сквозь ткань. Защищает только плотно прилегающий респиратор FFP2 / N95.',
      },
      {
        title: 'Почему смог не выдувает',
        body: 'Бишкек лежит в чаше Чуйской долины. Зимой слой теплого воздуха над холодным (инверсия) работает как крышка на кастрюле: дым от печей и машин копится внизу, пока не придет ветер или оттепель.',
      },
    ],
  },
  guide: {
    title: 'Как защититься',
    shareTitle: 'Отправить чек-лист семье',
    shareHeader: 'Смог в Бишкеке: как защититься',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    copy: 'Копировать текст',
    items: [
      {
        tag: '12:00–15:00',
        title: 'Когда проветривать',
        body: 'Лучшее окно — 12:00–15:00 в солнечную и ветреную погоду. С 19:00 до 09:00 держите окна закрытыми.',
      },
      {
        tag: 'HEPA H13',
        title: 'Дома',
        body: 'Очиститель воздуха с фильтром HEPA H13 и влажная уборка 2–3 раза в неделю. Увлажнитель сам по себе смог не фильтрует.',
      },
      {
        tag: 'FFP2 / N95',
        title: 'На улице',
        body: 'Только плотно прилегающий респиратор FFP2 / N95. Обычная маска и шарф не помогут.',
      },
      {
        tag: 'NaCl 0,9%',
        title: 'Вернувшись домой',
        body: 'Промойте нос солевым раствором и умойте лицо.',
      },
    ],
  },
  footer: {
    methodTitle: 'Как мы это считаем?',
    methodItems: [
      'Правило Berkeley Earth: 22 мкг/м³ PM2.5 в течение 24 часов ≈ 1 выкуренная сигарета. Цифра «сигарет в день» вверху страницы = PM2.5 ÷ 22.',
      'Отопительный сезон в Бишкеке — около 120 дней в году. Для сезонной суммы берем не пиковые, а средние наружные ~200 мкг/м³ (≈ 9 сигарет в день, ≈ 1 090 сигарет, или ≈ 55 пачек за одну зиму), чтобы не завышать каждый день до уровня пика.',
      'Каждая ситуация в симуляторе — число зим плюс коэффициент дозы, и период всегда указан рядом с числом. Ребенок: малыш ×1,3, школьник ×1,2, подросток ×1,15 (больше воздуха на килограмм веса и ближе к земле); малыш — за 1 зиму, школьник и подросток — накопленно за 8 и 13 зим. Взрослый ×1: за 1–2 зимы (считаем 1,5), 3–5 зим (считаем 4) и 10 зим. Родители 60+ — за 1 зиму: дома воздух примерно в 0,6 раза чище уличного (×0,6), ежедневные прогулки ×0,8, давление и сердце ×0,9 (0,6 × 1,5 за повышенный сердечно-сосудистый риск). Числа за разные периоды сравнивать напрямую нельзя.',
      'Пачка = 20 сигарет, итог округляется до 5 пачек. Эквивалент сигарет — оценка риска, а не измерение вашей дозы.',
      'Индикатор «сигарет в день» вверху страницы — не онлайн-данные и не прямая трансляция сторонних сервисов. Это типичный зимний суточный ход PM2.5 в Бишкеке по ориентировочным диапазонам городских станций мониторинга (IQAir, Кыргызгидромет), по бишкекскому времени: 07:00–11:00 ≈ 200, 11:00–17:00 ≈ 115, 17:00–02:00 ≈ 285, 02:00–07:00 ≈ 210 мкг/м³. Реальный воздух в конкретный день может быть чище или грязнее.',
    ],
    disclaimerTitle: 'Важно',
    disclaimer:
      'Расчет сигаретного эквивалента основан на методике исследования Berkeley Earth (вдыхание воздуха с концентрацией частиц PM2.5 на уровне 22 мкг/м³ в течение 24 часов по степени риска сопоставимо с 1 выкуренной сигаретой) с учетом усредненной продолжительности отопительного сезона в Бишкеке. Приведенные данные и описания рисков носят исключительно информационный и просветительский характер, не являются медицинским диагнозом или клинической рекомендацией. При наличии симптомов или хронических заболеваний обратитесь к врачу.',
    authorLabel: 'Автор проекта:',
  },
};

export type Dict = DeepStr<typeof ru>;

const ky: Dict = {
  meta: {
    title: 'Бишкек Дем Алат — түтүн өпкөнү үнсүз бузат',
    description:
      'Бишкектин түтүнү оорутпайт. Ал өпкөнү үнсүз бузат. Кышкы аба сага, балдарыңа жана ата-энеңе кандай таасир этерин көр.',
  },
  app: {
    title: 'Бишкек Дем Алат',
    langSwitch: 'Сайттын тили',
  },
  units: {
    cig: ['тамеки', 'тамеки', 'тамеки'],
    pack: ['пачка', 'пачка', 'пачка'],
  },
  hero: {
    pill: 'Бишкек, кыш • Азыркы типтүү деңгээл: күнүнө ~{cigs} {cigWord}',
    pillNote: 'Бул саатка мүнөздүү кышкы деңгээл, шаардык станциялардын диапазондору боюнча. Бул эсептөө, түз маалымат эмес.',
    headline1: 'Бишкектин түтүнү оорутпайт.',
    headline2: 'Ал өпкөнү үнсүз бузат.',
    sub: 'Кышкы аба сага, балдарыңа жана ата-энеңе кандай таасир этерин көр — көнүп калгандай сезилсе да.',
    lungsLabel: 'Бишкекте канча кыш',
    stages: [
      {
        label: 'Таза',
        caption:
          'Ала-Арчадагыдай таза тоо абасын жуткан өпкө дал ушундай көрүнөт. Ал кызгылт, ийкемдүү, терең жана тынч дем алат.',
      },
      {
        label: '1 кыш',
        caption:
          'Төмөнкү бөлүктөргө боз чаң түшө баштады, бронхтор бир аз кызарды. Муну кыйын кышкы тумоого жаап коёсуң, бирок аба жолдору мурунтан эле сезгенип калган.',
      },
      {
        label: '3 кыш',
        caption:
          'Сажа тереңирээк отуруп, дем алуу кыска жана оор болот. Оору сезбейсиң, анткени өпкө ткандарында оору рецепторлору дээрлик жок — сажа үнсүз топтолот.',
      },
      {
        label: '5+ кыш',
        caption:
          'Эң майда PM2.5 бөлүкчөлөрү түз эле канга өтөт. Баары жайында сезилсе да, организм унчукпай өнөкөт сезгенүү менен жашайт.',
      },
    ],
  },
  persona: {
    child: 'Бала',
    adult: 'Чоң киши',
    senior: 'Ата-эне 60+',
  },
  sim: {
    title: 'Түтүн ичибизде эмне кылат',
    subtitle: 'Адамды жана бир кырдаалды тандаңыз — калганын өзүбүз көрсөтөбүз.',
    tabsLabel: 'Кимди коргойсуз',
    presetsLabel: 'Тактаңыз',
    blameTitle: 'Башка нерсеге шылтоологон белгилер',
    insideTitle: 'Ичиңде байкалбай эмне болуп жатат',
    lungs: 'Өпкө',
    blood: 'Кан жана жүрөк',
    years: 'Убакыт өткөн сайын',
    closing: 'Организмдеги жашыруун жүк боюнча бул {period} ~{packs} {packWord} тамекиге барабар — эч качан тамеки чекпесең да.',
    presets: {
      child: [
        {
          label: 'Бөбөк (1–5)',
          period: '1 кышта',
          blame: [
            '2–3 жумага созулган жөтөл — «иммунитети начар»',
            'Тынымсыз тумоо жана кызарган көз — «бакчадан жуктуруп алды»',
            'Бейпил эмес уйку жана ыйлаңкылык — «режими бузулду»',
          ],
          lungs: 'Өпкө жаңы өсүп жатат: майда бөлүкчөлөр бронхторго отуруп, алардын толук өсүшүнө тоскоол болот.',
          blood: 'Бөбөк тез дем алат жана аба булганыч жерге жакын жүрөт — чоң кишиге караганда бөлүкчөнү көбүрөөк жутат.',
          years: 'Ар бир кыш өпкөнүн ден соолук запасын азайтат, аны кийин кайра өстүрүү мүмкүн эмес.',
        },
        {
          label: 'Окуучу',
          period: '8 кышта',
          blame: [
            'Тумоодон кийинки узакка созулган жөтөл — «иммунитети начар»',
            'Кечке карай алсыздык жана баш оору — «сабак көп»',
            'Дене тарбияда дем кысылуу — «чуркаганды жактырбайт»',
          ],
          lungs: 'Бронхтор сажадан дайыма дүүлүгүп турат, ошондуктан жөтөл жана ышылдоо ар кышта кайтып келет.',
          blood: 'Майда бөлүкчөлөр канга өтүп, бала өсүп жатканда кан тамырларды чыңалууда кармайт.',
          years: 'Көңүл жана эс тутум начарлайт, астма менен аллергиянын коркунучу өсөт — зыян жылдан жылга топтолот.',
        },
        {
          label: 'Өспүрүм',
          period: '13 кышта',
          blame: [
            'Чарчоо жана баштагы түман — «өспүрүмдүн жалкоолугу»',
            'Чуркаганда дем кысылуу — «формада эмес»',
            'Эртең менен кургак жөтөл — «тамагы кургап калды»',
          ],
          lungs: 'Өпкө дээрлик калыптанды, бирок кыштардын изи бар: ткандын бир бөлүгү керектүүдөн начар иштейт.',
          blood: 'Ар бир кыш жүрөк менен кан тамырларга жүк салат, пульс жана кан басым азырынча кадимкидей көрүнсө да.',
          years: 'Чоңдукка ал мүмкүн болгондон азыраак өпкө запасы менен кирет.',
        },
      ],
      adult: [
        {
          label: '1–2 кыш',
          period: '1–2 кышта',
          blame: [
            'Тамактын кычышуусу жана кургак жөтөл — «жөн эле суук тийди»',
            'Кечке карай оор баш — «иш көп»',
            'Кызарган кургак көз — «экрандан»',
          ],
          lungs: 'Бронхтун былжыр челинде сезгенүү бар, бирок ткань жайында калыбына келе алат.',
          blood: 'Бөлүкчөлөр канга өтөт, кан басым жана пульс көп секирет, бирок сен муну байкабайсың.',
          years: 'Азырынча бул кайткыдай: дозаны канчалык эрте азайтсаң, из ошончолук аз калат.',
        },
        {
          label: '3–5 кыш',
          period: '3–5 кышта',
          blame: [
            'Эртең менен баштагы түман — «уктап жетпедим»',
            'Уйкудан кийин алсыздык — «жумуштагы стресс»',
            'Кетпеген тамак кычышуусу — «сквозняк»',
          ],
          lungs: 'Сажа өпкөнүн тереңине акырындап отурат, дем алуу запасы азаят.',
          blood: 'Организм унчукпай сезгенүү менен жашайт: кан тамырлар катуураак, кан басым менен пульс туруксузураак.',
          years: 'Ар бир кыш гипертония, инфаркт жана өнөкөт бронхит коркунучун кошот.',
        },
        {
          label: 'Өмүр бою ушул жерде',
          period: '10 кышта',
          blame: [
            'Тепкичте дем кысылуу — «жашым жана салмагым»',
            'Тынымсыз чарчоо — «ушундай жашоо»',
            'Эртең мененки жөтөл — «баардыкында ушундай»',
          ],
          lungs: 'Жылдар бою топтолгон сажа ткандарга из калтырат: өпкө начар керилет жана кычкылтекти начар берет.',
          blood: 'Өнөкөт сезгенүү кан тамырларды жана жүрөктү эскиртет, анализдер азырынча кадимки болсо да.',
          years: 'Өпкөнүн өнөкөт оорулары (COPD), инсульт, инфаркт жана мээнин тез карышы коркунучу жогорулайт.',
        },
      ],
      senior: [
        {
          label: 'Дээрлик үйдө',
          period: '1 кышта',
          blame: [
            'Кечки кан басымдын секириши — «аба ырайы»',
            'Кулактагы чуулдоо — «жаш»',
            'Кечинде көкүрөктөгү оордук — «аба ырайы өзгөрүп жатат»',
          ],
          lungs: 'Жабык батирге да түтүн жаракалардан кирет, айрыкча кечинде.',
          blood: 'Майда бөлүкчөлөр канды коюлантат, жүрөк көбүрөөк жүк менен иштейт.',
          years: 'Жүрөк жетишсиздигинин жана өнөкөт оорулардын курчушунун коркунучу унчукпай өсөт.',
        },
        {
          label: 'Күн сайын сейилдейт',
          period: '1 кышта',
          blame: [
            'Сейилдегенде дем кысылуу — «жаш»',
            'Кечке карай баш айлануу жана алсыздык — «чарчадык»',
            'Сыртта жүргөндөн кийин кан басым секирет — «магниттик бороондор»',
          ],
          lungs: 'Түтүндө ар бир сейилдөө — алсыраган өпкөгө отурган бөлүкчөлөрдү терең жутуу.',
          blood: 'Кечке карай кан тамырларга жүк өтө көп: аритмия, инсульт жана инфаркт коркунучу өсөт.',
          years: 'Өпкө менен жүрөккө зыян унчукпай топтолот, дарыгерлер аны көбүнчө жөн эле жашка жаап коёт.',
        },
        {
          label: 'Кан басым / жүрөк',
          period: '1 кышта',
          blame: [
            'Кечки кан басымдын секириши — «аба ырайы»',
            'Кулактагы чуулдоо жана көкүрөктөгү оордук — «жаш»',
            'Буттун шишиги жана дем кысылуу — «чарчадык»',
          ],
          lungs: 'Дем алуу запасы мурунтан эле кадимкиден аз, ар бир түтүндүү кеч аны дагы азайтат.',
          blood: 'Майда бөлүкчөлөр жүрөк менен кан тамырларды кыйнайт: түтүндүн чокусунда жүрөк кармоо коркунучу өсөт.',
          years: 'Ар бир кыш ооруканага түшүү, инсульт жана жүрөк жетишсиздигинин коркунучун жогорулатат.',
        },
      ],
    },
  },
  share: {
    title: 'Көргөнүңдү жакындарыңа көрсөт',
    langLabel: 'Текстин тили',
    previewLabel: 'Жарыянын тексти',
    copy: 'Көчүрүү',
    copied: 'Текст көчүрүлдү',
    stories: 'Instagram Stories',
    threads: 'Threads',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    fbToast: 'Текст көчүрүлдү — Facebook постуна чаптаңыз',
    text: '{persona} · {preset}: жашыруун жүк боюнча Бишкектин кышкы түтүнү — {period} ~{packs} {packWord} тамекиге барабар, бир да тамеки чекпей туруп.',
    slogan: 'Биз түтүнгө көнүп калдык. Организмибиз — жок.',
  },
  story: {
    title: 'Stories үчүн карточка',
    generating: 'Карточка жасалууда…',
    share: 'Бөлүшүү',
    download: 'PNG жүктөө',
    close: 'Жабуу',
    saved: 'Сүрөт сакталды',
    error: 'Карточканы жасоо мүмкүн болгон жок',
    previewAlt: 'Stories карточкасынын алдын ала көрүнүшү',
    city: 'Бишкек',
    hidden: {
      child: 'Үч жумага созулган жөтөл — иммунитет начар болгондуктан эмес.',
      adult: 'Эртең мененки баштагы түман — чарчоо эмес.',
      senior: 'Кан басымдын секириши — аба ырайынан эмес.',
    },
    packs: 'Жашыруун жүк — {period} ~{packs} {packWord} тамекиге барабар',
  },
  traps: {
    title: 'Бишкектин 3 капканы',
    hint: 'Каптал жакка сыдырыңыз',
    pagination: 'Капкан',
    items: [
      {
        title: 'Уйкудан мурун терезе ачуу',
        body: '19:00дөн 09:00гө чейин түтүн чокусунда: меш жагылат, шамал жок, инверсия түтүндү жерге кысат. Бул убакта аба алмаштыруу — түтүндү уктоочу бөлмөгө киргизүү.',
      },
      {
        title: 'Көк маска жөнүндөгү жалган түшүнүк',
        body: 'PM2.5 бөлүкчөсү адамдын чачынан 30 эсе ичке. Медициналык маска жана шарф аны кармабайт: аба четтеринен жана кездеме аркылуу өтөт. Тыгыз жабышкан FFP2 / N95 респиратору гана коргойт.',
      },
      {
        title: 'Түтүн эмне үчүн кетпейт',
        body: 'Бишкек Чүй өрөөнүнүн чөмүчүндө жатат. Кышында муздак абанын үстүндөгү жылуу катмар (инверсия) казандын капкагындай иштейт: мештин жана машинелердин түтүнү шамал же жылуу аба келгиче ылдый топтолот.',
      },
    ],
  },
  guide: {
    title: 'Кантип коргонуу керек',
    shareTitle: 'Чек-листти үй-бүлөгө жөнөтүү',
    shareHeader: 'Бишкектеги түтүн: кантип коргонуу керек',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    copy: 'Текстти көчүрүү',
    items: [
      {
        tag: '12:00–15:00',
        title: 'Качан аба алмаштыруу керек',
        body: 'Эң жакшы убакыт — күн ачык жана шамалдуу аба ырайында 12:00–15:00. 19:00дөн 09:00гө чейин терезелерди жабык кармаңыз.',
      },
      {
        tag: 'HEPA H13',
        title: 'Үйдө',
        body: 'HEPA H13 чыпкалуу аба тазалагыч жана жумасына 2–3 жолу нымдуу тазалоо. Нымдаткыч өзүнчө түтүндү чыпкалабайт.',
      },
      {
        tag: 'FFP2 / N95',
        title: 'Сыртта',
        body: 'Тыгыз жабышкан FFP2 / N95 респиратору гана. Кадимки маска жана шарф жардам бербейт.',
      },
      {
        tag: 'NaCl 0,9%',
        title: 'Үйгө кайтканда',
        body: 'Мурунду туздуу эритме менен чайкап, жүзүңүздү жуунуз.',
      },
    ],
  },
  footer: {
    methodTitle: 'Муну кантип эсептейбиз?',
    methodItems: [
      'Berkeley Earth эрежеси: 24 саат бою 22 мкг/м³ PM2.5 ≈ 1 чегилген тамеки. Беттин жогорку жагындагы «күнүнө тамеки» саны = PM2.5 ÷ 22.',
      'Бишкекте жылытуу сезону жылына болжол менен 120 күн. Сезондук сумма үчүн чоку маанилерди эмес, орточо сырткы ~200 мкг/м³ алабыз (күнүнө ≈ 9 тамеки, бир кышта ≈ 1 090 тамеки же ≈ 55 пачка), ар бир күндү чокунун деңгээлине чейин көтөрбөш үчүн.',
      'Симулятордогу ар бир кырдаал — кыштардын саны жана доза коэффициенти, ал эми мөөнөт ар дайым санга жанаша көрсөтүлөт. Бала: бөбөк ×1,3, окуучу ×1,2, өспүрүм ×1,15 (дене салмагына карата көбүрөөк аба жутат жана жерге жакын); бөбөк — 1 кышта, окуучу жана өспүрүм — 8 жана 13 кышта чогулган. Чоң киши ×1: 1–2 кышта (1,5 деп эсептейбиз), 3–5 кышта (4 деп эсептейбиз) жана 10 кышта. Ата-эне 60+ — 1 кышта: үйдөгү аба көчөдөгүдөн болжол менен 0,6 эсе (×0,6), күн сайын сейилдөө ×0,8, кан басым жана жүрөк ×0,9 (0,6 × 1,5 жүрөк-кан тамыр тобокелдиги жогору болгондуктан). Ар башка мөөнөттөгү сандарды түздөн-түз салыштырууга болбойт.',
      'Пачка = 20 тамеки, жыйынтык 5 пачкага чейин тегеректелет. Тамеки эквиваленти — тобокелдикти баалоо, сиздин дозаңызды өлчөө эмес.',
      'Беттин жогору жагындагы «күнүнө тамеки» көрсөткүчү — түз маалымат эмес жана үчүнчү тараптын кызматынан түз алынган эмес. Бул шаардык мониторинг станцияларынын болжолдуу диапазондору боюнча (IQAir, Кыргызгидромет) Бишкектин кышкы PM2.5 типтүү суткалык өзгөрүшү, Бишкек убактысы менен: 07:00–11:00 ≈ 200, 11:00–17:00 ≈ 115, 17:00–02:00 ≈ 285, 02:00–07:00 ≈ 210 мкг/м³. Белгилүү бир күндөгү чыныгы аба тазараак же булганыч болушу мүмкүн.',
    ],
    disclaimerTitle: 'Маанилүү',
    disclaimer:
      'Тамеки эквивалентин эсептөө Berkeley Earth изилдөөсүнүн методикасына негизделген (24 саат бою PM2.5 бөлүкчөлөрүнүн концентрациясы 22 мкг/м³ болгон абаны жутуу тобокелдик даражасы боюнча 1 чегилген тамекиге салыштырмалуу) жана Бишкектеги жылытуу сезонунун орточо узактыгын эске алат. Келтирилген маалыматтар жана тобокелдиктердин сүрөттөлүшү маалымдоо жана агартуу максатында гана берилген, медициналык диагноз же клиникалык сунуш эмес. Симптомдор же өнөкөт ооруулар болсо, дарыгерге кайрылыңыз.',
    authorLabel: 'Долбоордун автору:',
  },
};

const en: Dict = {
  meta: {
    title: "Bishkek Breathes — smog damages your lungs in silence",
    description:
      "Bishkek's smog doesn't hurt. It damages your lungs in silence. See what winter air does to you, your kids and your parents.",
  },
  app: {
    title: 'Bishkek Breathes',
    langSwitch: 'Site language',
  },
  units: {
    cig: ['cigarette', 'cigarettes'],
    pack: ['pack', 'packs'],
  },
  hero: {
    pill: 'Bishkek winter • Typical level at this hour: ~{cigs} {cigWord}/day',
    pillNote: 'Typical winter level for this hour, based on city monitoring-station ranges. A simulation, not live data.',
    headline1: "Bishkek's smog doesn't hurt.",
    headline2: 'It damages your lungs in silence.',
    sub: "See what winter air quietly does to you, your kids, and your parents — even when it feels like you've gotten used to it.",
    lungsLabel: 'Winters in Bishkek',
    stages: [
      {
        label: 'Clean',
        caption:
          'This is how lungs look when they breathe clean mountain air, like in Ala-Archa. They are pink and springy, and they breathe deeply and calmly.',
      },
      {
        label: '1 winter',
        caption:
          'A grey film has touched the lower lobes and the airways are slightly red. You blame it on a stubborn winter cold, while your airways are already inflamed.',
      },
      {
        label: '3 winters',
        caption:
          'Soot settles deeper and breathing gets shorter and heavier. You feel no pain because lung tissue has almost no pain receptors — soot quietly accumulates deep inside.',
      },
      {
        label: '5+ winters',
        caption:
          'Fine PM2.5 particles pass straight into the bloodstream. The body lives in silent chronic inflammation, even when everything feels normal.',
      },
    ],
  },
  persona: {
    child: 'Child',
    adult: 'Adult',
    senior: 'Parents 60+',
  },
  sim: {
    title: 'What smog does inside',
    subtitle: "Pick a person and one situation — we'll show the rest.",
    tabsLabel: 'Who are you protecting',
    presetsLabel: 'Narrow it down',
    blameTitle: 'What you blame on something else',
    insideTitle: 'What happens silently inside',
    lungs: 'Lungs',
    blood: 'Blood and heart',
    years: 'Over the years',
    closing: 'In hidden load on the body, this is like ~{packs} {packWord} of cigarettes {period} — even if you have never smoked.',
    presets: {
      child: [
        {
          label: 'Toddler (1–5)',
          period: 'over 1 winter',
          blame: [
            'A cough that lingers 2–3 weeks — "weak immunity"',
            'Constant runny nose and red eyes — "caught it at daycare"',
            'Fussiness and restless sleep — "routine got off"',
          ],
          lungs: 'Lungs are still growing: fine particles settle in the airways and keep them from developing fully.',
          blood: 'A toddler breathes faster and closer to the ground, where the air is dirtier — taking in more particles than an adult.',
          years: 'Every winter shrinks the lung reserve, and it cannot be rebuilt later.',
        },
        {
          label: 'Schoolkid',
          period: 'over 8 winters',
          blame: [
            'A cough that drags on after every cold — "weak immunity"',
            'Sluggishness and headaches by evening — "too much homework"',
            'Short of breath in PE — "just dislikes running"',
          ],
          lungs: 'Airways stay irritated by soot, so the cough and wheezing come back every winter.',
          blood: 'Fine particles reach the blood and keep the vessels under strain while the child is growing.',
          years: 'Worse focus and memory, higher risk of asthma and allergies — damage builds up year after year.',
        },
        {
          label: 'Teenager',
          period: 'over 13 winters',
          blame: [
            'Tiredness and brain fog — "teenage laziness"',
            'Short of breath when running — "out of shape"',
            'Dry morning cough — "throat is just dry"',
          ],
          lungs: 'The lungs are nearly formed, but already carry the mark of winters: part of the tissue works worse than it should.',
          blood: 'Every winter loads the heart and vessels, even though pulse and blood pressure still look normal.',
          years: 'They enter adulthood with a smaller lung reserve than they could have had.',
        },
      ],
      adult: [
        {
          label: '1–2 winters',
          period: 'over 1–2 winters',
          blame: [
            'Scratchy throat and dry cough — "just a cold"',
            'A heavy head by evening — "a lot of work"',
            'Red, dry eyes — "screen time"',
          ],
          lungs: 'The airway lining is inflamed, but the tissue can still recover over the summer.',
          blood: 'Particles enter the blood, and blood pressure and pulse jump more often than you notice.',
          years: 'For now it is reversible: the sooner you cut the dose, the less trace is left.',
        },
        {
          label: '3–5 winters',
          period: 'over 3–5 winters',
          blame: [
            'Morning brain fog — "didn\'t sleep enough"',
            'Feeling exhausted after sleep — "work stress"',
            'A sore throat that never leaves — "a draft"',
          ],
          lungs: 'Soot slowly settles deep in the lungs, and the breathing reserve shrinks.',
          blood: 'The body lives in quiet inflammation: stiffer vessels, less stable blood pressure and pulse.',
          years: 'Every winter adds to the risk of hypertension, heart attack and chronic bronchitis.',
        },
        {
          label: 'Lifelong here',
          period: 'over 10 winters',
          blame: [
            'Out of breath on the stairs — "age and weight"',
            'Constant tiredness — "that\'s just life"',
            'Morning cough — "everyone has it"',
          ],
          lungs: 'Years of soot leave a mark on the tissue: lungs stretch less and pass less oxygen to the blood.',
          blood: 'Chronic inflammation wears down vessels and the heart, even when blood tests still look fine.',
          years: 'Higher risk of COPD, stroke, heart attack and faster brain aging.',
        },
      ],
      senior: [
        {
          label: 'Mostly home',
          period: 'over 1 winter',
          blame: [
            'Evening blood pressure spikes — "the weather"',
            'Ringing in the ears — "age"',
            'Chest heaviness in the evening — "weather is changing"',
          ],
          lungs: 'Even in a closed apartment smog seeps in through the gaps, especially in the evening.',
          blood: 'Fine particles thicken the blood, so the heart has to work under a heavier load.',
          years: 'The risk of heart failure and flare-ups of chronic disease quietly grows.',
        },
        {
          label: 'Walk every day',
          period: 'over 1 winter',
          blame: [
            'Short of breath on a walk — "age"',
            'Dizziness and weakness by evening — "just tired"',
            'Blood pressure jumps after being outside — "magnetic storms"',
          ],
          lungs: 'Every walk in smog is a deep breath of particles that settle in weakened lungs.',
          blood: 'By evening the vessels are overloaded: the risk of arrhythmia, stroke and heart attack rises.',
          years: 'Damage to lungs and heart builds up quietly, and doctors often put it down to age alone.',
        },
        {
          label: 'Blood pressure / heart',
          period: 'over 1 winter',
          blame: [
            'Evening blood pressure spikes — "the weather"',
            'Ringing in the ears and chest heaviness — "age"',
            'Swollen legs and breathlessness — "just tired"',
          ],
          lungs: 'The breathing reserve is already lower than normal, and every smoggy evening takes more of it.',
          blood: 'Fine particles overload the heart and vessels: at the smog peak the risk of an attack goes up.',
          years: 'Every winter raises the risk of hospitalization, stroke and heart failure.',
        },
      ],
    },
  },
  share: {
    title: 'Show your loved ones what you saw',
    langLabel: 'Text language',
    previewLabel: 'Post text',
    copy: 'Copy',
    copied: 'Text copied',
    stories: 'Instagram Stories',
    threads: 'Threads',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    fbToast: 'Text copied — paste it into your Facebook post',
    text: '{persona} · {preset}: in hidden load, Bishkek winter smog equals ~{packs} {packWord} of cigarettes {period} — without smoking a single one.',
    slogan: "We got used to the smog. Our bodies didn't.",
  },
  story: {
    title: 'Story card',
    generating: 'Creating the card…',
    share: 'Share',
    download: 'Download PNG',
    close: 'Close',
    saved: 'Image saved',
    error: 'Could not create the card',
    previewAlt: 'Story card preview',
    city: 'Bishkek',
    hidden: {
      child: "A cough that lingers for weeks isn't weak immunity.",
      adult: "Morning brain fog isn't just tiredness.",
      senior: "Blood pressure spikes aren't just the weather.",
    },
    packs: 'Hidden load — like ~{packs} {packWord} of cigarettes {period}',
  },
  traps: {
    title: '3 traps of Bishkek',
    hint: 'Swipe sideways',
    pagination: 'Trap',
    items: [
      {
        title: 'The window before bed',
        body: 'From 19:00 to 09:00 smog is at its peak: stoves are burning, there is no wind, and the inversion presses smoke to the ground. Airing the room then means letting smog into the bedroom.',
      },
      {
        title: 'The blue mask myth',
        body: 'A PM2.5 particle is 30 times thinner than a human hair. A surgical mask or a scarf will not stop it: air flows around the edges and through the fabric. Only a tight-fitting FFP2 / N95 respirator protects.',
      },
      {
        title: "Why the wind doesn't clear it",
        body: 'Bishkek lies in the bowl of the Chui Valley. In winter a layer of warm air above cold air (an inversion) works like a lid on a pot: smoke from stoves and cars piles up below until wind or a thaw arrives.',
      },
    ],
  },
  guide: {
    title: 'How to protect yourself',
    shareTitle: 'Send the checklist to your family',
    shareHeader: 'Smog in Bishkek: how to protect yourself',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    copy: 'Copy text',
    items: [
      {
        tag: '12:00–15:00',
        title: 'When to air the room',
        body: 'The best window is 12:00–15:00 on sunny, windy days. Keep windows shut from 19:00 to 09:00.',
      },
      {
        tag: 'HEPA H13',
        title: 'At home',
        body: 'An air purifier with a HEPA H13 filter and damp cleaning 2–3 times a week. A humidifier alone does not filter smog.',
      },
      {
        tag: 'FFP2 / N95',
        title: 'Outdoors',
        body: 'Only a tight-fitting FFP2 / N95 respirator. Ordinary masks and scarves will not help.',
      },
      {
        tag: 'NaCl 0.9%',
        title: 'After coming home',
        body: 'Rinse your nose with saline solution and wash your face.',
      },
    ],
  },
  footer: {
    methodTitle: 'Methodology',
    methodItems: [
      'Berkeley Earth rule: 22 µg/m³ of PM2.5 over 24 hours ≈ 1 cigarette smoked. The "cigarettes a day" figure at the top of the page = PM2.5 ÷ 22.',
      "Bishkek's heating season lasts about 120 days a year. For the seasonal total we use the average outdoor level of ~200 µg/m³ (≈ 9 cigarettes a day, ≈ 1,090 cigarettes or ≈ 55 packs per winter), not peak values, so every day is not inflated to peak level.",
      'Each simulator situation is a number of winters plus a dose multiplier, and the period is always shown next to the number. Child: toddler ×1.3, schoolkid ×1.2, teenager ×1.15 (more air per kilogram of body weight, closer to the ground); toddler is over 1 winter, schoolkid and teenager are accumulated over 8 and 13 winters. Adult ×1: over 1–2 winters (we use 1.5), 3–5 winters (we use 4) and 10 winters. Parents 60+ are over 1 winter: indoor air is about 0.6 of outdoor (×0.6), daily walks ×0.8, blood pressure / heart ×0.9 (0.6 × 1.5 for higher cardiovascular risk). Numbers over different periods cannot be compared directly.',
      'A pack = 20 cigarettes, and the total is rounded to the nearest 5 packs. The cigarette equivalent is a risk estimate, not a measurement of your own dose.',
      'The "cigarettes a day" indicator at the top of the page is not live data and not a feed from any third-party service. It is the typical winter daily cycle of PM2.5 in Bishkek, based on approximate ranges from city monitoring stations (IQAir, Kyrgyzhydromet), in Bishkek time: 07:00–11:00 ≈ 200, 11:00–17:00 ≈ 115, 17:00–02:00 ≈ 285, 02:00–07:00 ≈ 210 µg/m³. Real air on a given day can be cleaner or dirtier.',
    ],
    disclaimerTitle: 'Important',
    disclaimer:
      "The cigarette-equivalent calculation is based on the Berkeley Earth research methodology (breathing air with a PM2.5 particle concentration of 22 µg/m³ for 24 hours carries a risk comparable to smoking 1 cigarette), taking into account the average length of Bishkek's heating season. The data and risk descriptions provided are for informational and educational purposes only and are not a medical diagnosis or clinical recommendation. If you have symptoms or chronic conditions, consult a doctor.",
    authorLabel: 'Project Author:',
  },
};

export const translations: Record<Lang, Dict> = { ru, ky, en };

/** Glues an em dash to the word before it so a line never starts with "—". */
export const tidy = (text: string): string => text.replace(/ — /g, ' — ');

/** Language-appropriate quotation marks: «…» for ru/ky, “…” for en. */
export const quote = (lang: Lang, text: string): string => (lang === 'en' ? `“${text}”` : `«${text}»`);

/** Fills {placeholders} in a template. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}

/**
 * Russian plural agreement: 1 сигарета / 2–4 сигареты / 5+ сигарет (11–14 → "many").
 * Every number that appears next to a counted noun goes through this helper.
 */
export function pluralizeRu(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(Math.trunc(n)) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  if (b === 1) return one;
  return many;
}

/** Picks the right plural form of a word for a given language (ky has no plural after numerals). */
export function plural(lang: Lang, n: number, forms: string[]): string {
  if (lang === 'ky') return forms[0];
  if (lang === 'en') return n === 1 ? forms[0] : forms[1];
  return pluralizeRu(n, forms[0], forms[1], forms[2]);
}

const GROUP_SEP: Record<Lang, string> = { ru: ' ', ky: ' ', en: ',' };

/** Integer with locale grouping — implemented by hand so Kyrgyz formats identically in every browser. */
export const formatInt = (n: number, lang: Lang): string => {
  const rounded = Math.round(n);
  const digits = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, GROUP_SEP[lang]);
  return rounded < 0 ? `-${digits}` : digits;
};
