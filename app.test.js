const request = require('supertest');
const app = require('./app');

describe('Test de la route principale', () => {
    it('devrait répondre avec un statut 200 et le bon message', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(200);
        expect(res.body.message).toEqual("Hello DevOps International!");
    });
});
