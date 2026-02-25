import { z } from 'zod';
import { signUpSchema } from './auth.schema';

describe('signUpSchema', () => {
  it('should validate a valid sign up data', () => {
    const validData = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'TEACHER',
    };
    expect(() => signUpSchema.parse(validData)).not.toThrow();
  });

  it('should throw an error for missing name', () => {
    const invalidData = {
      email: 'john@example.com',
      password: 'password123',
      role: 'TEACHER',
    };
    expect(() => signUpSchema.parse(invalidData)).toThrowError(
      z.ZodError
    );
  });

  it('should throw an error for invalid email', () => {
    const invalidData = {
      name: 'John Doe',
      email: 'invalid-email',
      password: 'password123',
      role: 'TEACHER',
    };
    expect(() => signUpSchema.parse(invalidData)).toThrowError(
      z.ZodError
    );
  });

  it('should throw an error for short password', () => {
    const invalidData = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'short',
      role: 'TEACHER',
    };
    expect(() => signUpSchema.parse(invalidData)).toThrowError(
      z.ZodError
    );
  });

  it('should throw an error for invalid role', () => {
    const invalidData = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'INVALID_ROLE',
    };
    expect(() => signUpSchema.parse(invalidData)).toThrowError(
      z.ZodError
    );
  });
});