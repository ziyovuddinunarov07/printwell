import type {
  BoxTypeId,
  FinishTypeId,
  Language,
  MaterialTypeId,
  QuoteProductTypeKey,
  SamplePresetId,
  StyleMoodId,
} from '../types/printwell';

export interface TranslationDictionary {
  nav: {
    about: string;
    services: string;
    studio: string;
    projects: string;
    contacts: string;
    cta: string;
    menuLabel: string;
  };
  hero: {
    badge: string;
    headlinePrefix: string;
    headlineAccent: string;
    subtitle: string;
    ctaAi: string;
    ctaQuote: string;
    metrics: {
      yearsValue: string;
      yearsLabel: string;
      ordersValue: string;
      ordersLabel: string;
      clientsValue: string;
      clientsLabel: string;
    };
    showcaseCaption: string;
    floatingBadges: [string, string, string];
  };
  trusted: {
    label: string;
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    exclusiveBadge: string;
    actionLabel: string;
    items: {
      carton: { title: string; description: string; spec: string };
      finishing: { title: string; description: string; spec: string };
      tags: { title: string; description: string; spec: string };
      print: { title: string; description: string; spec: string };
    };
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      packaging: string;
      finishing: string;
      print: string;
    };
    printRunLabel: string;
    orderSimilar: string;
  };
  studio: {
    kicker: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Hint: string;
    uploadTitle: string;
    uploadSubtitle: string;
    uploadChange: string;
    sampleHeading: string;
    brandNameLabel: string;
    brandNamePlaceholder: string;
    quantityLabel: string;
    quantityPlaceholder: string;
    step2Title: string;
    boxTypeLabel: string;
    materialLabel: string;
    finishesLabel: string;
    finishesHint: string;
    moodLabel: string;
    generateButton: string;
    generatingButton: string;
    step3Title: string;
    progressSteps: [string, string, string];
    detectedLabel: string;
    geometryLabel: string;
    enlargeButton: string;
    downloadButton: string;
    orderDesignButton: string;
    specLabels: {
      box: string;
      material: string;
      finishes: string;
      dimensions: string;
      boardWeight: string;
      printRun: string;
    };
    errorTitle: string;
    retryButton: string;
    missingImageError: string;
    lightboxClose: string;
    presets: Record<SamplePresetId, { name: string; category: string; defaultBrand: string }>;
    boxes: Record<BoxTypeId, { name: string; tier: string; desc: string }>;
    materials: Record<MaterialTypeId, { name: string; spec: string }>;
    finishes: Record<FinishTypeId, { name: string; tag: string }>;
    moods: Record<StyleMoodId, { name: string; desc: string }>;
  };
  about: {
    kicker: string;
    title: string;
    pillars: {
      num: string;
      title: string;
      description: string;
    }[];
  };
  quote: {
    kicker: string;
    title: string;
    subtitle: string;
    attachedPrefix: string;
    detachLabel: string;
    fields: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      productType: string;
      quantity: string;
      quantityPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    productTypes: Record<QuoteProductTypeKey, string>;
    submitButton: string;
    submittingButton: string;
    responseGuarantee: string;
    validation: {
      nameRequired: string;
      phoneRequired: string;
      emailInvalid: string;
    };
    success: {
      title: string;
      subtitle: string;
      referenceLabel: string;
      telegramButton: string;
      callButton: string;
      newRequestButton: string;
    };
  };
  footer: {
    tagline: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    privacy: string;
    rights: string;
    privacyModalTitle: string;
    privacyModalBody: string;
    closeModal: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  ru: {
    nav: {
      about: 'О нас',
      services: 'Наши услуги',
      studio: 'AI Дизайн-студия',
      projects: 'Наши проекты',
      contacts: 'Контакты',
      cta: 'Рассчитать заказ',
      menuLabel: 'Открыть меню',
    },
    hero: {
      badge: 'ТОП-10 типографий Узбекистана · 20 лет на рынке',
      headlinePrefix: 'Упаковка, которая продаёт ваш ',
      headlineAccent: 'продукт',
      subtitle: 'Фольгирование · Тиснение · Премиум-картон · Полный цикл',
      ctaAi: 'Примерить упаковку с AI',
      ctaQuote: 'Рассчитать заказ',
      metrics: {
        yearsValue: '25+',
        yearsLabel: 'лет на рынке',
        ordersValue: '20 000+',
        ordersLabel: 'выполненных заказов',
        clientsValue: '250+',
        clientsLabel: 'постоянных клиентов',
      },
      showcaseCaption: 'Флагманская магнитная шкатулка PrintWell · Soft-Touch + 24K фольга',
      floatingBadges: ['3D Конгрев', 'Золотое фольгирование', 'Spot UV'],
    },
    trusted: {
      label: 'НАМ ДОВЕРЯЮТ ЛИДЕРЫ РЫНКА',
    },
    services: {
      kicker: 'ЧТО МЫ ДЕЛАЕМ',
      title: 'Полный цикл полиграфии — от дизайна до доставки',
      subtitle:
        'Собственное производство в Ташкенте, европейское оборудование и контроль каждого миллиметра штампа и цвета.',
      exclusiveBadge: 'ТОЛЬКО У НАС',
      actionLabel: 'Запросить расчёт',
      items: {
        carton: {
          title: 'Картонная упаковка',
          description:
            'Гофрокартон, мелованный картон, микрогофра. Любые формы, тиражи и отделки под ваш продукт.',
          spec: 'От 300 до 500 000 шт · Конструирование 1:1',
        },
        finishing: {
          title: 'Премиум-отделка',
          description:
            'Фольгирование, конгревное тиснение и Spot UV — эксклюзивные технологии постпресса в Ташкенте.',
          spec: 'Горячая фольга 24K · Многоуровневый 3D-конгрев',
        },
        tags: {
          title: 'Ярлыки и бирки',
          description:
            'Бумажные ярлыки и бирки для одежды с фольгой, тиснением и высечкой под ваш бренд.',
          spec: 'Хлопковый картон · Люверсы · Шёлковые шнуры',
        },
        print: {
          title: 'Полиграфия',
          description:
            'Визитки, каталоги, брошюры, листовки — офсетная и цифровая печать любых тиражей.',
          spec: 'Офсет Heidelberg · Идеальная цветопередача Pantone',
        },
      },
    },
    projects: {
      kicker: 'НАШИ ПРОЕКТЫ',
      title: 'Инженерная точность для знаковых брендов',
      subtitle:
        'Реальные тиражи и конструкции, произведённые на нашей фабрике в Ташкенте.',
      filters: {
        all: 'Все проекты',
        packaging: 'Упаковка',
        finishing: 'Премиум-отделка',
        print: 'Полиграфия',
      },
      printRunLabel: 'Тираж',
      orderSimilar: 'Заказать похожий проект',
    },
    studio: {
      kicker: 'AI SMART PACKAGING STUDIO',
      title: 'Примерьте премиум-упаковку на ваш продукт за 30 секунд',
      subtitle:
        'Загрузите фото товара или выберите готовый образец — искусственный интеллект PrintWell спроектирует 3 студийных концепта с точными параметрами печати.',
      step1Title: 'Шаг 1. Ваш продукт',
      step1Hint: 'Загрузите фотографию товара (JPG, PNG, WEBP) или протестируйте студию в 1 клик на примере.',
      uploadTitle: 'Перетащите фото продукта сюда',
      uploadSubtitle: 'или нажмите для выбора файла · JPG, PNG, WEBP до 10 МБ',
      uploadChange: 'Заменить фото',
      sampleHeading: 'Попробовать на примере',
      brandNameLabel: 'Название бренда (опционально)',
      brandNamePlaceholder: 'Например: Aroma Tashkent',
      quantityLabel: 'Планируемый тираж',
      quantityPlaceholder: 'Например: 1 000 шт',
      step2Title: 'Шаг 2. Конструкция коробки и премиум-отделка',
      boxTypeLabel: 'Конструкция упаковки',
      materialLabel: 'Материал и фактура картона',
      finishesLabel: 'Фирменный постпресс PrintWell',
      finishesHint: 'Можно выбрать несколько эффектов',
      moodLabel: 'Характер и стиль дизайна',
      generateButton: 'Сгенерировать 3 премиум-дизайна упаковки',
      generatingButton: 'Студия создаёт 3 макета...',
      step3Title: 'Шаг 3. Студийная галерея концептов',
      progressSteps: [
        '1. Анализ формы и палитры продукта...',
        '2. Проектирование конструкции и штампов тиснения...',
        '3. Студийный 3D-рендеринг макетов...',
      ],
      detectedLabel: 'Распознанный продукт',
      geometryLabel: 'Инженерный анализ',
      enlargeButton: 'Увеличить',
      downloadButton: 'Скачать макет',
      orderDesignButton: 'Заказать расчёт этого дизайна',
      specLabels: {
        box: 'Конструкция',
        material: 'Материал',
        finishes: 'Отделка',
        dimensions: 'Габариты',
        boardWeight: 'Плотность',
        printRun: 'Рекоменд. тираж',
      },
      errorTitle: 'Не удалось завершить рендеринг',
      retryButton: 'Повторить генерацию',
      missingImageError: 'Пожалуйста, загрузите фото продукта или выберите один из 4 примеров выше.',
      lightboxClose: 'Закрыть просмотр',
      presets: {
        perfume: { name: 'Парфюмерный флакон', category: 'Luxury Perfume', defaultBrand: 'Aroma Tashkent' },
        chocolate: { name: 'Ремесленный шоколад', category: 'Artisan Sweets', defaultBrand: 'Samarkand Cacao' },
        coffee: { name: 'Премиум кофе / чай', category: 'Specialty Coffee', defaultBrand: 'Registan Roast' },
        watch: { name: 'Наручные часы', category: 'Luxury Watch', defaultBrand: 'Silk Road Horology' },
      },
      boxes: {
        magnetic_rigid: {
          name: 'Коробка-шкатулка на магнитах',
          tier: 'Премиум',
          desc: 'Жёсткий переплётный картон, скрытые неодимовые магниты',
        },
        tuck_end: {
          name: 'Классическая складная коробка',
          tier: 'Универсальная',
          desc: 'Идеальная геометрия замков для серийного ритейла',
        },
        slide_drawer: {
          name: 'Коробка-пенал (выдвижная)',
          tier: 'Бутик',
          desc: 'Выдвижной лоток с атласной лентой и эффектом распаковки',
        },
        ribbon_bag: {
          name: 'Премиум-пакет с лентами',
          tier: 'Подарочный',
          desc: 'Усиленное дно, матовая ламинация и репсовые ручки',
        },
      },
      materials: {
        soft_touch: { name: 'Soft-Touch матовый', spec: 'Бархатный дизайнерский чёрный/белый' },
        coated_350: { name: 'Мелованный картон 350г', spec: 'Идеальный глянец и чёткость печати' },
        micro_corrugated: { name: 'Микрогофрокартон', spec: 'Повышенная прочность профиля E' },
        eco_kraft: { name: 'Текстурный эко-крафт', spec: 'Тактильное органическое волокно' },
      },
      finishes: {
        gold_foil: { name: 'Золотое фольгирование', tag: '24K Gold Foil' },
        silver_foil: { name: 'Серебряное / голографическое фольгирование', tag: 'Silver Foil' },
        embossing_3d: { name: '3D Конгревное тиснение', tag: 'Deep Emboss' },
        spot_uv: { name: 'Выборочный УФ-лак', tag: 'Spot UV Contrast' },
      },
      moods: {
        minimal_status: { name: 'Минимализм и статус', desc: 'Чистый воздух и архитектурная строгость' },
        bold_modern: { name: 'Смелый современный бренд', desc: 'Контрастные формы и флагманский характер' },
        eastern_luxury: { name: 'Восточная роскошь', desc: 'Утончённая геометрия и золото на обсидиане' },
        eco_premium: { name: 'Эко-премиум', desc: 'Природные фактуры и благородное слепое тиснение' },
      },
    },
    about: {
      kicker: 'О КОМПАНИИ PRINTWELL',
      title: 'Два десятилетия безупречной полиграфии в Ташкенте',
      pillars: [
        {
          num: '01',
          title: 'С 2005 года',
          description:
            'Более 20 лет создаём упаковку и полиграфию для ведущих брендов Узбекистана и Центральной Азии — с гарантией сроков и стабильности цвета.',
        },
        {
          num: '02',
          title: '150+ специалистов и европейское оборудование',
          description:
            'Собственный конструкторский отдел, препресс-лаборатория, офсетные машины и эксклюзивные линии горячего тиснения и 3D-конгрева.',
        },
        {
          num: '03',
          title: 'Chevrolet, Huawei, SQB доверяют нам',
          description:
            'От лимитированных VIP-наборов до сотен тысяч серийных коробок — строгий контроль качества каждой единицы тиража.',
        },
      ],
    },
    quote: {
      kicker: 'ОСТАВИТЬ ЗАЯВКУ',
      title: 'Рассчитаем стоимость за 24 часа',
      subtitle:
        'Подготовим точную смету, порекомендуем оптимальный картон и вышлем образцы отделок.',
      attachedPrefix: 'Прикреплённый AI-макет:',
      detachLabel: 'Убрать макет',
      fields: {
        name: 'Имя *',
        namePlaceholder: 'Азиз Каримов',
        company: 'Компания',
        companyPlaceholder: 'Название вашего бренда или компании',
        phone: 'Телефон *',
        phonePlaceholder: '+998 90 123 45 67',
        email: 'Email',
        emailPlaceholder: 'name@company.uz',
        productType: 'Тип продукции',
        quantity: 'Тираж',
        quantityPlaceholder: 'например: 1000 шт',
        message: 'Сообщение',
        messagePlaceholder: 'Опишите размеры, пожелания по картону, тиснению или срокам...',
      },
      productTypes: {
        carton_boxes: 'Картонные коробки',
        paper_bags: 'Бумажные пакеты',
        tags_labels: 'Ярлыки и этикетки',
        notebooks_folders: 'Блокноты, папки и кубарики',
        catalogs_brochures: 'Каталоги и брошюры',
        business_cards: 'Визитки',
        branded_merch: 'Мерч с логотипом',
        premium_finishing: 'Премиум-отделка',
        other: 'Другое',
      },
      submitButton: 'Отправить заявку на расчёт',
      submittingButton: 'Отправляем заявку...',
      responseGuarantee: 'Ответим в рабочее время в течение 24 часов · Прямая связь с технологом',
      validation: {
        nameRequired: 'Укажите ваше имя (минимум 2 символа).',
        phoneRequired: 'Введите корректный номер телефона (минимум 9 цифр).',
        emailInvalid: 'Проверьте формат электронной почты.',
      },
      success: {
        title: 'Заявка успешно принята',
        subtitle:
          'Наш технолог уже изучает ваши параметры и подготовит расчёт в течение 24 часов. Для срочного обсуждения напишите нам напрямую в Telegram.',
        referenceLabel: 'Номер заявки',
        telegramButton: 'Написать в Telegram (@printwell_uz)',
        callButton: 'Позвонить +998 90 903 55 52',
        newRequestButton: 'Отправить новую заявку',
      },
    },
    footer: {
      tagline: 'Полный цикл премиальной упаковки и полиграфии в Ташкенте с 2005 года.',
      addressLabel: 'Производство и офис',
      addressValue: 'Qatartol koʻchasi 1, Ташкент',
      phoneLabel: 'Отдел расчётов',
      hoursLabel: 'График работы',
      hoursValue: 'Пн–Сб: 09:00 – 18:00',
      privacy: 'Политика конфиденциальности 2025',
      rights: '© 2025 PrintWell. Все права защищены.',
      privacyModalTitle: 'Политика конфиденциальности 2025',
      privacyModalBody:
        'PrintWell использует контактные данные и загруженные макеты исключительно для расчёта стоимости заказа, подготовки технологических рекомендаций и связи с клиентом. Мы не передаём данные третьим лицам и соблюдаем коммерческую тайну всех брендов-партнёров.',
      closeModal: 'Закрыть',
    },
  },

  uz: {
    nav: {
      about: 'Biz haqimizda',
      services: 'Xizmatlar',
      studio: 'AI Dizayn-studiya',
      projects: 'Loyihalar',
      contacts: 'Kontaktlar',
      cta: 'Buyurtmani hisoblash',
      menuLabel: 'Menyuni ochish',
    },
    hero: {
      badge: 'Oʻzbekistonning TOP-10 bosmaxonalaridan biri · 20 yil bozorda',
      headlinePrefix: 'Mahsulotingizni sotadigan ',
      headlineAccent: 'premium qadoq',
      subtitle: 'Folgalash · Boʻrtma bosma · Premium karton · Toʻliq sikl',
      ctaAi: 'AI bilan qadoqni sinab koʻring',
      ctaQuote: 'Buyurtmani hisoblash',
      metrics: {
        yearsValue: '25+',
        yearsLabel: 'yil tajriba',
        ordersValue: '20 000+',
        ordersLabel: 'bajarilgan buyurtmalar',
        clientsValue: '250+',
        clientsLabel: 'doimiy mijozlar',
      },
      showcaseCaption: 'PrintWell flagman magnitli qutisi · Soft-Touch + 24K folga',
      floatingBadges: ['3D Kongrev', 'Oltin folgalash', 'Spot UV'],
    },
    trusted: {
      label: 'BIZGA BOZOR YETAKCHILARI ISHONADI',
    },
    services: {
      kicker: 'BIZ NIMA QILAMIZ',
      title: 'Toʻliq poligrafiya sikli — dizayndan yetkazib berishgacha',
      subtitle:
        'Toshkentdagi oʻz ishlab chiqarishimiz, Yevropa uskunalari va har bir millimetr shtamp hamda rang nazorati.',
      exclusiveBadge: 'FAQAT BIZDA',
      actionLabel: 'Hisob-kitob soʻrash',
      items: {
        carton: {
          title: 'Karton qadoqlash',
          description:
            'Gofrokarton, boʻrli karton, mikrogofra. Mahsulotingiz uchun har qanday shakl, tiraj va bezak.',
          spec: '300 dan 500 000 donagacha · 1:1 konstruksiya',
        },
        finishing: {
          title: 'Premium bezak',
          description:
            'Folgalash, kongrev boʻrtma bosma va Spot UV — Toshkentdagi eksklyuziv postpress texnologiyalari.',
          spec: '24K issiq folga · Koʻp darajali 3D-kongrev',
        },
        tags: {
          title: 'Yorliqlar va birkalar',
          description:
            'Brendingiz uchun folga, boʻrtma bosma va maxsus kesimli kiyim yorliqlari hamda birkalar.',
          spec: 'Paxta kartoni · Lyuverslar · Ipak iplar',
        },
        print: {
          title: 'Poligrafiya',
          description:
            'Tashrif qogʻozlari, kataloglar, broshyuralar, flayerlar — istalgan tirajda ofset va raqamli bosma.',
          spec: 'Heidelberg ofset · Aniq Pantone ranglari',
        },
      },
    },
    projects: {
      kicker: 'LOYIHALARIMIZ',
      title: 'Yetakchi brendlar uchun muhandislik aniqligi',
      subtitle: 'Toshkentdagi fabrikamizda ishlab chiqarilgan real tirajlar va konstruksiyalar.',
      filters: {
        all: 'Barchasi',
        packaging: 'Qadoqlash',
        finishing: 'Premium bezak',
        print: 'Poligrafiya',
      },
      printRunLabel: 'Tiraj',
      orderSimilar: 'Shunga oʻxshash buyurtma',
    },
    studio: {
      kicker: 'AI SMART PACKAGING STUDIO',
      title: '30 soniyada mahsulotingiz uchun premium qadoq yarating',
      subtitle:
        'Mahsulot suratini yuklang yoki namunani tanlang — PrintWell sunʼiy intellekti aniq texnik koʻrsatkichlar bilan 3 ta studiya dizaynini yaratadi.',
      step1Title: '1-qadam. Mahsulotingiz',
      step1Hint: 'Mahsulot suratini yuklang (JPG, PNG, WEBP) yoki 1 bosishda namuna bilan sinab koʻring.',
      uploadTitle: 'Mahsulot suratini shu yerga tashlang',
      uploadSubtitle: 'yoki fayl tanlash uchun bosing · JPG, PNG, WEBP 10 MB gacha',
      uploadChange: 'Suratni almashtirish',
      sampleHeading: 'Namuna ustida sinab koʻrish',
      brandNameLabel: 'Brend nomi (ixtiyoriy)',
      brandNamePlaceholder: 'Masalan: Aroma Tashkent',
      quantityLabel: 'Rejalashtirilgan tiraj',
      quantityPlaceholder: 'Masalan: 1 000 dona',
      step2Title: '2-qadam. Quti konstruksiyasi va premium bezak',
      boxTypeLabel: 'Qadoq konstruksiyasi',
      materialLabel: 'Karton materiali va fakturasi',
      finishesLabel: 'PrintWell firma postpressi',
      finishesHint: 'Bir nechta effektni tanlashingiz mumkin',
      moodLabel: 'Dizayn uslubi va kayfiyati',
      generateButton: '3 ta premium qadoq dizaynini yaratish',
      generatingButton: 'Studiya 3 ta maket yaratmoqda...',
      step3Title: '3-qadam. AI studiya dizaynlar galereyasi',
      progressSteps: [
        '1. Mahsulot shakli va rang palitrasini tahlil qilish...',
        '2. Konstruksiya va boʻrtma shtamplarini loyihalash...',
        '3. Maketlarni 3D studiyada render qilish...',
      ],
      detectedLabel: 'Aniqlangan mahsulot',
      geometryLabel: 'Muhandislik tahlili',
      enlargeButton: 'Kattalashtirish',
      downloadButton: 'Maketni yuklab olish',
      orderDesignButton: 'Ushbu dizayn narxini hisoblash',
      specLabels: {
        box: 'Konstruksiya',
        material: 'Material',
        finishes: 'Bezak',
        dimensions: 'Oʻlchamlar',
        boardWeight: 'Zichlik',
        printRun: 'Tavsiya tiraj',
      },
      errorTitle: 'Render jarayoni yakunlanmadi',
      retryButton: 'Qayta urinish',
      missingImageError: 'Iltimos, mahsulot suratini yuklang yoki yuqoridagi 4 namunadan birini tanlang.',
      lightboxClose: 'Yopish',
      presets: {
        perfume: { name: 'Atir flakoni', category: 'Luxury Perfume', defaultBrand: 'Aroma Tashkent' },
        chocolate: { name: 'Hunarmand shokolad', category: 'Artisan Sweets', defaultBrand: 'Samarkand Cacao' },
        coffee: { name: 'Premium qahva / choy', category: 'Specialty Coffee', defaultBrand: 'Registan Roast' },
        watch: { name: 'Qoʻl soati', category: 'Luxury Watch', defaultBrand: 'Silk Road Horology' },
      },
      boxes: {
        magnetic_rigid: {
          name: 'Magnitli qattiq quti',
          tier: 'Premium',
          desc: 'Qalin muqova kartoni va yashirin neodim magnitlar',
        },
        tuck_end: {
          name: 'Klassik yigʻiluvchi quti',
          tier: 'Universal',
          desc: 'Riteyl savdosi uchun aniq qulf geometriyasi',
        },
        slide_drawer: {
          name: 'Suriluvchi penal-quti',
          tier: 'Butik',
          desc: 'Atlas lentali tortma quti va hashamatli ochilish',
        },
        ribbon_bag: {
          name: 'Lentali premium paket',
          tier: 'Sovgʻabop',
          desc: 'Mustahkam tub, mat laminatsiya va lenta tutqichlar',
        },
      },
      materials: {
        soft_touch: { name: 'Soft-Touch mat qoplama', spec: 'Baxmal qora/oq dizayner qogʻozi' },
        coated_350: { name: 'Boʻrli karton 350g', spec: 'Yuqori aniqlikdagi yorqin bosma' },
        micro_corrugated: { name: 'Mikrogofrokarton', spec: 'E-profil yuqori mustahkamlik' },
        eco_kraft: { name: 'Teksturali eko-kraft', spec: 'Tabiiy organik tolali karton' },
      },
      finishes: {
        gold_foil: { name: 'Oltin folgalash', tag: '24K Gold Foil' },
        silver_foil: { name: 'Kumush / golografik folga', tag: 'Silver Foil' },
        embossing_3d: { name: '3D Kongrev boʻrtma bosma', tag: 'Deep Emboss' },
        spot_uv: { name: 'Tanlab UV-lak', tag: 'Spot UV Contrast' },
      },
      moods: {
        minimal_status: { name: 'Minimalizm va maqom', desc: 'Sof boʻshliq va meʼmoriy aniqlik' },
        bold_modern: { name: 'Zamonaviy jasur brend', desc: 'Kontrast shakllar va flagman uslub' },
        eastern_luxury: { name: 'Sharqona hashamat', desc: 'Nafis geometriya va oltin bezaklar' },
        eco_premium: { name: 'Eko-premium', desc: 'Tabiiy faktura va koʻr boʻrtma bosma' },
      },
    },
    about: {
      kicker: 'PRINTWELL HAQIDA',
      title: 'Toshkentda yigirma yillik mukammal poligrafiya tajribasi',
      pillars: [
        {
          num: '01',
          title: '2005-yildan beri',
          description:
            '20 yildan ortiq vaqt davomida Oʻzbekiston va Markaziy Osiyoning yetakchi brendlari uchun kafolatlangan sifatda qadoq ishlab chiqaramiz.',
        },
        {
          num: '02',
          title: '150+ mutaxassis va Yevropa uskunalari',
          description:
            'Oʻz konstruktorlik boʻlimi, prepress laboratoriyasi, ofset mashinalari va eksklyuziv issiq folgalash hamda 3D-kongrev liniyalari.',
        },
        {
          num: '03',
          title: 'Chevrolet, Huawei, SQB bizga ishonadi',
          description:
            'Cheklangan VIP toʻplamlardan tortib yuz minglab seriyali qutilargacha — har bir dona ustida qatʼiy sifat nazorati.',
        },
      ],
    },
    quote: {
      kicker: 'ARIZA QOLDIRISH',
      title: 'Narxni 24 soat ichida hisoblab beramiz',
      subtitle:
        'Aniq smeta tayyorlaymiz, eng mos kartonni tavsiya qilamiz va bezak namunalarini koʻrsatamiz.',
      attachedPrefix: 'Biriktirilgan AI-maket:',
      detachLabel: 'Maketni olib tashlash',
      fields: {
        name: 'Ism *',
        namePlaceholder: 'Aziz Karimov',
        company: 'Kompaniya',
        companyPlaceholder: 'Brend yoki kompaniya nomi',
        phone: 'Telefon *',
        phonePlaceholder: '+998 90 123 45 67',
        email: 'Email',
        emailPlaceholder: 'name@company.uz',
        productType: 'Mahsulot turi',
        quantity: 'Tiraj',
        quantityPlaceholder: 'masalan: 1000 dona',
        message: 'Xabar',
        messagePlaceholder: 'Oʻlchamlar, karton, folgalash yoki muddat boʻyicha istaklaringiz...',
      },
      productTypes: {
        carton_boxes: 'Karton qutilar',
        paper_bags: 'Qogʻoz paketlar',
        tags_labels: 'Yorliqlar va etiketkalar',
        notebooks_folders: 'Bloknotlar, papkalar va kubariklar',
        catalogs_brochures: 'Kataloglar va broshyuralar',
        business_cards: 'Tashrif qogʻozlari',
        branded_merch: 'Logotipli merch',
        premium_finishing: 'Premium bezak',
        other: 'Boshqa',
      },
      submitButton: 'Hisob-kitobga ariza yuborish',
      submittingButton: 'Ariza yuborilmoqda...',
      responseGuarantee: 'Ish vaqtida 24 soat ichida javob beramiz · Texnolog bilan toʻgʻridan-toʻgʻri aloqa',
      validation: {
        nameRequired: 'Ismingizni kiriting (kamida 2 ta belgi).',
        phoneRequired: 'Toʻgʻri telefon raqamini kiriting (kamida 9 ta raqam).',
        emailInvalid: 'Elektron pochta manzili notoʻgʻri.',
      },
      success: {
        title: 'Arizangiz muvaffaqiyatli qabul qilindi',
        subtitle:
          'Texnologimiz maʼlumotlaringizni koʻrib chiqmoqda va 24 soat ichida aniq hisob-kitobni yuboradi. Tezkor aloqa uchun Telegram orqali yozing.',
        referenceLabel: 'Ariza raqami',
        telegramButton: 'Telegramda yozish (@printwell_uz)',
        callButton: 'Qoʻngʻiroq qilish +998 90 903 55 52',
        newRequestButton: 'Yangi ariza yuborish',
      },
    },
    footer: {
      tagline: '2005-yildan beri Toshkentda toʻliq siklli premium qadoq va poligrafiya uyi.',
      addressLabel: 'Ishlab chiqarish va ofis',
      addressValue: 'Qatartol koʻchasi 1, Toshkent',
      phoneLabel: 'Hisob-kitob boʻlimi',
      hoursLabel: 'Ish vaqti',
      hoursValue: 'Du–Sha: 09:00 – 18:00',
      privacy: 'Maxfiylik siyosati 2025',
      rights: '© 2025 PrintWell. Barcha huquqlar himoyalangan.',
      privacyModalTitle: 'Maxfiylik siyosati 2025',
      privacyModalBody:
        'PrintWell aloqa maʼlumotlari va yuklangan maketlardan faqat buyurtma narxini hisoblash, texnologik tavsiyalar berish va mijoz bilan bogʻlanish uchun foydalanadi. Maʼlumotlar uchinchi shaxslarga berilmaydi.',
      closeModal: 'Yopish',
    },
  },

  en: {
    nav: {
      about: 'About',
      services: 'Services',
      studio: 'AI Design Studio',
      projects: 'Projects',
      contacts: 'Contacts',
      cta: 'Request Quote',
      menuLabel: 'Open menu',
    },
    hero: {
      badge: 'TOP-10 Print House in Uzbekistan · 20 Years on the Market',
      headlinePrefix: 'Packaging engineered to sell your ',
      headlineAccent: 'product',
      subtitle: 'Foil Stamping · 3D Embossing · Luxury Board · Full Cycle',
      ctaAi: 'Try AI Packaging Studio',
      ctaQuote: 'Request Quote',
      metrics: {
        yearsValue: '25+',
        yearsLabel: 'years of expertise',
        ordersValue: '20 000+',
        ordersLabel: 'delivered production runs',
        clientsValue: '250+',
        clientsLabel: 'recurring brand partners',
      },
      showcaseCaption: 'PrintWell Flagship Magnetic Rigid Box · Soft-Touch + 24K Foil',
      floatingBadges: ['3D Embossing', '24K Gold Foil', 'Spot UV'],
    },
    trusted: {
      label: 'TRUSTED BY CATEGORY LEADERS',
    },
    services: {
      kicker: 'WHAT WE DO',
      title: 'Full-cycle printing & packaging — from structural design to delivery',
      subtitle:
        'In-house Tashkent production facility, European press lines, and sub-millimeter die-cut & Pantone control.',
      exclusiveBadge: 'EXCLUSIVE IN TASHKENT',
      actionLabel: 'Request estimate',
      items: {
        carton: {
          title: 'Cardboard Packaging',
          description:
            'Corrugated, coated art board, and E-flute micro-corrugated. Any structural dieline, run size, and finish.',
          spec: '300 to 500,000 units · 1:1 structural prototyping',
        },
        finishing: {
          title: 'Premium Post-Press',
          description:
            'Hot foil stamping, sculpted 3D embossing, and raised Spot UV — exclusive luxury finishing lines in Tashkent.',
          spec: '24K Metallic Foil · Multi-Level Sculpted Emboss',
        },
        tags: {
          title: 'Tags & Apparel Labels',
          description:
            'Heavyweight cotton garment hang tags and custom labels with foil stamping, debossing, and precision die-cuts.',
          spec: 'Cotton Stock · Brass Grommets · Silk Cords',
        },
        print: {
          title: 'Commercial Print',
          description:
            'Business cards, brand catalogs, Swiss-bound brochures, and lookbooks — offset and digital runs at any scale.',
          spec: 'Heidelberg Offset · ISO 12647 Color Precision',
        },
      },
    },
    projects: {
      kicker: 'SELECTED PROJECTS',
      title: 'Precision print craftsmanship for flagship brands',
      subtitle:
        'Production packaging runs and executive print suites manufactured at our Tashkent facility.',
      filters: {
        all: 'All Projects',
        packaging: 'Packaging',
        finishing: 'Luxury Finishing',
        print: 'Commercial Print',
      },
      printRunLabel: 'Print Run',
      orderSimilar: 'Quote similar build',
    },
    studio: {
      kicker: 'AI SMART PACKAGING STUDIO',
      title: 'Preview bespoke luxury packaging around your product in 30 seconds',
      subtitle:
        'Upload your product photo or choose a 1-click studio sample — PrintWell AI analyzes geometry and renders 3 production-ready luxury packaging concepts.',
      step1Title: 'Step 1. Your Product',
      step1Hint: 'Drop a product photo (JPG, PNG, WEBP) or test the studio in 1 click with a sample item.',
      uploadTitle: 'Drop your product photo here',
      uploadSubtitle: 'or click to browse · JPG, PNG, WEBP up to 10 MB',
      uploadChange: 'Replace photo',
      sampleHeading: 'Try with a sample product',
      brandNameLabel: 'Brand Name (optional)',
      brandNamePlaceholder: 'e.g., Aroma Tashkent',
      quantityLabel: 'Planned Print Run',
      quantityPlaceholder: 'e.g., 1,000 pcs',
      step2Title: 'Step 2. Structural Box & Luxury Finish Configurator',
      boxTypeLabel: 'Box Construction',
      materialLabel: 'Material & Tactile Texture',
      finishesLabel: 'PrintWell Signature Finishes',
      finishesHint: 'Select one or combine multiple effects',
      moodLabel: 'Design Style Direction',
      generateButton: 'Generate 3 Luxury Packaging Concepts',
      generatingButton: 'Rendering 3 studio editions...',
      step3Title: 'Step 3. AI Studio Concept Gallery',
      progressSteps: [
        '1. Analyzing product geometry & palette...',
        '2. Engineering dieline & embossing dies...',
        '3. Rendering 3 commercial studio mockups...',
      ],
      detectedLabel: 'Detected Product',
      geometryLabel: 'Structural Notes',
      enlargeButton: 'Inspect Fullscreen',
      downloadButton: 'Download PNG',
      orderDesignButton: 'Request Quote for This Design',
      specLabels: {
        box: 'Construction',
        material: 'Material',
        finishes: 'Finishes',
        dimensions: 'Dimensions',
        boardWeight: 'Board Spec',
        printRun: 'Rec. Print Run',
      },
      errorTitle: 'Studio rendering interrupted',
      retryButton: 'Retry Generation',
      missingImageError: 'Please upload a product photo or select one of the 4 sample products above.',
      lightboxClose: 'Close preview',
      presets: {
        perfume: { name: 'Luxury Perfume', category: 'Fragrance Flacon', defaultBrand: 'Aroma Tashkent' },
        chocolate: { name: 'Artisan Sweets', category: 'Craft Chocolate', defaultBrand: 'Samarkand Cacao' },
        coffee: { name: 'Specialty Coffee', category: 'Roastery & Tea', defaultBrand: 'Registan Roast' },
        watch: { name: 'Luxury Watch', category: 'Timepiece', defaultBrand: 'Silk Road Horology' },
      },
      boxes: {
        magnetic_rigid: {
          name: 'Magnetic Rigid Box',
          tier: 'Flagship',
          desc: 'Wrapped 2.0mm rigid board with concealed neodymium magnets',
        },
        tuck_end: {
          name: 'Classic Tuck-End Carton',
          tier: 'Versatile',
          desc: 'Precision folding retail carton for scalable production',
        },
        slide_drawer: {
          name: 'Slide Drawer Box',
          tier: 'Boutique',
          desc: 'Matchbox-style rigid sleeve with woven satin pull ribbon',
        },
        ribbon_bag: {
          name: 'Luxury Ribbon Gift Bag',
          tier: 'Gifting',
          desc: 'Reinforced base, velvet lamination, and grosgrain handles',
        },
      },
      materials: {
        soft_touch: { name: 'Soft-Touch Velvet Matte', spec: 'Obsidian black or ivory designer wrap' },
        coated_350: { name: '350gsm Coated Board', spec: 'Crisp photographic color reproduction' },
        micro_corrugated: { name: 'Micro-Corrugated E-Flute', spec: 'High structural impact resistance' },
        eco_kraft: { name: 'Textured Artisan Kraft', spec: 'Organic visible-fiber paperboard' },
      },
      finishes: {
        gold_foil: { name: '24K Gold Foil Stamping', tag: '24K Gold Foil' },
        silver_foil: { name: 'Silver / Holographic Foil', tag: 'Silver Foil' },
        embossing_3d: { name: '3D Sculpted Embossing', tag: 'Deep Emboss' },
        spot_uv: { name: 'Raised Spot UV Gloss', tag: 'Spot UV Contrast' },
      },
      moods: {
        minimal_status: { name: 'Minimalism & Status', desc: 'Architectural restraint and negative space' },
        bold_modern: { name: 'Bold Modern Brand', desc: 'High-contrast flagship geometric identity' },
        eastern_luxury: { name: 'Eastern Luxury', desc: 'Refined Silk Road geometry in gold & obsidian' },
        eco_premium: { name: 'Eco-Premium', desc: 'Tactile organic stock with blind debossing' },
      },
    },
    about: {
      kicker: 'ABOUT PRINTWELL',
      title: 'Two decades of European-grade print engineering in Tashkent',
      pillars: [
        {
          num: '01',
          title: 'Operating Since 2005',
          description:
            'Over 20 years manufacturing high-impact packaging and print suites for flagship brands across Uzbekistan and Central Asia.',
        },
        {
          num: '02',
          title: '150+ Specialists & European Machinery',
          description:
            'Dedicated structural engineers, prepress colorists, Heidelberg offset lines, and exclusive hot-foil and 3D embossing presses.',
        },
        {
          num: '03',
          title: 'Trusted by Chevrolet, Huawei & SQB',
          description:
            'From bespoke executive VIP kits to high-volume retail packaging runs, backed by strict multi-stage quality inspection.',
        },
      ],
    },
    quote: {
      kicker: 'REQUEST A QUOTE',
      title: 'Accurate production estimate within 24 hours',
      subtitle:
        'Our print engineers will calculate exact pricing, recommend optimal board weights, and prepare physical finish samples.',
      attachedPrefix: 'Attached AI Mockup:',
      detachLabel: 'Remove mockup',
      fields: {
        name: 'Name *',
        namePlaceholder: 'Aziz Karimov',
        company: 'Company',
        companyPlaceholder: 'Your brand or organization',
        phone: 'Phone *',
        phonePlaceholder: '+998 90 123 45 67',
        email: 'Email',
        emailPlaceholder: 'name@company.uz',
        productType: 'Product Type',
        quantity: 'Print Run',
        quantityPlaceholder: 'e.g. 1,000 pcs',
        message: 'Project Notes',
        messagePlaceholder: 'Share dimensions, board preferences, foil stamping details, or target deadline...',
      },
      productTypes: {
        carton_boxes: 'Cardboard Boxes',
        paper_bags: 'Paper Gift Bags',
        tags_labels: 'Hang Tags & Labels',
        notebooks_folders: 'Notebooks, Folders & Memo Cubes',
        catalogs_brochures: 'Catalogs & Brochures',
        business_cards: 'Business Cards',
        branded_merch: 'Branded Merchandise',
        premium_finishing: 'Premium Post-Press Finishing',
        other: 'Other',
      },
      submitButton: 'Submit Quote Request',
      submittingButton: 'Submitting request...',
      responseGuarantee: 'Guaranteed response within 24 business hours · Direct engineer consultation',
      validation: {
        nameRequired: 'Please enter your name (at least 2 characters).',
        phoneRequired: 'Please enter a valid phone number (at least 9 digits).',
        emailInvalid: 'Please enter a valid email address.',
      },
      success: {
        title: 'Quote Request Received',
        subtitle:
          'A PrintWell production engineer is reviewing your specifications and will deliver your quote within 24 hours. For urgent runs, chat directly on Telegram.',
        referenceLabel: 'Reference ID',
        telegramButton: 'Message on Telegram (@printwell_uz)',
        callButton: 'Call +998 90 903 55 52',
        newRequestButton: 'Submit Another Request',
      },
    },
    footer: {
      tagline: 'Full-cycle luxury printing and packaging house in Tashkent since 2005.',
      addressLabel: 'Production & Office',
      addressValue: 'Qatartol koʻchasi 1, Tashkent',
      phoneLabel: 'Sales & Estimates',
      hoursLabel: 'Working Hours',
      hoursValue: 'Mon–Sat: 09:00 – 18:00',
      privacy: 'Privacy Policy 2025',
      rights: '© 2025 PrintWell. All rights reserved.',
      privacyModalTitle: 'Privacy Policy 2025',
      privacyModalBody:
        'PrintWell processes contact information and uploaded product references solely to prepare custom packaging quotes, structural recommendations, and client communication. We uphold strict confidentiality for every brand partner.',
      closeModal: 'Close',
    },
  },
};
