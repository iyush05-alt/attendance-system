import request from "supertest";
import express from "express";
import authRoutes from "./authRoutes";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";

const app = express();
app.use(express.json());
app.use("/auth", authRoutes);

describe("authRoutes", () => {
  beforeEach(async () => {
    // Clear the database before each test
    await prisma.user.deleteMany({});
  });

  describe("POST /signup", () => {
    it("should create a new user with valid data", async () => {
      const validData = {
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        role: "STUDENT",
      };

      const response = await request(app)
        .post("/auth/signup")
        .send(validData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toMatchObject({
        id: expect.any(String),
        name: validData.name,
        email: validData.email,
        role: validData.role,
      });

      const user = await prisma.user.findUnique({
        where: { email: validData.email },
      });
      expect(user).not.toBeNull();
      expect(await bcrypt.compare(validData.password, user!.password)).toBe(
        true
      );
    });

    it("should return a 400 error for invalid data", async () => {
      const invalidData = {
        name: "",
        email: "invalid-email",
        password: "short",
        role: "INVALID_ROLE",
      };

      const response = await request(app)
        .post("/auth/signup")
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toEqual([
        {
          code: "too_small",
          message: "Name is required",
          path: ["name"],
        },
        {
          code: "invalid_email",
          message: "Invalid email address",
          path: ["email"],
        },
        {
          code: "too_small",
          message: "Password should be of atleast 6 characters",
          path: ["password"],
        },
        {
          code: "invalid_enum_value",
          message: "Invalid enum value. Expected 'TEACHER' | 'STUDENT'.",
          path: ["role"],
        },
      ]);
    });

    it("should return a 409 error for a duplicate email", async () => {
      const validData = {
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        role: "STUDENT",
      };

      // Create the first user
      await request(app).post("/auth/signup").send(validData).expect(201);

      // Try to create a user with the same email
      const response = await request(app)
        .post("/auth/signup")
        .send(validData)
        .expect(409);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe("Email already exists");
    });
  });
});