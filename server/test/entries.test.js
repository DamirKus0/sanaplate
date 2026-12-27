import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

test('diary entries lifecycle and portion calculations', async () => {
    const server = app.listen(0, '127.0.0.1');
    await new Promise(resolve => server.once('listening', resolve));
    const base = 'http://127.0.0.1:' + server.address().port;

    async function request(path, method = 'GET', body) {
        const response = await fetch(base + path, {
            method,
            headers: body ? { 'Content-Type': 'application/json' } : {},
            body: body ? JSON.stringify(body) : undefined,
        });
        return {
            status: response.status,
            data: response.status === 204 ? null : await response.json(),
        };
    }

    try {
        const body = { foodId: 1, grams: 150, date: '2026-12-27', meal: 'lunch' };
        const food = await request('/api/foods');
        const product = food.data.find(item => item.id === body.foodId);
        const created = await request('/api/entries', 'POST', body);
        assert.equal(created.status, 201);
        assert.equal(created.data.calories, product.calories * 1.5);
        const path = '/api/entries/' + created.data.id;
        assert.equal((await request(path)).status, 200);
        const updated = await request(path, 'PUT', { ...body, grams: 100 });
        assert.equal(updated.data.calories, product.calories);
        assert.equal((await request('/api/entries?date=2026-12-27')).data.length, 1);
        assert.equal((await request('/api/entries?date=2026-12-28')).data.length, 0);
        assert.equal((await request('/api/entries/abc')).status, 400);
        assert.equal((await request('/api/entries', 'POST', { ...body, grams: 0 })).status, 400);
        assert.equal((await request('/api/entries', 'POST', { ...body, grams: '150' })).status, 400);
        assert.equal((await request(path, 'PUT', { ...body, meal: undefined })).status, 400);
        assert.equal((await request(path, 'DELETE')).status, 204);
        assert.equal((await request(path)).status, 404);
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});
