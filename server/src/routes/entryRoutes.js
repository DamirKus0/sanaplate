import { Router } from 'express';
import { getEntries, getEntry, postEntry, putEntry, deleteEntry } from '../controllers/entryController.js';
import { validateEntryId, validateEntryBody } from '../middleware/entryValidation.js';

const router = Router();

router.get('/', getEntries);
router.post('/', validateEntryBody, postEntry);
router.route('/:id')
    .all(validateEntryId)
    .get(getEntry)
    .put(validateEntryBody, putEntry)
    .delete(deleteEntry);

export default router;
