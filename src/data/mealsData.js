// Preloaded meals (EN + MK), ingredients with amounts, and cooking steps.
// Categories: morning | lunch | evening | snack
// Each meal has a stable id so we can track cook history etc.

export const PRESET_MEALS = [
  // ============== MORNING (BREAKFAST) ==============
  {
    id: "morning-1",
    category: "morning",
    name: { en: "Yogurt + Granola + Banana + Peanut Butter", mk: "Јогурт + Гранола + Банана + Путер од кикирики" },
    ingredients: [
      { id: "yogurt", name: { en: "Yogurt", mk: "Јогурт" }, amount: 150, unit: "g" },
      { id: "granola", name: { en: "Granola", mk: "Гранола" }, amount: 30, unit: "g" },
      { id: "banana", name: { en: "Banana", mk: "Банана" }, amount: 1, unit: "piece" },
      { id: "peanutbutter", name: { en: "Peanut butter", mk: "Путер од кикирики" }, amount: 10, unit: "g" },
    ],
    steps: {
      en: ["Put yogurt in a bowl.", "Add granola.", "Slice banana on top.", "Drizzle peanut butter."],
      mk: ["Стави јогурт во чинија.", "Додади гранола.", "Исечи банана одозгора.", "Прелиј со путер од кикирики."],
    },
  },
  {
    id: "morning-2",
    category: "morning",
    name: { en: "Muesli With Milk & Banana", mk: "Мусли со млеко и банана" },
    ingredients: [
      { id: "muesli", name: { en: "Muesli", mk: "Мусли" }, amount: 40, unit: "g" },
      { id: "milk", name: { en: "Milk", mk: "Млеко" }, amount: 200, unit: "ml" },
      { id: "banana", name: { en: "Banana", mk: "Банана" }, amount: 1, unit: "piece" },
    ],
    steps: {
      en: ["Pour milk over muesli.", "Let soften 2–3 min.", "Slice banana on top."],
      mk: ["Прелиј мусли со млеко.", "Остави да омекне 2–3 минути.", "Додај банана одозгора."],
    },
  },
  {
    id: "morning-3",
    category: "morning",
    name: { en: "Boiled Eggs + Tortilla + Creamy Cheese + Tomato", mk: "Варени јајца + Тортиља + Крем сирење + Домат" },
    ingredients: [
      { id: "eggs", name: { en: "Eggs", mk: "Јајца" }, amount: 2, unit: "piece" },
      { id: "tortilla", name: { en: "Tortilla", mk: "Тортиља" }, amount: 1, unit: "piece" },
      { id: "lightcreamcheese", name: { en: "Creamy cheese (spread)", mk: "Крем сирење (намаз)" }, amount: 15, unit: "g" },
      { id: "tomato", name: { en: "Tomato", mk: "Домат" }, amount: 1, unit: "piece" },
    ],
    steps: {
      en: ["Boil eggs 8 min and peel.", "Warm tortilla and spread cheese.", "Slice tomato and add eggs."],
      mk: ["Свари јајца 8 минути и излупи.", "Загреј тортиља и намачкај крем сирење.", "Исечи домат и додади јајца."],
    },
  },
  {
    id: "morning-4",
    category: "morning",
    name: { en: "Smoothie", mk: "Смути" },
    ingredients: [
      { id: "frozenfruit", name: { en: "Frozen fruit", mk: "Замрзнато овошје" }, amount: 100, unit: "g" },
      { id: "banana", name: { en: "Banana", mk: "Банана" }, amount: 1, unit: "piece" },
      { id: "yogurt", name: { en: "Yogurt", mk: "Јогурт" }, amount: 150, unit: "g" },
      { id: "milk", name: { en: "Milk", mk: "Млеко" }, amount: 150, unit: "ml" },
      { id: "peanutbutter", name: { en: "Peanut butter", mk: "Путер од кикирики" }, amount: 10, unit: "g" },
    ],
    steps: {
      en: ["Blend all ingredients until smooth."],
      mk: ["Стави сè во блендер и мати додека не стане мазно."],
    },
  },
  {
    id: "morning-5",
    category: "morning",
    name: { en: "Omelette With Mushrooms & Light Cheese", mk: "Омлет со печурки и лесно сирење" },
    ingredients: [
      { id: "eggs", name: { en: "Eggs", mk: "Јајца" }, amount: 2, unit: "piece" },
      { id: "mushrooms", name: { en: "Mushrooms", mk: "Печурки" }, amount: 80, unit: "g" },
      { id: "cheese", name: { en: "Light cheese", mk: "Лесно сирење" }, amount: 20, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
    ],
    steps: {
      en: ["Slice mushrooms, fry in oil 3 min.", "Beat eggs, pour over and cook.", "Add cheese and fold omelette."],
      mk: ["Исечи печурки, пржи во масло 3 минути.", "Измати јајца, истури и испржи.", "Додади сирење и свиткај омлет."],
    },
  },
  {
    id: "morning-6",
    category: "morning",
    name: { en: "Whole Grain Bread + Peanut Butter + Banana", mk: "Црн леб со путер од кикирики и банана" },
    ingredients: [
      { id: "wholebread", name: { en: "Whole grain bread", mk: "Црн леб" }, amount: 2, unit: "slice" },
      { id: "peanutbutter", name: { en: "Peanut butter", mk: "Путер од кикирики" }, amount: 15, unit: "g" },
      { id: "banana", name: { en: "Banana", mk: "Банана" }, amount: 1, unit: "piece" },
    ],
    steps: {
      en: ["Toast bread.", "Spread peanut butter.", "Place banana slices on top."],
      mk: ["Препечи леб.", "Намачкај путер од кикирики.", "Стави банана одозгора."],
    },
  },
  {
    id: "morning-7",
    category: "morning",
    name: { en: "Yogurt + Muesli + Peanut Butter", mk: "Јогурт со мусли и путер од кикирики" },
    ingredients: [
      { id: "yogurt", name: { en: "Yogurt", mk: "Јогурт" }, amount: 150, unit: "g" },
      { id: "muesli", name: { en: "Muesli", mk: "Мусли" }, amount: 35, unit: "g" },
      { id: "peanutbutter", name: { en: "Peanut butter", mk: "Путер од кикирики" }, amount: 10, unit: "g" },
    ],
    steps: {
      en: ["Mix yogurt with muesli.", "Add peanut butter on top."],
      mk: ["Измешај јогурт со мусли.", "Додај путер од кикирики одозгора."],
    },
  },
  {
    id: "morning-8",
    category: "morning",
    name: { en: "Scrambled Eggs + Tomato + Cucumber + Tortilla", mk: "Кајгана + Домат + Краставица + Тортиља" },
    ingredients: [
      { id: "eggs", name: { en: "Eggs", mk: "Јајца" }, amount: 2, unit: "piece" },
      { id: "tortilla", name: { en: "Tortilla", mk: "Тортиља" }, amount: 1, unit: "piece" },
      { id: "tomato", name: { en: "Tomato", mk: "Домат" }, amount: 1, unit: "piece" },
      { id: "cucumber", name: { en: "Cucumber", mk: "Краставица" }, amount: 1, unit: "piece" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
    ],
    steps: {
      en: ["Beat eggs and scramble in oil.", "Warm tortilla.", "Add chopped tomato & cucumber."],
      mk: ["Измати јајца и испржи во масло.", "Загреј тортиља.", "Додај сечкан домат и краставица."],
    },
  },
  {
    id: "morning-9",
    category: "morning",
    name: { en: "Toast + Light Cheese + Olive Oil + Oregano", mk: "Препечен леб + Лесно сирење + Маслиново масло + Оригано" },
    ingredients: [
      { id: "wholebread", name: { en: "Whole grain bread", mk: "Црн леб" }, amount: 2, unit: "slice" },
      { id: "cheese", name: { en: "Light cheese", mk: "Лесно сирење" }, amount: 40, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "oregano", name: { en: "Oregano", mk: "Оригано" }, amount: 1, unit: "teaspoon" },
    ],
    steps: {
      en: ["Toast bread.", "Spread cheese.", "Drizzle oil and sprinkle oregano."],
      mk: ["Препечи леб.", "Намачкај сирење.", "Прелиј масло и посипи оригано."],
    },
  },
  {
    id: "morning-10",
    category: "morning",
    name: { en: "Porridge With Banana & Peanut Butter", mk: "Овесна каша со банана и путер од кикирики" },
    ingredients: [
      { id: "muesli", name: { en: "Oats/Muesli", mk: "Овес/мусли" }, amount: 40, unit: "g" },
      { id: "milk", name: { en: "Milk", mk: "Млеко" }, amount: 200, unit: "ml" },
      { id: "banana", name: { en: "Banana", mk: "Банана" }, amount: 1, unit: "piece" },
      { id: "peanutbutter", name: { en: "Peanut butter", mk: "Путер од кикирики" }, amount: 10, unit: "g" },
    ],
    steps: {
      en: ["Cook oats in milk 5 min until creamy.", "Slice banana on top.", "Add peanut butter."],
      mk: ["Свари овес во млеко 5 минути додека не згусне.", "Додај банана.", "Додај путер од кикирики."],
    },
  },

  // ============== LUNCH ==============
  {
    id: "lunch-1",
    category: "lunch",
    name: { en: "Grilled Chicken + Rice + Vegetables", mk: "Пилешко на скара + Ориз + Зеленчук" },
    ingredients: [
      { id: "chicken", name: { en: "Chicken breast", mk: "Пилешки гради" }, amount: 150, unit: "g" },
      { id: "rice", name: { en: "White rice (dry)", mk: "Бел ориз (сув)" }, amount: 70, unit: "g" },
      { id: "carrot", name: { en: "Carrot", mk: "Морков" }, amount: 1, unit: "piece" },
      { id: "greenbeans", name: { en: "Green beans", mk: "Зелени гравчиња" }, amount: 100, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: [
        "Boil rice in salted water 12 min.",
        "Cut chicken, season with salt, cook in pan with oil 6–7 min each side.",
        "Steam or boil carrots and green beans 5–7 min. Serve together.",
      ],
      mk: [
        "Свари ориз во солена вода 12 мин.",
        "Исечи пилешко, зачин со сол, испржи во масло 6–7 мин по страна.",
        "Свари/напарувај морков и зелени гравчиња 5–7 мин. Сервирај заедно.",
      ],
    },
  },
  {
    id: "lunch-2",
    category: "lunch",
    name: { en: "Ground Beef Pasta", mk: "Мелено говедско со тестенини" },
    ingredients: [
      { id: "beef", name: { en: "Ground beef", mk: "Мелено говедско" }, amount: 120, unit: "g" },
      { id: "pasta", name: { en: "Pasta (dry)", mk: "Тестенини (суви)" }, amount: 80, unit: "g" },
      { id: "tomatosauce", name: { en: "Tomato sauce", mk: "Доматен сос" }, amount: 100, unit: "g" },
      { id: "cheese", name: { en: "Light cheese", mk: "Лесно сирење" }, amount: 20, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: [
        "Cook pasta in salted water.",
        "Fry beef in oil until brown, season.",
        "Add tomato sauce, cook 5 min.",
        "Mix pasta and sauce, sprinkle cheese.",
      ],
      mk: [
        "Свари тестенини во солена вода.",
        "Пржи говедско во масло додека не порумени, зачин.",
        "Додади доматен сос, вари 5 мин.",
        "Измешај со тестенини, посипи сирење.",
      ],
    },
  },
  {
    id: "lunch-3",
    category: "lunch",
    name: { en: "Oven-Baked Salmon + Potatoes", mk: "Лосос печен со компири" },
    ingredients: [
      { id: "salmon", name: { en: "Salmon", mk: "Лосос" }, amount: 150, unit: "g" },
      { id: "potatoes", name: { en: "Potatoes", mk: "Компири" }, amount: 200, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "garlicpowder", name: { en: "Garlic powder", mk: "Лук во прав" }, amount: 1, unit: "teaspoon" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: [
        "Slice potatoes, season with oil, garlic powder, and salt.",
        "Bake at 200 °C for 25 min.",
        "Add salmon on tray, bake 12–15 min more.",
      ],
      mk: [
        "Исечи компири, зачин со масло, лук во прав и сол.",
        "Печи на 200 °C 25 мин.",
        "Додај лосос на тава, печи уште 12–15 мин.",
      ],
    },
  },
  {
    id: "lunch-4",
    category: "lunch",
    name: { en: "Chicken Tortilla Wrap", mk: "Тортиља со пилешко" },
    ingredients: [
      { id: "chicken", name: { en: "Chicken breast", mk: "Пилешки гради" }, amount: 120, unit: "g" },
      { id: "tortilla", name: { en: "Tortilla", mk: "Тортиља" }, amount: 1, unit: "piece" },
      { id: "tomato", name: { en: "Tomato", mk: "Домат" }, amount: 1, unit: "piece" },
      { id: "cucumber", name: { en: "Cucumber", mk: "Краставица" }, amount: 1, unit: "piece" },
      { id: "lightcreamcheese", name: { en: "Creamy cheese (spread)", mk: "Крем сирење (намаз)" }, amount: 20, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: [
        "Cut chicken, season, cook in oil 8 min.",
        "Warm tortilla, spread cheese.",
        "Add sliced tomato & cucumber, then chicken. Roll and serve.",
      ],
      mk: [
        "Исечи пилешко, зачин и испржи во масло 8 мин.",
        "Загреј тортиља, намачкај крем сирење.",
        "Додај сечкан домат и краставица, стави пилешко, замотај.",
      ],
    },
  },
    {
    id: "lunch-5",
    category: "lunch",
    name: { en: "Pork Stir-Fry + Rice", mk: "Свинско со зеленчук и ориз" },
    ingredients: [
      { id: "pork", name: { en: "Pork", mk: "Свинско" }, amount: 130, unit: "g" },
      { id: "rice", name: { en: "White rice (dry)", mk: "Бел ориз (сув)" }, amount: 70, unit: "g" },
      { id: "bellpepper", name: { en: "Bell pepper", mk: "Пиперка" }, amount: 1, unit: "piece" },
      { id: "mushrooms", name: { en: "Mushrooms", mk: "Печурки" }, amount: 80, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "garlicpowder", name: { en: "Garlic powder", mk: "Лук во прав" }, amount: 1, unit: "teaspoon" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: [
        "Cook rice in salted water.",
        "Slice pork and vegetables.",
        "Stir-fry pork 5 min high heat, add veggies and garlic powder, cook 3 more min.",
      ],
      mk: [
        "Свари ориз.",
        "Исечи свинско и зеленчук.",
        "Пржи свинско 5 мин на силен оган, додај зеленчук и лук во прав, пржи уште 3 мин.",
      ],
    },
  },
  {
    id: "lunch-6",
    category: "lunch",
    name: { en: "Tuna Salad", mk: "Салата со туна" },
    ingredients: [
      { id: "tuna", name: { en: "Canned tuna", mk: "Конзерва туна" }, amount: 120, unit: "g" },
      { id: "corn", name: { en: "Corn", mk: "Пченка" }, amount: 80, unit: "g" },
      { id: "beans", name: { en: "Canned beans", mk: "Конзервиран грав" }, amount: 100, unit: "g" },
      { id: "onion", name: { en: "Onion", mk: "Кромид" }, amount: 1, unit: "piece" },
      { id: "oliveoil", name: { en: "Olive oil or light dressing", mk: "Маслиново масло или лесен дресинг" }, amount: 10, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Drain tuna, beans, and corn.", "Chop onion.", "Mix everything, add oil/dressing, season with salt."],
      mk: ["Исцеди туна, грав и пченка.", "Исечи кромид.", "Измешај сè, прелиј масло/дресинг, зачин со сол."],
    },
  },
  {
    id: "lunch-7",
    category: "lunch",
    name: { en: "Chicken Curry + Rice", mk: "Пилешко во кари сос со ориз" },
    ingredients: [
      { id: "chicken", name: { en: "Chicken breast", mk: "Пилешки гради" }, amount: 140, unit: "g" },
      { id: "rice", name: { en: "White rice (dry)", mk: "Бел ориз (сув)" }, amount: 70, unit: "g" },
      { id: "cream", name: { en: "Light cooking cream", mk: "Лесна павлака за готвење" }, amount: 50, unit: "ml" },
      { id: "curry", name: { en: "Curry powder", mk: "Кари прашок" }, amount: 1, unit: "teaspoon" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Cook rice in salted water.", "Fry chicken in oil until golden.", "Add curry powder and stir.", "Pour cream, cook 5 min until thick."],
      mk: ["Свари ориз.", "Пржи пилешко во масло до златно.", "Додај кари прашок и промешај.", "Прелиј со павлака, вари 5 мин додека не се згусне."],
    },
  },
  {
    id: "lunch-8",
    category: "lunch",
    name: { en: "Beef Patties + Mashed Potatoes + Green Beans", mk: "Говедски ќофтиња + пире + зелени гравчиња" },
    ingredients: [
      { id: "beef", name: { en: "Ground beef", mk: "Мелено говедско" }, amount: 130, unit: "g" },
      { id: "potatoes", name: { en: "Potatoes", mk: "Компири" }, amount: 200, unit: "g" },
      { id: "greenbeans", name: { en: "Green beans", mk: "Зелени гравчиња" }, amount: 120, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Form beef patties, season, fry 5 min each side.", "Boil potatoes 20 min, mash with a little oil & salt.", "Steam green beans 5 min. Serve together."],
      mk: ["Формирај ќофтиња, зачин и пржи 5 мин по страна.", "Свари компири 20 мин, пасирај со малку масло и сол.", "Напарувај гравчиња 5 мин. Сервирај заедно."],
    },
  },
  {
    id: "lunch-9",
    category: "lunch",
    name: { en: "Creamy Pasta With Chicken", mk: "Паста со кремаст сос и пилешко" },
    ingredients: [
      { id: "pasta", name: { en: "Pasta (dry)", mk: "Тестенини (суви)" }, amount: 80, unit: "g" },
      { id: "chicken", name: { en: "Chicken breast", mk: "Пилешки гради" }, amount: 120, unit: "g" },
      { id: "cream", name: { en: "Light cooking cream", mk: "Лесна павлака" }, amount: 50, unit: "ml" },
      { id: "lightcreamcheese", name: { en: "Creamy cheese (spread)", mk: "Крем сирење (намаз)" }, amount: 20, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Cook pasta.", "Fry chicken in oil 6–7 min.", "Add cream + spread, cook 3 min.", "Mix with pasta."],
      mk: ["Свари тестенини.", "Пржи пилешко во масло 6–7 мин.", "Додај павлака + намаз, вари 3 мин.", "Измешај со тестенини."],
    },
  },
  {
    id: "lunch-10",
    category: "lunch",
    name: { en: "Baked Pork Tray", mk: "Свинско печено во тава" },
    ingredients: [
      { id: "pork", name: { en: "Pork", mk: "Свинско" }, amount: 150, unit: "g" },
      { id: "potatoes", name: { en: "Potatoes", mk: "Компири" }, amount: 180, unit: "g" },
      { id: "carrot", name: { en: "Carrot", mk: "Морков" }, amount: 1, unit: "piece" },
      { id: "onion", name: { en: "Onion", mk: "Кромид" }, amount: 1, unit: "piece" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Slice pork, potatoes, carrot, onion.", "Place in baking tray, drizzle oil, add salt.", "Bake covered at 200 °C for 35–40 min."],
      mk: ["Исечи свинско, компири, морков и кромид.", "Стави во тава, прелиј масло, посоли.", "Печи покриено на 200 °C 35–40 мин."],
    },
  },

  // ============== EVENING (DINNER) ==============
  {
    id: "evening-1",
    category: "evening",
    name: { en: "Tuna Tortilla", mk: "Тортиља со туна" },
    ingredients: [
      { id: "tuna", name: { en: "Canned tuna", mk: "Конзерва туна" }, amount: 100, unit: "g" },
      { id: "tortilla", name: { en: "Tortilla", mk: "Тортиља" }, amount: 1, unit: "piece" },
      { id: "lightcreamcheese", name: { en: "Creamy cheese (spread)", mk: "Крем сирење (намаз)" }, amount: 15, unit: "g" },
      { id: "tomato", name: { en: "Tomato", mk: "Домат" }, amount: 1, unit: "piece" },
      { id: "cucumber", name: { en: "Cucumber", mk: "Краставица" }, amount: 1, unit: "piece" },
    ],
    steps: {
      en: ["Warm tortilla.", "Spread creamy cheese.", "Add drained tuna and sliced tomato & cucumber.", "Roll and serve."],
      mk: ["Загреј тортиља.", "Намачкај крем сирење.", "Додај туна и исечен домат и краставица.", "Замотај и сервирај."],
    },
  },
  {
    id: "evening-2",
    category: "evening",
    name: { en: "Scrambled Eggs + Mushrooms + Toast", mk: "Кајгана со печурки и препечен леб" },
    ingredients: [
      { id: "eggs", name: { en: "Eggs", mk: "Јајца" }, amount: 2, unit: "piece" },
      { id: "mushrooms", name: { en: "Mushrooms", mk: "Печурки" }, amount: 80, unit: "g" },
      { id: "wholebread", name: { en: "Whole grain bread", mk: "Црн леб" }, amount: 1, unit: "slice" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
    ],
    steps: {
      en: ["Slice mushrooms, fry in oil 3 min.", "Beat eggs and scramble with mushrooms.", "Toast bread and serve together."],
      mk: ["Исечи печурки, пржи во масло 3 минути.", "Измати јајца и испржи со печурки.", "Препечи леб и сервирај."],
    },
  },
  {
    id: "evening-3",
    category: "evening",
    name: { en: "Chicken & Vegetable Soup", mk: "Пилешка супа со зеленчук" },
    ingredients: [
      { id: "chicken", name: { en: "Chicken breast", mk: "Пилешки гради" }, amount: 80, unit: "g" },
      { id: "carrot", name: { en: "Carrot", mk: "Морков" }, amount: 1, unit: "piece" },
      { id: "onion", name: { en: "Onion", mk: "Кромид" }, amount: 1, unit: "piece" },
      { id: "greenbeans", name: { en: "Green beans", mk: "Зелени гравчиња" }, amount: 100, unit: "g" },
      { id: "water", name: { en: "Water", mk: "Вода" }, amount: 500, unit: "ml" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Boil chicken in water with salt 15 min.", "Add chopped carrot, onion, and green beans.", "Simmer 10 min until vegetables are soft."],
      mk: ["Свари пилешко во вода со сол 15 минути.", "Додај сечкан морков, кромид и зелени гравчиња.", "Вари 10 мин додека зеленчукот не омекне."],
    },
  },
  {
    id: "evening-4",
    category: "evening",
    name: { en: "Light Pasta With Tomato Sauce", mk: "Лесна паста со доматен сос" },
    ingredients: [
      { id: "pasta", name: { en: "Pasta (dry)", mk: "Тестенини (суви)" }, amount: 60, unit: "g" },
      { id: "tomatosauce", name: { en: "Tomato sauce", mk: "Доматен сос" }, amount: 100, unit: "g" },
      { id: "cheese", name: { en: "Light cheese", mk: "Лесно сирење" }, amount: 20, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Cook pasta in salted water.", "Warm tomato sauce, mix with pasta.", "Sprinkle cheese on top."],
      mk: ["Свари тестенини во солена вода.", "Загреј доматен сос и измешај со тестенини.", "Посипи сирење одозгора."],
    },
  },
  {
    id: "evening-5",
    category: "evening",
    name: { en: "Cottage Cheese + Vegetables", mk: "Сирење со зеленчук" },
    ingredients: [
      { id: "cottage", name: { en: "Cottage cheese", mk: "Сирење со ниска масленост" }, amount: 150, unit: "g" },
      { id: "tomato", name: { en: "Tomato", mk: "Домат" }, amount: 1, unit: "piece" },
      { id: "cucumber", name: { en: "Cucumber", mk: "Краставица" }, amount: 1, unit: "piece" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
    ],
    steps: {
      en: ["Chop tomato and cucumber.", "Mix with cottage cheese.", "Drizzle with olive oil."],
      mk: ["Исечи домат и краставица.", "Измешај со сирење.", "Прелиј со маслиново масло."],
    },
  },
  {
    id: "evening-6",
    category: "evening",
    name: { en: "Grilled Fish + Steamed Vegetables", mk: "Печена риба + зеленчук на пареа" },
    ingredients: [
      { id: "fish", name: { en: "Fish", mk: "Риба" }, amount: 120, unit: "g" },
      { id: "carrot", name: { en: "Carrot", mk: "Морков" }, amount: 1, unit: "piece" },
      { id: "greenbeans", name: { en: "Green beans", mk: "Зелени гравчиња" }, amount: 100, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Season fish with salt, cook in pan 3–4 min each side.", "Steam carrot and green beans 5–7 min. Serve together."],
      mk: ["Зачини риба со сол, пржи во тава 3–4 минути по страна.", "Напарувај морков и зелени гравчиња 5–7 минути. Сервирај заедно."],
    },
  },
  {
    id: "evening-7",
    category: "evening",
    name: { en: "Omelette + Mushrooms + Creamy Cheese", mk: "Омлет со печурки и крем сирење" },
    ingredients: [
      { id: "eggs", name: { en: "Eggs", mk: "Јајца" }, amount: 2, unit: "piece" },
      { id: "mushrooms", name: { en: "Mushrooms", mk: "Печурки" }, amount: 80, unit: "g" },
      { id: "lightcreamcheese", name: { en: "Creamy cheese (spread)", mk: "Крем сирење (намаз)" }, amount: 20, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
    ],
    steps: {
      en: ["Fry mushrooms in oil 3 min.", "Beat eggs, pour over, cook until almost set.", "Spread creamy cheese, fold omelette."],
      mk: ["Пржи печурки во масло 3 минути.", "Измати јајца, истури и испржи до полу готово.", "Намачкај крем сирење, свиткај омлет."],
    },
  },
  {
    id: "evening-8",
    category: "evening",
    name: { en: "Tortilla Pizza", mk: "Тортиља-пица" },
    ingredients: [
      { id: "tortilla", name: { en: "Tortilla", mk: "Тортиља" }, amount: 1, unit: "piece" },
      { id: "tomatosauce", name: { en: "Tomato sauce", mk: "Доматен сос" }, amount: 50, unit: "g" },
      { id: "cheese", name: { en: "Light cheese", mk: "Лесно сирење" }, amount: 40, unit: "g" },
      { id: "bacon", name: { en: "Bacon", mk: "Сланина" }, amount: 20, unit: "g" },
    ],
    steps: {
      en: ["Spread sauce on tortilla.", "Add cheese and bacon.", "Bake at 200 °C for 8–10 min until cheese melts."],
      mk: ["Намачкај доматен сос врз тортиља.", "Додај сирење и сланина.", "Печи на 200 °C 8–10 минути додека не се стопи сирењето."],
    },
  },
  {
    id: "evening-9",
    category: "evening",
    name: { en: "Rice + Tuna + Creamy Cheese", mk: "Ориз со туна и крем сирење" },
    ingredients: [
      { id: "rice", name: { en: "Cooked white rice", mk: "Варен бел ориз" }, amount: 150, unit: "g" },
      { id: "tuna", name: { en: "Canned tuna", mk: "Конзерва туна" }, amount: 100, unit: "g" },
      { id: "lightcreamcheese", name: { en: "Creamy cheese (spread)", mk: "Крем сирење (намаз)" }, amount: 20, unit: "g" },
    ],
    steps: {
      en: ["Heat cooked rice.", "Add drained tuna and creamy cheese.", "Stir and serve warm."],
      mk: ["Загреј ориз.", "Додај исцедена туна и крем сирење.", "Измешај и сервирај топло."],
    },
  },
  {
    id: "evening-10",
    category: "evening",
    name: { en: "Chicken Strips + Garlic Mushrooms", mk: "Пилешки ленти со печурки и лук" },
    ingredients: [
      { id: "chicken", name: { en: "Chicken breast", mk: "Пилешки гради" }, amount: 120, unit: "g" },
      { id: "mushrooms", name: { en: "Mushrooms", mk: "Печурки" }, amount: 100, unit: "g" },
      { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 5, unit: "g" },
      { id: "garlicpowder", name: { en: "Garlic powder", mk: "Лук во прав" }, amount: 1, unit: "teaspoon" },
      { id: "salt", name: { en: "Himalayan salt", mk: "Хималајска сол" }, amount: 1, unit: "pinch" },
    ],
    steps: {
      en: ["Slice mushrooms, fry in oil with garlic powder 3 min.", "Add chicken strips, cook 6–7 min until golden."],
      mk: ["Исечи печурки, пржи во масло со лук 3 минути.", "Додај пилешки ленти, пржи 6–7 минути до златно."],
    },
  },
];

