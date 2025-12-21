import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { signUpSchema } from "../schemas/auth.schema.js";
import { prisma } from "../lib/prisma.js";
import { Prisma } from "../generated/prisma/client.js";
import z from "zod";
const router = express.Router();
router.post("/signup", async (req, res) => {
    try {
        const parsed = signUpSchema.parse(req.body);
        const { name, email, password, role } = parsed;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                name: name,
                email: email,
                password: hashedPassword,
                role: role
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
            }
        });
        return res.status(201).json({
            success: true,
            data: user
        });
    }
    catch (err) {
        // zod validation error
        if (err instanceof z.ZodError) {
            return res.status(400).json({
                success: false,
                errors: err.issues
            });
        }
        //if the database does not exist
        if (err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === "P1003") {
            return res.status(400).json({
                success: false,
                error: "Unable to connect Database"
            });
        }
        if (err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === "P2002") {
            return res.status(409).json({
                success: false,
                error: "Email already exists"
            });
        }
        console.error(err);
        return res.status(500).json({
            success: false,
            error: "Internal server error",
        });
    }
});
export default router;
//# sourceMappingURL=authRoutes.js.map