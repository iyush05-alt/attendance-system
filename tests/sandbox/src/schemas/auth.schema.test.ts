import { z } from "zod";
import { signUpSchema } from "./auth.schema";

describe("signUpSchema", () => {
  it("should validate a valid signup request", () => {
    const validData = {
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
      role: "STUDENT",
    };

    const result = signUpSchema.parse(validData);
    expect(result).toEqual(validData);
  });

  it("should throw an error for an empty name", () => {
    const invalidData = {
      name: "",
      email: "john@example.com",
      password: "password123",
      role: "STUDENT",
    };

    expect(() => signUpSchema.parse(invalidData)).toThrowError(
      "Name is required"
    );
  });

  it("should throw an error for an invalid email", () => {
    const invalidData = {
      name: "John Doe",
      email: "invalid-email",
      password: "password123",
      role: "STUDENT",
    };

    expect(() => signUpSchema.parse(invalidData)).toThrowError(
      "Invalid email address"
    );
  });

  it("should throw an error for a password shorter than 6 characters", () => {
    const invalidData = {
      name: "John Doe",
      email: "john@example.com",
      password: "short",
      role: "STUDENT",
    };

    expect(() => signUpSchema.parse(invalidData)).toThrowError(
      "Password should be of atleast 6 characters"
    );
  });

  it("should throw an error for an invalid role", () => {
    const invalidData = {
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
      role: "INVALID_ROLE",
    };

    expect(() => signUpSchema.parse(invalidData)).toThrowError(
      "Invalid enum value. Expected 'TEACHER' | 'STUDENT'."
    );
  });
});