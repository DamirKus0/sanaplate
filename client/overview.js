import { nutrients, openPicker, request } from './search.js';

const date = document.querySelector('#diary-date');
const dayStatus = document.querySelector('#day-status');
const diary = document.querySelector('#diary');
const summary = document.querySelector('#summary');
const toggle = document.querySelector('#toggle');
const goalForm = document.querySelector('#goal-form');
const goalDialog = document.querySelector('#goals');
const mealNames = { breakfast: 'Завтрак', lunch: 'Обед', snack: 'Перекус', dinner: 'Ужин' };
const number = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
let entries = [];
let dayRequest;

for (const button of document.querySelectorAll('.close')) {
  button.addEventListener('click', () => button.closest('dialog').close());
}
document.querySelector('#open-help').addEventListener('click', () => {
  document.querySelector('#help').showModal();
});
toggle.addEventListener('click', () => {
  summary.hidden = !summary.hidden;
  toggle.setAttribute('aria-expanded', String(!summary.hidden));
  toggle.querySelector('span').textContent = summary.hidden ? 'Развернуть' : 'Свернуть';
});

function loadSetting(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    dayStatus.textContent = 'Браузер не смог сохранить настройки.';
  }
}

const storedGoals = loadSetting('sanaplate.goals');
const goals = {};
for (const key of nutrients) {
  const input = goalForm.elements[key];
  input.value = storedGoals?.[key] ?? input.defaultValue;
  if (!input.validity.valid) input.value = input.defaultValue;
  goals[key] = input.valueAsNumber;
}

document.querySelector('#open-goals').addEventListener('click', () => {
  for (const key of nutrients) goalForm.elements[key].value = goals[key];
  goalDialog.showModal();
});

goalForm.addEventListener('submit', event => {
  event.preventDefault();
  for (const key of nutrients) goals[key] = goalForm.elements[key].valueAsNumber;
  saveSetting('sanaplate.goals', goals);
  renderSummary();
  goalDialog.close();
});

function totals(items) {
  const result = { calories: 0, protein: 0, fat: 0, carbs: 0 };
  for (const item of items) {
    for (const key of nutrients) result[key] += item[key];
  }
  return result;
}

function renderSummary() {
  const sum = totals(entries);
  const left = goals.calories - sum.calories;
  const remaining = document.querySelector('#remaining');
  remaining.textContent = number.format(Math.abs(left));
  remaining.classList.toggle('compact', remaining.textContent.length > 5);
  document.querySelector('#balance-label').textContent = left < 0 ? 'сверх цели' : 'осталось';
  document.querySelector('#consumed').textContent = number.format(sum.calories);
  document.querySelector('#goal').textContent = number.format(goals.calories);
  const percent = key => Math.min(100, sum[key] / goals[key] * 100);
  const arc = document.querySelector('#arc');
  arc.style.strokeDasharray = percent('calories') + ' 100';
  arc.style.opacity = sum.calories ? 1 : 0;
  document.querySelector('.energy').setAttribute('aria-label',
    'Калории, ккал. Съедено ' + number.format(sum.calories) + ' из ' + goals.calories);
  for (const macro of document.querySelectorAll('[data-macro]')) {
    const key = macro.dataset.macro;
    macro.querySelector('span').textContent = number.format(sum[key]) + ' / ' + goals[key] + ' г';
    macro.querySelector('.track div').style.width = percent(key) + '%';
  }
}

function mealCard(meal, items) {
  const card = document.querySelector('#meal-template').content.cloneNode(true);
  const button = card.querySelector('.meal-button');
  const name = mealNames[meal];
  card.querySelector('.meal-icon use').setAttribute('href', '#' + meal);
  button.querySelector('strong').textContent = name;
  if (!items.length) {
    button.setAttribute('aria-label', 'Добавить продукт: ' + name);
    button.addEventListener('click', () => openPicker(meal));
    return card;
  }

  const sum = totals(items);
  const details = card.querySelector('.meal-details');
  const list = details.querySelector('ul');
  card.querySelector('.meal-card').classList.add('filled');
  button.querySelector('.row use').setAttribute('href', '#chevron');
  button.querySelector('.meal-name').textContent = items.map(item => item.foodName).join(', ');
  const [kcal, macros] = button.querySelectorAll('.meal-totals span');
  kcal.textContent = number.format(sum.calories) + ' ккал';
  macros.textContent = 'БЖУ ' + [sum.protein, sum.fat, sum.carbs].map(number.format).join('/');
  for (const item of items) {
    const row = document.createElement('li');
    const amount = document.createElement('span');
    amount.textContent = item.grams.toLocaleString('ru-RU') + ' г';
    row.append(item.foodName, amount);
    list.append(row);
  }
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    details.hidden = !details.hidden;
    button.setAttribute('aria-expanded', String(!details.hidden));
  });
  details.querySelector('button').addEventListener('click', () => openPicker(meal));
  return card;
}

function renderDay() {
  renderSummary();
  const filled = [];
  const empty = [];
  for (const meal of Object.keys(mealNames)) {
    const items = entries.filter(entry => entry.meal === meal);
    const group = items.length ? filled : empty;
    group.push(mealCard(meal, items));
  }
  diary.replaceChildren(...filled, ...empty);
}

function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

async function loadDay() {
  dayRequest?.abort();
  const controller = new AbortController();
  dayRequest = controller;
  if (!date.value) date.value = today();
  const day = date.value;
  const label = date.valueAsDate.toLocaleDateString('ru-RU', {
    timeZone: 'UTC', day: 'numeric', month: 'long',
    year: day.slice(0, 4) === today().slice(0, 4) ? undefined : 'numeric',
  });
  document.querySelector('#date-label').textContent = (day === today() ? 'Сегодня, ' : '') + label;
  dayStatus.textContent = '';
  saveSetting('sanaplate.date', day);
  entries = [];
  renderDay();
  try {
    const items = await request('/api/entries?date=' + day, { signal: controller.signal });
    if (controller.signal.aborted) return;
    const selected = items.filter(item => item.date === day);
    if (selected.some(item => typeof item.foodName !== 'string' ||
      !Number.isFinite(item.grams) || !nutrients.every(key => Number.isFinite(item[key])))) {
      dayStatus.textContent = 'Не удалось прочитать данные о порциях.';
      return;
    }
    entries = selected;
    renderDay();
  } catch (error) {
    if (controller.signal.aborted) return;
    dayStatus.textContent = 'Дневник недоступен. Поиск и расчёт порций работают.';
  }
}

for (const arrow of document.querySelectorAll('[data-step]')) {
  arrow.addEventListener('click', () => {
    date.stepUp(Number(arrow.dataset.step));
    loadDay();
  });
}
date.addEventListener('change', loadDay);
document.addEventListener('entry-created', loadDay);
date.value = loadSetting('sanaplate.date') || today();
loadDay();
