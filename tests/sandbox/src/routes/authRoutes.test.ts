import request from 'supertest';
import app from '../app';
import { prisma } from '../lib/prisma';
import bcrypt from 'bcrypt';

describe('AuthRoutes', () => {
  afterEach(async () => {
    await prisma.user.deleteMany({});
  });

  describe('POST /auth/signup', () => {
    it('should create a new user with valid data', async () => {
      const validData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'TEACHER',
      };

      const response = await request(app)
        .post('/auth/signup')
        .send(validData);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data).toHaveProperty('name', 'John Doe');
      expect(response.body.data).toHaveProperty('email', 'john@example.com');
      expect(response.body.data).toHaveProperty('role', 'TEACHER');

      const user = await prisma.user.findUnique({
        where: { email: 'john@example.com' },
      });
      expect(user).not.toBeNull();
      expect(await bcrypt.compare('password123', user!.password)).toBe(true);
    });

    it('should return 400 for invalid data', async () => {
      const invalidData = {
        name: '',
        email: 'invalid-email',
        password: 'short',
        role: 'INVALID_ROLE',
      };

      const response = await request(app)
        .post('/auth/signup')
        .send(invalidData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.errors).toHaveLength(4);
    });

    it('should return 409 for duplicate email', async () => {
      const validData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'TEACHER',
      };

      await request(app).post('/auth/signup').send(validData);

      const response = await request(app)
        .post('/auth/signup')
        .send(validData);

      expect(response.status).toBe(409);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Email already exists');
    });
  });
});