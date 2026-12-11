// Zichlik qiymatlari tonna/m³ da; barcha hisoblar taxminiy.
const DENSITY_TONS_PER_M3 = {
  klinets: 1.5,
  shebyon: 1.5,
  qum: 1.6,
};

// Oʻzbekcha matnlar sahifadagi boshlangʻich koʻrinish; ruscha tarjimalar shu yerda.
function normalizeUzbekText(text) {
  const protectedWords = ["Google Sheets", "WhatsApp", "ishlab-chiqarish_2.mp4", "ishlab-chiqarish.mp4"];
  const placeholders = [];
  let normalized = text;

  protectedWords.forEach((word, index) => {
    const placeholder = `\uE000${index}\uE001`;
    normalized = normalized.split(word).join(placeholder);
    placeholders.push([placeholder, word]);
  });

  normalized = normalized
    .replace(/([oO])['\u2018\u2019\u02BB\u02BC](?=[a-zA-Z])/g, (_match, letter) => letter === "O" ? "Ö" : "ö")
    .replace(/([gG])['\u2018\u2019\u02BB\u02BC](?=[a-zA-Z])/g, (_match, letter) => letter === "G" ? "Ğ" : "ğ")
    .replace(/sh/gi, (letters) => letters[0] === letters[0].toUpperCase() ? "Ş" : "ş")
    .replace(/ch/gi, (letters) => letters[0] === letters[0].toUpperCase() ? "Ç" : "ç");

  placeholders.forEach(([placeholder, word]) => {
    normalized = normalized.split(placeholder).join(word);
  });
  return normalized;
}

const russianSource = {
  "Özbek": "Узбекский",
  "Tilni tanlang": "Выберите язык",
  "Profit Divider boş sahifa": "Главная страница Profit Divider",
  "Profit Divider logotipi": "Логотип Profit Divider",
  "Menyuni oçiş": "Открыть меню",
  "Menyuni yopiş": "Закрыть меню",
  "Asosiy menyu": "Главное меню",
  "Mahsulotlar": "Продукция",
  "Texnika": "Техника",
  "Biz haqimizda": "О нас",
  "Kalkulyator": "Калькулятор",
  "Aloqa": "Контакты",
  "Toşkent viloyati · Surum": "Ташкентская область · Сурум",
  "Toşkent viloyati · Quyiçirçiq · Surum": "Ташкентская область · Куйичирчик · Сурум",
  "Boş sahifa": "Главная",
  "PROFIT DIVIDER · ALOQA": "PROFIT DIVIDER · КОНТАКТЫ",
  "PROFIT DIVIDER · KARYERDAN TÖĞRIDAN-TÖĞRI": "PROFIT DIVIDER · НАПРЯМУЮ С КАРЬЕРА",
  "PROFIT DIVIDER · MAHSULOTLAR": "PROFIT DIVIDER · ПРОДУКЦИЯ",
  "PROFIT DIVIDER · TEXNIKA": "PROFIT DIVIDER · ТЕХНИКА",
  "PROFIT DIVIDER": "PROFIT DIVIDER",
  "Har bir tonnada": "Качество в каждой",
  "sifat.": "тонне.",
  "Har bir tonnada sifat": "Качество в каждой тонне",
  "Har bir tonnada sifat.": "Качество в каждой тонне.",
  "Kelajakni": "Строим будущее",
  "birga quramiz.": "вместе.",
  "Kelajakni birga quramiz": "Строим будущее вместе",
  "Kelajakni birga quramiz.": "Строим будущее вместе.",
  "Klinets, Şeben va yuvilgan qum. Kerakli fraksiyani tanlang, buyurtmangiz haqida bizga xabar qoldiring.": "Клинцевый щебень, щебень и мытый песок. Выберите нужную фракцию и отправьте нам заявку.",
  "Ariza qoldiriş": "Оставить заявку",
  "Mahsulotlarni köriş": "Смотреть продукцию",
  "Ariza qoldiring. Sörovingiz böyiça boğlaniş uçun telefon raqamingiz kerak böladi.": "Оставьте заявку. Чтобы связаться с вами по запросу, укажите номер телефона.",
  "BOĞLANIŞ": "КОНТАКТЫ",
  "Biz bilan": "Свяжитесь",
  "aloqaga çiqing.": "с нами.",
  "Telefon orqali boğlaning yoki WhatsAppʼda yozing.": "Позвоните нам или напишите в WhatsApp.",
  "WhatsApp ↗": "WhatsApp ↗",
  "Manzil: Toşkent viloyati, Quyiçirçiq tumani, Surum": "Адрес: Ташкентская область, Куйичирчикский район, Сурум",
  "Manzil": "Адрес",
  "Ism": "Имя",
  "Telefon": "Телефон",
  "Tez aloqa": "Быстрая связь",
  "Qönğiroq": "Позвонить",
  "Qönğiroq qiliş": "Позвонить",
  "WhatsApp orqali yoziş": "Написать в WhatsApp",
  "Telegram orqali yoziş": "Написать в Telegram",
  "Mahsulot": "Материал",
  "Mahsulotni tanlang": "Выберите материал",
  "Hajm": "Объём",
  "Maʼlumotlarim qayta işlanişiga roziman": "Я согласен(на) на обработку моих данных",
  "Ariza yuboriş": "Отправить заявку",
  "Arizalar hozirça saqlanmaydi. Google Sheets ulanişi keyin qöşiladi.": "Заявки пока не сохраняются. Подключение Google Sheets будет добавлено позже.",
  "Demo forma hozirça maʼlumotlarni saqlamaydi.": "Демо-форма пока не сохраняет данные.",
  "Yuqoriga ↑": "Наверх ↑",
  "Video yuklanmadi": "Видео не загрузилось",
  "Video yuklanmadi. Keyinroq qayta urinib köring.": "Видео не загрузилось. Попробуйте позже.",
  "Brauzeringiz videoni qöllab-quvvatlamaydi.": "Ваш браузер не поддерживает видео.",
  "BIZNING AFZALLIKLAR": "НАШИ ПРЕИМУЩЕСТВА",
  "Taʼminotda": "Поставки с",
  "işonçli hamkorlik.": "надёжным партнёром.",
  "Öz işlab çiqariş va karyer": "Собственное производство и карьер",
  "Karyerdan töğridan-töğri yetkaziş": "Прямая доставка из карьера",
  "Toşkent va viloyatga yetkazib beriş": "Доставка по Ташкенту и области",
  "Mahsulot doim omborda": "Материал всегда в наличии",
  "Qulay hamkorlik şartlari": "Удобные условия сотрудничества",
  "MAHSULOTLAR": "ПРОДУКЦИЯ",
  "Loyihangiz uçun": "Для проекта нужны",
  "materiallar.": "материалы.",
  "Barça mahsulotlar": "Вся продукция",
  "Rasm": "Изображение",
  "MAYDA TÖLDIRGIÇ": "МЕЛКИЙ ЗАПОЛНИТЕЛЬ",
  "Klinets": "Клинцевый щебень",
  "Beton, yöl işlari va landşaft uçun.": "Для бетона, дорожных работ и ландшафтного благоустройства.",
  "Narxni biliş": "Узнать цену",
  "ŞEBEN · OTSEV": "ЩЕБЕНЬ · ОТСЕВ",
  "ŞEBEN · MAYDA": "ЩЕБЕНЬ · МЕЛКИЙ",
  "ŞEBEN · ÖRTA": "ЩЕБЕНЬ · СРЕДНИЙ",
  "ŞEBEN · YIRIK": "ЩЕБЕНЬ · КРУПНЫЙ",
  "0–5 mm": "0–5 мм",
  "5–10 mm": "5–10 мм",
  "5–20 mm": "5–20 мм",
  "5–30 mm": "5–30 мм",
  "Şeben 0–5 mm": "Щебень 0–5 мм",
  "Şeben 5–10 mm": "Щебень 5–10 мм",
  "Şeben 5–20 mm": "Щебень 5–20 мм",
  "Şeben 5–30 mm": "Щебень 5–30 мм",
  "Mayda Şeben fraksiyasi (otsev).": "Мелкая фракция щебня (отсев).",
  "Mayda Şeben fraksiyasi.": "Мелкая фракция щебня.",
  "Örta Şeben fraksiyasi.": "Средняя фракция щебня.",
  "Yirik Şeben fraksiyasi.": "Крупная фракция щебня.",
  "YUVILGAN QUM": "МЫТЫЙ ПЕСОК",
  "Yuvilgan qum": "Мытый песок",
  "Toza qum beton, qorişma va quriliş işlari uçun.": "Чистый песок подходит для бетона, растворов и строительных работ.",
  "KARYER VA IŞLAB ÇIQARIŞ": "КАРЬЕР И ПРОИЗВОДСТВО",
  "Işlab çiqarişimiz": "Наше производство",
  "jarayonidan.": "в процессе.",
  "ishlab-chiqarish.mp4": "Производственный процесс",
  "ishlab-chiqarish_2.mp4": "Промывка материала",
  "Konveyerdan Şeben tuşişi va töplanişi.": "Щебень ссыпается с конвейера и накапливается.",
  "Toşlarni suv bilan yuviş jarayoni.": "Процесс промывки камня водой.",
  "GALEREYA": "ГАЛЕРЕЯ",
  "Materiallar va": "Материалы и",
  "jarayonlar.": "процессы.",
  "Rasmni tanlab, kattaroq körinişda tomoşa qiling.": "Нажмите на изображение, чтобы посмотреть его крупнее.",
  "Toş yuviş": "Промывка камня",
  "Şeben": "Щебень",
  "Konveyer": "Конвейер",
  "HAMKORLIK TARTIBI": "ПОРЯДОК РАБОТЫ",
  "Qanday": "Как",
  "işlaymiz?": "мы работаем?",
  "1-QADAM": "ШАГ 1",
  "2-QADAM": "ШАГ 2",
  "3-QADAM": "ШАГ 3",
  "Buyurtma": "Заказ",
  "Kerakli material va hajmni tanlab, ariza qoldiring.": "Выберите материал и объём и оставьте заявку.",
  "Yuklaş": "Погрузка",
  "Tanlangan material karyerdan yuklaşga tayyorlanadi.": "Выбранный материал будет подготовлен к погрузке из карьера.",
  "Yetkazib beriş": "Доставка",
  "Material Toşkent şahri va viloyatiga yetkaziladi.": "Доставим материал по Ташкенту и области.",
  "TEXNIKA": "ТЕХНИКА",
  "Yetkaziş va texnika": "Доставка и техника",
  "haqida.": "в деталях.",
  "Texnika va avtopark maʼlumotlari: [töldiriladi].": "Информация о технике и автопарке: [будет добавлена].",
  "[töldiriladi]": "[будет добавлено]",
  "Texnika maʼlumoti [töldiriladi].": "Информация о технике [будет добавлена].",
  "Texnika sahifasi": "Страница техники",
  "BIZ HAQIMIZDA": "О НАС",
  "Profit Divider quriliş materiallari taʼminoti bilan şuğullanadi. Karyerimiz joylaşuvi:": "Profit Divider поставляет строительные материалы. Наш карьер находится:",
  "Joylaşuv": "Расположение",
  "Toşkent viloyati, Quyiçirçiq tumani, Surum": "Ташкентская область, Куйичирчикский район, Сурум",
  "Kompaniya haqida": "О компании",
  "KOMPANIYA HAQIDA": "О КОМПАНИИ",
  "Quriliş materiallari": "Строительные материалы",
  "taʼminoti.": "и их поставка.",
  "Profit Divider mahsulotlari: Klinets, Şeben va yuvilgan qum.": "Продукция Profit Divider: клинцевый щебень, щебень и мытый песок.",
  "Öz işlab çiqariş va karyer. Karyerdan töğridan-töğri yetkaziş. Toşkent va viloyatga yetkazib beriş. Doim omborda. Qulay hamkorlik şartlari.": "Собственное производство и карьер. Прямые поставки из карьера. Доставка по Ташкенту и области. Всегда в наличии. Удобные условия сотрудничества.",
  "ANIQ MAʼLUMOTLAR": "ТОЧНЫЕ ДАННЫЕ",
  "Qöşimça maʼlumotlar": "Дополнительная информация",
  "töldiriladi.": "будет добавлена.",
  "Sertifikat maʼlumoti": "Данные о сертификате",
  "Faoliyat yili": "Год начала деятельности",
  "Mijozlar va statistika": "Клиенты и статистика",
  "Biz bilan": "Свяжитесь",
  "boğlaning.": "с нами.",
  "KALKULYATOR": "КАЛЬКУЛЯТОР",
  "Kerakli hajmni": "Рассчитайте нужный",
  "hisoblang.": "объём.",
  "Ölçam va materialni kiriting. Natija kub metr va taxminiy tonnada çiqadi.": "Введите размеры и выберите материал. Результат будет показан в кубических метрах и примерных тоннах.",
  "Kalkulyatorni oçiş": "Открыть калькулятор",
  "Uzunlik (m)": "Длина (м)",
  "Kenglik (m)": "Ширина (м)",
  "Qalinlik (m)": "Толщина (м)",
  "Material": "Материал",
  "Tanlang": "Выберите",
  "Hisoblaş": "Рассчитать",
  "Taxminiy hisob": "Примерный расчёт",
  "Narxni söraş": "Запросить цену",
  "SAVOL-JAVOB": "ВОПРОСЫ И ОТВЕТЫ",
  "Köp söraladigan": "Часто задаваемые",
  "savollar.": "вопросы.",
  "Qaysi mahsulotlar mavjud?": "Какие материалы доступны?",
  "Klinets, Şeben va yuvilgan qum.": "Клинцевый щебень, щебень и мытый песок.",
  "Şebenning qaysi fraksiyalari bor?": "Какие фракции щебня доступны?",
  "0–5 mm (otsev), 5–10 mm (mayda), 5–20 mm (örta) va 5–30 mm (yirik).": "0–5 мм (отсев), 5–10 мм (мелкая), 5–20 мм (средняя) и 5–30 мм (крупная).",
  "Klinets qaysi işlarga mos?": "Для каких работ подходит клинцевый щебень?",
  "Klinets beton, yöl işlari va landşaft uçun.": "Клинцевый щебень подходит для бетона, дорожных работ и ландшафтного благоустройства.",
  "Yuvilgan qum qayerda işlatiladi?": "Где используется мытый песок?",
  "Toza yuvilgan qum beton, qorişma va quriliş işlari uçun.": "Чистый мытый песок подходит для бетона, растворов и строительных работ.",
  "ALOQA": "КОНТАКТЫ",
  "Mahsulot va hajmni qoldiring — buyurtma tafsilotlarini aniqlaştiriş uçun boğlaning.": "Укажите материал и объём — мы свяжемся с вами, чтобы уточнить детали заказа.",
  "MATERIAL HAJMI": "ОБЪЁМ МАТЕРИАЛА",
  "Taxminiy hajmni": "Рассчитайте примерный",
  "Uzunlik, kenglik va qalinlikni metrda kiriting. Hisob natijasi taxminiy böladi.": "Введите длину, ширину и толщину в метрах. Результат будет примерным.",
  "HISOBLAŞ TARTIBI": "ПОРЯДОК РАСЧЁТА",
  "Ölçamlarni": "Введите",
  "kiriting.": "размеры.",
  "Hajm uzunlik × kenglik × qalinlik orqali hisoblanadi. Taxminiy tonna tanlangan material ziçligiga köra çiqariladi.": "Объём рассчитывается как длина × ширина × толщина. Примерный вес зависит от плотности выбранного материала.",
  "Taxminiy hisob. Haqiqiy hajm va oğirlik material hamda obyekt şaroitiga qarab farq qilişi mumkin.": "Расчёт приблизительный. Фактический объём и вес зависят от материала и условий на объекте.",
  "Materialni tanlang": "Выберите материал",
  "Natija şu yerda körinadi": "Здесь появится результат",
  "Narx va buyurtma tafsilotlari uçun sörov yuboring.": "Отправьте запрос, чтобы узнать цену и детали заказа.",
  "Quriliş uçun": "Строительные",
  "materiallar.": "материалы.",
  "Klinets, Şeben (maydalangan toş) fraksiyalari va yuvilgan qum haqida maʼlumot. Narx va buyurtma tafsilotlari uçun sörov yuboring.": "Информация о фракциях клинцевого щебня, щебня (дроблёного камня) и мытого песка. Отправьте запрос, чтобы узнать цену и детали заказа.",
  "KATALOG": "КАТАЛОГ",
  "Mahsulotni tanlang,": "Выберите материал,",
  "sörov qoldiring.": "оставьте заявку.",
  "KLINETS": "КЛИНЦЕВЫЙ ЩЕБЕНЬ",
  "ŞEBEN": "ЩЕБЕНЬ",
  "Şeben fraksiyasi.": "Фракция щебня.",
  "0–5 mm · otsev": "0–5 мм · отсев",
  "5–10 mm · mayda": "5–10 мм · мелкая",
  "5–20 mm · örta": "5–20 мм · средняя",
  "5–30 mm · yirik": "5–30 мм · крупная",
  "Şeben fraksiyalari: 0–5 mm — otsev; 5–10 mm — mayda; 5–20 mm — örta; 5–30 mm — yirik.": "Фракции щебня: 0–5 мм — отсев; 5–10 мм — мелкая; 5–20 мм — средняя; 5–30 мм — крупная.",
  "Kerakli material böyiça": "Уточните информацию о нужном материале",
  "Aloqa formasiga ötiş": "Перейти к форме связи",
  "Texnika haqida": "Сведения",
  "maʼlumot.": "о технике.",
  "Texnika röyxati va tavsiflari hozirça mavjud emas. Tafsilotlar: [töldiriladi].": "Список техники и описания пока недоступны. Подробности: [будет добавлено].",
  "TEXNIKA RÖYXATI": "СПИСОК ТЕХНИКИ",
  "Maʼlumotlar": "Информация",
  "Texnika haqida maʼlumot": "Запросите",
  "sörang.": "информацию о технике.",
  "Masalan, 10": "Например, 10",
  "Masalan, 5": "Например, 5",
  "Masalan, 0.2": "Например, 0,2",
  "Masalan, 20 m³": "Например, 20 м³",
  "Klinets toşlarining tasviri": "Изображение клинцевого щебня",
  "Klinets toşlari tasviri": "Изображение клинцевого щебня",
  "Şebenning 0–5 mm fraksiyasi tasviri": "Изображение фракции щебня 0–5 мм",
  "Şebenning 5–10 mm fraksiyasi tasviri": "Изображение фракции щебня 5–10 мм",
  "Şebenning 5–20 mm fraksiyasi tasviri": "Изображение фракции щебня 5–20 мм",
  "Şebenning 5–30 mm fraksiyasi tasviri": "Изображение фракции щебня 5–30 мм",
  "Yuvilgan qum tasviri": "Изображение мытого песка",
  "Işlab çiqariş jarayoni videosi": "Видео производственного процесса",
  "Işlab çiqariş jarayonining ikkinçi videosi": "Второе видео производственного процесса",
  "Toşlarni suv bilan yuviş jarayonining tasviri": "Изображение процесса промывки камня",
  "Şeben fraksiyalari": "Фракции щебня",
  "Şeben toşlari tasviri": "Изображение щебня",
  "Konveyerda material saralaş": "Сортировка материала на конвейере",
  "Konveyerda material saralaş jarayonining tasviri": "Изображение сортировки материала на конвейере",
  "Galereya rasmi kattalaştirilgan körinişi": "Увеличенное изображение из галереи",
  "Katta rasmni yopiş": "Закрыть увеличенное изображение",
  "Profit Divider — Har bir tonnada sifat": "Profit Divider — качество в каждой тонне",
  "Mahsulotlar — Profit Divider": "Продукция — Profit Divider",
  "Texnika — Profit Divider": "Техника — Profit Divider",
  "Biz haqimizda — Profit Divider": "О нас — Profit Divider",
  "Kalkulyator — Profit Divider": "Калькулятор — Profit Divider",
  "Aloqa — Profit Divider": "Контакты — Profit Divider",
  "Profit Divider — klinets, Şeben va yuvilgan qum. Toşkent viloyati, Quyiçirçiq tumani, Surum.": "Profit Divider — клинцевый щебень, щебень и мытый песок. Ташкентская область, Куйичирчикский район, Сурум.",
  "Profit Divider mahsulotlari: klinets, maydalangan toş fraksiyalari va yuvilgan qum.": "Продукция Profit Divider: клинцевый щебень, фракции щебня и мытый песок.",
  "Profit Divider texnika sahifasi.": "Страница техники Profit Divider.",
  "Profit Divider quriliş materiallari hajmi va taxminiy oğirligini hisoblaş kalkulyatori.": "Калькулятор объёма и примерного веса строительных материалов Profit Divider.",
  "Profit Divider kompaniyasi — Toşkent viloyati, Quyiçirçiq tumani, Surum.": "Компания Profit Divider — Ташкентская область, Куйичирчикский район, Сурум.",
  "Profit Divider bilan boğlaning va material uçun ariza qoldiring.": "Свяжитесь с Profit Divider и оставьте заявку на материал.",
  "Arizangiz qabul qilindi.": "Ваша заявка принята.",
  "Barça ölçamlarni noldan katta kiriting va materialni tanlang.": "Введите все размеры больше нуля и выберите материал.",
  "Haqiqiy hajm va oğirlik material hamda şaroitga qarab farq qilişi mumkin.": "Фактический объём и вес могут отличаться в зависимости от материала и условий.",
};

const translations = {};
Object.entries(russianSource).forEach(([source, translated]) => {
  translations[normalizeUzbekText(source)] = translated;
});

const reverseTranslations = {};
Object.entries(translations).forEach(([source, translated]) => {
  reverseTranslations[normalizeUzbekText(translated)] = source;
});

const sourceTextNodes = new WeakMap();
const sourceAttributes = new WeakMap();
const languageSelect = document.querySelector("#site-language");
const descriptionMeta = document.querySelector('meta[name="description"]');
const originalTitle = document.title;
const originalDescription = descriptionMeta?.content;
let currentLanguage = localStorage.getItem("profit-divider-language") === "ru" ? "ru" : "uz";
let formSuccessVisible = false;
let calculatorErrorVisible = false;
let lastCalculation = null;

function localizeText(text, language = currentLanguage) {
  const source = normalizeUzbekText(text.trim());
  return language === "ru" ? translations[source] || source : source;
}

function renderCalculatorResult() {
  const result = document.querySelector("#calculator-result");
  const quoteLink = document.querySelector("#calculator-quote");
  if (!result || !quoteLink) return;

  if (calculatorErrorVisible) {
    result.textContent = localizeText("Barça ölçamlarni noldan katta kiriting va materialni tanlang.");
    quoteLink.classList.remove("is-visible");
    return;
  }
  if (!lastCalculation) return;

  const format = (value) => new Intl.NumberFormat(currentLanguage === "ru" ? "ru-RU" : "uz-UZ", { maximumFractionDigits: 2 }).format(value);
  const weightUnit = currentLanguage === "ru" ? "т" : "tonna";
  const volumeUnit = currentLanguage === "ru" ? "м³" : "m³";
  result.textContent = `${localizeText("Taxminiy hisob")}: ${format(lastCalculation.volume)} ${volumeUnit} · ${format(lastCalculation.tons)} ${weightUnit}`;

  const note = document.createElement("small");
  note.textContent = localizeText("Haqiqiy hajm va oğirlik material hamda şaroitga qarab farq qilişi mumkin.");
  result.append(note);

  const materialField = document.querySelector('#calculator-form [name="material"]');
  const selectedOption = materialField?.selectedOptions[0];
  if (selectedOption) {
    const productName = selectedOption.dataset.product;
    quoteLink.href = `aloqa.html?mahsulot=${encodeURIComponent(productName)}&hajm=${encodeURIComponent(`${format(lastCalculation.volume)} ${volumeUnit}`)}`;
    quoteLink.classList.add("is-visible");
  }
}

function applyLanguage(language) {
  const productField = document.querySelector('#contact-form [name="product"]');
  const selectedProduct = productField?.value;
  const sourceProduct = selectedProduct
    ? (currentLanguage === "ru" ? reverseTranslations[normalizeUzbekText(selectedProduct)] || selectedProduct : selectedProduct)
    : "";

  currentLanguage = language;
  document.documentElement.lang = language;
  if (languageSelect) languageSelect.value = language;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode;
  while ((textNode = walker.nextNode())) {
    if (textNode.parentElement.closest("script, style")) continue;
    if (!sourceTextNodes.has(textNode)) sourceTextNodes.set(textNode, textNode.nodeValue);

    const normalized = normalizeUzbekText(sourceTextNodes.get(textNode));
    const leading = normalized.match(/^\s*/)[0];
    const trailing = normalized.match(/\s*$/)[0];
    const source = normalized.slice(leading.length, normalized.length - trailing.length);
    if (source) textNode.nodeValue = `${leading}${localizeText(source, language)}${trailing}`;
  }

  const translatableAttributes = ["aria-label", "alt", "placeholder", "title", "data-product", "data-caption"];
  document.querySelectorAll(translatableAttributes.map((attribute) => `[${attribute}]`).join(",")).forEach((element) => {
    if (!sourceAttributes.has(element)) {
      const values = {};
      translatableAttributes.forEach((attribute) => {
        if (element.hasAttribute(attribute)) values[attribute] = element.getAttribute(attribute);
      });
      sourceAttributes.set(element, values);
    }

    const values = sourceAttributes.get(element);
    Object.entries(values).forEach(([attribute, source]) => {
      element.setAttribute(attribute, localizeText(source, language));
    });
  });

  document.title = localizeText(originalTitle, language);
  if (descriptionMeta && originalDescription) {
    descriptionMeta.content = localizeText(originalDescription, language);
  }
  if (productField && sourceProduct) productField.value = localizeText(sourceProduct, language);
  if (formSuccessVisible) {
    const message = document.querySelector("#form-message");
    if (message) message.textContent = localizeText("Arizangiz qabul qilindi.", language);
  }
  renderCalculatorResult();
}

applyLanguage(currentLanguage);
languageSelect?.addEventListener("change", () => {
  const selectedLanguage = languageSelect.value === "ru" ? "ru" : "uz";
  localStorage.setItem("profit-divider-language", selectedLanguage);
  applyLanguage(selectedLanguage);
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

// Rasmlar yoʻq boʻlsa, ularning oʻrnida "Rasm" blokini koʻrsatadi.
document.querySelectorAll(".media-frame img").forEach((image) => {
  const frame = image.closest(".media-frame");
  const showImage = () => frame.classList.add("is-loaded");
  const showFallback = () => frame.classList.remove("is-loaded");

  image.addEventListener("load", showImage);
  image.addEventListener("error", showFallback);
  if (image.complete && image.naturalWidth > 0) showImage();
});

// Fon videosini faqat katta ekranda va harakatni kamaytirish oʻchiq boʻlsa yuklaydi.
const heroVideo = document.querySelector(".hero-video");
if (heroVideo) {
  const heroSource = heroVideo.querySelector("source");
  const heroError = heroVideo.closest(".hero").querySelector(".hero-video-error");
  const desktopViewport = window.matchMedia("(min-width: 721px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const updateHeroVideo = () => {
    if (!desktopViewport.matches || reducedMotion.matches) {
      heroVideo.pause();
      heroVideo.removeAttribute("autoplay");
      heroSource.removeAttribute("src");
      heroVideo.load();
      return;
    }

    heroVideo.setAttribute("autoplay", "");
    if (!heroSource.hasAttribute("src")) {
      heroSource.src = heroSource.dataset.src;
      heroVideo.load();
    }

    const playRequest = heroVideo.play();
    if (playRequest) playRequest.catch(() => {
      heroError.hidden = false;
    });
  };

  const showHeroVideoError = () => {
    heroError.hidden = false;
  };
  heroVideo.addEventListener("error", showHeroVideoError);
  heroSource.addEventListener("error", showHeroVideoError);
  heroVideo.addEventListener("loadeddata", () => {
    heroError.hidden = true;
  });
  desktopViewport.addEventListener("change", updateHeroVideo);
  reducedMotion.addEventListener("change", updateHeroVideo);
  updateHeroVideo();
}

// Video ochilmasa, shu videoning yonida qisqa xabar koʻrsatadi.
document.querySelectorAll(".production-media video").forEach((video) => {
  video.addEventListener("error", () => {
    const message = video.parentElement.querySelector(".video-error");
    message.hidden = false;
  });
});

// Koʻrinish maydoniga kirgan elementlar ketma-ket paydo boʻladi.
const reduceMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reduceMotionPreference.matches && "IntersectionObserver" in window) {
  const revealItems = document.querySelectorAll(
    "main > section:not(.hero), .benefit-card, .product-card, .equipment-card, .production-card, .process-card, .gallery-item, .media-frame img",
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.dataset.reveal = "";
        requestAnimationFrame(() => entry.target.classList.add("is-visible"));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  revealItems.forEach((item) => {
    item.dataset.reveal = "";
    revealObserver.observe(item);
  });
}

// Native dialog ochilib, yopilishi klaviaturada ham ishlaydi (Escape).
const galleryDialog = document.querySelector("#gallery-lightbox");
if (galleryDialog) {
  const lightboxImage = galleryDialog.querySelector(".lightbox-image");
  const lightboxCaption = galleryDialog.querySelector(".lightbox-caption");
  const closeButton = galleryDialog.querySelector(".lightbox-close");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const thumbnail = item.querySelector("img");
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = thumbnail.alt;
      lightboxCaption.textContent = localizeText(item.dataset.caption);
      galleryDialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", () => galleryDialog.close());
  galleryDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      galleryDialog.close();
    }
  });
  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", localizeText(expanded ? "Menyuni oçiş" : "Menyuni yopiş"));
    mainNav.classList.toggle("is-open", !expanded);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", localizeText("Menyuni oçiş"));
      mainNav.classList.remove("is-open");
    }
  });
}

// URL orqali kelgan mahsulot va hajmni ariza formasiga joylaydi.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const params = new URLSearchParams(window.location.search);
  const selectedProduct = params.get("mahsulot");
  const selectedQuantity = params.get("hajm");
  const productField = contactForm.elements.product;
  const quantityField = contactForm.elements.quantity;

  if (selectedProduct && productField) productField.value = localizeText(selectedProduct);
  if (selectedQuantity && quantityField) quantityField.value = selectedQuantity;

  document.querySelectorAll("[data-product]").forEach((link) => {
    link.addEventListener("click", () => {
      const field = contactForm.elements.product;
      if (field) field.value = localizeText(link.dataset.product);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.querySelector("#form-message");
    formSuccessVisible = true;
    message.textContent = localizeText("Arizangiz qabul qilindi.");

    // Keyin shu joyda form maʼlumotlarini Google Sheetsʼga yuborish ulanadi.
  });
}

const calculatorForm = document.querySelector("#calculator-form");
if (calculatorForm) {
  const result = document.querySelector("#calculator-result");
  const quoteLink = document.querySelector("#calculator-quote");

  calculatorForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const length = Number(calculatorForm.querySelector('[name="length"]').value);
    const width = Number(calculatorForm.querySelector('[name="width"]').value);
    const thickness = Number(calculatorForm.querySelector('[name="thickness"]').value);
    const materialField = calculatorForm.querySelector('[name="material"]');
    const material = materialField.value;

    if (![length, width, thickness].every((value) => Number.isFinite(value) && value > 0) || !material) {
      calculatorErrorVisible = true;
      lastCalculation = null;
      result.textContent = localizeText("Barça ölçamlarni noldan katta kiriting va materialni tanlang.");
      quoteLink.classList.remove("is-visible");
      return;
    }

    const volume = length * width * thickness;
    const densityKey = material.startsWith("shebyon-") ? "shebyon" : material;
    const density = DENSITY_TONS_PER_M3[densityKey];
    const tons = volume * density;
    calculatorErrorVisible = false;
    lastCalculation = { volume, tons };
    renderCalculatorResult();
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
