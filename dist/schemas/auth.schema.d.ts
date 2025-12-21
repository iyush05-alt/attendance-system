import { z } from "zod";
export declare const signUpSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    role: z.ZodEnum<{
        TEACHER: "TEACHER";
        STUDENT: "STUDENT";
    }>;
}, z.core.$strip>;
//# sourceMappingURL=auth.schema.d.ts.map