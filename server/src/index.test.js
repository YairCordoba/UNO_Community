const request = require('supertest');
const app = require('./index');

describe('Pruebas de la API Base', () => {
  it('Debería responder con un mensaje en el endpoint raíz', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('message', 'UNO Community API is running');
  });
});
