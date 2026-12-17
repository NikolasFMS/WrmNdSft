/* Pure Vanilla JS Data Bundle for «Тёплое с мягким» (Vanilka)
 * Zero dependencies — 85 double-sided definition cards, 60 double-sided task cards,
 * official co-op scoring tables, and complete RU/EN translations.
 */
(function (global) {
  "use strict";

  var BASE_DEFINITION_CARDS = [
  {
    "id": "def-01",
    "sideA": "Тёплое",
    "sideB": "Мягкое",
    "sideAEn": "Warm",
    "sideBEn": "Soft"
  },
  {
    "id": "def-02",
    "sideA": "Железное",
    "sideB": "Воздушное",
    "sideAEn": "Iron",
    "sideBEn": "Airy"
  },
  {
    "id": "def-03",
    "sideA": "Торговое",
    "sideB": "Домашнее",
    "sideAEn": "Commercial",
    "sideBEn": "Homemade"
  },
  {
    "id": "def-04",
    "sideA": "Сладкое",
    "sideB": "Острое",
    "sideAEn": "Sweet",
    "sideBEn": "Spicy"
  },
  {
    "id": "def-05",
    "sideA": "Дорогое",
    "sideB": "Народное",
    "sideAEn": "Expensive",
    "sideBEn": "Folk"
  },
  {
    "id": "def-06",
    "sideA": "Курортное",
    "sideB": "Зимнее",
    "sideAEn": "Resort",
    "sideBEn": "Wintry"
  },
  {
    "id": "def-07",
    "sideA": "Рекламируемое",
    "sideB": "Секретное",
    "sideAEn": "Advertised",
    "sideBEn": "Secret"
  },
  {
    "id": "def-08",
    "sideA": "Прыгучее",
    "sideB": "Тяжёлое",
    "sideAEn": "Bouncy",
    "sideBEn": "Heavy"
  },
  {
    "id": "def-09",
    "sideA": "Нательное",
    "sideB": "Уличное",
    "sideAEn": "Wearable",
    "sideBEn": "Street"
  },
  {
    "id": "def-10",
    "sideA": "Медицинское",
    "sideB": "Праздничное",
    "sideAEn": "Medical",
    "sideBEn": "Festive"
  },
  {
    "id": "def-11",
    "sideA": "Растяжимое",
    "sideB": "Хрупкое",
    "sideAEn": "Stretchy",
    "sideBEn": "Fragile"
  },
  {
    "id": "def-12",
    "sideA": "Молодёжное",
    "sideB": "Старинное",
    "sideAEn": "Youthful",
    "sideBEn": "Antique"
  },
  {
    "id": "def-13",
    "sideA": "Проблемное",
    "sideB": "Приятное",
    "sideAEn": "Problematic",
    "sideBEn": "Pleasant"
  },
  {
    "id": "def-14",
    "sideA": "Блестящее",
    "sideB": "Тёмное",
    "sideAEn": "Shiny",
    "sideBEn": "Dark"
  },
  {
    "id": "def-15",
    "sideA": "Социальное",
    "sideB": "Личное",
    "sideAEn": "Social",
    "sideBEn": "Personal"
  },
  {
    "id": "def-16",
    "sideA": "Красное",
    "sideB": "Квадратное",
    "sideAEn": "Red",
    "sideBEn": "Square"
  },
  {
    "id": "def-17",
    "sideA": "Шумное",
    "sideB": "Тихое",
    "sideAEn": "Noisy",
    "sideBEn": "Quiet"
  },
  {
    "id": "def-18",
    "sideA": "Мокрое",
    "sideB": "Сыпучее",
    "sideAEn": "Wet",
    "sideBEn": "Powdery"
  },
  {
    "id": "def-19",
    "sideA": "Колючее",
    "sideB": "Пушистое",
    "sideAEn": "Prickly",
    "sideBEn": "Fluffy"
  },
  {
    "id": "def-20",
    "sideA": "Липкое",
    "sideB": "Скользкое",
    "sideAEn": "Sticky",
    "sideBEn": "Slippery"
  },
  {
    "id": "def-21",
    "sideA": "Древнее",
    "sideB": "Цифровое",
    "sideAEn": "Ancient",
    "sideBEn": "Digital"
  },
  {
    "id": "def-22",
    "sideA": "Вкусное",
    "sideB": "Опасное",
    "sideAEn": "Tasty",
    "sideBEn": "Dangerous"
  },
  {
    "id": "def-23",
    "sideA": "Страшное",
    "sideB": "Смешное",
    "sideAEn": "Scary",
    "sideBEn": "Funny"
  },
  {
    "id": "def-24",
    "sideA": "Круглое",
    "sideB": "Длинное",
    "sideAEn": "Round",
    "sideBEn": "Long"
  },
  {
    "id": "def-25",
    "sideA": "Зелёное",
    "sideB": "Золотое",
    "sideAEn": "Green",
    "sideBEn": "Golden"
  },
  {
    "id": "def-26",
    "sideA": "Быстрое",
    "sideB": "Сонное",
    "sideAEn": "Fast",
    "sideBEn": "Sleepy"
  },
  {
    "id": "def-27",
    "sideA": "Горячее",
    "sideB": "Ледяное",
    "sideAEn": "Hot",
    "sideBEn": "Icy"
  },
  {
    "id": "def-28",
    "sideA": "Звонкое",
    "sideB": "Шелестящее",
    "sideAEn": "Ringing",
    "sideBEn": "Rustling"
  },
  {
    "id": "def-29",
    "sideA": "Яркое",
    "sideB": "Прозрачное",
    "sideAEn": "Bright",
    "sideBEn": "Transparent"
  },
  {
    "id": "def-30",
    "sideA": "Полезное",
    "sideB": "Вредное",
    "sideAEn": "Healthy",
    "sideBEn": "Harmful"
  },
  {
    "id": "def-31",
    "sideA": "Детское",
    "sideB": "Деловое",
    "sideAEn": "Childish",
    "sideBEn": "Business"
  },
  {
    "id": "def-32",
    "sideA": "Сказочное",
    "sideB": "Научное",
    "sideAEn": "Fairy-tale",
    "sideBEn": "Scientific"
  },
  {
    "id": "def-33",
    "sideA": "Спортивное",
    "sideB": "Диванное",
    "sideAEn": "Sporty",
    "sideBEn": "Couch-potato"
  },
  {
    "id": "def-34",
    "sideA": "Музыкальное",
    "sideB": "Кухонное",
    "sideAEn": "Musical",
    "sideBEn": "Kitchen"
  },
  {
    "id": "def-35",
    "sideA": "Съедобное",
    "sideB": "Ядовитое",
    "sideAEn": "Edible",
    "sideBEn": "Poisonous"
  },
  {
    "id": "def-36",
    "sideA": "Бумажное",
    "sideB": "Каменное",
    "sideAEn": "Paper",
    "sideBEn": "Stone"
  },
  {
    "id": "def-37",
    "sideA": "Деревянное",
    "sideB": "Пластиковое",
    "sideAEn": "Wooden",
    "sideBEn": "Plastic"
  },
  {
    "id": "def-38",
    "sideA": "Стеклянное",
    "sideB": "Резиновое",
    "sideAEn": "Glass",
    "sideBEn": "Rubber"
  },
  {
    "id": "def-39",
    "sideA": "Космическое",
    "sideB": "Подземное",
    "sideAEn": "Cosmic",
    "sideBEn": "Underground"
  },
  {
    "id": "def-40",
    "sideA": "Морское",
    "sideB": "Лесное",
    "sideAEn": "Marine",
    "sideBEn": "Forest"
  },
  {
    "id": "def-41",
    "sideA": "Городское",
    "sideB": "Деревенское",
    "sideAEn": "Urban",
    "sideBEn": "Rural"
  },
  {
    "id": "def-42",
    "sideA": "Летнее",
    "sideB": "Осеннее",
    "sideAEn": "Summer",
    "sideBEn": "Autumn"
  },
  {
    "id": "def-43",
    "sideA": "Утреннее",
    "sideB": "Ночное",
    "sideAEn": "Morning",
    "sideBEn": "Nocturnal"
  },
  {
    "id": "def-44",
    "sideA": "Романтичное",
    "sideB": "Военное",
    "sideAEn": "Romantic",
    "sideBEn": "Military"
  },
  {
    "id": "def-45",
    "sideA": "Уютное",
    "sideB": "Экстремальное",
    "sideAEn": "Cozy",
    "sideBEn": "Extreme"
  },
  {
    "id": "def-46",
    "sideA": "Скучное",
    "sideB": "Загадочное",
    "sideAEn": "Boring",
    "sideBEn": "Mysterious"
  },
  {
    "id": "def-47",
    "sideA": "Драгоценное",
    "sideB": "Одноразовое",
    "sideAEn": "Precious",
    "sideBEn": "Disposable"
  },
  {
    "id": "def-48",
    "sideA": "Огромное",
    "sideB": "Крошечное",
    "sideAEn": "Huge",
    "sideBEn": "Tiny"
  },
  {
    "id": "def-49",
    "sideA": "Плоское",
    "sideB": "Объёмное",
    "sideAEn": "Flat",
    "sideBEn": "Bulky"
  },
  {
    "id": "def-50",
    "sideA": "Полосатое",
    "sideB": "Пятнистое",
    "sideAEn": "Striped",
    "sideBEn": "Spotted"
  },
  {
    "id": "def-51",
    "sideA": "Ароматное",
    "sideB": "Едкое",
    "sideAEn": "Fragrant",
    "sideBEn": "Pungent"
  },
  {
    "id": "def-52",
    "sideA": "Кислое",
    "sideB": "Солёное",
    "sideAEn": "Sour",
    "sideBEn": "Salty"
  },
  {
    "id": "def-53",
    "sideA": "Горькое",
    "sideB": "Нежное",
    "sideAEn": "Bitter",
    "sideBEn": "Tender"
  },
  {
    "id": "def-54",
    "sideA": "Хрустящее",
    "sideB": "Жидкое",
    "sideAEn": "Crunchy",
    "sideBEn": "Liquid"
  },
  {
    "id": "def-55",
    "sideA": "Твёрдое",
    "sideB": "Тающее",
    "sideAEn": "Solid",
    "sideBEn": "Melting"
  },
  {
    "id": "def-56",
    "sideA": "Электрическое",
    "sideB": "Ручное",
    "sideAEn": "Electric",
    "sideBEn": "Manual"
  },
  {
    "id": "def-57",
    "sideA": "Механическое",
    "sideB": "Волшебное",
    "sideAEn": "Mechanical",
    "sideBEn": "Magical"
  },
  {
    "id": "def-58",
    "sideA": "Карманное",
    "sideB": "Настольное",
    "sideAEn": "Pocket-sized",
    "sideBEn": "Tabletop"
  },
  {
    "id": "def-59",
    "sideA": "Пляжное",
    "sideB": "Походное",
    "sideAEn": "Beach",
    "sideBEn": "Camping"
  },
  {
    "id": "def-60",
    "sideA": "Школьное",
    "sideB": "Офисное",
    "sideAEn": "School",
    "sideBEn": "Office"
  },
  {
    "id": "def-61",
    "sideA": "Театральное",
    "sideB": "Цирковое",
    "sideAEn": "Theatrical",
    "sideBEn": "Circus"
  },
  {
    "id": "def-62",
    "sideA": "Музейное",
    "sideB": "Массовое",
    "sideAEn": "Museum",
    "sideBEn": "Mainstream"
  },
  {
    "id": "def-63",
    "sideA": "Историческое",
    "sideB": "Будущее",
    "sideAEn": "Historical",
    "sideBEn": "Futuristic"
  },
  {
    "id": "def-64",
    "sideA": "Модное",
    "sideB": "Забытое",
    "sideAEn": "Trendy",
    "sideBEn": "Forgotten"
  },
  {
    "id": "def-65",
    "sideA": "Запретное",
    "sideB": "Официальное",
    "sideAEn": "Forbidden",
    "sideBEn": "Official"
  },
  {
    "id": "def-66",
    "sideA": "Экзотическое",
    "sideB": "Привычное",
    "sideAEn": "Exotic",
    "sideBEn": "Familiar"
  },
  {
    "id": "def-67",
    "sideA": "Редкое",
    "sideB": "Повседневное",
    "sideAEn": "Rare",
    "sideBEn": "Everyday"
  },
  {
    "id": "def-68",
    "sideA": "Творческое",
    "sideB": "Логическое",
    "sideAEn": "Creative",
    "sideBEn": "Logical"
  },
  {
    "id": "def-69",
    "sideA": "Эмоциональное",
    "sideB": "Спокойное",
    "sideAEn": "Emotional",
    "sideBEn": "Calm"
  },
  {
    "id": "def-70",
    "sideA": "Бодрое",
    "sideB": "Ленивое",
    "sideAEn": "Energetic",
    "sideBEn": "Lazy"
  },
  {
    "id": "def-71",
    "sideA": "Грубое",
    "sideB": "Вежливое",
    "sideAEn": "Rough",
    "sideBEn": "Polite"
  },
  {
    "id": "def-72",
    "sideA": "Хитрое",
    "sideB": "Честное",
    "sideAEn": "Clever",
    "sideBEn": "Honest"
  },
  {
    "id": "def-73",
    "sideA": "Капризное",
    "sideB": "Надёжное",
    "sideAEn": "Fickle",
    "sideBEn": "Reliable"
  },
  {
    "id": "def-74",
    "sideA": "Храброе",
    "sideB": "Пугливое",
    "sideAEn": "Brave",
    "sideBEn": "Timid"
  },
  {
    "id": "def-75",
    "sideA": "Заразное",
    "sideB": "Целебное",
    "sideAEn": "Contagious",
    "sideBEn": "Healing"
  },
  {
    "id": "def-76",
    "sideA": "Реальное",
    "sideB": "Выдуманное",
    "sideAEn": "Real",
    "sideBEn": "Fictional"
  },
  {
    "id": "def-77",
    "sideA": "Светящееся",
    "sideB": "Дымящееся",
    "sideAEn": "Glowing",
    "sideBEn": "Smoking"
  },
  {
    "id": "def-78",
    "sideA": "Вращающееся",
    "sideB": "Неподвижное",
    "sideAEn": "Spinning",
    "sideBEn": "Still"
  },
  {
    "id": "def-79",
    "sideA": "Летающее",
    "sideB": "Плавающее",
    "sideAEn": "Flying",
    "sideBEn": "Floating"
  },
  {
    "id": "def-80",
    "sideA": "Ползучее",
    "sideB": "Бегущее",
    "sideAEn": "Crawling",
    "sideBEn": "Running"
  },
  {
    "id": "def-81",
    "sideA": "Растущее",
    "sideB": "Горючее",
    "sideAEn": "Growing",
    "sideBEn": "Flammable"
  },
  {
    "id": "def-82",
    "sideA": "Магнитное",
    "sideB": "Пустое",
    "sideAEn": "Magnetic",
    "sideBEn": "Hollow"
  },
  {
    "id": "def-83",
    "sideA": "Семейное",
    "sideB": "Одиночное",
    "sideAEn": "Family",
    "sideBEn": "Solo"
  },
  {
    "id": "def-84",
    "sideA": "Дружеское",
    "sideB": "Государственное",
    "sideAEn": "Friendly",
    "sideBEn": "National"
  },
  {
    "id": "def-85",
    "sideA": "Срочное",
    "sideB": "Вечное",
    "sideAEn": "Urgent",
    "sideBEn": "Eternal"
  },
  {
    "id": "def-86",
    "sideA": "Многолетнее",
    "sideB": "Сезонное",
    "sideAEn": "Perennial",
    "sideBEn": "Seasonal"
  },
  {
    "id": "def-87",
    "sideA": "Открывающееся",
    "sideB": "Складное",
    "sideAEn": "Openable",
    "sideBEn": "Foldable"
  },
  {
    "id": "def-88",
    "sideA": "Нематериальное",
    "sideB": "Осязаемое",
    "sideAEn": "Intangible",
    "sideBEn": "Tangible"
  },
  {
    "id": "def-89",
    "sideA": "Сильное",
    "sideB": "Хлипкое",
    "sideAEn": "Strong",
    "sideBEn": "Flimsy"
  },
  {
    "id": "def-90",
    "sideA": "Собираемое",
    "sideB": "Рассыпчатое",
    "sideAEn": "Collectible",
    "sideBEn": "Crumbly"
  },
  {
    "id": "def-91",
    "sideA": "Дорожное",
    "sideB": "Оседлое",
    "sideAEn": "Travel",
    "sideBEn": "Settled"
  },
  {
    "id": "def-92",
    "sideA": "Пустяковое",
    "sideB": "Судьбоносное",
    "sideAEn": "Trivial",
    "sideBEn": "Fateful"
  },
  {
    "id": "def-93",
    "sideA": "Пупырчатое",
    "sideB": "Гладкое",
    "sideAEn": "Bumpy",
    "sideBEn": "Smooth"
  },
  {
    "id": "def-94",
    "sideA": "Ритмичное",
    "sideB": "Хаотичное",
    "sideAEn": "Rhythmic",
    "sideBEn": "Chaotic"
  },
  {
    "id": "def-95",
    "sideA": "Головное",
    "sideB": "Подручное",
    "sideAEn": "Head-worn",
    "sideBEn": "Handy"
  },
  {
    "id": "def-96",
    "sideA": "Поддельное",
    "sideB": "Подлинное",
    "sideAEn": "Counterfeit",
    "sideBEn": "Authentic"
  },
  {
    "id": "def-97",
    "sideA": "Любимое",
    "sideB": "Нежеланное",
    "sideAEn": "Beloved",
    "sideBEn": "Unwanted"
  },
  {
    "id": "def-98",
    "sideA": "Худое",
    "sideB": "Пышное",
    "sideAEn": "Thin",
    "sideBEn": "Plump"
  },
  {
    "id": "def-99",
    "sideA": "Беспощадное",
    "sideB": "Бережное",
    "sideAEn": "Merciless",
    "sideBEn": "Gentle"
  },
  {
    "id": "def-100",
    "sideA": "Увлекательное",
    "sideB": "Монотонное",
    "sideAEn": "Captivating",
    "sideBEn": "Monotonous"
  },
  {
    "id": "def-101",
    "sideA": "Освежающее",
    "sideB": "Душное",
    "sideAEn": "Refreshing",
    "sideBEn": "Stuffy"
  },
  {
    "id": "def-102",
    "sideA": "Позднее",
    "sideB": "Раннее",
    "sideAEn": "Late",
    "sideBEn": "Early"
  },
  {
    "id": "def-103",
    "sideA": "Тканевое",
    "sideB": "Кожаное",
    "sideAEn": "Fabric",
    "sideBEn": "Leather"
  },
  {
    "id": "def-104",
    "sideA": "Изнурительное",
    "sideB": "Расслабляющее",
    "sideAEn": "Exhausting",
    "sideBEn": "Relaxing"
  },
  {
    "id": "def-105",
    "sideA": "Порционное",
    "sideB": "Безразмерное",
    "sideAEn": "Portioned",
    "sideBEn": "Oversized"
  },
  {
    "id": "def-106",
    "sideA": "Нижнее",
    "sideB": "Верхнее",
    "sideAEn": "Lower",
    "sideBEn": "Upper"
  },
  {
    "id": "def-107",
    "sideA": "Печатное",
    "sideB": "Рукописное",
    "sideAEn": "Printed",
    "sideBEn": "Handwritten"
  },
  {
    "id": "def-108",
    "sideA": "Ценное",
    "sideB": "Бесплатное",
    "sideAEn": "Valuable",
    "sideBEn": "Free"
  },
  {
    "id": "def-109",
    "sideA": "Развлекательное",
    "sideB": "Познавательное",
    "sideAEn": "Entertaining",
    "sideBEn": "Educational"
  },
  {
    "id": "def-110",
    "sideA": "Скрипучее",
    "sideB": "Шипучее",
    "sideAEn": "Creaky",
    "sideBEn": "Fizzy"
  },
  {
    "id": "def-111",
    "sideA": "Вязаное",
    "sideB": "Плетёное",
    "sideAEn": "Knitted",
    "sideBEn": "Woven"
  },
  {
    "id": "def-112",
    "sideA": "Копчёное",
    "sideB": "Варёное",
    "sideAEn": "Smoked",
    "sideBEn": "Boiled"
  },
  {
    "id": "def-113",
    "sideA": "Матовое",
    "sideB": "Зеркальное",
    "sideAEn": "Matte",
    "sideBEn": "Mirrored"
  },
  {
    "id": "def-114",
    "sideA": "Угловатое",
    "sideB": "Обтекаемое",
    "sideAEn": "Angular",
    "sideBEn": "Streamlined"
  },
  {
    "id": "def-115",
    "sideA": "Пряное",
    "sideB": "Пресное",
    "sideAEn": "Spicy",
    "sideBEn": "Bland"
  },
  {
    "id": "def-116",
    "sideA": "Шершавое",
    "sideB": "Бархатное",
    "sideAEn": "Rough",
    "sideBEn": "Velvety"
  },
  {
    "id": "def-117",
    "sideA": "Пружинистое",
    "sideB": "Вязкое",
    "sideAEn": "Springy",
    "sideBEn": "Viscous"
  },
  {
    "id": "def-118",
    "sideA": "Овальное",
    "sideB": "Треугольное",
    "sideAEn": "Oval",
    "sideBEn": "Triangular"
  },
  {
    "id": "def-119",
    "sideA": "Душистое",
    "sideB": "Сквозное",
    "sideAEn": "Fragrant",
    "sideBEn": "Drafty"
  },
  {
    "id": "def-120",
    "sideA": "Половинчатое",
    "sideB": "Цельное",
    "sideAEn": "Partial",
    "sideBEn": "Whole"
  }
];

  var BASE_TASK_CARDS = [
  {
    "id": "task-01",
    "sideA": [
      "Крем",
      "Горизонт",
      "Жаба",
      "Торт",
      "Кастрюля"
    ],
    "sideB": [
      "Сахар",
      "Паста",
      "Фольга",
      "Бык",
      "Карате"
    ],
    "sideAEn": [
      "Cream",
      "Horizon",
      "Toad",
      "Cake",
      "Pot"
    ],
    "sideBEn": [
      "Sugar",
      "Pasta",
      "Foil",
      "Bull",
      "Karate"
    ]
  },
  {
    "id": "task-02",
    "sideA": [
      "Кактус",
      "Плед",
      "Ракета",
      "Сыр",
      "Будильник"
    ],
    "sideB": [
      "Зонт",
      "Пингвин",
      "Пароль",
      "Шоколад",
      "Якорь"
    ],
    "sideAEn": [
      "Cactus",
      "Blanket",
      "Rocket",
      "Cheese",
      "Alarm Clock"
    ],
    "sideBEn": [
      "Umbrella",
      "Penguin",
      "Password",
      "Chocolate",
      "Anchor"
    ]
  },
  {
    "id": "task-03",
    "sideA": [
      "Компас",
      "Мёд",
      "Вулкан",
      "Подушка",
      "Трамвай"
    ],
    "sideB": [
      "Скрипка",
      "Снежинка",
      "Чемодан",
      "Лимон",
      "Дракон"
    ],
    "sideAEn": [
      "Compass",
      "Honey",
      "Volcano",
      "Pillow",
      "Tram"
    ],
    "sideBEn": [
      "Violin",
      "Snowflake",
      "Suitcase",
      "Lemon",
      "Dragon"
    ]
  },
  {
    "id": "task-04",
    "sideA": [
      "Маяк",
      "Мыло",
      "Кофе",
      "Паутина",
      "Корона"
    ],
    "sideB": [
      "Батут",
      "Чеснок",
      "Тень",
      "Гитара",
      "Одеяло"
    ],
    "sideAEn": [
      "Lighthouse",
      "Soap",
      "Coffee",
      "Cobweb",
      "Crown"
    ],
    "sideBEn": [
      "Trampoline",
      "Garlic",
      "Shadow",
      "Guitar",
      "Duvet"
    ]
  },
  {
    "id": "task-05",
    "sideA": [
      "Фонарик",
      "Осьминог",
      "Пицца",
      "Зеркало",
      "Парашют"
    ],
    "sideB": [
      "Карандаш",
      "Облако",
      "Пельмень",
      "Рыцарь",
      "Светофор"
    ],
    "sideAEn": [
      "Flashlight",
      "Octopus",
      "Pizza",
      "Mirror",
      "Parachute"
    ],
    "sideBEn": [
      "Pencil",
      "Cloud",
      "Dumpling",
      "Knight",
      "Traffic Light"
    ]
  },
  {
    "id": "task-06",
    "sideA": [
      "Чайник",
      "Пчела",
      "Паспорт",
      "Мороженое",
      "Мост"
    ],
    "sideB": [
      "Гамак",
      "Молния",
      "Барабан",
      "Ключ",
      "Арбуз"
    ],
    "sideAEn": [
      "Kettle",
      "Bee",
      "Passport",
      "Ice Cream",
      "Bridge"
    ],
    "sideBEn": [
      "Hammock",
      "Lightning",
      "Drum",
      "Key",
      "Watermelon"
    ]
  },
  {
    "id": "task-07",
    "sideA": [
      "Батарейка",
      "Ковёр",
      "Акула",
      "Зефир",
      "Бинокль"
    ],
    "sideB": [
      "Свеча",
      "Верблюд",
      "Ножницы",
      "Туман",
      "Билет"
    ],
    "sideAEn": [
      "Battery",
      "Carpet",
      "Shark",
      "Marshmallow",
      "Binoculars"
    ],
    "sideBEn": [
      "Candle",
      "Camel",
      "Scissors",
      "Fog",
      "Ticket"
    ]
  },
  {
    "id": "task-08",
    "sideA": [
      "Лифт",
      "Клубника",
      "Сова",
      "Шарф",
      "Магнит"
    ],
    "sideB": [
      "Термос",
      "Медуза",
      "Диван",
      "Ураган",
      "Шахматы"
    ],
    "sideAEn": [
      "Elevator",
      "Strawberry",
      "Owl",
      "Scarf",
      "Magnet"
    ],
    "sideBEn": [
      "Thermos",
      "Jellyfish",
      "Sofa",
      "Hurricane",
      "Chess"
    ]
  },
  {
    "id": "task-09",
    "sideA": [
      "Холодильник",
      "Бабочка",
      "Гвоздь",
      "Борщ",
      "Радуга"
    ],
    "sideB": [
      "Велосипед",
      "Гриб",
      "Сейф",
      "Попкорн",
      "Призрак"
    ],
    "sideAEn": [
      "Fridge",
      "Butterfly",
      "Nail",
      "Borscht",
      "Rainbow"
    ],
    "sideBEn": [
      "Bicycle",
      "Mushroom",
      "Safe",
      "Popcorn",
      "Ghost"
    ]
  },
  {
    "id": "task-10",
    "sideA": [
      "Микрофон",
      "Черепаха",
      "Перец",
      "Варежка",
      "Остров"
    ],
    "sideB": [
      "Робот",
      "Кокос",
      "Свисток",
      "Лабиринт",
      "Снег"
    ],
    "sideAEn": [
      "Microphone",
      "Turtle",
      "Pepper",
      "Mitten",
      "Island"
    ],
    "sideBEn": [
      "Robot",
      "Coconut",
      "Whistle",
      "Maze",
      "Snow"
    ]
  },
  {
    "id": "task-11",
    "sideA": [
      "Скейтборд",
      "Ёжик",
      "Варенье",
      "Колокол",
      "Спутник"
    ],
    "sideB": [
      "Блендер",
      "Павлин",
      "Спичка",
      "Суп",
      "Пирамида"
    ],
    "sideAEn": [
      "Skateboard",
      "Hedgehog",
      "Jam",
      "Bell",
      "Satellite"
    ],
    "sideBEn": [
      "Blender",
      "Peacock",
      "Matchstick",
      "Soup",
      "Pyramid"
    ]
  },
  {
    "id": "task-12",
    "sideA": [
      "Рюкзак",
      "Хамелеон",
      "Круассан",
      "Топор",
      "Эхо"
    ],
    "sideB": [
      "Пылесос",
      "Фламинго",
      "Огурец",
      "Медаль",
      "Водопад"
    ],
    "sideAEn": [
      "Backpack",
      "Chameleon",
      "Croissant",
      "Axe",
      "Echo"
    ],
    "sideBEn": [
      "Vacuum",
      "Flamingo",
      "Cucumber",
      "Medal",
      "Waterfall"
    ]
  },
  {
    "id": "task-13",
    "sideA": [
      "Коньки",
      "Краб",
      "Кетчуп",
      "Флаг",
      "Сон"
    ],
    "sideB": [
      "Тостер",
      "Слон",
      "Жвачка",
      "Замок",
      "Комета"
    ],
    "sideAEn": [
      "Ice Skates",
      "Crab",
      "Ketchup",
      "Flag",
      "Dream"
    ],
    "sideBEn": [
      "Toaster",
      "Elephant",
      "Chewing Gum",
      "Castle",
      "Comet"
    ]
  },
  {
    "id": "task-14",
    "sideA": [
      "Наушники",
      "Белка",
      "Блин",
      "Меч",
      "Пустыня"
    ],
    "sideB": [
      "Утюг",
      "Дельфин",
      "Морковь",
      "Маска",
      "Закат"
    ],
    "sideAEn": [
      "Headphones",
      "Squirrel",
      "Pancake",
      "Sword",
      "Desert"
    ],
    "sideBEn": [
      "Iron",
      "Dolphin",
      "Carrot",
      "Mask",
      "Sunset"
    ]
  },
  {
    "id": "task-15",
    "sideA": [
      "Термометр",
      "Кот",
      "Пряник",
      "Парус",
      "Фейерверк"
    ],
    "sideB": [
      "Калькулятор",
      "Тигр",
      "Сметана",
      "Ящик",
      "Гроза"
    ],
    "sideAEn": [
      "Thermometer",
      "Cat",
      "Gingerbread",
      "Sail",
      "Fireworks"
    ],
    "sideBEn": [
      "Calculator",
      "Tiger",
      "Sour Cream",
      "Crate",
      "Thunderstorm"
    ]
  },
  {
    "id": "task-16",
    "sideA": [
      "Гиря",
      "Попугай",
      "Мармелад",
      "Свитер",
      "Туннель"
    ],
    "sideB": [
      "Фен",
      "Волк",
      "Ананас",
      "Трон",
      "Роса"
    ],
    "sideAEn": [
      "Kettlebell",
      "Parrot",
      "Gummy",
      "Sweater",
      "Tunnel"
    ],
    "sideBEn": [
      "Hairdryer",
      "Wolf",
      "Pineapple",
      "Throne",
      "Dew"
    ]
  },
  {
    "id": "task-17",
    "sideA": [
      "Качели",
      "Муравей",
      "Омлет",
      "Плащ",
      "Вулкан"
    ],
    "sideB": [
      "Штопор",
      "Кенгуру",
      "Банан",
      "Щит",
      "Айсберг"
    ],
    "sideAEn": [
      "Swing",
      "Ant",
      "Omelette",
      "Cloak",
      "Volcano"
    ],
    "sideBEn": [
      "Corkscrew",
      "Kangaroo",
      "Banana",
      "Shield",
      "Iceberg"
    ]
  },
  {
    "id": "task-18",
    "sideA": [
      "Кассета",
      "Улитка",
      "Грецкий орех",
      "Шляпа",
      "Пляж"
    ],
    "sideB": [
      "Дрель",
      "Лиса",
      "Халва",
      "Кольцо",
      "Лес"
    ],
    "sideAEn": [
      "Cassette",
      "Snail",
      "Walnut",
      "Hat",
      "Beach"
    ],
    "sideBEn": [
      "Drill",
      "Fox",
      "Halva",
      "Ring",
      "Forest"
    ]
  },
  {
    "id": "task-19",
    "sideA": [
      "Самокат",
      "Панда",
      "Горчица",
      "Куртка",
      "Пещера"
    ],
    "sideB": [
      "Насос",
      "Крокодил",
      "Йогурт",
      "Браслет",
      "Болото"
    ],
    "sideAEn": [
      "Scooter",
      "Panda",
      "Mustard",
      "Jacket",
      "Cave"
    ],
    "sideBEn": [
      "Pump",
      "Crocodile",
      "Yogurt",
      "Bracelet",
      "Swamp"
    ]
  },
  {
    "id": "task-20",
    "sideA": [
      "Глобус",
      "Комар",
      "Печенье",
      "Сапог",
      "Океан"
    ],
    "sideB": [
      "Степлер",
      "Медведь",
      "Изюм",
      "Галстук",
      "Река"
    ],
    "sideAEn": [
      "Globe",
      "Mosquito",
      "Cookie",
      "Boot",
      "Ocean"
    ],
    "sideBEn": [
      "Stapler",
      "Bear",
      "Raisin",
      "Necktie",
      "River"
    ]
  },
  {
    "id": "task-21",
    "sideA": [
      "Телескоп",
      "Лягушка",
      "Сухарь",
      "Носок",
      "Гора"
    ],
    "sideB": [
      "Отвёртка",
      "Жираф",
      "Кефир",
      "Ремень",
      "Поле"
    ],
    "sideAEn": [
      "Telescope",
      "Frog",
      "Crouton",
      "Sock",
      "Mountain"
    ],
    "sideBEn": [
      "Screwdriver",
      "Giraffe",
      "Kefir",
      "Belt",
      "Field"
    ]
  },
  {
    "id": "task-22",
    "sideA": [
      "Микроскоп",
      "Воробей",
      "Пирожок",
      "Кепка",
      "Степь"
    ],
    "sideB": [
      "Молоток",
      "Зебра",
      "Творог",
      "Брошь",
      "Парк"
    ],
    "sideAEn": [
      "Microscope",
      "Sparrow",
      "Pie",
      "Cap",
      "Steppe"
    ],
    "sideBEn": [
      "Hammer",
      "Zebra",
      "Cottage Cheese",
      "Brooch",
      "Park"
    ]
  },
  {
    "id": "task-23",
    "sideA": [
      "Песочные часы",
      "Хомяк",
      "Пончик",
      "Тапок",
      "Сад"
    ],
    "sideB": [
      "Пила",
      "Страус",
      "Кисель",
      "Серьга",
      "Каньон"
    ],
    "sideAEn": [
      "Hourglass",
      "Hamster",
      "Donut",
      "Slipper",
      "Garden"
    ],
    "sideBEn": [
      "Saw",
      "Ostrich",
      "Berry Jelly",
      "Earring",
      "Canyon"
    ]
  },
  {
    "id": "task-24",
    "sideA": [
      "Секундомер",
      "Бобёр",
      "Вафля",
      "Халат",
      "Тайга"
    ],
    "sideB": [
      "Лопата",
      "Енот",
      "Компот",
      "Зеркальце",
      "Тундра"
    ],
    "sideAEn": [
      "Stopwatch",
      "Beaver",
      "Waffle",
      "Bathrobe",
      "Taiga"
    ],
    "sideBEn": [
      "Shovel",
      "Raccoon",
      "Compote",
      "Hand Mirror",
      "Tundra"
    ]
  },
  {
    "id": "task-25",
    "sideA": [
      "Диктофон",
      "Барсук",
      "Бублик",
      "Пижама",
      "Джунгли"
    ],
    "sideB": [
      "Грабли",
      "Выдра",
      "Квас",
      "Расчёска",
      "Саванна"
    ],
    "sideAEn": [
      "Recorder",
      "Badger",
      "Bagel",
      "Pajamas",
      "Jungle"
    ],
    "sideBEn": [
      "Rake",
      "Otter",
      "Kvass",
      "Comb",
      "Savanna"
    ]
  },
  {
    "id": "task-26",
    "sideA": [
      "Проектор",
      "Сурок",
      "Кекс",
      "Фартук",
      "Оазис"
    ],
    "sideB": [
      "Лейка",
      "Лось",
      "Какао",
      "Зубная щётка",
      "Ледник"
    ],
    "sideAEn": [
      "Projector",
      "Marmot",
      "Muffin",
      "Apron",
      "Oasis"
    ],
    "sideBEn": [
      "Watering Can",
      "Moose",
      "Cocoa",
      "Toothbrush",
      "Glacier"
    ]
  },
  {
    "id": "task-27",
    "sideA": [
      "Принтер",
      "Олень",
      "Чизкейк",
      "Жилет",
      "Гейзер"
    ],
    "sideB": [
      "Ведро",
      "Кабан",
      "Лимонад",
      "Полотенце",
      "Фьорд"
    ],
    "sideAEn": [
      "Printer",
      "Deer",
      "Cheesecake",
      "Vest",
      "Geyser"
    ],
    "sideBEn": [
      "Bucket",
      "Boar",
      "Lemonade",
      "Towel",
      "Fjord"
    ]
  },
  {
    "id": "task-28",
    "sideA": [
      "Сканер",
      "Рысь",
      "Тирамису",
      "Комбинезон",
      "Атолл"
    ],
    "sideB": [
      "Метла",
      "Заяц",
      "Смузи",
      "Губка",
      "Кратер"
    ],
    "sideAEn": [
      "Scanner",
      "Lynx",
      "Tiramisu",
      "Overalls",
      "Atoll"
    ],
    "sideBEn": [
      "Broom",
      "Hare",
      "Smoothie",
      "Sponge",
      "Crater"
    ]
  },
  {
    "id": "task-29",
    "sideA": [
      "Клавиатура",
      "Куница",
      "Эклер",
      "Кардиган",
      "Лагуна"
    ],
    "sideB": [
      "Швабра",
      "Крот",
      "Глинтвейн",
      "Мочалка",
      "Дельта"
    ],
    "sideAEn": [
      "Keyboard",
      "Marten",
      "Eclair",
      "Cardigan",
      "Lagoon"
    ],
    "sideBEn": [
      "Mop",
      "Mole",
      "Mulled Wine",
      "Loofah",
      "River Delta"
    ]
  },
  {
    "id": "task-30",
    "sideA": [
      "Джойстик",
      "Суслик",
      "Безе",
      "Пальто",
      "Бухта"
    ],
    "sideB": [
      "Таз",
      "Мышь",
      "Эспрессо",
      "Шампунь",
      "Мыс"
    ],
    "sideAEn": [
      "Joystick",
      "Gopher",
      "Meringue",
      "Coat",
      "Bay"
    ],
    "sideBEn": [
      "Basin",
      "Mouse",
      "Espresso",
      "Shampoo",
      "Cape"
    ]
  },
  {
    "id": "task-31",
    "sideA": [
      "Флешка",
      "Коала",
      "Хлеб",
      "Джинсы",
      "Шторм"
    ],
    "sideB": [
      "Корзина",
      "Ленивец",
      "Лапша",
      "Духи",
      "Бриз"
    ],
    "sideAEn": [
      "USB Drive",
      "Koala",
      "Bread",
      "Jeans",
      "Storm"
    ],
    "sideBEn": [
      "Basket",
      "Sloth",
      "Noodles",
      "Perfume",
      "Breeze"
    ]
  },
  {
    "id": "task-32",
    "sideA": [
      "Роутер",
      "Сурикат",
      "Плов",
      "Пиджак",
      "Смерч"
    ],
    "sideB": [
      "Чайная ложка",
      "Броненосец",
      "Салат",
      "Помада",
      "Иней"
    ],
    "sideAEn": [
      "Router",
      "Meerkat",
      "Pilaf",
      "Blazer",
      "Tornado"
    ],
    "sideBEn": [
      "Teaspoon",
      "Armadillo",
      "Salad",
      "Lipstick",
      "Frost"
    ]
  },
  {
    "id": "task-33",
    "sideA": [
      "Антенна",
      "Утконос",
      "Окрошка",
      "Юбка",
      "Град"
    ],
    "sideB": [
      "Вилка",
      "Лама",
      "Рагу",
      "Пудра",
      "Оттепель"
    ],
    "sideAEn": [
      "Antenna",
      "Platypus",
      "Cold Soup",
      "Skirt",
      "Hail"
    ],
    "sideBEn": [
      "Fork",
      "Llama",
      "Stew",
      "Powder",
      "Thaw"
    ]
  },
  {
    "id": "task-34",
    "sideA": [
      "Светильник",
      "Морж",
      "Шашлык",
      "Рубашка",
      "Засуха"
    ],
    "sideB": [
      "Половник",
      "Тюлень",
      "Котлета",
      "Лак",
      "Прилив"
    ],
    "sideAEn": [
      "Lamp",
      "Walrus",
      "Barbecue",
      "Shirt",
      "Drought"
    ],
    "sideBEn": [
      "Ladle",
      "Seal",
      "Cutlet",
      "Nail Polish",
      "High Tide"
    ]
  },
  {
    "id": "task-35",
    "sideA": [
      "Люстра",
      "Кит",
      "Стейк",
      "Футболка",
      "Полнолуние"
    ],
    "sideB": [
      "Сковорода",
      "Касатка",
      "Блины",
      "Крем-брюле",
      "Затмение"
    ],
    "sideAEn": [
      "Chandelier",
      "Whale",
      "Steak",
      "T-shirt",
      "Full Moon"
    ],
    "sideBEn": [
      "Frying Pan",
      "Orca",
      "Crepes",
      "Creme Brulee",
      "Eclipse"
    ]
  },
  {
    "id": "task-36",
    "sideA": [
      "Торшер",
      "Скат",
      "Роллы",
      "Шорты",
      "Рассвет"
    ],
    "sideB": [
      "Дуршлаг",
      "Кальмар",
      "Лазанья",
      "Гель",
      "Сумерки"
    ],
    "sideAEn": [
      "Floor Lamp",
      "Stingray",
      "Sushi Rolls",
      "Shorts",
      "Dawn"
    ],
    "sideBEn": [
      "Colander",
      "Squid",
      "Lasagna",
      "Gel",
      "Twilight"
    ]
  },
  {
    "id": "task-37",
    "sideA": [
      "Камин",
      "Креветка",
      "Тако",
      "Кроссовки",
      "Мираж"
    ],
    "sideB": [
      "Тёрка",
      "Устрица",
      "Бургер",
      "Бальзам",
      "Северное сияние"
    ],
    "sideAEn": [
      "Fireplace",
      "Shrimp",
      "Taco",
      "Sneakers",
      "Mirage"
    ],
    "sideBEn": [
      "Grater",
      "Oyster",
      "Burger",
      "Balm",
      "Aurora"
    ]
  },
  {
    "id": "task-38",
    "sideA": [
      "Батарея",
      "Морская звезда",
      "Хот-дог",
      "Кеды",
      "Штиль"
    ],
    "sideB": [
      "Скалка",
      "Омар",
      "Сэндвич",
      "Лосьон",
      "Муссон"
    ],
    "sideAEn": [
      "Radiator",
      "Starfish",
      "Hot Dog",
      "Canvas Shoes",
      "Calm Sea"
    ],
    "sideBEn": [
      "Rolling Pin",
      "Lobster",
      "Sandwich",
      "Lotion",
      "Monsoon"
    ]
  },
  {
    "id": "task-39",
    "sideA": [
      "Вентилятор",
      "Конёк",
      "Наггетсы",
      "Туфли",
      "Метель"
    ],
    "sideB": [
      "Шумовка",
      "Сардина",
      "Хачапури",
      "Скраб",
      "Лавина"
    ],
    "sideAEn": [
      "Fan",
      "Seahorse",
      "Nuggets",
      "Dress Shoes",
      "Blizzard"
    ],
    "sideBEn": [
      "Skimmer",
      "Sardine",
      "Cheese Bread",
      "Scrub",
      "Avalanche"
    ]
  },
  {
    "id": "task-40",
    "sideA": [
      "Кондиционер",
      "Форель",
      "Чебурек",
      "Ботинки",
      "Землетрясение"
    ],
    "sideB": [
      "Венчик",
      "Щука",
      "Хинкали",
      "Пенка",
      "Цунами"
    ],
    "sideAEn": [
      "Air Conditioner",
      "Trout",
      "Pastie",
      "Boots",
      "Earthquake"
    ],
    "sideBEn": [
      "Whisk",
      "Pike",
      "Khinkali",
      "Foam",
      "Tsunami"
    ]
  },
  {
    "id": "task-41",
    "sideA": [
      "Гармонь",
      "Чайка",
      "Мандарин",
      "Ракетка",
      "Карнавал"
    ],
    "sideB": [
      "Флейта",
      "Аист",
      "Гранат",
      "Шайба",
      "Аукцион"
    ],
    "sideAEn": [
      "Accordion",
      "Seagull",
      "Tangerine",
      "Racket",
      "Carnival"
    ],
    "sideBEn": [
      "Flute",
      "Stork",
      "Pomegranate",
      "Hockey Puck",
      "Auction"
    ]
  },
  {
    "id": "task-42",
    "sideA": [
      "Саксофон",
      "Голубь",
      "Вишня",
      "Мяч",
      "Экскурсия"
    ],
    "sideB": [
      "Арфа",
      "Ворона",
      "Персик",
      "Штанга",
      "Ярмарка"
    ],
    "sideAEn": [
      "Saxophone",
      "Pigeon",
      "Cherry",
      "Ball",
      "Guided Tour"
    ],
    "sideBEn": [
      "Harp",
      "Crow",
      "Peach",
      "Barbell",
      "Fair"
    ]
  },
  {
    "id": "task-43",
    "sideA": [
      "Пианино",
      "Дятел",
      "Слива",
      "Скакалка",
      "Концерт"
    ],
    "sideB": [
      "Труба",
      "Ласточка",
      "Абрикос",
      "Обруч",
      "Парад"
    ],
    "sideAEn": [
      "Piano",
      "Woodpecker",
      "Plum",
      "Jump Rope",
      "Concert"
    ],
    "sideBEn": [
      "Trumpet",
      "Swallow",
      "Apricot",
      "Hula Hoop",
      "Parade"
    ]
  },
  {
    "id": "task-44",
    "sideA": [
      "Балалайка",
      "Синица",
      "Груша",
      "Лыжи",
      "Фестиваль"
    ],
    "sideB": [
      "Виолончель",
      "Снегирь",
      "Яблоко",
      "Ласты",
      "Пикник"
    ],
    "sideAEn": [
      "Balalaika",
      "Blue Tit",
      "Pear",
      "Skis",
      "Festival"
    ],
    "sideBEn": [
      "Cello",
      "Bullfinch",
      "Apple",
      "Flippers",
      "Picnic"
    ]
  },
  {
    "id": "task-45",
    "sideA": [
      "Бубен",
      "Скворец",
      "Виноград",
      "Шлем",
      "Марафон"
    ],
    "sideB": [
      "Ксилофон",
      "Лебедь",
      "Малина",
      "Боксёрская перчатка",
      "Репетиция"
    ],
    "sideAEn": [
      "Tambourine",
      "Starling",
      "Grapes",
      "Helmet",
      "Marathon"
    ],
    "sideBEn": [
      "Xylophone",
      "Swan",
      "Raspberry",
      "Boxing Glove",
      "Rehearsal"
    ]
  },
  {
    "id": "task-46",
    "sideA": [
      "Аккордеон",
      "Утка",
      "Черника",
      "Клюшка",
      "Свадьба"
    ],
    "sideB": [
      "Маракасы",
      "Пеликан",
      "Ежевика",
      "Сноуборд",
      "Выпускной"
    ],
    "sideAEn": [
      "Concertina",
      "Duck",
      "Blueberry",
      "Hockey Stick",
      "Wedding"
    ],
    "sideBEn": [
      "Maracas",
      "Pelican",
      "Blackberry",
      "Snowboard",
      "Prom"
    ]
  },
  {
    "id": "task-47",
    "sideA": [
      "Трамплин",
      "Гусь",
      "Клюква",
      "Сёрф",
      "Юбилей"
    ],
    "sideB": [
      "Колокольчик",
      "Индюк",
      "Смородина",
      "Байдарка",
      "Премьера"
    ],
    "sideAEn": [
      "Springboard",
      "Goose",
      "Cranberry",
      "Surfboard",
      "Anniversary"
    ],
    "sideBEn": [
      "Handbell",
      "Turkey",
      "Currant",
      "Kayak",
      "Premiere"
    ]
  },
  {
    "id": "task-48",
    "sideA": [
      "Матрёшка",
      "Петух",
      "Крыжовник",
      "Стрела",
      "Командировка"
    ],
    "sideB": [
      "Юла",
      "Цыплёнок",
      "Инжир",
      "Мишень",
      "Отпуск"
    ],
    "sideAEn": [
      "Nesting Doll",
      "Rooster",
      "Gooseberry",
      "Arrow",
      "Business Trip"
    ],
    "sideBEn": [
      "Spinning Top",
      "Chick",
      "Fig",
      "Target",
      "Vacation"
    ]
  },
  {
    "id": "task-49",
    "sideA": [
      "Конструктор",
      "Конь",
      "Финик",
      "Трофей",
      "Экзамен"
    ],
    "sideB": [
      "Пазл",
      "Овца",
      "Хурма",
      "Свисток судьи",
      "Собеседование"
    ],
    "sideAEn": [
      "Building Blocks",
      "Horse",
      "Date Fruit",
      "Trophy",
      "Exam"
    ],
    "sideBEn": [
      "Jigsaw Puzzle",
      "Sheep",
      "Persimmon",
      "Referee Whistle",
      "Job Interview"
    ]
  },
  {
    "id": "task-50",
    "sideA": [
      "Кубик Рубика",
      "Коза",
      "Киви",
      "Пьедестал",
      "Дежурство"
    ],
    "sideB": [
      "Домино",
      "Корова",
      "Манго",
      "Медальон",
      "Субботник"
    ],
    "sideAEn": [
      "Rubik's Cube",
      "Goat",
      "Kiwi",
      "Podium",
      "Night Shift"
    ],
    "sideBEn": [
      "Dominoes",
      "Cow",
      "Mango",
      "Locket",
      "Clean-up Day"
    ]
  },
  {
    "id": "task-51",
    "sideA": [
      "Воздушный шар",
      "Вертолёт",
      "Марка",
      "Книга",
      "Цирк"
    ],
    "sideB": [
      "Дирижабль",
      "Поезд",
      "Конверт",
      "Газета",
      "Театр"
    ],
    "sideAEn": [
      "Hot Air Balloon",
      "Helicopter",
      "Stamp",
      "Book",
      "Circus"
    ],
    "sideBEn": [
      "Airship",
      "Train",
      "Envelope",
      "Newspaper",
      "Theater"
    ]
  },
  {
    "id": "task-52",
    "sideA": [
      "Подводная лодка",
      "Автобус",
      "Печать",
      "Комикс",
      "Кинотеатр"
    ],
    "sideB": [
      "Яхта",
      "Троллейбус",
      "Открытка",
      "Словарь",
      "Музей"
    ],
    "sideAEn": [
      "Submarine",
      "Bus",
      "Wax Seal",
      "Comic Book",
      "Cinema"
    ],
    "sideBEn": [
      "Yacht",
      "Trolleybus",
      "Postcard",
      "Dictionary",
      "Museum"
    ]
  },
  {
    "id": "task-53",
    "sideA": [
      "Ледокол",
      "Метро",
      "Чек",
      "Дневник",
      "Библиотека"
    ],
    "sideB": [
      "Катер",
      "Такси",
      "Визитка",
      "Атлас",
      "Обсерватория"
    ],
    "sideAEn": [
      "Icebreaker",
      "Subway",
      "Receipt",
      "Diary",
      "Library"
    ],
    "sideBEn": [
      "Speedboat",
      "Taxi",
      "Business Card",
      "Atlas",
      "Observatory"
    ]
  },
  {
    "id": "task-54",
    "sideA": [
      "Паровоз",
      "Мотоцикл",
      "Монета",
      "Энциклопедия",
      "Зоопарк"
    ],
    "sideB": [
      "Трактор",
      "Фуникулёр",
      "Купюра",
      "Блокнот",
      "Ботанический сад"
    ],
    "sideAEn": [
      "Locomotive",
      "Motorcycle",
      "Coin",
      "Encyclopedia",
      "Zoo"
    ],
    "sideBEn": [
      "Tractor",
      "Funicular",
      "Banknote",
      "Notebook",
      "Botanical Garden"
    ]
  },
  {
    "id": "task-55",
    "sideA": [
      "Экскаватор",
      "Карета",
      "Жетон",
      "Календарь",
      "Аквариум"
    ],
    "sideB": [
      "Бульдозер",
      "Сани",
      "Купон",
      "Закладка",
      "Планетарий"
    ],
    "sideAEn": [
      "Excavator",
      "Carriage",
      "Token",
      "Calendar",
      "Aquarium"
    ],
    "sideBEn": [
      "Bulldozer",
      "Sleigh",
      "Coupon",
      "Bookmark",
      "Planetarium"
    ]
  },
  {
    "id": "task-56",
    "sideA": [
      "Пожарная машина",
      "Лодка",
      "Квитанция",
      "Альбом",
      "Вокзал"
    ],
    "sideB": [
      "Скорая помощь",
      "Плот",
      "Справка",
      "Тетрадь",
      "Аэропорт"
    ],
    "sideAEn": [
      "Fire Truck",
      "Rowboat",
      "Invoice",
      "Photo Album",
      "Train Station"
    ],
    "sideBEn": [
      "Ambulance",
      "Raft",
      "Certificate",
      "Exercise Book",
      "Airport"
    ]
  },
  {
    "id": "task-57",
    "sideA": [
      "Космонавт",
      "Пират",
      "Сфинкс",
      "Сокровище",
      "Секрет"
    ],
    "sideB": [
      "Детектив",
      "Ниндзя",
      "Единорог",
      "Карта",
      "Загадка"
    ],
    "sideAEn": [
      "Astronaut",
      "Pirate",
      "Sphinx",
      "Treasure",
      "Secret"
    ],
    "sideBEn": [
      "Detective",
      "Ninja",
      "Unicorn",
      "Map",
      "Riddle"
    ]
  },
  {
    "id": "task-58",
    "sideA": [
      "Фокусник",
      "Викинг",
      "Феникс",
      "Компас",
      "Слух"
    ],
    "sideB": [
      "Археолог",
      "Ковбой",
      "Кентавр",
      "Телеграмма",
      "Комплимент"
    ],
    "sideAEn": [
      "Magician",
      "Viking",
      "Phoenix",
      "Compass",
      "Rumor"
    ],
    "sideBEn": [
      "Archaeologist",
      "Cowboy",
      "Centaur",
      "Telegram",
      "Compliment"
    ]
  },
  {
    "id": "task-59",
    "sideA": [
      "Повар",
      "Самурай",
      "Русалка",
      "Рецепт",
      "Шутка"
    ],
    "sideB": [
      "Художник",
      "Астроном",
      "Грифон",
      "Черновик",
      "Мечта"
    ],
    "sideAEn": [
      "Chef",
      "Samurai",
      "Mermaid",
      "Recipe",
      "Joke"
    ],
    "sideBEn": [
      "Painter",
      "Astronomer",
      "Griffin",
      "Rough Draft",
      "Wish"
    ]
  },
  {
    "id": "task-60",
    "sideA": [
      "Дирижёр",
      "Капитан",
      "Домовой",
      "Автограф",
      "Воспоминание"
    ],
    "sideB": [
      "Садовник",
      "Алхимик",
      "Джинн",
      "Памятник",
      "Сюрприз"
    ],
    "sideAEn": [
      "Conductor",
      "Captain",
      "House Spirit",
      "Autograph",
      "Memory"
    ],
    "sideBEn": [
      "Gardener",
      "Alchemist",
      "Genie",
      "Monument",
      "Surprise"
    ]
  },
  {
    "id": "task-61",
    "sideA": ["Фляжка", "Авокадо", "Геккон", "Пристань", "Блик"],
    "sideB": ["Шезлонг", "Бриошь", "Цапля", "Причал", "Силуэт"],
    "sideAEn": ["Flask", "Avocado", "Gecko", "Jetty", "Glare"],
    "sideBEn": ["Deck Chair", "Brioche", "Heron", "Pier", "Silhouette"]
  },
  {
    "id": "task-62",
    "sideA": ["Патефон", "Васаби", "Хорёк", "Тоннель", "Интрига"],
    "sideB": ["Метроном", "Имбирь", "Горностай", "Перекрёсток", "Сплетня"],
    "sideAEn": ["Gramophone", "Wasabi", "Ferret", "Tunnel", "Intrigue"],
    "sideBEn": ["Metronome", "Ginger", "Stoat", "Crossroads", "Gossip"]
  },
  {
    "id": "task-63",
    "sideA": ["Скафандр", "Курага", "Альпака", "Чердак", "Азарт"],
    "sideB": ["Акваланг", "Чернослив", "Капибара", "Подвал", "Ностальгия"],
    "sideAEn": ["Spacesuit", "Dried Apricot", "Alpaca", "Attic", "Thrill"],
    "sideBEn": ["Scuba Gear", "Prune", "Capybara", "Basement", "Nostalgia"]
  },
  {
    "id": "task-64",
    "sideA": ["Соковыжималка", "Профитроль", "Дикобраз", "Оранжерея", "Пауза"],
    "sideB": ["Кофемолка", "Парфе", "Тапир", "Планета", "Дедлайн"],
    "sideAEn": ["Juicer", "Profiterole", "Porcupine", "Greenhouse", "Pause"],
    "sideBEn": ["Coffee Grinder", "Parfait", "Tapir", "Planet", "Deadline"]
  },
  {
    "id": "task-65",
    "sideA": ["Подзорная труба", "Фисташка", "Журавль", "Ущелье", "Флирт"],
    "sideB": ["Лупа", "Миндаль", "Тукан", "Перекат", "Компромисс"],
    "sideAEn": ["Spyglass", "Pistachio", "Crane", "Gorge", "Flirt"],
    "sideBEn": ["Magnifying Glass", "Almond", "Toucan", "River Rapids", "Compromise"]
  },
  {
    "id": "task-66",
    "sideA": ["Стремянка", "Ревень", "Выхухоль", "Пасека", "Шёпот"],
    "sideB": ["Табурет", "Щавель", "Бурундук", "Мельница", "Хохот"],
    "sideAEn": ["Stepladder", "Rhubarb", "Desman", "Apiary", "Whisper"],
    "sideBEn": ["Stool", "Sorrel", "Chipmunk", "Windmill", "Laughter"]
  },
  {
    "id": "task-67",
    "sideA": ["Флюгер", "Пышка", "Камбала", "Амфитеатр", "Марево"],
    "sideB": ["Громоотвод", "Коржик", "Нерпа", "Карусель", "Дежавю"],
    "sideAEn": ["Weathervane", "Beignet", "Flounder", "Amphitheater", "Haze"],
    "sideBEn": ["Lightning Rod", "Shortbread", "Ringed Seal", "Carousel", "Deja Vu"]
  },
  {
    "id": "task-68",
    "sideA": ["Портсигар", "Оливка", "Светлячок", "Базар", "Аплодисменты"],
    "sideB": ["Копилка", "Каперс", "Богомол", "Барахолка", "Овация"],
    "sideAEn": ["Cigarette Case", "Olive", "Firefly", "Bazaar", "Applause"],
    "sideBEn": ["Piggy Bank", "Caper", "Mantis", "Flea Market", "Ovation"]
  },
  {
    "id": "task-69",
    "sideA": ["Калейдоскоп", "Нуга", "Лемур", "Грот", "Парадокс"],
    "sideB": ["Стереоскоп", "Пастила", "Опоссум", "Затон", "Дилемма"],
    "sideAEn": ["Kaleidoscope", "Nougat", "Lemur", "Grotto", "Paradox"],
    "sideBEn": ["Stereoscope", "Fruit Paste", "Opossum", "Backwater", "Dilemma"]
  },
  {
    "id": "task-70",
    "sideA": ["Шлагбаум", "Козинак", "Мангуст", "Балкон", "Карантин"],
    "sideB": ["Турникет", "Щербет", "Вомбат", "Веранда", "Каникулы"],
    "sideAEn": ["Barrier Gate", "Seed Brittle", "Mongoose", "Balcony", "Quarantine"],
    "sideBEn": ["Turnstile", "Sherbet", "Wombat", "Veranda", "Holidays"]
  },
  {
    "id": "task-71",
    "sideA": ["Шкатулка", "Равиоли", "Перепел", "Набережная", "Импровизация"],
    "sideB": ["Саквояж", "Ньокки", "Фазан", "Привал", "Дебют"],
    "sideAEn": ["Jewelry Box", "Ravioli", "Quail", "Embankment", "Improvisation"],
    "sideBEn": ["Carpetbag", "Gnocchi", "Pheasant", "Campsite", "Debut"]
  },
  {
    "id": "task-72",
    "sideA": ["Подтяжки", "Базилик", "Лангуст", "Коса", "Ревность"],
    "sideB": ["Запонки", "Корица", "Каракатица", "Риф", "Зависть"],
    "sideAEn": ["Suspenders", "Basil", "Spiny Lobster", "Sandspit", "Jealousy"],
    "sideBEn": ["Cufflinks", "Cinnamon", "Cuttlefish", "Reef", "Envy"]
  },
  {
    "id": "task-73",
    "sideA": ["Клаксон", "Кешью", "Косуля", "Торос", "Алиби"],
    "sideB": ["Камертон", "Фундук", "Зубр", "Бархан", "Вердикт"],
    "sideAEn": ["Car Horn", "Cashew", "Roe Deer", "Ice Hummock", "Alibi"],
    "sideBEn": ["Tuning Fork", "Hazelnut", "Bison", "Sand Dune", "Verdict"]
  },
  {
    "id": "task-74",
    "sideA": ["Вантуз", "Морс", "Ласка", "Трамвайная линия", "Спойлер"],
    "sideB": ["Веник", "Капучино", "Норка", "Канатная дорога", "Инсайт"],
    "sideAEn": ["Plunger", "Berry Drink", "Weasel", "Tram Line", "Spoiler"],
    "sideBEn": ["Broom", "Cappuccino", "Mink", "Cable Car", "Insight"]
  },
  {
    "id": "task-75",
    "sideA": ["Бумеранг", "Штрудель", "Каракал", "Фонтан", "Блеф"],
    "sideB": ["Рогатка", "Шарлотка", "Гепард", "Родник", "Пари"],
    "sideAEn": ["Boomerang", "Strudel", "Caracal", "Fountain", "Bluff"],
    "sideBEn": ["Slingshot", "Apple Pie", "Cheetah", "Spring", "Wager"]
  },
  {
    "id": "task-76",
    "sideA": ["Напёрсток", "Хрен", "Удод", "Ангар", "Соблазн"],
    "sideB": ["Пинцет", "Укроп", "Зяблик", "Депо", "Сомнение"],
    "sideAEn": ["Thimble", "Horseradish", "Hoopoe", "Hangar", "Temptation"],
    "sideBEn": ["Tweezers", "Dill", "Chaffinch", "Depot", "Doubt"]
  },
  {
    "id": "task-77",
    "sideA": ["Маятник", "Личи", "Муравьед", "Виадук", "Авантюра"],
    "sideB": ["Хронометр", "Папайя", "Ехидна", "Эстакада", "Рутина"],
    "sideAEn": ["Pendulum", "Lychee", "Anteater", "Viaduct", "Adventure"],
    "sideBEn": ["Chronometer", "Papaya", "Echidna", "Overpass", "Routine"]
  },
  {
    "id": "task-78",
    "sideA": ["Гобелен", "Буррито", "Филин", "Космодром", "Эйфория"],
    "sideB": ["Витраж", "Кесадилья", "Баклан", "Приют", "Апатия"],
    "sideAEn": ["Tapestry", "Burrito", "Eagle Owl", "Spaceport", "Euphoria"],
    "sideBEn": ["Stained Glass", "Quesadilla", "Cormorant", "Shelter", "Apathy"]
  },
  {
    "id": "task-79",
    "sideA": ["Прищепка", "Крендель", "Актиния", "Беседка", "Сенсация"],
    "sideB": ["Булавка", "Баранка", "Мидия", "Теплица", "Традиция"],
    "sideAEn": ["Clothespin", "Pretzel", "Sea Anemone", "Gazebo", "Sensation"],
    "sideBEn": ["Safety Pin", "Bagel Ring", "Mussel", "Conservatory", "Tradition"]
  },
  {
    "id": "task-80",
    "sideA": ["Ступка", "Артишок", "Шмель", "Бульвар", "Харизма"],
    "sideB": ["Сито", "Спаржа", "Стрекоза", "Переулок", "Интуиция"],
    "sideAEn": ["Mortar", "Artichoke", "Bumblebee", "Boulevard", "Charisma"],
    "sideBEn": ["Sieve", "Asparagus", "Dragonfly", "Alley", "Intuition"]
  },
  {
    "id": "task-81",
    "sideA": ["Шарманка", "Брусника", "Колибри", "Шахта", "Юмор"],
    "sideB": ["Волынка", "Облепиха", "Альбатрос", "Карьер", "Ирония"],
    "sideAEn": ["Barrel Organ", "Lingonberry", "Hummingbird", "Mine", "Humor"],
    "sideBEn": ["Bagpipes", "Sea Buckthorn", "Albatross", "Quarry", "Irony"]
  },
  {
    "id": "task-82",
    "sideA": ["Абажур", "Рататуй", "Тушканчик", "Заповедник", "Обещание"],
    "sideB": ["Подсвечник", "Гаспачо", "Шиншилла", "Дендрарий", "Извинение"],
    "sideAEn": ["Lampshade", "Ratatouille", "Jerboa", "Nature Reserve", "Promise"],
    "sideBEn": ["Candlestick", "Gazpacho", "Chinchilla", "Arboretum", "Apology"]
  },
  {
    "id": "task-83",
    "sideA": ["Пульверизатор", "Чуррос", "Тритон", "Пансионат", "Стимул"],
    "sideB": ["Овощечистка", "Маффин", "Игуана", "Хостел", "Энтузиазм"],
    "sideAEn": ["Spray Bottle", "Churros", "Newt", "Resort Lodge", "Incentive"],
    "sideBEn": ["Peeler", "Muffin", "Iguana", "Hostel", "Enthusiasm"]
  },
  {
    "id": "task-84",
    "sideA": ["Кокошник", "Хумус", "Блоха", "Платформа", "Эпилог"],
    "sideB": ["Сомбреро", "Песто", "Цикада", "Перрон", "Пролог"],
    "sideAEn": ["Kokoshnik", "Hummus", "Flea", "Platform", "Epilogue"],
    "sideBEn": ["Sombrero", "Pesto", "Cicada", "Train Platform", "Prologue"]
  },
  {
    "id": "task-85",
    "sideA": ["Стремя", "Марципан", "Антилопа", "Катакомбы", "Кульминация"],
    "sideB": ["Уздечка", "Пралине", "Окапи", "Подземелье", "Антракт"],
    "sideAEn": ["Stirrup", "Marzipan", "Antelope", "Catacombs", "Climax"],
    "sideBEn": ["Bridle", "Praline", "Okapi", "Dungeon", "Intermission"]
  }
];

  var COOP_TALK_TABLE = {
  "2": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 21
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 22,
      "maxScore": 28
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 29,
      "maxScore": 36
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 37,
      "maxScore": 43
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 44,
      "maxScore": null
    }
  ],
  "3": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 16
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 17,
      "maxScore": 21
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 22,
      "maxScore": 27
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 28,
      "maxScore": 32
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 33,
      "maxScore": null
    }
  ],
  "4": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 21
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 22,
      "maxScore": 28
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 29,
      "maxScore": 36
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 37,
      "maxScore": 43
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 44,
      "maxScore": null
    }
  ],
  "5": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 13
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 14,
      "maxScore": 18
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 19,
      "maxScore": 22
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 23,
      "maxScore": 27
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 28,
      "maxScore": null
    }
  ],
  "6": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 16
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 17,
      "maxScore": 21
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 22,
      "maxScore": 27
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 28,
      "maxScore": 32
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 33,
      "maxScore": null
    }
  ],
  "7": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 18
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 19,
      "maxScore": 25
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 26,
      "maxScore": 31
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 32,
      "maxScore": 37
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 38,
      "maxScore": null
    }
  ],
  "8": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 21
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 22,
      "maxScore": 28
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 29,
      "maxScore": 36
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 37,
      "maxScore": 43
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 44,
      "maxScore": null
    }
  ]
};

  var COOP_MIND_TABLE = {
  "2": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 7
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 8,
      "maxScore": 9
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 10,
      "maxScore": 12
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 13,
      "maxScore": 14
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 15,
      "maxScore": null
    }
  ],
  "3": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 8
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 9,
      "maxScore": 10
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 11,
      "maxScore": 13
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 14,
      "maxScore": 16
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 17,
      "maxScore": null
    }
  ],
  "4": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 21
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 22,
      "maxScore": 28
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 29,
      "maxScore": 36
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 37,
      "maxScore": 43
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 44,
      "maxScore": null
    }
  ],
  "5": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 22
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 23,
      "maxScore": 30
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 31,
      "maxScore": 37
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 38,
      "maxScore": 45
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 46,
      "maxScore": null
    }
  ],
  "6": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 40
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 41,
      "maxScore": 54
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 55,
      "maxScore": 67
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 68,
      "maxScore": 81
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 82,
      "maxScore": null
    }
  ],
  "7": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 66
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 67,
      "maxScore": 88
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 89,
      "maxScore": 110
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 111,
      "maxScore": 132
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 133,
      "maxScore": null
    }
  ],
  "8": [
    {
      "rank": 1,
      "title": "Печально... Может, в другой раз получится?",
      "minScore": 0,
      "maxScore": 100
    },
    {
      "rank": 2,
      "title": "Могло быть хуже! Попробуем ещё?",
      "minScore": 101,
      "maxScore": 134
    },
    {
      "rank": 3,
      "title": "Недурно, но есть к чему стремиться!",
      "minScore": 135,
      "maxScore": 168
    },
    {
      "rank": 4,
      "title": "Отличный результат!",
      "minScore": 169,
      "maxScore": 201
    },
    {
      "rank": 5,
      "title": "Ого! Вы что, телепаты?!",
      "minScore": 202,
      "maxScore": null
    }
  ]
};

  var PLAYER_COLORS = [
  {
    "id": "magenta",
    "hex": "#D9387E",
    "label": "Малиновый"
  },
  {
    "id": "cobalt",
    "hex": "#2563EB",
    "label": "Синий"
  },
  {
    "id": "emerald",
    "hex": "#059669",
    "label": "Зелёный"
  },
  {
    "id": "amber",
    "hex": "#D97706",
    "label": "Янтарный"
  },
  {
    "id": "violet",
    "hex": "#7C3AED",
    "label": "Фиолетовый"
  },
  {
    "id": "crimson",
    "hex": "#DC2626",
    "label": "Красный"
  },
  {
    "id": "teal",
    "hex": "#0D9488",
    "label": "Бирюзовый"
  },
  {
    "id": "slate",
    "hex": "#475569",
    "label": "Графитовый"
  }
];

  var PLURAL_FORMS = {
    ru: {
      round: ["раунд", "раунда", "раундов"],
      turn: ["ход", "хода", "ходов"],
      player: ["игрок", "игрока", "игроков"],
      point: ["очко", "очка", "очков"],
      card: ["карта", "карты", "карт"],
      side: ["сторона", "стороны", "сторон"],
      word: ["слово", "слова", "слов"]
    },
    en: {
      round: ["round", "rounds", "rounds"],
      turn: ["turn", "turns", "turns"],
      player: ["player", "players", "players"],
      point: ["point", "points", "points"],
      card: ["card", "cards", "cards"],
      side: ["side", "sides", "sides"],
      word: ["word", "words", "words"]
    }
  };

  function pluralize(count, key, language) {
    var lang = language === "en" ? "en" : "ru";
    var n = Math.abs(Math.trunc(Number(count) || 0));
    var forms = PLURAL_FORMS[lang][key];
    if (!forms) return "";
    if (lang === "en") {
      return n === 1 ? forms[0] : forms[1];
    }
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return forms[0];
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
    return forms[2];
  }

  var TRANSLATIONS = {
    "ru": {
      "brand": "Тёплое с мягким",
      "homeSubtitle": "Цифровой планшет для настольной игры",
      "homeDeckSummary": "карт заданий · определений",
      "startNewGame": "Начать игру",
      "continueGame": "Продолжить игру",
      "deleteSavedGame": "Удалить партию",
      "deleteGameTitle": "Удалить начатую партию?",
      "deleteGameBody": "Текущий счёт, ход и открытые на планшете карты будут удалены. Использованные ранее слова и ваши колоды сохранятся.",
      "deleteGameConfirm": "Удалить партию",
      "activeGameLabel": "Незавершённая партия",
      "startFreshConfirmTitle": "Начать новую партию?",
      "startFreshConfirmBody": "Текущая незавершённая партия будет заменена новой. Вы уверены?",
      "startFreshConfirmBtn": "Начать заново",
      "settingsTitle": "Настройки",
      "tabSettings": "Параметры",
      "tabRules": "Правила",
      "tabTables": "Таблицы",
      "tabDecks": "Колоды",
      "darkThemeTitle": "Тёмная тема",
      "darkThemeDesc": "Мягкий вечерний режим для игры при приглушённом свете",
      "wakeLockTitle": "Не выключать экран",
      "wakeLockDesc": "Экран телефона не гаснет, пока открыто приложение",
      "wakeLockUnsupported": "Браузер не поддерживает удержание экрана",
      "soundTitle": "Звуковые эффекты",
      "soundDesc": "Щелчки дисков, переворот карт и сигнал победы",
      "hapticsTitle": "Тактильная отдача",
      "hapticsDesc": "Лёгкая вибрация при нажатиях и фиксации рядов",
      "deckMemoryTitle": "Память сыгранных слов",
      "deckMemoryDesc": "Использованные карточки не повторяются, пока колода не закончится целиком",
      "deckTasksProgress": "Задания",
      "deckDefsProgress": "Определения",
      "deckUsedOf": "из",
      "resetDeckBtn": "Сбросить память колоды",
      "resetDeckConfirmTitle": "Перетасовать всю колоду?",
      "resetDeckConfirmBody": "История использованных слов и определений очистится, и все карточки снова вернутся в колоду.",
      "resetDeckConfirmBtn": "Перетасовать",
      "deckResetToast": "Колода полностью перетасована",
      "appSectionTitle": "Приложение и офлайн",
      "installedBadge": "Установлено на устройство · Готово к офлайну",
      "sideLabel": "Сторона",
      "sideA": "А",
      "sideB": "Б",
      "round": "Раунд",
      "turn": "Ход",
      "presenter": "Ведущий",
      "teamScore": "Счёт команды",
      "exitModalTitle": "Выйти на главный экран?",
      "exitModalBody": "Текущая партия автоматически сохранена — вы сможете продолжить её в любой момент или удалить на главном экране.",
      "exitFinishedBody": "Партия завершена — выход на главный экран закроет итоги без сохранения игры.",
      "exitSetupBody": "Вернуться на главный экран?",
      "exitToMenu": "На главный экран",
      "exitAndReset": "Удалить партию и выйти",
      "stayInGame": "Остаться",
      "installAppBtn": "Установить на устройство",
      "installIOSBtn": "Установить на iPhone",
      "iosInstallTitle": "Установка на iPhone / iPad",
      "iosInstallStep1": "Нажмите кнопку «Поделиться» в нижней панели Safari.",
      "iosInstallStep2": "Пролистайте вниз и выберите «На экран «Домой»».",
      "iosInstallStep3": "Нажмите «Добавить» — игра будет открываться на весь экран и работать без интернета.",
      "closeBtn": "Понятно",
      "offlineReadyText": "Офлайн-режим · Работает без интернета",
      "stepPrefix": "Шаг",
      "ofWord": "из",
      "backBtn": "Назад",
      "nextBtn": "Далее",
      "modes": {
        "competitive": {
          "title": "Соревновательный",
          "playersHint": "3–8 игроков",
          "summary": "Каждый сам за себя. Ошибки убираются, а нижние жетоны сдвигаются вверх на больший бонус."
        },
        "coop_talk": {
          "title": "Давай поговорим!",
          "playersHint": "2–8 игроков · Кооп",
          "summary": "Команда вслух обсуждает подсказки и расставляет все 5 слов от самого вероятного к маловероятному."
        },
        "coop_mind": {
          "title": "Сила мысли!",
          "playersHint": "2–8 игроков · Кооп",
          "summary": "Молчаливое голосование. Ошибки не сдвигают жетоны; верные ответы идут в общую копилку."
        }
      },
      "setupModeTitle": "Выберите режим",
      "setupPlayersTitle": "Состав игроков",
      "nextToPlayersBtn": "Далее: Игроки",
      "startGame": "Начать партию",
      "addPlayer": "Добавить",
      "playerPlaceholder": "Игрок",
      "colorTip": "Нажмите на цветной значок, чтобы сменить цвет",
      "yellowBoardBonuses": "Жёлтое поле",
      "blueBoardBonuses": "Синее поле: 6 · 4 · 2 · 1 · 0",
      "handoffTitle": "Передайте планшет",
      "handoffRole": "Ведущий этого хода",
      "handoffHint": "Другие игроки не должны подсматривать экран при выборе слова.",
      "handoffReadyBtn": "Удерживайте — я ведущий",
      "flipSideBtn": "Сторона",
      "otherCardBtn": "Другая",
      "taskCardTitle": "Карточка задания",
      "drawRandomBtn": "Вытянуть случайное слово",
      "holdWordCardHint": "Или нажмите и удерживайте нужное слово на карточке",
      "holdWordShorterToast": "Удерживайте слово на карточке чуть дольше",
      "manualPickShort": "Выбрать номер вручную",
      "manualPickTitle": "Выберите номер слова",
      "manualPickHint": "Если вы тянули физический жетон из коробки",
      "holdToRevealWord": "Удерживайте, чтобы увидеть слово",
      "holdingWordHint": "Отпустите, чтобы скрыть",
      "youExplainLabel": "Вы объясняете",
      "tokenFaceDownTitle": "Секретное слово скрыто",
      "redrawBtn": "Перетянуть",
      "secretPickedBadge": "Секрет",
      "goToBoardBtn": "К планшету",
      "boardTitle": "Планшет объяснений",
      "holdPeekShort": "Удерживайте для просмотра",
      "lockedLabel": "Готово",
      "centeredLabel": "Сдвиньте диски",
      "rowLabel": "Ряд",
      "distributePrompt": "Сдвиньте 6 дисков влево или вправо",
      "lockRowBtn": "Зафиксировать ряд",
      "lockLastRowBtn": "Зафиксировать 5-й ряд",
      "undoRowShort": "Отменить",
      "all5Filled": "Все 5 рядов готовы",
      "goToRevealBtn": "Открыть слово",
      "backToTaskBtn": "К слову",
      "backToBoardBtn": "Планшет",
      "revealPageTitle": "Время открыть слово",
      "revealPageSubtitle": "Все игроки выложили свои жетоны? Откройте секретное слово ведущего.",
      "holdToOpenAll": "Удерживайте, чтобы открыть всем",
      "holdProgressHint": "Держите кнопку нажатой...",
      "revealedWordCaption": "Загаданное слово ведущего",
      "goToScoringBtn": "Перейти к очкам",
      "skipRevealBtn": "Начислить очки без номера",
      "secretNotChosen": "Номер не выбирался в приложении — можно сразу перейти к начислению очков.",
      "scoringTitle": "Подсчёт очков",
      "scoringRulesBtn": "Памятка",
      "scoringRulesTitle": "Правила подсчёта",
      "compRule1": "Откройте жетон ведущего и проверьте жетоны игроков на жёлтом поле сверху вниз.",
      "compRule2": "Ошибочный жетон убирается, а все жетоны ниже сдвигаются вверх на больший бонус.",
      "compRule3": "Верный ответ приносит очки той клетки, на которой оказался жетон после сдвига.",
      "compRule4": "Ведущий получает +1 за каждого угадавшего (+1 бонус, если угадали все). Если не угадал никто — ведущий теряет 1 очко (минимум 0).",
      "coopTalkRule1": "Обсудите вслух и разложите 5 жетонов на синем поле (6 · 4 · 2 · 1 · 0).",
      "coopTalkRule2": "Откройте слово ведущего: команда получает очки клетки с совпавшим номером.",
      "coopTalkRule3": "Ведущий не получает отдельных очков — всё идёт в общий счёт команды.",
      "coopMindRule1": "Откройте все жетоны на жёлтом поле. Ошибочные жетоны НЕ убираются и остальные НЕ сдвигаются.",
      "coopMindRule2": "Сложите очки всех верных ответов в общий счёт команды.",
      "coopMindRule3": "Ведущий не получает ни бонусов, ни штрафов.",
      "thisTurnCol": "Ход",
      "totalCol": "Всего",
      "teamPanelTitle": "Счёт команды",
      "currentRankLabel": "Текущий ранг",
      "nextTurnBtn": "Следующий ход",
      "finishGameBtn": "Показать итоги",
      "confirmNextTurnTitle": "Завершить ход без очков?",
      "confirmNextTurnNoPoints": "За этот ход никому не начислено очков. Перейти к следующему ходу?",
      "confirmNextTurnBtn": "Завершить ход",
      "cancelBtn": "Отмена",
      "resetTurnDeltasBtn": "Сбросить",
      "scoringAutoTab": "Авто",
      "scoringManualTab": "Вручную",
      "autoCompHint": "Нажимайте на угадавших сверху вниз по полю",
      "autoNobodyBtn": "Никто не угадал (−1 ведущему)",
      "autoNobodyActive": "Никто не угадал",
      "autoPresenterAllBonus": "Угадали все (+1 бонус)",
      "autoPresenterSome": "Угадали",
      "autoPresenterWait": "Отметьте угадавших выше",
      "autoTalkHint": "На какое место команда поставила загаданное слово?",
      "autoTalkPlace": "место",
      "autoMindHint": "Нажмите на клетки с верными ответами (без сдвига)",
      "autoMindZeroBtn": "Никто не угадал (0)",
      "historyTitle": "История ходов",
      "gameFinishedBadge": "Партия завершена!",
      "winnerPrefix": "Победитель",
      "tiePrefix": "Ничья",
      "andWord": "и",
      "leaderResultPrefix": "Лучший результат:",
      "teamScoredPrefix": "Счёт команды:",
      "playAgainBtn": "Сыграть ещё раз",
      "toHomeBtn": "Меню",
      "finalTableTitle": "Итоговая таблица",
      "coopResultTitle": "Оценка команды",
      "rulesSec1Title": "1. Четыре фазы хода",
      "rulesSec1Items": [
        {
          "label": "Подготовка:",
          "text": "Выложено 10 определений (5 пар) и 1 карточка задания (5 слов). Ведущий тайно вытягивает номер от 1 до 5."
        },
        {
          "label": "Объяснение:",
          "text": "Ведущий сверху вниз распределяет 6 дисков в каждой прорези между левым и правым определением. Оставить диски в центре или вернуться назад нельзя. Говорить запрещено."
        },
        {
          "label": "Голосование:",
          "text": "Игроки кладут физические жетоны с номером слова лицом вниз на верхнюю свободную клетку с наибольшим бонусом."
        },
        {
          "label": "Подсчёт и смена хода:",
          "text": "Жетоны открываются сверху вниз. После хода карты переворачиваются на сторону Б, а через ход заменяются на новые."
        }
      ],
      "rulesSec2Title": "2. Подсчёт и «Задняя мысль»",
      "rulesSec2Items": [
        {
          "label": "Сдвиг жетонов:",
          "text": "В соревновательном режиме ошибочный жетон убирается, а нижние сдвигаются вверх на клетку с большим бонусом."
        },
        {
          "label": "«Задняя мысль»:",
          "text": "Раз за партию игрок может проголосовать второй раз в том же ходе, если есть свободная клетка."
        },
        {
          "label": "Очки ведущего:",
          "text": "+1 за каждого угадавшего; +1 бонус, если угадали все; −1, если никто не угадал (не ниже 0)."
        },
        {
          "label": "Длительность:",
          "text": "2 игрока (кооп) — 4 раунда; 3–4 игрока — 2 раунда; 5–8 игроков — 1 раунд."
        }
      ],
      "rulesSec3Title": "3. Кооперативные режимы",
      "rulesCoopTalkTitle": "«Давай поговорим!»",
      "rulesCoopTalkDesc": "Синяя сторона поля (6, 4, 2, 1, 0) без «Задней мысли». Команда вслух обсуждает догадки и расставляет все 5 слов по вероятности.",
      "rulesCoopMindTitle": "«Сила мысли!»",
      "rulesCoopMindDesc": "Молчаливое голосование на жёлтом поле с «Задней мыслью». Ошибки не сдвигают жетоны; верные ответы идут в копилку команды.",
      "tableTalkTitle": "«Давай поговорим!»",
      "tableMindTitle": "«Сила мысли!»",
      "tableResultCol": "Оценка",
      "tablePlayersShort": "игр.",
      "defDeckCardTitle": "Определения",
      "taskDeckCardTitle": "Задания",
      "customWord": "своих",
      "addDefTitle": "Своя карточка определений",
      "addDefDesc": "Двусторонняя пара прилагательных",
      "sideAInput": "Сторона А",
      "sideBInput": "Сторона Б",
      "defPlaceholderA": "Например: Пушистое",
      "defPlaceholderB": "Например: Электронное",
      "addDefBtn": "Добавить определение",
      "addTaskTitle": "Своя карточка задания",
      "addTaskDesc": "По 5 слов на сторону А и сторону Б",
      "wordPlaceholder": "Слово",
      "addTaskBtn": "Добавить задание",
      "defSavedToast": "Карточка определений добавлена",
      "taskSavedToast": "Карточка задания добавлена",
      "coopRanks": [
        "Печально... Может, в другой раз?",
        "Могло быть хуже! Попробуем ещё?",
        "Недурно, но можно лучше!",
        "Отличный результат!",
        "Ого! Вы что, телепаты?!"
      ],
      "reinstallTitle": "Переустановить приложение",
      "reinstallDesc": "Обновит кэш только этого приложения с GitHub Pages. Текущая партия, очки, использованные слова и свои карты сохранятся.",
      "reinstallOfflineHint": "Нет интернета — обновление кэша доступно только онлайн, чтобы сохранить офлайн-версию.",
      "reinstallBtn": "Переустановить",
      "reinstallConfirmTitle": "Переустановить приложение?",
      "reinstallConfirmBody": "Будет очищен кэш только этой игры и загружена свежая версия. Все ваши сохранения, очки и колоды останутся на месте.",
      "reinstallConfirmBtn": "Переустановить сейчас",
      "reinstallProgress": "Обновление..."
    },
    "en": {
      "brand": "Warm & Soft",
      "homeSubtitle": "Digital Board Companion",
      "homeDeckSummary": "task cards · definitions",
      "startNewGame": "Start Game",
      "continueGame": "Continue Game",
      "deleteSavedGame": "Delete Match",
      "deleteGameTitle": "Delete current match?",
      "deleteGameBody": "Your active score and turn progress will be cleared. Previously used words and custom cards will stay saved.",
      "deleteGameConfirm": "Delete Match",
      "activeGameLabel": "Match in Progress",
      "startFreshConfirmTitle": "Start a new match?",
      "startFreshConfirmBody": "This will replace your current saved match. Are you sure?",
      "startFreshConfirmBtn": "Start Fresh",
      "settingsTitle": "Settings",
      "tabSettings": "General",
      "tabRules": "Rules",
      "tabTables": "Tables",
      "tabDecks": "Decks",
      "darkThemeTitle": "Evening Dark Theme",
      "darkThemeDesc": "Soft low-glare twilight look for evening game nights",
      "wakeLockTitle": "Keep Screen Awake",
      "wakeLockDesc": "Prevent the display from sleeping while the app is open",
      "wakeLockUnsupported": "Screen Wake Lock is not supported in this browser",
      "soundTitle": "Sound Effects",
      "soundDesc": "Disc clicks, card flips, and victory fanfare",
      "hapticsTitle": "Haptic Feedback",
      "hapticsDesc": "Subtle vibration on taps, holds, and locked rows",
      "deckMemoryTitle": "Used Words Memory",
      "deckMemoryDesc": "Played cards never repeat until the full deck has been used",
      "deckTasksProgress": "Task Cards",
      "deckDefsProgress": "Definitions",
      "deckUsedOf": "of",
      "resetDeckBtn": "Reset Deck Memory",
      "resetDeckConfirmTitle": "Reshuffle full deck?",
      "resetDeckConfirmBody": "All used words and definitions will be marked fresh and returned to the draw deck.",
      "resetDeckConfirmBtn": "Reshuffle",
      "deckResetToast": "Full deck reshuffled",
      "appSectionTitle": "App & Offline Mode",
      "installedBadge": "Installed on Device · Offline Ready",
      "sideLabel": "Side",
      "sideA": "A",
      "sideB": "B",
      "round": "Round",
      "turn": "Turn",
      "presenter": "Presenter",
      "teamScore": "Team Score",
      "exitModalTitle": "Return to Home?",
      "exitModalBody": "Your match is automatically saved — you can resume anytime or delete it from the home screen.",
      "exitFinishedBody": "This match is complete — returning home will close the results without saving the game.",
      "exitSetupBody": "Return to the home screen?",
      "exitToMenu": "Go to Home",
      "exitAndReset": "Delete Match & Exit",
      "stayInGame": "Stay",
      "installAppBtn": "Install App",
      "installIOSBtn": "Install on iPhone",
      "iosInstallTitle": "Install on iPhone / iPad",
      "iosInstallStep1": "Tap the Share button in the Safari toolbar.",
      "iosInstallStep2": "Scroll down and tap \"Add to Home Screen\".",
      "iosInstallStep3": "Tap \"Add\" — the game launches full-screen and works completely offline.",
      "closeBtn": "Got it",
      "offlineReadyText": "Offline Mode · Working locally",
      "stepPrefix": "Step",
      "ofWord": "of",
      "backBtn": "Back",
      "nextBtn": "Next",
      "modes": {
        "competitive": {
          "title": "Competitive",
          "playersHint": "3–8 players",
          "summary": "Every player for themselves. Wrong guesses are removed and lower tokens shift up to higher bonuses."
        },
        "coop_talk": {
          "title": "Let's Talk!",
          "playersHint": "2–8 players · Co-op",
          "summary": "Discuss aloud as a team and rank all 5 words from most likely to least likely."
        },
        "coop_mind": {
          "title": "Power of Thought!",
          "playersHint": "2–8 players · Co-op",
          "summary": "Vote silently on your own. Wrong tokens do not shift; correct answers build the shared score."
        }
      },
      "setupModeTitle": "Choose Game Mode",
      "setupPlayersTitle": "Players Roster",
      "nextToPlayersBtn": "Next: Players",
      "startGame": "Start Match",
      "addPlayer": "Add",
      "playerPlaceholder": "Player",
      "colorTip": "Tap color badge to change player color",
      "yellowBoardBonuses": "Yellow board",
      "blueBoardBonuses": "Blue board: 6 · 4 · 2 · 1 · 0",
      "handoffTitle": "Pass the Device",
      "handoffRole": "Presenter for this turn",
      "handoffHint": "Make sure other players aren't peeking before revealing your secret word.",
      "handoffReadyBtn": "Hold — I'm the Presenter",
      "flipSideBtn": "Side",
      "otherCardBtn": "Swap",
      "taskCardTitle": "Task Card",
      "drawRandomBtn": "Draw Random Word",
      "holdWordCardHint": "Or press and hold any word on the card",
      "holdWordShorterToast": "Keep holding the word to select it",
      "manualPickShort": "Pick number manually",
      "manualPickTitle": "Choose Word Number",
      "manualPickHint": "If you drew a physical token from the box",
      "holdToRevealWord": "Hold to Reveal Secret Word",
      "holdingWordHint": "Release to hide",
      "youExplainLabel": "You are explaining",
      "tokenFaceDownTitle": "Secret word is hidden",
      "redrawBtn": "Redraw",
      "secretPickedBadge": "Secret",
      "goToBoardBtn": "Go to Board",
      "boardTitle": "Explanation Board",
      "holdPeekShort": "Hold to peek",
      "lockedLabel": "Locked",
      "centeredLabel": "Slide discs",
      "rowLabel": "Row",
      "distributePrompt": "Slide all 6 discs left or right",
      "lockRowBtn": "Lock Row",
      "lockLastRowBtn": "Lock Row 5",
      "undoRowShort": "Undo",
      "all5Filled": "All 5 rows locked",
      "goToRevealBtn": "Reveal Word",
      "backToTaskBtn": "Task",
      "backToBoardBtn": "Board",
      "revealPageTitle": "Time to Reveal",
      "revealPageSubtitle": "All tokens placed? Hold to reveal the presenter's secret word.",
      "holdToOpenAll": "Hold to Reveal to Everyone",
      "holdProgressHint": "Keep holding...",
      "revealedWordCaption": "Presenter's Secret Word",
      "goToScoringBtn": "Enter Points",
      "skipRevealBtn": "Score Without Number",
      "secretNotChosen": "No number was drawn in the app — proceed straight to scoring.",
      "scoringTitle": "Turn Scoring",
      "scoringRulesBtn": "Guide",
      "scoringRulesTitle": "Scoring Rules",
      "compRule1": "Reveal the presenter token and check player tokens on the yellow board top to bottom.",
      "compRule2": "Wrong tokens are removed and lower tokens shift UP into higher bonus slots.",
      "compRule3": "Correct answers score the bonus value of their slot after shifting.",
      "compRule4": "Presenter gets +1 per correct guesser (+1 bonus if all guess right). If nobody guesses right, presenter loses 1 point (min 0).",
      "coopTalkRule1": "Discuss aloud and place all 5 tokens on the blue board (6 · 4 · 2 · 1 · 0).",
      "coopTalkRule2": "Reveal the secret word: team scores the slot matching that number.",
      "coopTalkRule3": "No separate presenter points — everything goes to the team score.",
      "coopMindRule1": "Reveal all tokens on the yellow board. Wrong tokens are NOT removed and do NOT shift.",
      "coopMindRule2": "Add all correct answer bonuses to the shared team score.",
      "coopMindRule3": "Presenter gets no bonus or penalty.",
      "thisTurnCol": "Turn",
      "totalCol": "Total",
      "teamPanelTitle": "Team Score",
      "currentRankLabel": "Current Rank",
      "nextTurnBtn": "Next Turn",
      "finishGameBtn": "See Final Results",
      "confirmNextTurnTitle": "Finish turn with 0 points?",
      "confirmNextTurnNoPoints": "No points were recorded for this turn. Move on to the next turn?",
      "confirmNextTurnBtn": "Finish Turn",
      "cancelBtn": "Cancel",
      "resetTurnDeltasBtn": "Clear",
      "scoringAutoTab": "Auto",
      "scoringManualTab": "Manual",
      "autoCompHint": "Tap correct guessers from top to bottom on the board",
      "autoNobodyBtn": "Nobody guessed (−1 presenter)",
      "autoNobodyActive": "Nobody guessed",
      "autoPresenterAllBonus": "Everyone guessed (+1 bonus)",
      "autoPresenterSome": "Guessed",
      "autoPresenterWait": "Tap correct guessers above",
      "autoTalkHint": "Which slot did the team pick for the secret word?",
      "autoTalkPlace": "place",
      "autoMindHint": "Tap every board slot with a correct guess (no shift)",
      "autoMindZeroBtn": "Nobody guessed (0)",
      "historyTitle": "Turn History",
      "gameFinishedBadge": "Match Complete!",
      "winnerPrefix": "Winner",
      "tiePrefix": "Tie",
      "andWord": "&",
      "leaderResultPrefix": "Winning score:",
      "teamScoredPrefix": "Team score:",
      "playAgainBtn": "Play Again",
      "toHomeBtn": "Home",
      "finalTableTitle": "Final Standings",
      "coopResultTitle": "Team Rating",
      "rulesSec1Title": "1. Four Turn Phases",
      "rulesSec1Items": [
        {
          "label": "Setup:",
          "text": "10 random definitions (5 pairs) and 1 task card (5 words) are dealt. The presenter secretly draws a number 1–5."
        },
        {
          "label": "Explanation:",
          "text": "Strictly top-to-bottom, distribute 6 discs in each slot between left and right traits. Discs cannot stay centered; no talking."
        },
        {
          "label": "Voting:",
          "text": "Players place physical voting tokens face-down onto the highest available bonus space."
        },
        {
          "label": "Scoring & Next Turn:",
          "text": "Reveal tokens top-to-bottom. Cards flip to Side B next turn, then refresh with fresh cards after Side B."
        }
      ],
      "rulesSec2Title": "2. Scoring & Second Thought",
      "rulesSec2Items": [
        {
          "label": "Competitive Shift:",
          "text": "Wrong tokens are removed and tokens below shift up into higher bonus slots."
        },
        {
          "label": "Second Thought:",
          "text": "Once per match, a player may vote a second time in the same turn if a bonus slot is still free."
        },
        {
          "label": "Presenter Points:",
          "text": "+1 per correct guesser, +1 extra if everyone guesses right, −1 if nobody does (min 0)."
        },
        {
          "label": "Match Length:",
          "text": "2 players (co-op) — 4 rounds; 3–4 players — 2 rounds; 5–8 players — 1 round."
        }
      ],
      "rulesSec3Title": "3. Cooperative Modes",
      "rulesCoopTalkTitle": "\"Let's Talk!\"",
      "rulesCoopTalkDesc": "Blue board (6, 4, 2, 1, 0), no Second Thought. Team discusses aloud and ranks all 5 words from most to least likely.",
      "rulesCoopMindTitle": "\"Power of Thought!\"",
      "rulesCoopMindDesc": "Silent voting on the yellow board with Second Thought. Wrong tokens don't shift; all correct answers add to the team score.",
      "tableTalkTitle": "\"Let's Talk!\"",
      "tableMindTitle": "\"Power of Thought!\"",
      "tableResultCol": "Rating",
      "tablePlayersShort": "pl.",
      "defDeckCardTitle": "Definitions",
      "taskDeckCardTitle": "Tasks",
      "customWord": "custom",
      "addDefTitle": "Add Definition Card",
      "addDefDesc": "Double-sided pair of traits",
      "sideAInput": "Side A",
      "sideBInput": "Side B",
      "defPlaceholderA": "e.g. Fluffy",
      "defPlaceholderB": "e.g. Electronic",
      "addDefBtn": "Add Definition",
      "addTaskTitle": "Add Task Card",
      "addTaskDesc": "5 words for Side A and Side B",
      "wordPlaceholder": "Word",
      "addTaskBtn": "Add Task",
      "defSavedToast": "Definition card added",
      "taskSavedToast": "Task card added",
      "coopRanks": [
        "Ouch... Better luck next time!",
        "Could be worse! Try again?",
        "Not bad, room to improve!",
        "Great result!",
        "Whoa! Are you telepaths?!"
      ],
      "reinstallTitle": "Reinstall App",
      "reinstallDesc": "Clears only this app's cache and reloads a fresh copy from GitHub Pages. Your saved game, scores, used words, and custom cards stay safe.",
      "reinstallOfflineHint": "You are offline — reinstall is only available online so your offline copy stays intact.",
      "reinstallBtn": "Reinstall App",
      "reinstallConfirmTitle": "Reinstall this app?",
      "reinstallConfirmBody": "Only this game's cache will be cleared and reloaded. All your saved matches, scores, and decks remain untouched.",
      "reinstallConfirmBtn": "Reinstall Now",
      "reinstallProgress": "Updating..."
    }
  };

  function getDefinitionText(card, side, language) {
    if (!card) return "";
    if (language === "en") {
      return side === "A" ? (card.sideAEn || card.sideA) : (card.sideBEn || card.sideB);
    }
    return side === "A" ? card.sideA : card.sideB;
  }

  function getTaskWords(card, side, language) {
    if (!card) return ["", "", "", "", ""];
    if (language === "en") {
      return side === "A" ? (card.sideAEn || card.sideA) : (card.sideBEn || card.sideB);
    }
    return side === "A" ? card.sideA : card.sideB;
  }

  function getRoundsForGame(mode, playerCount) {
    if (playerCount <= 2) {
      return mode === "competitive" ? 2 : 4;
    }
    if (playerCount <= 4) {
      return 2;
    }
    return 1;
  }

  function getYellowBoardBonuses(playerCount) {
    var base = [2, 1, 1, 1, 1];
    if (playerCount <= 3) return base;
    var extras = [];
    for (var p = playerCount; p >= 4; p--) {
      extras.push(p - 1);
    }
    return extras.concat(base);
  }

  function getCoopRank(mode, playerCount, score) {
    var clamped = Math.max(2, Math.min(8, playerCount));
    var table = mode === "coop_talk" ? COOP_TALK_TABLE[clamped] : COOP_MIND_TABLE[clamped];
    for (var i = 0; i < table.length; i++) {
      var tier = table[i];
      if (score >= tier.minScore && (tier.maxScore === null || score <= tier.maxScore)) {
        return tier;
      }
    }
    return table[table.length - 1];
  }

  function getTranslations(language) {
    return language === "en" ? TRANSLATIONS.en : TRANSLATIONS.ru;
  }

  global.TSM_DATA = {
    BASE_DEFINITION_CARDS: BASE_DEFINITION_CARDS,
    BASE_TASK_CARDS: BASE_TASK_CARDS,
    COOP_TALK_TABLE: COOP_TALK_TABLE,
    COOP_MIND_TABLE: COOP_MIND_TABLE,
    PLAYER_COLORS: PLAYER_COLORS,
    TRANSLATIONS: TRANSLATIONS,
    pluralize: pluralize,
    getDefinitionText: getDefinitionText,
    getTaskWords: getTaskWords,
    getRoundsForGame: getRoundsForGame,
    getYellowBoardBonuses: getYellowBoardBonuses,
    getCoopRank: getCoopRank,
    getTranslations: getTranslations
  };
})(window);
