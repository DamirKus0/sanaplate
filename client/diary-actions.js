import { request } from './search.js';

const dialog = document.createElement('dialog');
dialog.setAttribute('aria-labelledby', 'entry-edit-title');
dialog.className = 'entry-editor';
dialog.innerHTML = `
  <form>
    <div class="row dialog-heading">
      <h2 id="entry-edit-title">Изменить запись</h2>
      <button type="button" class="close" aria-label="Закрыть">×</button>
    </div>
    <p class="entry-food"></p>
    <label>Дата <input name="date" type="date" required></label>
    <label>Приём пищи
      <select name="meal">
        <option value="breakfast">Завтрак</option>
        <option value="lunch">Обед</option>
        <option value="snack">Перекус</option>
        <option value="dinner">Ужин</option>
      </select>
    </label>
    <label>Вес, г <input name="grams" type="number" min="0" step="any" required></label>
    <p class="entry-notice" role="status"></p>
    <button type="submit" class="primary">Сохранить</button>
  </form>`;
document.body.append(dialog);
const form = dialog.querySelector('form');
const notice = dialog.querySelector('.entry-notice');
let current;
let onSave;

dialog.querySelector('.close').addEventListener('click', () => dialog.close());

export function editEntry(entry, save) {
  current = entry;
  onSave = save;
  dialog.querySelector('.entry-food').textContent = entry.foodName;
  form.elements.date.value = entry.date;
  form.elements.meal.value = entry.meal;
  form.elements.grams.value = entry.grams;
  notice.textContent = '';
  dialog.showModal();
}

form.elements.grams.addEventListener('input', () => form.elements.grams.setCustomValidity(''));
form.addEventListener('submit', async event => {
  event.preventDefault();
  const grams = form.elements.grams.valueAsNumber;
  if (!Number.isFinite(grams) || grams <= 0) {
    form.elements.grams.setCustomValidity('Введите вес больше нуля.');
    form.elements.grams.reportValidity();
    return;
  }
  const body = {
    foodId: current.foodId,
    grams,
    date: form.elements.date.value,
    meal: form.elements.meal.value,
  };
  const submit = form.querySelector('[type=submit]');
  submit.disabled = true;
  try {
    if (onSave) await onSave(body);
    else await request('/api/entries/' + current.id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    dialog.close();
    document.dispatchEvent(new CustomEvent('diary-changed'));
  } catch (error) {
    notice.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

export async function deleteEntry(entry, remove) {
  if (remove) {
    await remove();
    return;
  }
  const response = await fetch('/api/entries/' + entry.id, { method: 'DELETE' });
  if (response.status === 204) return;
  const data = await response.json().catch(() => null);
  throw new Error(data?.message || 'Не удалось удалить запись.');
}
