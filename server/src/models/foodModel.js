// USDA FoodData Central, SR Legacy (2018). Ккал и граммы БЖУ на 100 г продукта.
const foods = [
    { id: 1, name: 'Рис варёный', calories: 130, protein: 2.69, fat: 0.28, carbs: 28.17 },
    { id: 2, name: 'Авокадо', calories: 160, protein: 2, fat: 14.66, carbs: 8.53 },
    { id: 3, name: 'Банан', calories: 89, protein: 1.09, fat: 0.33, carbs: 22.84 },
    { id: 4, name: 'Гречка варёная', calories: 92, protein: 3.38, fat: 0.62, carbs: 19.94 },
    { id: 5, name: 'Куриная грудка запечённая', calories: 165, protein: 31.02, fat: 3.57, carbs: 0 },
    { id: 6, name: 'Молоко 2%', calories: 50, protein: 3.3, fat: 1.98, carbs: 4.8 },
    { id: 7, name: 'Овсяная каша на воде', calories: 71, protein: 2.54, fat: 1.52, carbs: 12 },
    { id: 8, name: 'Яйцо куриное вкрутую', calories: 155, protein: 12.58, fat: 10.61, carbs: 1.12 },
    { id: 9, name: 'Лосось запечённый', calories: 206, protein: 22.1, fat: 12.35, carbs: 0 },
    { id: 10, name: 'Креветки консервированные', calories: 100, protein: 20.42, fat: 1.36, carbs: 0 },
    { id: 11, name: 'Яблоко с кожурой', calories: 52, protein: 0.26, fat: 0.17, carbs: 13.81 },
    { id: 12, name: 'Апельсин', calories: 47, protein: 0.94, fat: 0.12, carbs: 11.75 },
    { id: 13, name: 'Брокколи сырая', calories: 34, protein: 2.82, fat: 0.37, carbs: 6.64 },
    { id: 14, name: 'Огурец свежий', calories: 15, protein: 0.65, fat: 0.11, carbs: 3.63 },
    { id: 15, name: 'Помидор свежий', calories: 18, protein: 0.88, fat: 0.2, carbs: 3.89 },
    { id: 16, name: 'Морковь сырая', calories: 41, protein: 0.93, fat: 0.24, carbs: 9.58 },
    { id: 17, name: 'Йогурт натуральный', calories: 61, protein: 3.47, fat: 3.25, carbs: 4.66 },
    { id: 18, name: 'Миндаль', calories: 579, protein: 21.15, fat: 49.93, carbs: 21.55 },
    { id: 19, name: 'Картофель варёный', calories: 86, protein: 1.71, fat: 0.1, carbs: 20.01 },
    { id: 20, name: 'Хлеб цельнозерновой', calories: 252, protein: 12.45, fat: 3.5, carbs: 42.71 },
];

function normalize(text) {
    return text.trim().toLowerCase().replaceAll('ё', 'е');
}

export function searchFoods(search = '') {
    const query = normalize(search);
    return foods.filter(food => normalize(food.name).includes(query));
}

export function getFoodById(id) {
    return foods.find(food => food.id === id);
}
