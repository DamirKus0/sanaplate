const meals = new Set(['breakfast', 'lunch', 'dinner', 'snack']);

export function isDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value + 'T00:00:00.000Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateEntryId(req, res, next) {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID записи должен быть положительным целым числом.' });
    }
    req.entryId = id;
    next();
}

export function validateEntryBody(req, res, next) {
    const { foodId, grams, date, meal } = req.body ?? {};
    let message;
    if (!Number.isSafeInteger(foodId) || foodId <= 0) {
        message = 'Укажите положительный целый foodId.';
    } else if (!Number.isFinite(grams) || grams <= 0) {
        message = 'Вес должен быть числом больше нуля.';
    } else if (!isDate(date)) {
        message = 'Укажите существующую дату в формате YYYY-MM-DD.';
    } else if (!meals.has(meal)) {
        message = 'Укажите допустимый приём пищи.';
    }
    if (message) return res.status(400).json({ message });
    next();
}
