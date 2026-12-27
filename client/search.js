const search = document.querySelector('#search');
const foods = document.querySelector('#foods');
const foodCount = document.querySelector('#food-count');
const catalogNotice = document.querySelector('#catalog-notice');
const retry = document.querySelector('#retry');
const form = document.querySelector('#portion-form');
const selection = document.querySelector('#selection');
const grams = document.querySelector('#grams');
const submit = form.querySelector('button');
const formNotice = document.querySelector('#form-notice');
const picker = document.querySelector('#picker');

export const nutrients = ['calories', 'protein', 'fat', 'carbs'];
const format = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
let selectedFood = null;
let searchRequest;
let searchTimer;
let previewAdd;

export function openPicker(meal, onPreviewAdd) {
  if (form.hasAttribute('aria-busy')) return;
  previewAdd = onPreviewAdd;
  submit.textContent = previewAdd ? 'Добавить на демотарелку' : 'Добавить в дневник';
  clearTimeout(searchTimer);
  searchRequest?.abort();
  search.value = '';
  selectedFood = null;
  selection.textContent = 'Выберите продукт из списка';
  selection.classList.add('empty');
  grams.value = 100;
  form.elements.meal.value = meal;
  submit.disabled = true;
  foods.replaceChildren();
  foodCount.textContent = '';
  showNotice(formNotice, '');
  updatePortion();
  picker.showModal();
  picker.scrollTop = 0;
  loadFoods();
}

function showNotice(element, message, error = false) {
  element.textContent = message;
  element.classList.toggle('error', error);
}

export async function request(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Нет связи с сервером. Проверьте подключение и повторите попытку.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 404 && data?.message === 'Route not found') {
      const error = new Error('Сервер пока не поддерживает этот запрос.');
      error.missingRoute = true;
      throw error;
    }
    throw new Error(data?.message || 'Ошибка сервера. Повторите попытку.');
  }
  if (data === null) throw new Error('Сервер вернул некорректный ответ.');
  return data;
}

function updatePortion() {
  const weight = grams.valueAsNumber;
  const valid = Number.isFinite(weight) && weight > 0;
  grams.setCustomValidity(valid ? '' : 'Введите вес больше нуля.');
  for (const key of nutrients) {
    const value = selectedFood && valid ? selectedFood[key] * weight / 100 : null;
    document.getElementById(key).textContent = Number.isFinite(value) ? format.format(value) : '—';
  }
}

function createFoodRow(food) {
  const row = document.createElement('label');
  row.className = 'columns food';
  const name = document.createElement('span');
  name.className = 'food-name';
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'food';
  radio.checked = selectedFood?.id === food.id;
  radio.addEventListener('change', () => {
    selectedFood = food;
    selection.textContent = food.name;
    selection.classList.remove('empty');
    submit.disabled = form.hasAttribute('aria-busy');
    showNotice(formNotice, '');
    updatePortion();
  });
  name.append(radio, food.name);
  row.append(name);
  for (const key of nutrients) {
    const cell = document.createElement('span');
    cell.textContent = format.format(food[key]);
    row.append(cell);
  }
  return row;
}

async function loadFoods() {
  const query = search.value.trim();
  const url = query ? '/api/foods?search=' + encodeURIComponent(query) : '/api/foods';
  const controller = new AbortController();
  searchRequest = controller;
  retry.hidden = true;
  showNotice(catalogNotice, 'Загрузка продуктов…');
  try {
    const products = await request(url, { signal: controller.signal });
    if (controller.signal.aborted) return;
    if (!Array.isArray(products)) throw new Error('Не удалось прочитать каталог.');
    foods.replaceChildren(...products.map(createFoodRow));
    foodCount.textContent = products.length;
    foods.scrollTop = 0;
    showNotice(catalogNotice, products.length ? '' : 'Продукты не найдены.');
  } catch (error) {
    if (controller.signal.aborted) return;
    showNotice(catalogNotice, error.message, true);
    retry.hidden = false;
  }
}

search.addEventListener('input', () => {
  searchRequest?.abort();
  clearTimeout(searchTimer);
  foods.replaceChildren();
  foodCount.textContent = '';
  retry.hidden = true;
  showNotice(catalogNotice, 'Поиск…');
  searchTimer = setTimeout(loadFoods, 250);
});
retry.addEventListener('click', loadFoods);

form.addEventListener('input', () => showNotice(formNotice, ''));
grams.addEventListener('input', updatePortion);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!selectedFood || submit.disabled) return;
  const entry = {
    foodId: selectedFood.id,
    grams: grams.valueAsNumber,
    date: form.elements.date.value,
    meal: form.elements.meal.value,
  };

  if (previewAdd) {
    previewAdd(entry, selectedFood);
    picker.close();
    return;
  }

  form.setAttribute('aria-busy', 'true');
  submit.disabled = true;
  showNotice(formNotice, 'Сохранение…');
  try {
    const saved = await request('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
    picker.close();
    document.dispatchEvent(new CustomEvent('entry-created', { detail: saved }));
  } catch (error) {
    showNotice(formNotice, error.message, true);
  } finally {
    form.removeAttribute('aria-busy');
    submit.disabled = false;
  }
});
