const CONFIG = {
  // 1. Formspree saytida forma yarating, keyin /f/ dan keyingi ID ni kiriting.
  FORMSPREE_ENDPOINT: "https://formspree.io/f/mzegegyb",

  // 2. Telegram BotFather'dan bot token va botga xabar keladigan chat ID ni kiriting.
  TELEGRAM_BOT_TOKEN: "9105232418:AAF2JRi6y-YNrBN5n4cpUMYyWl6d6rtpmhs",
  TELEGRAM_CHAT_ID: "80481708",

  // 3. O‘z havolalaringizni shu yerga yozing.
  BLOG_URL: "https://rakhmanov-afk.github.io/MyBlog/",
  PORTFOLIO_URL: "https://rakhmanov-afk.github.io/MyBlog/",
  PRODUCT_IMAGES_URL: "https://rakhmanov-afk.github.io/Mahsulotlar-rasmi-by-honey/",

  VARIANT_NAMES: {
    "Kichkina paket — 15 dona": ["Malina", "Kivi", "Apelsin", "Ananas", "Vintage"],
    "O‘rtacha paket — 36 dona": ["1-tur", "2-tur", "3-tur", "4-tur", "5-tur"],
    "Katta paket — 120 dona": ["1-tur", "2-tur", "3-tur", "4-tur", "5-tur"],
  },
};

const translations = {
  uz: {
    pageTitle: "Honey — Har kun uchun sifatli salfetka",
    metaDescription: "Honey — sifatli va qulay salfetkalar. 15, 36 va 120 dona paketlar.",
    brandAria: "Honey Kids Baby bosh sahifasi",
    menuAria: "Menyuni ochish",
    mainMenuAria: "Asosiy menyu",
    languageAria: "Til",
    themeToggleDark: "Qorong‘i rejim",
    themeToggleLight: "Yorug‘ rejim",
    products: "Mahsulotlar",
    whyHoney: "Nega Honey?",
    aboutUs: "Biz haqimizda",
    order: "Buyurtma berish",
    heroEyebrow: "Toza, yumshoq, har doim yoningizda",
    heroTitle: "Har bir kuningizni <em>toza</em> boshlang.",
    heroText: "Honey salfetkalari — uyda, ishda va yo‘lda qulaylik uchun yaratilgan. Sifatli material, nafis dizayn va mos paket hajmlari.",
    orderNow: "Hozir buyurtma berish",
    productImages: "Mahsulotlar rasmi",
    customers: "1 200+ mijoz",
    customersSubtitle: "Honey ni tanlagan",
    soft: "Yumshoq",
    quality: "Sifatli",
    premiumTissue: "Premium salfetka",
    pieces120: "120 dona",
    beautifulConvenient: "Chiroyli va qulay",
    forEveryPack: "Har bir paket uchun",
    packTypes: "Turdagi paket",
    cleanMaterial: "Toza material",
    convenient: "Qulay",
    orderText: "Buyurtma",
    choosePack: "O‘zingizga mos paketni tanlang",
    choosePackText: "Har bir paket kundalik foydalanish uchun qulay hajmda ishlab chiqarilgan.",
    small: "Kichkina",
    medium: "O‘rtacha",
    large: "Katta",
    smallImagesAria: "Kichkina salfetka rasmlari",
    mediumImagesAria: "O‘rtacha salfetka rasmlari",
    largeImagesAria: "Katta salfetka rasmlari",
    new: "Yangi",
    smallPack: "Kichkina paket",
    mediumPack: "O‘rtacha paket",
    largePack: "Katta paket",
    smallPackText: "Sumka yoki kichik xaltacha uchun eng qulay variant.",
    mediumPackText: "Uy va ish uchun kundalik foydalanishga ideal.",
    largePackText: "Oilaviy foydalanish va uzoq muddat uchun.",
    pieces: "dona",
    smallOrderAria: "Kichkina paket buyurtma berish",
    mediumOrderAria: "O‘rtacha paket buyurtma berish",
    largeOrderAria: "Katta paket buyurtma berish",
    qualityTitle: "Har bir qog‘ozda sifat va e’tibor.",
    qualityText: "Honey faqat salfetka emas — kundalik hayotingizdagi kichik, ammo muhim qulaylik. Har bir paket yumshoq material, toza qadoqlash va kundalik foydalanishga qulay hajm bilan tayyorlanadi.",
    viewPortfolio: "Portfolio’ni ko‘rish",
    feature1Title: "Yumshoq va nozik",
    feature1Text: "Teriga zarar bermaydigan, yumshoq qatlamli material. Har bir salfetka qulay va nozik foydalanish uchun tayyorlanadi.",
    feature2Title: "Toza va xavfsiz",
    feature2Text: "Gigiyenik qadoqlash, muntazam sifat nazorati va toza saqlash imkoniyati. Oila va bolalar uchun ishonchli tanlov.",
    feature3Title: "Har joyga mos",
    feature3Text: "Uyda, maktabda, ishda yoki sayohatda foydalanish uchun qulay. Sumkaga sig‘adigan ixcham va amaliy paketlar.",
    feature4Title: "Uch xil hajm",
    feature4Text: "15 dona kichkina, 36 dona o‘rtacha va 120 dona katta paket. Har bir ehtiyoj uchun mos variant mavjud.",
    aboutHoney: "Honey haqida",
    aboutTitle: "Kichik qulaylik, katta farq.",
    aboutText: "Honey — kundalik hayot uchun sodda, ishonchli va nafis salfetkalar. Biz har bir mijoz uchun to‘g‘ri hajm va qulay narxni taklif qilamiz.",
    forOrder: "Buyurtma uchun",
    tryHoney: "Honey’ni bugun sinab ko‘ring.",
    tryHoneyText: "Kerakli paketni tanlang, formani to‘ldiring — tez orada bog‘lanamiz.",
    orderArrow: "Buyurtma berish →",
    footerText: "Har kuni uchun toza va qulay salfetkalar.",
    pages: "Sahifalar",
    contact: "Bog‘lanish",
    copyright: "© 2026 Honey. Barcha huquqlar himoyalangan.",
    qualityPacks: "Sifatli va qulay paketlar",
    closeAria: "Yopish",
    quickOrder: "Tez buyurtma",
    orderHoney: "Honey buyurtma qiling",
    orderIntro: "Ma’lumotlaringizni kiriting. Biz tez orada siz bilan bog‘lanamiz.",
    name: "Ismingiz",
    namePlaceholder: "Masalan: Dilshod",
    phone: "Telefon raqam",
    packSize: "Paket hajmi",
    select: "Tanlang",
    smallPackOption: "Kichkina paket — 15 dona",
    mediumPackOption: "O‘rtacha paket — 36 dona",
    largePackOption: "Katta paket — 120 dona",
    whichType: "Qaysi turini buyurtma qilmoqchisiz?",
    comment: "Izoh",
    optional: "(ixtiyoriy)",
    commentPlaceholder: "Qo‘shimcha ma’lumot",
    submitOrder: "Buyurtmani yuborish",
    formNote: "Buyurtma Email yoki Telegram orqali yuboriladi.",
    closeGalleryAria: "Galereyani yopish",
    honeyPacks: "Honey paketlari",
    loadingImage: "Rasm yuklanmoqda...",
    previousImageAria: "Oldingi rasm",
    nextImageAria: "Keyingi rasm",
    allImagesAria: "Barcha rasmlar",
    selectImageAria: "Rasm tanlash",
    imageNumber: "{number}-rasm",
    imageNotPlaced: "Bu rasm hali joylashtirilmagan",
    submitting: "Yuborilmoqda...",
    orderAccepted: "Buyurtma qabul qilindi! Tez orada bog‘lanamiz.",
    orderTelegram: "Buyurtma Telegram orqali yuborildi!",
    sendFailed: "Hozir yuborib bo‘lmadi. Email yoki Telegram konfiguratsiyasini tekshiring.",
    telegramConfigMissing: "Telegram konfiguratsiyasi kiritilmagan",
    formspreeConfigMissing: "Formspree konfiguratsiyasi kiritilmagan",
    telegramFailed: "Telegramga yuborib bo‘lmadi",
    emailFailed: "Emailga yuborib bo‘lmadi",
    linkConfig: "Havolani script.js faylidagi CONFIG bo‘limiga kiriting",
    telegramNewOrder: "🛍 YANGI BUYURTMA",
    telegramName: "👤 Ism",
    telegramPhone: "📞 Telefon",
    telegramPack: "📦 Paket",
    telegramType: "🎨 Turi",
    telegramComment: "💬 Izoh",
    telegramNoComment: "Yo‘q",
    telegramTime: "🕒 Vaqt",
    subject: "Honey buyurtmasi",
    variantType: "{number}-tur",
    raspberry: "Malina",
    kiwi: "Kivi",
    orange: "Apelsin",
    pineapple: "Ananas",
    vintage: "Vintage",
  },
  ru: {
    pageTitle: "Honey — качественные салфетки на каждый день",
    metaDescription: "Honey — качественные и удобные салфетки. Пачки по 15, 36 и 120 штук.",
    brandAria: "Главная страница Honey Kids Baby",
    menuAria: "Открыть меню",
    mainMenuAria: "Главное меню",
    languageAria: "Язык",
    themeToggleDark: "Тёмная тема",
    themeToggleLight: "Светлая тема",
    products: "Продукты",
    whyHoney: "Почему Honey?",
    aboutUs: "О нас",
    order: "Заказать",
    heroEyebrow: "Чисто, мягко, всегда рядом",
    heroTitle: "Начните каждый день <em>чисто</em>.",
    heroText: "Салфетки Honey созданы для удобства дома, на работе и в дороге. Качественный материал, стильный дизайн и разные размеры упаковки.",
    orderNow: "Заказать сейчас",
    productImages: "Фото продуктов",
    customers: "1 200+ клиентов",
    customersSubtitle: "выбрали Honey",
    soft: "Мягкие",
    quality: "Качественные",
    premiumTissue: "Премиум салфетки",
    pieces120: "120 штук",
    beautifulConvenient: "Стильные и удобные",
    forEveryPack: "Для каждой упаковки",
    packTypes: "Вида упаковки",
    cleanMaterial: "Чистый материал",
    convenient: "Удобный",
    orderText: "Заказ",
    choosePack: "Выберите подходящую упаковку",
    choosePackText: "Каждая упаковка создана для удобного ежедневного использования.",
    small: "Маленькая",
    medium: "Средняя",
    large: "Большая",
    smallImagesAria: "Фото маленьких салфеток",
    mediumImagesAria: "Фото средних салфеток",
    largeImagesAria: "Фото больших салфеток",
    new: "Новая",
    smallPack: "Маленькая упаковка",
    mediumPack: "Средняя упаковка",
    largePack: "Большая упаковка",
    smallPackText: "Самый удобный вариант для сумки или маленькой косметички.",
    mediumPackText: "Идеально для ежедневного использования дома и на работе.",
    largePackText: "Для семейного использования и длительного срока.",
    pieces: "шт.",
    smallOrderAria: "Заказать маленькую упаковку",
    mediumOrderAria: "Заказать среднюю упаковку",
    largeOrderAria: "Заказать большую упаковку",
    qualityTitle: "Качество и забота в каждой салфетке.",
    qualityText: "Honey — это не просто салфетки, а небольшое, но важное удобство в вашей повседневной жизни. Каждая упаковка создана из мягкого материала, с чистой упаковкой и удобным размером.",
    viewPortfolio: "Посмотреть портфолио",
    feature1Title: "Мягкие и нежные",
    feature1Text: "Мягкий многослойный материал, не раздражающий кожу. Каждая салфетка удобна и нежна в использовании.",
    feature2Title: "Чистые и безопасные",
    feature2Text: "Гигиеничная упаковка, постоянный контроль качества и удобное хранение. Надёжный выбор для семьи и детей.",
    feature3Title: "Подходят везде",
    feature3Text: "Удобны дома, в школе, на работе или в поездке. Компактные и практичные упаковки помещаются в сумку.",
    feature4Title: "Три размера",
    feature4Text: "15 штук — маленькая, 36 — средняя и 120 — большая упаковка. Для каждой необходимости есть подходящий вариант.",
    aboutHoney: "О Honey",
    aboutTitle: "Маленькое удобство — большая разница.",
    aboutText: "Honey — простые, надёжные и стильные салфетки для повседневной жизни. Мы предлагаем правильный размер и удобную цену для каждого клиента.",
    forOrder: "Для заказа",
    tryHoney: "Попробуйте Honey сегодня.",
    tryHoneyText: "Выберите упаковку, заполните форму — мы скоро с вами свяжемся.",
    orderArrow: "Заказать →",
    footerText: "Чистые и удобные салфетки на каждый день.",
    pages: "Страницы",
    contact: "Контакты",
    copyright: "© 2026 Honey. Все права защищены.",
    qualityPacks: "Качественные и удобные упаковки",
    closeAria: "Закрыть",
    quickOrder: "Быстрый заказ",
    orderHoney: "Заказать Honey",
    orderIntro: "Введите свои данные. Мы скоро свяжемся с вами.",
    name: "Ваше имя",
    namePlaceholder: "Например: Дилшод",
    phone: "Номер телефона",
    packSize: "Размер упаковки",
    select: "Выберите",
    smallPackOption: "Маленькая упаковка — 15 штук",
    mediumPackOption: "Средняя упаковка — 36 штук",
    largePackOption: "Большая упаковка — 120 штук",
    whichType: "Какой вариант хотите заказать?",
    comment: "Комментарий",
    optional: "(необязательно)",
    commentPlaceholder: "Дополнительная информация",
    submitOrder: "Отправить заказ",
    formNote: "Заказ отправляется через Email или Telegram.",
    closeGalleryAria: "Закрыть галерею",
    honeyPacks: "Упаковки Honey",
    loadingImage: "Загрузка изображения...",
    previousImageAria: "Предыдущее изображение",
    nextImageAria: "Следующее изображение",
    allImagesAria: "Все изображения",
    selectImageAria: "Выбрать изображение",
    imageNumber: "Изображение {number}",
    imageNotPlaced: "Это изображение ещё не добавлено",
    submitting: "Отправка...",
    orderAccepted: "Заказ принят! Мы скоро свяжемся с вами.",
    orderTelegram: "Заказ отправлен через Telegram!",
    sendFailed: "Не удалось отправить. Проверьте настройки Email или Telegram.",
    telegramConfigMissing: "Настройки Telegram не указаны",
    formspreeConfigMissing: "Настройки Formspree не указаны",
    telegramFailed: "Не удалось отправить в Telegram",
    emailFailed: "Не удалось отправить на Email",
    linkConfig: "Укажите ссылку в разделе CONFIG файла script.js",
    telegramNewOrder: "🛍 НОВЫЙ ЗАКАЗ",
    telegramName: "👤 Имя",
    telegramPhone: "📞 Телефон",
    telegramPack: "📦 Упаковка",
    telegramType: "🎨 Вариант",
    telegramComment: "💬 Комментарий",
    telegramNoComment: "Нет",
    telegramTime: "🕒 Время",
    subject: "Заказ Honey",
    variantType: "{number}-тип",
    raspberry: "Малина",
    kiwi: "Киви",
    orange: "Апельсин",
    pineapple: "Ананас",
    vintage: "Винтаж",
  },
  en: {
    pageTitle: "Honey — Quality tissues for every day",
    metaDescription: "Honey — quality and convenient tissues. Packs of 15, 36 and 120.",
    brandAria: "Honey Kids Baby homepage",
    menuAria: "Open menu",
    mainMenuAria: "Main menu",
    languageAria: "Language",
    themeToggleDark: "Dark theme",
    themeToggleLight: "Light theme",
    products: "Products",
    whyHoney: "Why Honey?",
    aboutUs: "About us",
    order: "Order now",
    heroEyebrow: "Clean, soft, always by your side",
    heroTitle: "Start every day <em>clean</em>.",
    heroText: "Honey tissues are made for convenience at home, work and on the go. Quality material, elegant design and practical pack sizes.",
    orderNow: "Order now",
    productImages: "Product photos",
    customers: "1,200+ customers",
    customersSubtitle: "choose Honey",
    soft: "Soft",
    quality: "Quality",
    premiumTissue: "Premium tissue",
    pieces120: "120 pieces",
    beautifulConvenient: "Beautiful and convenient",
    forEveryPack: "For every pack",
    packTypes: "Pack types",
    cleanMaterial: "Clean material",
    convenient: "Convenient",
    orderText: "Ordering",
    choosePack: "Choose the right pack",
    choosePackText: "Every pack is made in a convenient size for everyday use.",
    small: "Small",
    medium: "Medium",
    large: "Large",
    smallImagesAria: "Small pack photos",
    mediumImagesAria: "Medium pack photos",
    largeImagesAria: "Large pack photos",
    new: "New",
    smallPack: "Small pack",
    mediumPack: "Medium pack",
    largePack: "Large pack",
    smallPackText: "The most convenient option for a bag or small pouch.",
    mediumPackText: "Ideal for everyday use at home and at work.",
    largePackText: "For family use and longer periods.",
    pieces: "pcs",
    smallOrderAria: "Order the small pack",
    mediumOrderAria: "Order the medium pack",
    largeOrderAria: "Order the large pack",
    qualityTitle: "Quality and care in every tissue.",
    qualityText: "Honey is more than tissues — it is a small but important convenience in your daily life. Every pack uses soft material, clean packaging and a practical size.",
    viewPortfolio: "View portfolio",
    feature1Title: "Soft and gentle",
    feature1Text: "A soft layered material that does not irritate the skin. Every tissue is made for comfortable and gentle use.",
    feature2Title: "Clean and safe",
    feature2Text: "Hygienic packaging, regular quality checks and clean storage. A reliable choice for families and children.",
    feature3Title: "Fits anywhere",
    feature3Text: "Convenient at home, school, work or while travelling. Compact and practical packs fit in a bag.",
    feature4Title: "Three sizes",
    feature4Text: "15-piece small, 36-piece medium and 120-piece large packs. A suitable option is available for every need.",
    aboutHoney: "About Honey",
    aboutTitle: "Small convenience, big difference.",
    aboutText: "Honey offers simple, reliable and elegant tissues for everyday life. We provide the right size and a convenient price for every customer.",
    forOrder: "For ordering",
    tryHoney: "Try Honey today.",
    tryHoneyText: "Choose a pack and fill in the form — we will contact you soon.",
    orderArrow: "Order now →",
    footerText: "Clean and convenient tissues for every day.",
    pages: "Pages",
    contact: "Contact",
    copyright: "© 2026 Honey. All rights reserved.",
    qualityPacks: "Quality and convenient packs",
    closeAria: "Close",
    quickOrder: "Quick order",
    orderHoney: "Order Honey",
    orderIntro: "Enter your details. We will contact you soon.",
    name: "Your name",
    namePlaceholder: "For example: Dilshod",
    phone: "Phone number",
    packSize: "Pack size",
    select: "Select",
    smallPackOption: "Small pack — 15 pieces",
    mediumPackOption: "Medium pack — 36 pieces",
    largePackOption: "Large pack — 120 pieces",
    whichType: "Which type would you like to order?",
    comment: "Comment",
    optional: "(optional)",
    commentPlaceholder: "Additional information",
    submitOrder: "Submit order",
    formNote: "The order is sent by Email or Telegram.",
    closeGalleryAria: "Close gallery",
    honeyPacks: "Honey packs",
    loadingImage: "Loading image...",
    previousImageAria: "Previous image",
    nextImageAria: "Next image",
    allImagesAria: "All images",
    selectImageAria: "Select an image",
    imageNumber: "Image {number}",
    imageNotPlaced: "This image has not been added yet",
    submitting: "Submitting...",
    orderAccepted: "Order received! We will contact you soon.",
    orderTelegram: "Order sent through Telegram!",
    sendFailed: "Could not send. Check your Email or Telegram configuration.",
    telegramConfigMissing: "Telegram configuration is missing",
    formspreeConfigMissing: "Formspree configuration is missing",
    telegramFailed: "Could not send to Telegram",
    emailFailed: "Could not send by Email",
    linkConfig: "Add the link in the CONFIG section of script.js",
    telegramNewOrder: "🛍 NEW ORDER",
    telegramName: "👤 Name",
    telegramPhone: "📞 Phone",
    telegramPack: "📦 Pack",
    telegramType: "🎨 Type",
    telegramComment: "💬 Comment",
    telegramNoComment: "None",
    telegramTime: "🕒 Time",
    subject: "Honey order",
    variantType: "Type {number}",
    raspberry: "Raspberry",
    kiwi: "Kiwi",
    orange: "Orange",
    pineapple: "Pineapple",
    vintage: "Vintage",
  },
};

const modal = document.querySelector("#order-modal");
const orderForm = document.querySelector("#order-form");
const productSelect = document.querySelector("#product-select");
const variantSelect = document.querySelector("#variant-select");
const submitButton = document.querySelector("#submit-order");
const toast = document.querySelector("#toast");
const themeToggle = document.querySelector("#theme-toggle");
const languagePicker = document.querySelector("#language-picker");
const languageToggle = document.querySelector("#language-toggle");
const languageMenu = document.querySelector("#language-menu");
const languageCurrent = document.querySelector("#language-current");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const galleryModal = document.querySelector("#gallery-modal");
const galleryTitle = document.querySelector("#gallery-title");
const galleryMainImage = document.querySelector("#gallery-main-image");
const galleryPlaceholder = document.querySelector("#gallery-placeholder");
const galleryCounter = document.querySelector("#gallery-counter");
const galleryThumbnails = document.querySelector("#gallery-thumbnails");
const galleryPrevious = galleryModal.querySelector(".gallery-prev");
const galleryNext = galleryModal.querySelector(".gallery-next");
let galleryImages = [];
let galleryIndex = 0;

function t(key) {
  const language = document.documentElement.dataset.language || "uz";
  return translations[language]?.[key] || translations.uz[key] || key;
}

function formatTranslation(key, values) {
  let text = t(key);
  Object.entries(values).forEach(([name, value]) => {
    text = text.replace(`{${name}}`, String(value));
  });
  return text;
}

function applyLanguage(language, animate = false) {
  const updateLanguage = () => {
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    languageCurrent.textContent = language.toUpperCase();
    languageToggle.setAttribute("aria-label", t("languageAria"));
    languageMenu.querySelectorAll("[data-language-option]").forEach((option) => {
      option.setAttribute(
        "aria-selected",
        String(option.dataset.languageOption === language),
      );
    });
    localStorage.setItem("honey-language", language);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = element.dataset.i18nNumber
        ? formatTranslation(element.dataset.i18n, {
            number: element.dataset.i18nNumber,
          })
        : t(element.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = t(element.dataset.i18nHtml);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });

    document.querySelectorAll("[data-i18n-meta]").forEach((element) => {
      element.content = t(element.dataset.i18nMeta);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const key = element.dataset.i18nAria;
      element.setAttribute(
        "aria-label",
        element.dataset.i18nNumber
          ? formatTranslation(key, { number: element.dataset.i18nNumber })
          : t(key),
      );
    });

    const theme = document.documentElement.dataset.theme;
    if (theme) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? t("themeToggleLight") : t("themeToggleDark"),
      );
    }

    const selectedVariant = variantSelect.value;
    updateVariantOptions(productSelect.value);
    if (
      [...variantSelect.options].some(
        (option) => option.value === selectedVariant,
      )
    ) {
      variantSelect.value = selectedVariant;
    }
  };

  if (animate && document.startViewTransition) {
    document.startViewTransition(updateLanguage);
  } else {
    updateLanguage();
  }
}

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 3800);
}

function openOrderModal(product = "") {
  if (product) {
    productSelect.value = product;
    updateVariantOptions(product);
  }
  modal.showModal();
}

function updateVariantOptions(product) {
  const variants = CONFIG.VARIANT_NAMES[product] || [];
  variantSelect.innerHTML = "";
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = t("select");
  variantSelect.append(placeholder);

  variants.forEach((variant) => {
    const option = document.createElement("option");
    option.value = variant;
    const variantMatch = variant.match(/^(\d)-tur$/);
    option.textContent = variantMatch
      ? formatTranslation("variantType", { number: variantMatch[1] })
      : t({
          Malina: "raspberry",
          Kivi: "kiwi",
          Apelsin: "orange",
          Ananas: "pineapple",
          Vintage: "vintage",
        }[variant] || variant);
    variantSelect.append(option);
  });

  variantSelect.disabled = variants.length === 0;
}

function setLink(id, url) {
  const link = document.querySelector(id);
  if (!link) return;
  link.href = url;
  if (url === "#") {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(t("linkConfig"));
    });
  }
}

setLink("#blog-link", CONFIG.BLOG_URL);
setLink("#footer-blog-link", CONFIG.BLOG_URL);
setLink("#portfolio-link", CONFIG.PORTFOLIO_URL);
setLink("#footer-portfolio-link", CONFIG.PORTFOLIO_URL);
setLink("#product-images-link", CONFIG.PRODUCT_IMAGES_URL);

productSelect.addEventListener("change", () => {
  updateVariantOptions(productSelect.value);
});

document.querySelectorAll(".open-order").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest("[data-product]");
    openOrderModal(card?.dataset.product ?? "");
  });

  updateVariantOptions("");
});

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const dotsContainer = carousel.querySelector(".carousel-dots");
    const previousButton = carousel.querySelector(".carousel-prev");
    const nextButton = carousel.querySelector(".carousel-next");
    let activeIndex = 0;
    let timer;
    let touchStartX = 0;

    const dots = slides.map((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.dataset.i18nAria = "imageNumber";
      dot.dataset.i18nNumber = String(index + 1);
      dot.setAttribute("aria-label", formatTranslation("imageNumber", { number: index + 1 }));
      dot.addEventListener("click", () => showSlide(index));
      dotsContainer.append(dot);
      return dot;
    });

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === activeIndex);
        dot.setAttribute("aria-current", dotIndex === activeIndex ? "true" : "false");
      });
    }

    function startTimer() {
      window.clearInterval(timer);
      timer = window.setInterval(() => showSlide(activeIndex + 1), 3200);
    }

    function stopTimer() {
      window.clearInterval(timer);
    }

    previousButton.addEventListener("click", (event) => {
      event.stopPropagation();
      showSlide(activeIndex - 1);
      startTimer();
    });

    nextButton.addEventListener("click", (event) => {
      event.stopPropagation();
      showSlide(activeIndex + 1);
      startTimer();
    });

    carousel.addEventListener("click", (event) => {
      if (event.target.closest(".carousel-button") || event.target.closest(".carousel-dot")) return;
      openGallery(carousel, activeIndex);
    });

    carousel.addEventListener("mouseenter", stopTimer);
    carousel.addEventListener("mouseleave", startTimer);
    carousel.addEventListener("focusin", stopTimer);
    carousel.addEventListener("focusout", startTimer);
    carousel.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener("touchend", (event) => {
      const distance = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(distance) > 45) showSlide(activeIndex + (distance < 0 ? 1 : -1));
      startTimer();
    }, { passive: true });

    carousel.querySelectorAll("img").forEach((image) => {
      image.addEventListener("error", () => {
        image.hidden = true;
      });
    });

    showSlide(0);
    startTimer();
});

function showGalleryImage(index) {
  galleryIndex = (index + galleryImages.length) % galleryImages.length;
  const image = galleryImages[galleryIndex];
  galleryMainImage.hidden = true;
  galleryPlaceholder.hidden = false;
  galleryMainImage.src = image.src;
  galleryMainImage.alt = image.alt;
  galleryCounter.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;

  [...galleryThumbnails.children].forEach((thumb, thumbIndex) => {
    thumb.classList.toggle("is-active", thumbIndex === galleryIndex);
    thumb.setAttribute("aria-current", thumbIndex === galleryIndex ? "true" : "false");
  });
}

function openGallery(carousel, index) {
  galleryImages = [...carousel.querySelectorAll(".carousel-slide img")];
  galleryTitle.textContent = carousel.getAttribute("aria-label") || "Honey paketlari";
  galleryThumbnails.innerHTML = "";

  galleryImages.forEach((image, imageIndex) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "gallery-thumb";
    thumb.dataset.i18nAria = "imageNumber";
    thumb.dataset.i18nNumber = String(imageIndex + 1);
    thumb.setAttribute("aria-label", formatTranslation("imageNumber", { number: imageIndex + 1 }));
    thumb.innerHTML = `<span>${formatTranslation("imageNumber", { number: imageIndex + 1 })}</span><img src="${image.src}" alt="${image.alt}" />`;
    thumb.querySelector("img").addEventListener("error", (event) => {
      event.currentTarget.hidden = true;
    });
    thumb.addEventListener("click", () => showGalleryImage(imageIndex));
    galleryThumbnails.append(thumb);
  });

  showGalleryImage(index);
  galleryModal.showModal();
}

galleryMainImage.addEventListener("load", () => {
  galleryMainImage.hidden = false;
  galleryPlaceholder.hidden = true;
});

galleryMainImage.addEventListener("error", () => {
  galleryMainImage.hidden = true;
  galleryPlaceholder.hidden = false;
  galleryPlaceholder.textContent = t("imageNotPlaced");
});

galleryPrevious.addEventListener("click", () => showGalleryImage(galleryIndex - 1));
galleryNext.addEventListener("click", () => showGalleryImage(galleryIndex + 1));
galleryModal.querySelector(".gallery-close").addEventListener("click", () => galleryModal.close());
galleryModal.addEventListener("click", (event) => {
  if (event.target === galleryModal) galleryModal.close();
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

function buildTelegramMessage(data) {
  return [
    t("telegramNewOrder"),
    "",
    `${t("telegramName")}: ${data.name}`,
    `${t("telegramPhone")}: ${data.phone}`,
    `${t("telegramPack")}: ${data.product}`,
    `${t("telegramType")}: ${data.variant}`,
    `${t("telegramComment")}: ${data.message || t("telegramNoComment")}`,
    "",
    `${t("telegramTime")}: ${new Date().toLocaleString(document.documentElement.lang)}`,
  ].join("\n");
}

async function sendToTelegram(data) {
  const token = CONFIG.TELEGRAM_BOT_TOKEN;
  const chatId = CONFIG.TELEGRAM_CHAT_ID;
  if (token.startsWith("REPLACE_") || chatId.startsWith("REPLACE_")) {
    throw new Error(t("telegramConfigMissing"));
  }

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: buildTelegramMessage(data),
        parse_mode: "HTML",
      }),
    },
  );

  if (!response.ok) throw new Error(t("telegramFailed"));
}

async function sendToFormspree(data) {
  const endpoint = CONFIG.FORMSPREE_ENDPOINT;
  if (endpoint.includes("REPLACE_WITH")) {
    throw new Error(t("formspreeConfigMissing"));
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...data,
      subject: `${t("subject")} — ${data.product}`,
      message: buildTelegramMessage(data),
    }),
  });

  if (!response.ok) throw new Error(t("emailFailed"));
}

orderForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(orderForm).entries());
  submitButton.disabled = true;
  submitButton.textContent = t("submitting");

  try {
    await sendToFormspree(data);
    modal.close();
    orderForm.reset();
    showToast(t("orderAccepted"));
  } catch (emailError) {
    try {
      await sendToTelegram(data);
      modal.close();
      orderForm.reset();
      showToast(t("orderTelegram"));
    } catch (telegramError) {
      showToast(
        t("sendFailed"),
        true,
      );
    }
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = t("submitOrder");
  }
});

function applyTheme(theme, animate = false) {
  const updateTheme = () => {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? t("themeToggleLight") : t("themeToggleDark"),
    );
    localStorage.setItem("honey-theme", theme);
  };

  if (animate && document.startViewTransition) {
    document.startViewTransition(updateTheme);
  } else {
    updateTheme();
  }
}

const savedTheme = localStorage.getItem("honey-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme || preferredTheme);

const savedLanguage = localStorage.getItem("honey-language");
const preferredLanguage = navigator.language.toLowerCase().startsWith("ru")
  ? "ru"
  : navigator.language.toLowerCase().startsWith("en")
    ? "en"
    : "uz";
applyLanguage(savedLanguage || preferredLanguage);

themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
});

languageToggle.addEventListener("click", () => {
  const open = languagePicker.classList.toggle("is-open");
  languageToggle.setAttribute("aria-expanded", String(open));
});

languageMenu.addEventListener("click", (event) => {
  const option = event.target.closest("[data-language-option]");
  if (!option) return;
  applyLanguage(option.dataset.languageOption, true);
  languagePicker.classList.remove("is-open");
  languageToggle.setAttribute("aria-expanded", "false");
});

document.addEventListener("click", (event) => {
  if (!languagePicker.contains(event.target)) {
    languagePicker.classList.remove("is-open");
    languageToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    languagePicker.classList.remove("is-open");
    languageToggle.setAttribute("aria-expanded", "false");
    languageToggle.focus();
  }
});

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});
