import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .min(3, { message: "Username minimal 3 karakter" })
    .max(50, { message: "Username maksimal 50 karakter" })
    .refine((val) => val.trim().length > 0, {
      message: "Username tidak boleh kosong atau hanya spasi",
    }),
  password: z
    .string()
    .min(4, { message: "Password minimal 4 karakter" })
    .max(50, { message: "Password maksimal 50 karakter" })
    .regex(/^(?=.*[a-zA-Z])(?=.*[0-9])/, {
      message: "Password harus mengandung huruf dan angka",
    })
    .refine((val) => val.trim().length > 0, {
      message: "Password tidak boleh kosong atau hanya spasi",
    }),
});

export type LoginForm = z.infer<typeof loginSchema>;
