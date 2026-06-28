import type { Locale } from '../types';

type TranslationKeys = {
  appName: string;
  tagline: string;
  getStarted: string;
  login: string;
  register: string;
  logout: string;
  email: string;
  password: string;
  name: string;
  confirmPassword: string;
  accountType: string;
  parent: string;
  educator: string;
  alreadyHaveAccount: string;
  noAccount: string;
  dashboard: string;
  tokens: string;
  buyTokens: string;
  tokenPrice: string;
  children: string;
  addChild: string;
  childName: string;
  childAge: string;
  childPhoto: string;
  traits: string;
  curious: string;
  friendly: string;
  brave: string;
  creative: string;
  kind: string;
  adventurous: string;
  books: string;
  generateBook: string;
  generating: string;
  viewBook: string;
  downloadPdf: string;
  deleteBook: string;
  noChildren: string;
  noBooks: string;
  selectLanguage: string;
  bookLanguage: string;
  selectChild: string;
  insufficientTokens: string;
  purchaseSuccess: string;
  purchaseCancelled: string;
  howItWorks: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  features: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  pricing: string;
  pricingDesc: string;
  perBook: string;
  cta: string;
  ctaDesc: string;
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  back: string;
  next: string;
  previous: string;
  page: string;
  of: string;
  uploadPhoto: string;
  changePhoto: string;
  loading: string;
  error: string;
  success: string;
  welcomeBack: string;
  createAccount: string;
  myBooks: string;
  myChildren: string;
  settings: string;
  educatorDashboard: string;
  generateNewBook: string;
  bookReady: string;
  bookFailed: string;
  retry: string;
  paymentHistory: string;
  tokensToBuy: string;
  proceedToPayment: string;
  heroTitle: string;
  heroSubtitle: string;
  uploadHint: string;
  minPassword: string;
  passwordsNoMatch: string;
  deleteConfirm: string;
  generatingBook: string;
  generatingDesc: string;
};

const uk: TranslationKeys = {
  appName: 'КазкиМалюшка',
  tagline: 'Персоналізовані дитячі книжки з ШІ',
  getStarted: 'Почати',
  login: 'Увійти',
  register: 'Реєстрація',
  logout: 'Вийти',
  email: 'Електронна пошта',
  password: 'Пароль',
  name: "Ім'я",
  confirmPassword: 'Підтвердіть пароль',
  accountType: 'Тип акаунту',
  parent: 'Батьки',
  educator: 'Вихователь / Садок',
  alreadyHaveAccount: 'Вже є акаунт?',
  noAccount: 'Немає акаунту?',
  dashboard: 'Панель керування',
  tokens: 'Токени',
  buyTokens: 'Купити токени',
  tokenPrice: '1 токен = $7',
  children: 'Діти',
  addChild: 'Додати дитину',
  childName: "Ім'я дитини",
  childAge: 'Вік',
  childPhoto: 'Фото дитини',
  traits: 'Риси характеру',
  curious: 'Цікавий',
  friendly: 'Дружній',
  brave: 'Сміливий',
  creative: 'Творчий',
  kind: 'Добрий',
  adventurous: 'Завзятий',
  books: 'Книжки',
  generateBook: 'Створити книжку',
  generating: 'Генерація...',
  viewBook: 'Читати',
  downloadPdf: 'Завантажити PDF',
  deleteBook: 'Видалити книжку',
  noChildren: 'Додайте профіль дитини, щоб почати',
  noBooks: 'Ще немає книжок. Створіть першу!',
  selectLanguage: 'Мова інтерфейсу',
  bookLanguage: 'Мова книжки',
  selectChild: 'Оберіть дитину',
  insufficientTokens: 'Недостатньо токенів. Купіть токени для генерації.',
  purchaseSuccess: 'Оплата успішна! Токени додано.',
  purchaseCancelled: 'Оплату скасовано.',
  howItWorks: 'Як це працює',
  step1Title: 'Додайте дитину',
  step1Desc: 'Створіть профіль з іменем, віком та фото',
  step2Title: 'Купіть токен',
  step2Desc: 'Один токен = одна персоналізована книжка',
  step3Title: 'Отримайте книжку',
  step3Desc: 'ШІ створить унікальну історію з ілюстраціями',
  features: 'Можливості',
  feature1Title: 'Персоналізація',
  feature1Desc: "Ваша дитина — головний герой казки",
  feature2Title: 'ШІ ілюстрації',
  feature2Desc: 'Унікальні малюнки для кожної сторінки',
  feature3Title: 'PDF експорт',
  feature3Desc: 'Завантажте та друкуйте книжку',
  pricing: 'Ціни',
  pricingDesc: 'Проста та прозора ціна',
  perBook: 'за книжку',
  cta: 'Створіть першу казку сьогодні',
  ctaDesc: 'Подарунок, який запам\'ятається назавжди',
  save: 'Зберегти',
  cancel: 'Скасувати',
  delete: 'Видалити',
  edit: 'Редагувати',
  back: 'Назад',
  next: 'Далі',
  previous: 'Попередня',
  page: 'Сторінка',
  of: 'з',
  uploadPhoto: 'Завантажити фото',
  changePhoto: 'Змінити фото',
  loading: 'Завантаження...',
  error: 'Помилка',
  success: 'Успішно',
  welcomeBack: 'З поверненням!',
  createAccount: 'Створити акаунт',
  myBooks: 'Мої книжки',
  myChildren: 'Мої діти',
  settings: 'Налаштування',
  educatorDashboard: 'Панель вихователя',
  generateNewBook: 'Нова книжка',
  bookReady: 'Книжка готова!',
  bookFailed: 'Помилка генерації',
  retry: 'Спробувати знову',
  paymentHistory: 'Історія платежів',
  tokensToBuy: 'Кількість токенів',
  proceedToPayment: 'Перейти до оплати',
  heroTitle: 'Магічні казки\nпро вашу дитину',
  heroSubtitle: 'Створюємо персоналізовані дитячі книжки з ШІ — ваша дитина стає головним героєм пригод',
  uploadHint: 'JPEG, PNG або WebP, макс. 5 МБ',
  minPassword: 'Мінімум 8 символів',
  passwordsNoMatch: 'Паролі не збігаються',
  deleteConfirm: 'Ви впевнені, що хочете видалити?',
  generatingBook: 'Створюємо вашу книжку...',
  generatingDesc: 'Це може зайняти кілька хвилин. ШІ пише історію та малює ілюстрації.',
};

const en: TranslationKeys = {
  appName: 'FairyTaleKids',
  tagline: 'AI-powered personalized children\'s books',
  getStarted: 'Get Started',
  login: 'Log In',
  register: 'Sign Up',
  logout: 'Log Out',
  email: 'Email',
  password: 'Password',
  name: 'Name',
  confirmPassword: 'Confirm Password',
  accountType: 'Account Type',
  parent: 'Parent',
  educator: 'Educator / Kindergarten',
  alreadyHaveAccount: 'Already have an account?',
  noAccount: 'Don\'t have an account?',
  dashboard: 'Dashboard',
  tokens: 'Tokens',
  buyTokens: 'Buy Tokens',
  tokenPrice: '1 token = $7',
  children: 'Children',
  addChild: 'Add Child',
  childName: 'Child\'s Name',
  childAge: 'Age',
  childPhoto: 'Child\'s Photo',
  traits: 'Personality Traits',
  curious: 'Curious',
  friendly: 'Friendly',
  brave: 'Brave',
  creative: 'Creative',
  kind: 'Kind',
  adventurous: 'Adventurous',
  books: 'Books',
  generateBook: 'Generate Book',
  generating: 'Generating...',
  viewBook: 'Read',
  downloadPdf: 'Download PDF',
  deleteBook: 'Delete Book',
  noChildren: 'Add a child profile to get started',
  noBooks: 'No books yet. Create your first one!',
  selectLanguage: 'Interface Language',
  bookLanguage: 'Book Language',
  selectChild: 'Select a child',
  insufficientTokens: 'Insufficient tokens. Purchase tokens to generate.',
  purchaseSuccess: 'Payment successful! Tokens added.',
  purchaseCancelled: 'Payment cancelled.',
  howItWorks: 'How It Works',
  step1Title: 'Add Your Child',
  step1Desc: 'Create a profile with name, age, and photo',
  step2Title: 'Buy a Token',
  step2Desc: 'One token = one personalized book',
  step3Title: 'Get Your Book',
  step3Desc: 'AI creates a unique story with illustrations',
  features: 'Features',
  feature1Title: 'Personalization',
  feature1Desc: 'Your child becomes the hero of the story',
  feature2Title: 'AI Illustrations',
  feature2Desc: 'Unique artwork for every page',
  feature3Title: 'PDF Export',
  feature3Desc: 'Download and print your book',
  pricing: 'Pricing',
  pricingDesc: 'Simple and transparent pricing',
  perBook: 'per book',
  cta: 'Create your first fairy tale today',
  ctaDesc: 'A gift they\'ll remember forever',
  save: 'Save',
  cancel: 'Cancel',
  delete: 'Delete',
  edit: 'Edit',
  back: 'Back',
  next: 'Next',
  previous: 'Previous',
  page: 'Page',
  of: 'of',
  uploadPhoto: 'Upload Photo',
  changePhoto: 'Change Photo',
  loading: 'Loading...',
  error: 'Error',
  success: 'Success',
  welcomeBack: 'Welcome back!',
  createAccount: 'Create Account',
  myBooks: 'My Books',
  myChildren: 'My Children',
  settings: 'Settings',
  educatorDashboard: 'Educator Dashboard',
  generateNewBook: 'New Book',
  bookReady: 'Book is ready!',
  bookFailed: 'Generation failed',
  retry: 'Try Again',
  paymentHistory: 'Payment History',
  tokensToBuy: 'Number of tokens',
  proceedToPayment: 'Proceed to Payment',
  heroTitle: 'Magical stories\nabout your child',
  heroSubtitle: 'We create personalized children\'s books with AI — your child becomes the hero of adventures',
  uploadHint: 'JPEG, PNG or WebP, max 5 MB',
  minPassword: 'Minimum 8 characters',
  passwordsNoMatch: 'Passwords do not match',
  deleteConfirm: 'Are you sure you want to delete?',
  generatingBook: 'Creating your book...',
  generatingDesc: 'This may take a few minutes. AI is writing the story and drawing illustrations.',
};

const ru: TranslationKeys = {
  appName: 'СказкиМалыш',
  tagline: 'Персонализированные детские книги с ИИ',
  getStarted: 'Начать',
  login: 'Войти',
  register: 'Регистрация',
  logout: 'Выйти',
  email: 'Электронная почта',
  password: 'Пароль',
  name: 'Имя',
  confirmPassword: 'Подтвердите пароль',
  accountType: 'Тип аккаунта',
  parent: 'Родители',
  educator: 'Воспитатель / Садик',
  alreadyHaveAccount: 'Уже есть аккаунт?',
  noAccount: 'Нет аккаунта?',
  dashboard: 'Панель управления',
  tokens: 'Токены',
  buyTokens: 'Купить токены',
  tokenPrice: '1 токен = $7',
  children: 'Дети',
  addChild: 'Добавить ребёнка',
  childName: 'Имя ребёнка',
  childAge: 'Возраст',
  childPhoto: 'Фото ребёнка',
  traits: 'Черты характера',
  curious: 'Любознательный',
  friendly: 'Дружелюбный',
  brave: 'Смелый',
  creative: 'Творческий',
  kind: 'Добрый',
  adventurous: 'Упорный',
  books: 'Книги',
  generateBook: 'Создать книгу',
  generating: 'Генерация...',
  viewBook: 'Читать',
  downloadPdf: 'Скачать PDF',
  deleteBook: 'Удалить книгу',
  noChildren: 'Добавьте профиль ребёнка, чтобы начать',
  noBooks: 'Пока нет книг. Создайте первую!',
  selectLanguage: 'Язык интерфейса',
  bookLanguage: 'Язык книги',
  selectChild: 'Выберите ребёнка',
  insufficientTokens: 'Недостаточно токенов. Купите токены для генерации.',
  purchaseSuccess: 'Оплата успешна! Токены добавлены.',
  purchaseCancelled: 'Оплата отменена.',
  howItWorks: 'Как это работает',
  step1Title: 'Добавьте ребёнка',
  step1Desc: 'Создайте профиль с именем, возрастом и фото',
  step2Title: 'Купите токен',
  step2Desc: 'Один токен = одна персонализированная книга',
  step3Title: 'Получите книгу',
  step3Desc: 'ИИ создаст уникальную историю с иллюстрациями',
  features: 'Возможности',
  feature1Title: 'Персонализация',
  feature1Desc: 'Ваш ребёнок — главный герой сказки',
  feature2Title: 'ИИ иллюстрации',
  feature2Desc: 'Уникальные рисунки для каждой страницы',
  feature3Title: 'PDF экспорт',
  feature3Desc: 'Скачайте и распечатайте книгу',
  pricing: 'Цены',
  pricingDesc: 'Простая и прозрачная цена',
  perBook: 'за книгу',
  cta: 'Создайте первую сказку сегодня',
  ctaDesc: 'Подарок, который запомнится навсегда',
  save: 'Сохранить',
  cancel: 'Отмена',
  delete: 'Удалить',
  edit: 'Редактировать',
  back: 'Назад',
  next: 'Далее',
  previous: 'Предыдущая',
  page: 'Страница',
  of: 'из',
  uploadPhoto: 'Загрузить фото',
  changePhoto: 'Изменить фото',
  loading: 'Загрузка...',
  error: 'Ошибка',
  success: 'Успешно',
  welcomeBack: 'С возвращением!',
  createAccount: 'Создать аккаунт',
  myBooks: 'Мои книги',
  myChildren: 'Мои дети',
  settings: 'Настройки',
  educatorDashboard: 'Панель воспитателя',
  generateNewBook: 'Новая книга',
  bookReady: 'Книга готова!',
  bookFailed: 'Ошибка генерации',
  retry: 'Попробовать снова',
  paymentHistory: 'История платежей',
  tokensToBuy: 'Количество токенов',
  proceedToPayment: 'Перейти к оплате',
  heroTitle: 'Волшебные сказки\nо вашем ребёнке',
  heroSubtitle: 'Создаём персонализированные детские книги с ИИ — ваш ребёнок становится героем приключений',
  uploadHint: 'JPEG, PNG или WebP, макс. 5 МБ',
  minPassword: 'Минимум 8 символов',
  passwordsNoMatch: 'Пароли не совпадают',
  deleteConfirm: 'Вы уверены, что хотите удалить?',
  generatingBook: 'Создаём вашу книгу...',
  generatingDesc: 'Это может занять несколько минут. ИИ пишет историю и рисует иллюстрации.',
};

const pl: TranslationKeys = {
  appName: 'BajkiMalucha',
  tagline: 'Spersonalizowane książki dla dzieci z AI',
  getStarted: 'Zacznij',
  login: 'Zaloguj się',
  register: 'Rejestracja',
  logout: 'Wyloguj',
  email: 'E-mail',
  password: 'Hasło',
  name: 'Imię',
  confirmPassword: 'Potwierdź hasło',
  accountType: 'Typ konta',
  parent: 'Rodzice',
  educator: 'Wychowawca / Przedszkole',
  alreadyHaveAccount: 'Masz już konto?',
  noAccount: 'Nie masz konta?',
  dashboard: 'Panel',
  tokens: 'Tokeny',
  buyTokens: 'Kup tokeny',
  tokenPrice: '1 token = $7',
  children: 'Dzieci',
  addChild: 'Dodaj dziecko',
  childName: 'Imię dziecka',
  childAge: 'Wiek',
  childPhoto: 'Zdjęcie dziecka',
  traits: 'Cechy charakteru',
  curious: 'Ciekawski',
  friendly: 'Przyjazny',
  brave: 'Odważny',
  creative: 'Kreatywny',
  kind: 'Miły',
  adventurous: 'Żądny przygód',
  books: 'Książki',
  generateBook: 'Stwórz książkę',
  generating: 'Generowanie...',
  viewBook: 'Czytaj',
  downloadPdf: 'Pobierz PDF',
  deleteBook: 'Usuń książkę',
  noChildren: 'Dodaj profil dziecka, aby zacząć',
  noBooks: 'Brak książek. Stwórz pierwszą!',
  selectLanguage: 'Język interfejsu',
  bookLanguage: 'Język książki',
  selectChild: 'Wybierz dziecko',
  insufficientTokens: 'Niewystarczająca liczba tokenów. Kup tokeny, aby generować.',
  purchaseSuccess: 'Płatność udana! Tokeny dodane.',
  purchaseCancelled: 'Płatność anulowana.',
  howItWorks: 'Jak to działa',
  step1Title: 'Dodaj dziecko',
  step1Desc: 'Utwórz profil z imieniem, wiekiem i zdjęciem',
  step2Title: 'Kup token',
  step2Desc: 'Jeden token = jedna spersonalizowana książka',
  step3Title: 'Otrzymaj książkę',
  step3Desc: 'AI tworzy unikalną historię z ilustracjami',
  features: 'Funkcje',
  feature1Title: 'Personalizacja',
  feature1Desc: 'Twoje dziecko jest bohaterem bajki',
  feature2Title: 'Ilustracje AI',
  feature2Desc: 'Unikalne ilustracje na każdej stronie',
  feature3Title: 'Eksport PDF',
  feature3Desc: 'Pobierz i wydrukuj książkę',
  pricing: 'Cennik',
  pricingDesc: 'Proste i przejrzyste ceny',
  perBook: 'za książkę',
  cta: 'Stwórz pierwszą bajkę już dziś',
  ctaDesc: 'Prezent, który zostanie na zawsze',
  save: 'Zapisz',
  cancel: 'Anuluj',
  delete: 'Usuń',
  edit: 'Edytuj',
  back: 'Wstecz',
  next: 'Dalej',
  previous: 'Poprzednia',
  page: 'Strona',
  of: 'z',
  uploadPhoto: 'Prześlij zdjęcie',
  changePhoto: 'Zmień zdjęcie',
  loading: 'Ładowanie...',
  error: 'Błąd',
  success: 'Sukces',
  welcomeBack: 'Witaj ponownie!',
  createAccount: 'Utwórz konto',
  myBooks: 'Moje książki',
  myChildren: 'Moje dzieci',
  settings: 'Ustawienia',
  educatorDashboard: 'Panel wychowawcy',
  generateNewBook: 'Nowa książka',
  bookReady: 'Książka gotowa!',
  bookFailed: 'Błąd generowania',
  retry: 'Spróbuj ponownie',
  paymentHistory: 'Historia płatności',
  tokensToBuy: 'Liczba tokenów',
  proceedToPayment: 'Przejdź do płatności',
  heroTitle: 'Magiczne bajki\no Twoim dziecku',
  heroSubtitle: 'Tworzymy spersonalizowane książki dla dzieci z AI — Twoje dziecko staje się bohaterem przygód',
  uploadHint: 'JPEG, PNG lub WebP, maks. 5 MB',
  minPassword: 'Minimum 8 znaków',
  passwordsNoMatch: 'Hasła nie pasują',
  deleteConfirm: 'Czy na pewno chcesz usunąć?',
  generatingBook: 'Tworzymy Twoją książkę...',
  generatingDesc: 'To może potrwać kilka minut. AI pisze historię i rysuje ilustracje.',
};

export const translations: Record<Locale, TranslationKeys> = { uk, en, ru, pl };

export type TKey = keyof TranslationKeys;

export function t(locale: Locale, key: TKey): string {
  return translations[locale]?.[key] || translations.uk[key] || key;
}

export const LOCALE_LABELS: Record<Locale, string> = {
  uk: 'Українська',
  en: 'English',
  ru: 'Русский',
  pl: 'Polski',
};

export const TRAIT_KEYS: TKey[] = ['curious', 'friendly', 'brave', 'creative', 'kind', 'adventurous'];
