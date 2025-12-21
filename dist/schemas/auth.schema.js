import { z } from "zod";
import { Role } from "../generated/prisma/enums.js";
export const signUpSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password should be of atleast 6 characters"),
    role: z.enum(["TEACHER", "STUDENT"])
});
//# sourceMappingURL=auth.schema.js.map