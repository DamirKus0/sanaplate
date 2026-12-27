import foods from './foodCatalog.js';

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
