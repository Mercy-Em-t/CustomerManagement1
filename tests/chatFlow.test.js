const request = require('supertest');
const app = require('../src/index');

describe('Chat Flow Integration Tests', () => {
  test('GET /api/health should return 200 with status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('POST /api/chat with greeting message should return greeting intent', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ business_id: 'demo_store', user_id: 'test_user_1', message: 'Hello' });
    expect(res.status).toBe(200);
    expect(res.body.response).toBeDefined();
    expect(res.body.intent).toBe('greeting');
  });

  test('POST /api/chat with purchase message should return purchase intent', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ business_id: 'demo_store', user_id: 'test_user_1', message: 'I want to buy chia seeds' });
    expect(res.status).toBe(200);
    expect(res.body.intent).toBe('purchase');
  });

  test('POST /api/chat with missing fields should return 400', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ business_id: 'demo_store' });
    expect(res.status).toBe(400);
  });
});
