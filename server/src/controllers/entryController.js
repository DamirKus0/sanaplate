import { getFoodById } from '../models/foodModel.js';
import { listEntries, findEntry, createEntry, updateEntry, removeEntry } from '../models/entryModel.js';
import { isDate } from '../middleware/entryValidation.js';

function present(entry) {
    const food = getFoodById(entry.foodId);
    const result = { ...entry, foodName: food.name };
    for (const key of ['calories', 'protein', 'fat', 'carbs']) {
        result[key] = food[key] * entry.grams / 100;
    }
    return result;
}

function notFound(res, message = 'Запись не найдена.') {
    return res.status(404).json({ message });
}

export function getEntries(req, res) {
    const { date } = req.query;
    if (date !== undefined && !isDate(date)) {
        return res.status(400).json({ message: 'Укажите существующую дату в формате YYYY-MM-DD.' });
    }
    res.json(listEntries(date).map(present));
}

export function getEntry(req, res) {
    const entry = findEntry(req.entryId);
    if (!entry) return notFound(res);
    res.json(present(entry));
}

function entryData(body) {
    const { foodId, grams, date, meal } = body;
    return { foodId, grams, date, meal };
}

export function postEntry(req, res) {
    const data = entryData(req.body);
    if (!getFoodById(data.foodId)) return notFound(res, 'Продукт не найден.');
    res.status(201).json(present(createEntry(data)));
}

export function putEntry(req, res) {
    if (!findEntry(req.entryId)) return notFound(res);
    const data = entryData(req.body);
    if (!getFoodById(data.foodId)) return notFound(res, 'Продукт не найден.');
    res.json(present(updateEntry(req.entryId, data)));
}

export function deleteEntry(req, res) {
    if (!removeEntry(req.entryId)) return notFound(res);
    res.status(204).end();
}
