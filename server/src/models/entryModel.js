const entries = [];
let nextId = 1;

export function listEntries(date) {
    return date ? entries.filter(entry => entry.date === date) : [...entries];
}

export function findEntry(id) {
    return entries.find(entry => entry.id === id);
}

export function createEntry(data) {
    const entry = { id: nextId++, ...data };
    entries.push(entry);
    return entry;
}

export function updateEntry(id, data) {
    const index = entries.findIndex(entry => entry.id === id);
    if (index === -1) return undefined;
    entries[index] = { ...data, id };
    return entries[index];
}

export function removeEntry(id) {
    const index = entries.findIndex(entry => entry.id === id);
    if (index === -1) return false;
    entries.splice(index, 1);
    return true;
}
