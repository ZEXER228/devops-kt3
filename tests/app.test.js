
const request = require('supertest');
const { Pool } = require('pg');
const app = require('../src/app');

const pool = process.env.PGHOST ? new Pool() : null;

describe('KT3 App', () => {
    test('GET / returns KT3 App', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('BROKEN TEST');
    });

    test('GET /health returns ok status', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({ status: 'ok' });
    });

    if (pool) {
        test('PostgreSQL connection works', async () => {
            const result = await pool.query('SELECT 1 AS value');

            expect(result.rows[0].value).toBe(1);
        });
    }
});

afterAll(async () => {
    if (pool) {
        await pool.end();
    }
});
