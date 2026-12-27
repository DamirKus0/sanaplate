import { searchFoods } from '../models/foodModel.js';

export function getFoods(req, res) {
    const { search = '' } = req.query;
    if (typeof search !== 'string') {
        return res.status(400).json({ message: 'Укажите один параметр search.' });
    }

    res.json(searchFoods(search));
}
