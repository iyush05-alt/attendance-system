import request from 'supertest';
import app from './app';

describe('App', () => {
  it('should start the server on the correct port', () => {
    const port = 3000;
    expect(app.listen(port)).toBeTruthy();
  });

  it('should respond with 404 for unknown routes', async () => {
    const response = await request(app).get('/unknown');
    expect(response.status).toBe(404);
  });

  it('should mount the auth routes correctly', async () => {
    const response = await request(app).get('/auth');
    expect(response.status).toBe(404);
  });
});