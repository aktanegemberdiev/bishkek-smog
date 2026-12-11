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

export const AUTHOR = 'Aktan Egemberdiev Kubatovich';
export const STORY_FOOTER = `Bishkek • ${AUTHOR}`;

type DeepStr<T> = T extends string ? string : T extends (infer U)[] ? DeepStr<U>[] : { [K in keyof T]: DeepStr<T[K]> };

const ru = {
  meta: {
    title: 'Бишкек Дышит — смог в сигаретах, а не в цифрах AQI',
    description:
      'Сколько сигарет вы пассивно выкурили сегодня, просто дыша воздухом Бишкека? Данные PM2.5 в реальном времени и симулятор для ребенка, взрослого и пожилого человека.',
  },
  app: {
    title: 'Бишкек Дышит',
    liveOk: 'Данные в реальном времени',
    liveFallback: 'Запасное значение: нет связи с источником',
    liveLoading: 'Загружаем данные…',
    langSwitch: 'Язык сайта',
  },
  units: {
    cig: ['сигарета', 'сигареты', 'сигарет'],
    pack: ['пачка', 'пачки', 'пачек'],
    winter: ['зима', 'зимы', 'зим'],
    day: ['день', 'дня', 'дней'],
    pm: 'мкг/м³',
    ofCigs: 'сигарет',
  },
  district: {
    label: 'Район города',
    center: 'Центр',
    south: 'Южные мкр.',
    outskirts: 'Жилмассивы',
  },
  mode: {
    label: 'Сценарий',
    live: 'Сейчас',
    typical: 'Зимний вечер',
    peak: 'Пик смога',
  },
  hero: {
    todayLabel: 'сигарет пассивного курения сегодня',
    pm25: 'PM2.5',
    slogan: 'Цифра "300" ни о чем не говорит. А {X} сигарет, которые ты сегодня выкурил по дороге на работу — говорят.',
    filterTitle: 'Что осело бы на белом фильтре',
    filterSlider: 'Срок работы фильтра: от одного дня до целой зимы',
    filterDay: '1 день',
    filterMonth: '1 месяц',
    filterWinter: 'Зима',
    filterEquiv: 'за этот срок',
    filterCaption: 'Этот фильтр можно поменять за 2 000 сомов. Легкие — нельзя.',
  },
  persona: {
    tabs: 'Выбор человека',
    child: 'Ребенок',
    adult: 'Взрослый',
    senior: 'Пожилой',
    childRange: '1–14 лет',
    adultRange: '18–55 лет',
    seniorRange: '60–85 лет',
  },
  sim: {
    title: 'Что смог делает внутри',
    subtitle: 'Выберите человека и сдвиньте ползунки: органы меняют цвет по мере накопления дозы.',
    age: 'Возраст',
    winters: 'Зим в Бишкеке',
    activity: 'Активность',
    indoors: 'В помещении',
    walking: 'Пешком',
    sports: 'Спорт на улице',
    multiplier: 'Коэффициент дозы',
    brain: 'Мозг',
    lungs: 'Легкие',
    heart: 'Сердце и сосуды',
    legendLow: 'Чистый воздух',
    legendHigh: 'Под ударом',
    strollerTitle: 'На высоте коляски',
    strollerText:
      'Выхлопы и дым стелются у земли: на уровне детской коляски и роста ребенка воздух грязнее, чем на уровне головы взрослого.',
    breathTitle: 'Дышит чаще',
    breathText:
      'Ребенок дышит чаще взрослого и на килограмм веса вдыхает больше воздуха, а вместе с ним — больше частиц.',
    childSlogan: 'Твой ребенок не курит. Но его легкие об этом не знают.',
    sportsTitle: 'Спорт на улице',
    sportsText:
      'Во время бега и тренировок вентиляция легких в 5–8 раз глубже, чем в покое: частицы PM2.5 проникают дальше, а доза растет в разы. В дни смога лучше тренироваться дома.',
    seniorTitle: 'Вечерний удар по сосудам',
    seniorText:
      'К вечеру, в пик смога, мелкие частицы делают кровь гуще и перегружают сосуды: растет риск инсульта и сердечного приступа.',
    cardioTitle: 'Острый риск для сердца сегодня',
    cardioLow: 'Низкий',
    cardioElevated: 'Повышенный',
    cardioHigh: 'Высокий',
    cardioCritical: 'Критический',
    acuteTitle: 'Симптомы в дни смога',
    longTitle: 'Риски в долгосрочной перспективе',
    acute: {
      child: [
        'Першение в горле и сухой кашель',
        'Слезятся и жгут глаза',
        'Заложенный нос и насморк без простуды',
        'Хрипы и одышка при беготне',
        'Вялость, головная боль, плохой сон',
        'Обострение астмы и аллергии',
      ],
      adult: [
        'Першение в горле и сухой кашель',
        'Раздражение глаз и слизистых',
        'Головная боль и туман в голове',
        'Одышка и тяжесть в груди при нагрузке',
        'Учащенное сердцебиение, скачки давления',
        'Усталость и плохой сон',
      ],
      senior: [
        'Сильная одышка даже в покое',
        'Боль или давление в груди',
        'Скачки давления и аритмия',
        'Головокружение, слабость, спутанность мыслей',
        'Обострение ХОБЛ и бронхиальной астмы',
        'Отеки ног к вечеру',
      ],
    },
    long: {
      child: [
        'Замедленный рост легких в детстве',
        'Чаще бронхиты, пневмонии и отиты',
        'Более высокий риск детской астмы',
        'Хуже внимание и память в школе',
        'Меньший запас здоровья легких на всю жизнь',
      ],
      adult: [
        'Хронический бронхит и ХОБЛ',
        'Атеросклероз и гипертония',
        'Повышенный риск инфаркта и инсульта',
        'Рост риска рака легких',
        'Ускоренное старение мозга',
      ],
      senior: [
        'Прогрессирующая сердечная недостаточность',
        'Риск инсульта и инфаркта',
        'Ускоренное снижение функции легких',
        'Рост риска деменции',
        'Частые госпитализации в сезон смога',
      ],
    },
    summaryTitle: 'Итого за выбранные зимы',
    summaryLine: '≈ {cigs} {cigWord} за {n} {winterWord}',
  },
  share: {
    title: 'Покажите свои цифры близким',
    langLabel: 'Язык текста',
    previewLabel: 'Текст публикации',
    copy: 'Копировать',
    copied: 'Текст скопирован',
    stories: 'Instagram Stories',
    threads: 'Threads',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    fbToast: 'Текст скопирован — вставьте его в пост Facebook',
    text: '{persona}: {n} {winterWord} в Бишкеке ≈ {cigs} {cigWord} пассивного курения ({packs} {packWord}).',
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
    lead: 'Пассивно выкурено за {n} {winterWord} в Бишкеке',
    note: 'Методика Berkeley Earth: 22 мкг/м³ PM2.5 за 24 часа ≈ 1 сигарета',
    previewAlt: 'Предпросмотр карточки для Stories',
  },
  traps: {
    title: '3 ловушки Бишкека',
    hint: 'Листайте вбок',
    pagination: 'Ловушка',
    windowQuote: 'Открыл форточку "подышать свежим воздухом" в 10 вечера — впустил смог прямо на подушку.',
    items: [
      {
        tag: '19:00–09:00',
        title: 'Форточка перед сном',
        body: 'С 19:00 до 09:00 смог на пике: топятся печи, ветра нет, а инверсия прижимает дым к земле. Проветривать в это время — значит впускать смог в спальню.',
      },
      {
        tag: 'PM2.5 ÷ 30',
        title: 'Миф о голубой маске',
        body: 'Частица PM2.5 в 30 раз тоньше человеческого волоса. Медицинская маска и шарф ее не держат: воздух идет по краям и сквозь ткань. Защищает только плотно прилегающий респиратор FFP2 / N95.',
      },
      {
        tag: 'Чуйская долина',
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
      'Правило Berkeley Earth: 22 мкг/м³ PM2.5 в течение 24 часов ≈ 1 выкуренная сигарета. Сегодняшняя цифра = PM2.5 ÷ 22.',
      'Отопительный сезон в Бишкеке — около 120 дней в году. Для многолетней суммы берем не пиковые, а средние сезонные 115 мкг/м³ с поправкой на выбранный район, чтобы не завышать каждый день до уровня пика.',
      'Коэффициенты дозы: ребенок ×1,35 (дышит чаще и ближе к земле); взрослый — в помещении ×0,75, пешком ×1,1, спорт на улице ×2,2; пожилой ×1,0. Районы: центр ×1,0, южные микрорайоны ×0,85, жилмассивы ×1,3 (ориентировочно).',
      'Пачка = 20 сигарет. Данные о воздухе — Open-Meteo Air Quality API (PM2.5 в Бишкеке); если источник недоступен, используется запасное значение 260 мкг/м³.',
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
    title: 'Бишкек Дем Алат — түтүн AQI сандарында эмес, тамекиде',
    description:
      'Бишкектин абасын жөн эле жутуп, бүгүн канча тамеки пассивдүү чектиң? PM2.5 боюнча түз маалымат жана бала, чоң киши, улгайган адам үчүн симулятор.',
  },
  app: {
    title: 'Бишкек Дем Алат',
    liveOk: 'Түз эфирдеги маалымат',
    liveFallback: 'Камдык маани: булак менен байланыш жок',
    liveLoading: 'Маалымат жүктөлүүдө…',
    langSwitch: 'Сайттын тили',
  },
  units: {
    cig: ['тамеки', 'тамеки', 'тамеки'],
    pack: ['пачка', 'пачка', 'пачка'],
    winter: ['кыш', 'кыш', 'кыш'],
    day: ['күн', 'күн', 'күн'],
    pm: 'мкг/м³',
    ofCigs: 'тамеки',
  },
  district: {
    label: 'Шаардын району',
    center: 'Борбор',
    south: 'Түштүк кичи райондор',
    outskirts: 'Жаңы конуштар',
  },
  mode: {
    label: 'Сценарий',
    live: 'Азыр',
    typical: 'Кышкы кеч',
    peak: 'Түтүн чокусу',
  },
  hero: {
    todayLabel: 'бүгүн пассивдүү чегилген тамеки',
    pm25: 'PM2.5',
    slogan:
      '"300" деген сан эч нерсени түшүндүрбөйт. Ал эми бүгүн жумушка бараткан жолдо чеккен {X} тамекиң — көп нерсени айтат.',
    filterTitle: 'Ак чыпкага эмне уюп калмак эле',
    filterSlider: 'Чыпканын иштөө мөөнөтү: бир күндөн толук кышка чейин',
    filterDay: '1 күн',
    filterMonth: '1 ай',
    filterWinter: 'Кыш',
    filterEquiv: 'ушул мөөнөттө',
    filterCaption: 'Бул чыпканы 2 000 сомго алмаштырса болот. Өпкөнү — алмаштыра албайсың.',
  },
  persona: {
    tabs: 'Адамды тандоо',
    child: 'Бала',
    adult: 'Чоң киши',
    senior: 'Улгайган',
    childRange: '1–14 жаш',
    adultRange: '18–55 жаш',
    seniorRange: '60–85 жаш',
  },
  sim: {
    title: 'Түтүн ичинде эмне кылат',
    subtitle: 'Адамды тандап, сыдырмаларды жылдырыңыз: доза топтолгон сайын органдардын түсү өзгөрөт.',
    age: 'Жашы',
    winters: 'Бишкектеги кыштар',
    activity: 'Активдүүлүк',
    indoors: 'Үйдө',
    walking: 'Жөө жүрүү',
    sports: 'Сыртта спорт',
    multiplier: 'Доза коэффициенти',
    brain: 'Мээ',
    lungs: 'Өпкө',
    heart: 'Жүрөк жана кан тамырлар',
    legendLow: 'Таза аба',
    legendHigh: 'Коркунучта',
    strollerTitle: 'Бала арабасынын бийиктигинде',
    strollerText:
      'Чыккан түтүн жерге жакын чогулат: бала арабасынын жана баланын бою деңгээлинде аба чоң кишинин башынын деңгээлиндегиге караганда булганыч.',
    breathTitle: 'Тез дем алат',
    breathText:
      'Бала чоң кишиге караганда тез дем алат жана дене салмагынын килограммына көбүрөөк аба жутат, демек, бөлүкчөлөрдү да көбүрөөк.',
    childSlogan: 'Балаң тамеки чекпейт. Бирок анын өпкөсү муну билбейт.',
    sportsTitle: 'Сыртта спорт',
    sportsText:
      'Чуркоодо жана машыгууда өпкөнүн желдетилиши тынч абалга караганда 5–8 эсе терең болот: PM2.5 бөлүкчөлөрү тереңирээк өтүп, доза бир нече эсе өсөт. Түтүн күндөрү үйдө машыккан жакшы.',
    seniorTitle: 'Кечки сокку кан тамырларга',
    seniorText:
      'Кечке карай, түтүн чокусунда, майда бөлүкчөлөр канды коюлантып, кан тамырларга жүк түшүрөт: инсульт жана жүрөк кармоо тобокели өсөт.',
    cardioTitle: 'Бүгүнкү жүрөк тобокели',
    cardioLow: 'Төмөн',
    cardioElevated: 'Жогорулаган',
    cardioHigh: 'Жогору',
    cardioCritical: 'Критикалык',
    acuteTitle: 'Түтүн күндөрүндөгү белгилер',
    longTitle: 'Узак мөөнөттөгү тобокелдиктер',
    acute: {
      child: [
        'Тамактын кычышуусу жана кургак жөтөл',
        'Көздөр жашып, ачышат',
        'Мурун бүтүп, суук тийбесе да суу агат',
        'Чуркаганда ышкырык жана дем кыстыгуу',
        'Алсыздык, баш оору, уйкунун бузулушу',
        'Астма жана аллергиянын курчушу',
      ],
      adult: [
        'Тамактын кычышуусу жана кургак жөтөл',
        'Көздүн жана былжыр челдин кычышуусу',
        'Баш оору жана ой бүдөмүктүгү',
        'Жүк түшкөндө дем кыстыгуу жана көкүрөктүн оордугу',
        'Жүрөктүн тез кагышы, кан басымдын секириши',
        'Чарчоо жана уйкунун начарлашы',
      ],
      senior: [
        'Тынч турганда да катуу дем кыстыгуу',
        'Көкүрөктө оору же басым',
        'Кан басымдын секириши жана жүрөк ритминин бузулушу',
        'Баш айлануу, алсыздык, ой чаташуу',
        'ӨӨК жана бронхиалдык астманын курчушу',
        'Кечке карай буттун шишиши',
      ],
    },
    long: {
      child: [
        'Бала кезде өпкөнүн өсүшүнүн жайлашы',
        'Бронхит, пневмония жана кулак оорусу көп кайталанат',
        'Балдарда астма пайда болуу тобокели жогору',
        'Мектепте көңүл бөлүү жана эс тутум начарлайт',
        'Өмүр бою өпкөнүн ден соолук запасы азаят',
      ],
      adult: [
        'Өнөкөт бронхит жана ӨӨК',
        'Атеросклероз жана гипертония',
        'Инфаркт жана инсульт тобокели жогорулайт',
        'Өпкө рагынын тобокели өсөт',
        'Мээнин тезирээк картаюусу',
      ],
      senior: [
        'Жүрөк жетишсиздигинин күчөшү',
        'Инсульт жана инфаркт тобокели',
        'Өпкө функциясынын тез төмөндөшү',
        'Деменция тобокелинин өсүшү',
        'Түтүн мезгилинде ооруканага тез-тез жатуу',
      ],
    },
    summaryTitle: 'Тандалган кыштар боюнча жыйынтык',
    summaryLine: '≈ {cigs} {cigWord} · {n} {winterWord} ичинде',
  },
  share: {
    title: 'Сандарыңызды жакындарыңызга көрсөтүңүз',
    langLabel: 'Бөлүшүү тили',
    previewLabel: 'Жарыяланчу текст',
    copy: 'Көчүрүү',
    copied: 'Текст көчүрүлдү',
    stories: 'Instagram Stories',
    threads: 'Threads',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    fbToast: 'Текст көчүрүлдү — Facebook постуна чаптаңыз',
    text: '{persona}: Бишкекте {n} {winterWord} ичинде ≈ {cigs} {cigWord} чеккендей түтүн жутту ({packs} {packWord}).',
    slogan: 'Биз түтүнгө көнүп калдык. Организмибиз — жок.',
  },
  story: {
    title: 'Stories үчүн карточка',
    generating: 'Карточка түзүлүүдө…',
    share: 'Бөлүшүү',
    download: 'PNG жүктөө',
    close: 'Жабуу',
    saved: 'Сүрөт сакталды',
    error: 'Карточканы түзүү мүмкүн болгон жок',
    lead: 'Бишкекте {n} {winterWord} ичинде пассивдүү чегилген',
    note: 'Berkeley Earth методикасы: 24 саатта 22 мкг/м³ PM2.5 ≈ 1 тамеки',
    previewAlt: 'Stories карточкасынын алдын ала көрүнүшү',
  },
  traps: {
    title: 'Бишкектин 3 капканы',
    hint: 'Капталга сүрүңүз',
    pagination: 'Капкан',
    windowQuote: 'Кечки саат 10до "таза аба кирсин" деп терезе ачтың — түтүндү түз жаздыгыңа киргиздиң.',
    items: [
      {
        tag: '19:00–09:00',
        title: 'Уктаар алдында терезе ачуу',
        body: '19:00дөн 09:00гө чейин түтүн эң чокусунда: мештер жагылат, шамал жок, ал эми инверсия түтүндү жерге басып турат. Бул убакта желдетүү — түтүндү уктоочу бөлмөгө киргизүү.',
      },
      {
        tag: 'PM2.5 ÷ 30',
        title: 'Көк маска жөнүндө миф',
        body: 'PM2.5 бөлүкчөсү адамдын чачынан 30 эсе ичке. Медициналык маска менен жоолук аны кармабайт: аба четинен жана кездеме аркылуу өтөт. Тыгыз жабышкан FFP2 / N95 респиратору гана коргойт.',
      },
      {
        tag: 'Чүй өрөөнү',
        title: 'Түтүн эмне үчүн учуп кетпейт',
        body: 'Бишкек Чүй өрөөнүнүн чөйрөсүндө жайгашкан. Кышында муздак абанын үстүндөгү жылуу катмар (инверсия) казанга капкак жапкандай иштейт: меш менен машинанын түтүнү шамал келгенче же жылыганча төмөндө топтолот.',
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
        title: 'Качан желдетүү керек',
        body: 'Эң жакшы убакыт — күн ачык жана шамалдуу болгондо 12:00–15:00. 19:00дөн 09:00гө чейин терезелерди жаап туруңуз.',
      },
      {
        tag: 'HEPA H13',
        title: 'Үйдө',
        body: 'HEPA H13 чыпкалуу аба тазалагыч жана жумасына 2–3 жолу нымдуу тазалоо. Нымдаткычтын өзү түтүндү чыпкалабайт.',
      },
      {
        tag: 'FFP2 / N95',
        title: 'Сыртта',
        body: 'Тыгыз жабышкан FFP2 / N95 респиратору гана. Кадимки маска менен жоолук жардам бербейт.',
      },
      {
        tag: 'NaCl 0,9%',
        title: 'Үйгө келгенде',
        body: 'Мурунду туздуу эритме менен чайкап, бетти жууп алыңыз.',
      },
    ],
  },
  footer: {
    methodTitle: 'Кантип эсептейбиз?',
    methodItems: [
      'Berkeley Earth эрежеси: 24 саат бою 22 мкг/м³ PM2.5 ≈ 1 тартылган тамеки. Бүгүнкү сан = PM2.5 ÷ 22.',
      'Бишкекте жылытуу мезгили жылына болжол менен 120 күн. Көп жылдык жыйынтык үчүн чоку мааниси эмес, мезгилдин орточо 115 мкг/м³ мааниси алынат жана тандалган райондун оңдоосу киргизилет, ошондо ар бир күн чоку деңгээлде эсептелип, жыйынтык ашыра көрсөтүлбөйт.',
      'Доза коэффициенттери: бала ×1,35 (тез дем алат жана жерге жакын); чоң киши — үйдө ×0,75, жөө ×1,1, сыртта спорт ×2,2; улгайган ×1,0. Райондор: борбор ×1,0, түштүк кичи райондор ×0,85, жаңы конуштар ×1,3 (болжолдуу).',
      'Пачка = 20 тамеки. Аба боюнча маалымат — Open-Meteo Air Quality API (Бишкектеги PM2.5); булак жеткиликсиз болсо, 260 мкг/м³ камдык мааниси колдонулат.',
    ],
    disclaimerTitle: 'Маанилүү',
    disclaimer:
      'Тамеки эквивалентин эсептөө Berkeley Earth изилдөөсүнүн методикасына таянат (24 саат бою абада PM2.5 бөлүкчөлөрүнүн концентрациясы 22 мкг/м³ болгон абаны жутуу коркунуч даражасы боюнча 1 тартылган тамекиге барабар) жана Бишкектеги жылытуу мезгилинин орточо узактыгын эске алат. Келтирилген маалыматтар жана тобокелдиктердин сыпаттамалары маалымдоо жана агартуу максатында гана берилет, медициналык диагноз же клиникалык сунуш болуп саналбайт. Белгилер байкалса же өнөкөт оорулар болсо, врачка кайрылыңыз.',
    authorLabel: 'Долбоордун автору:',
  },
};

const en: Dict = {
  meta: {
    title: 'Bishkek Breathes — smog in cigarettes, not AQI numbers',
    description:
      "How many cigarettes did you passively smoke today just by breathing Bishkek's air? Live PM2.5 data and a health simulator for a child, an adult and a senior.",
  },
  app: {
    title: 'Bishkek Breathes',
    liveOk: 'Live data',
    liveFallback: 'Fallback value: data source unreachable',
    liveLoading: 'Loading data…',
    langSwitch: 'Site language',
  },
  units: {
    cig: ['cigarette', 'cigarettes'],
    pack: ['pack', 'packs'],
    winter: ['winter', 'winters'],
    day: ['day', 'days'],
    pm: 'µg/m³',
    ofCigs: 'of cigarettes',
  },
  district: {
    label: 'City district',
    center: 'Center',
    south: 'South Districts',
    outskirts: 'Outskirts',
  },
  mode: {
    label: 'Scenario',
    live: 'Live',
    typical: 'Winter Eve',
    peak: 'Smog Peak',
  },
  hero: {
    todayLabel: 'cigarettes passively smoked today',
    pm25: 'PM2.5',
    slogan: "The number '300' means nothing. The {X} cigarettes you passively smoked on your way to work today do.",
    filterTitle: 'What a white filter would catch',
    filterSlider: 'Filter running time: from one day to a whole winter',
    filterDay: '1 day',
    filterMonth: '1 month',
    filterWinter: 'Winter',
    filterEquiv: 'over this period',
    filterCaption: "You can replace this filter for 2,000 KGS. You can't replace your lungs.",
  },
  persona: {
    tabs: 'Choose a person',
    child: 'Child',
    adult: 'Adult',
    senior: 'Senior',
    childRange: 'ages 1–14',
    adultRange: 'ages 18–55',
    seniorRange: 'ages 60–85',
  },
  sim: {
    title: 'What smog does inside',
    subtitle: 'Pick a person and move the sliders: organs change color as the dose builds up.',
    age: 'Age',
    winters: 'Winters in Bishkek',
    activity: 'Activity',
    indoors: 'Indoors',
    walking: 'Walking',
    sports: 'Outdoor sports',
    multiplier: 'Dose multiplier',
    brain: 'Brain',
    lungs: 'Lungs',
    heart: 'Heart & vessels',
    legendLow: 'Clean air',
    legendHigh: 'Under attack',
    strollerTitle: 'At stroller height',
    strollerText:
      "Exhaust and smoke pool near the ground: at stroller and child height the air is dirtier than at an adult's head.",
    breathTitle: 'Faster breathing',
    breathText:
      'A child breathes faster than an adult and takes in more air per kilogram of body weight, and with it, more particles.',
    childSlogan: "Your child doesn't smoke. Their lungs don't know that.",
    sportsTitle: 'Outdoor sports',
    sportsText:
      'During runs and workouts your lungs ventilate 5–8x deeper than at rest: PM2.5 reaches further in and your dose multiplies. On smog days, train indoors.',
    seniorTitle: 'The evening strike on blood vessels',
    seniorText:
      'By evening, at peak smog, fine particles thicken the blood and strain the vessels: the risk of stroke and heart attack spikes.',
    cardioTitle: 'Acute heart risk today',
    cardioLow: 'Low',
    cardioElevated: 'Elevated',
    cardioHigh: 'High',
    cardioCritical: 'Critical',
    acuteTitle: 'Symptoms on smog days',
    longTitle: 'Long-term risks',
    acute: {
      child: [
        'Scratchy throat and a dry cough',
        'Watering, burning eyes',
        'Blocked or runny nose without a cold',
        'Wheezing and breathlessness when running',
        'Lethargy, headaches, poor sleep',
        'Asthma and allergy flare-ups',
      ],
      adult: [
        'Scratchy throat and a dry cough',
        'Irritated eyes and airways',
        'Headache and brain fog',
        'Breathlessness and chest tightness under effort',
        'Racing heartbeat, blood pressure spikes',
        'Fatigue and poor sleep',
      ],
      senior: [
        'Severe breathlessness even at rest',
        'Chest pain or pressure',
        'Blood pressure spikes and arrhythmia',
        'Dizziness, weakness, confusion',
        'COPD and asthma exacerbations',
        'Swollen legs by evening',
      ],
    },
    long: {
      child: [
        'Slower lung growth in childhood',
        'More bronchitis, pneumonia and ear infections',
        'Higher risk of childhood asthma',
        'Weaker attention and memory at school',
        'A smaller lung-health reserve for life',
      ],
      adult: [
        'Chronic bronchitis and COPD',
        'Atherosclerosis and hypertension',
        'Higher risk of heart attack and stroke',
        'Increased lung cancer risk',
        'Faster brain aging',
      ],
      senior: [
        'Progressive heart failure',
        'Risk of stroke and heart attack',
        'Faster decline in lung function',
        'Higher dementia risk',
        'Frequent hospital stays in smog season',
      ],
    },
    summaryTitle: 'Total for the selected winters',
    summaryLine: '≈ {cigs} {cigWord} over {n} {winterWord}',
  },
  share: {
    title: 'Show your numbers to the people you love',
    langLabel: 'Share language',
    previewLabel: 'Post text',
    copy: 'Copy',
    copied: 'Text copied',
    stories: 'Instagram Stories',
    threads: 'Threads',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    fbToast: 'Text copied — paste it into your Facebook post',
    text: '{persona}: {n} {winterWord} in Bishkek ≈ {cigs} {cigWord} of passive smoking ({packs} {packWord}).',
    slogan: 'We got used to the smog. Our bodies didn\'t.',
  },
  story: {
    title: 'Story card',
    generating: 'Creating card…',
    share: 'Share',
    download: 'Download PNG',
    close: 'Close',
    saved: 'Image saved',
    error: 'Could not create the card',
    lead: 'Passively smoked over {n} {winterWord} in Bishkek',
    note: 'Berkeley Earth method: 22 µg/m³ PM2.5 over 24 hours ≈ 1 cigarette',
    previewAlt: 'Story card preview',
  },
  traps: {
    title: '3 Traps of Bishkek',
    hint: 'Swipe sideways',
    pagination: 'Trap',
    windowQuote: "Opened the window for 'fresh air' at 10 PM — let the smog straight onto your pillow.",
    items: [
      {
        tag: '19:00–09:00',
        title: 'The window before bed',
        body: 'From 19:00 to 09:00 smog peaks: stoves burn, the wind is calm and an inversion presses smoke to the ground. Airing out then means inviting smog into the bedroom.',
      },
      {
        tag: 'PM2.5 ÷ 30',
        title: 'The blue mask myth',
        body: 'A PM2.5 particle is 30 times thinner than a human hair. Surgical masks and scarves do not stop it: air flows around the edges and through the fabric. Only a tight-fitting FFP2 / N95 respirator works.',
      },
      {
        tag: 'Chuy Valley',
        title: "Why the smog doesn't blow away",
        body: 'Bishkek sits in the bowl of the Chuy Valley. In winter a layer of warm air over cold air (an inversion) acts like a lid on a pot: smoke from stoves and cars piles up below until wind or a thaw arrives.',
      },
    ],
  },
  guide: {
    title: 'How to protect yourself',
    shareTitle: 'Send the checklist to family',
    shareHeader: 'Bishkek smog: how to protect yourself',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    copy: 'Copy text',
    items: [
      {
        tag: '12:00–15:00',
        title: 'When to air out',
        body: 'Best window: 12:00–15:00 on sunny or windy days. Keep windows shut from 19:00 to 09:00.',
      },
      {
        tag: 'HEPA H13',
        title: 'At home',
        body: 'A HEPA H13 air purifier plus wet cleaning 2–3 times a week. A humidifier alone does not filter smog.',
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
      'Berkeley Earth rule: 22 µg/m³ of PM2.5 over 24 hours ≈ 1 cigarette smoked. Today’s number = PM2.5 ÷ 22.',
      "Bishkek's heating season lasts about 120 days a year. For multi-year totals we use the seasonal average of 115 µg/m³, not peak values, adjusted for the selected district, so every day is not inflated to peak level.",
      'Dose multipliers: child ×1.35 (faster breathing, closer to the ground); adult: indoors ×0.75, walking ×1.1, outdoor sports ×2.2; senior ×1.0. Districts: center ×1.0, south districts ×0.85, outskirts ×1.3 (approximate).',
      'A pack = 20 cigarettes. Air data comes from the Open-Meteo Air Quality API (PM2.5 in Bishkek); if it is unreachable, a fallback value of 260 µg/m³ is used.',
    ],
    disclaimerTitle: 'Important',
    disclaimer:
      "The cigarette-equivalent calculation is based on the Berkeley Earth research methodology (breathing air with a PM2.5 particle concentration of 22 µg/m³ for 24 hours carries a risk comparable to smoking 1 cigarette), taking into account the average length of Bishkek's heating season. The data and risk descriptions provided are for informational and educational purposes only and are not a medical diagnosis or clinical recommendation. If you have symptoms or chronic conditions, consult a doctor.",
    authorLabel: 'Project Author:',
  },
};

export const translations: Record<Lang, Dict> = { ru, ky, en };

/** Glues an em dash to the word before it so a line never starts with "—". */
export const tidy = (text: string): string => text.replace(/ — /g, '\u00A0— ');

/** Language-appropriate quotation marks: «…» for ru/ky, “…” for en. */
export const quote = (lang: Lang, text: string): string => (lang === 'en' ? `\u201C${text}\u201D` : `\u00AB${text}\u00BB`);

/** Fills {placeholders} in a template. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}

/** Picks the right plural form of a word for a given language. */
export function plural(lang: Lang, n: number, forms: string[]): string {
  if (lang === 'ky') return forms[0];
  if (lang === 'en') return n === 1 ? forms[0] : forms[1];
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return forms[2];
  if (b > 1 && b < 5) return forms[1];
  if (b === 1) return forms[0];
  return forms[2];
}

const GROUP_SEP: Record<Lang, string> = { ru: '\u00A0', ky: '\u00A0', en: ',' };
const DECIMAL_SEP: Record<Lang, string> = { ru: ',', ky: ',', en: '.' };

/** Integer with locale grouping — implemented by hand so Kyrgyz formats identically in every browser. */
export const formatInt = (n: number, lang: Lang): string => {
  const rounded = Math.round(n);
  const digits = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, GROUP_SEP[lang]);
  return rounded < 0 ? `-${digits}` : digits;
};

/** Decimal with locale separator, between `minDigits` and `maxDigits` fraction digits. */
export const formatDecimal = (n: number, lang: Lang, maxDigits = 2, minDigits = 0): string => {
  let out = n.toFixed(maxDigits);
  if (out.includes('.')) {
    let [int, frac] = out.split('.');
    while (frac.length > minDigits && frac.endsWith('0')) frac = frac.slice(0, -1);
    out = frac ? `${int}.${frac}` : int;
  }
  return out.replace('.', DECIMAL_SEP[lang]);
};
