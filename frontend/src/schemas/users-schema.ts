import z from "zod";

export const passwordSchema = z
  .object({
    current_password: z
      .string()
      .min(4, { message: "Password minimal 4 karakter" })
      .max(50, { message: "Password maksimal 50 karakter" })
      .regex(/^(?=.*[a-zA-Z])(?=.*[0-9])/, {
        message: "Password harus mengandung huruf dan angka",
      })
      .refine((val) => val.trim().length > 0, {
        message: "Password tidak boleh kosong atau hanya spasi",
      }),

    new_password: z
      .string()
      .min(4, { message: "Password minimal 4 karakter" })
      .max(50, { message: "Password maksimal 50 karakter" })
      .regex(/^(?=.*[a-zA-Z])(?=.*[0-9])/, {
        message: "Password harus mengandung huruf dan angka",
      })
      .refine((val) => val.trim().length > 0, {
        message: "Password tidak boleh kosong atau hanya spasi",
      }),

    confirm_password: z
      .string()
      .min(4, { message: "Password minimal 4 karakter" })
      .max(50, { message: "Password maksimal 50 karakter" })
      .regex(/^(?=.*[a-zA-Z])(?=.*[0-9])/, {
        message: "Password harus mengandung huruf dan angka",
      })
      .refine((val) => val.trim().length > 0, {
        message: "Password tidak boleh kosong atau hanya spasi",
      }),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: "Konfirmasi password tidak cocok",
    path: ["confirm_password"],
  });

export type passwordForm = z.infer<typeof passwordSchema>;

export const usersSchema = z.object({
  username: z
    .string()
    .min(3, { message: "Username minimal 3 karakter" })
    .max(50, { message: "Username maksimal 50 karakter" })
    .refine((val) => val.trim().length > 0, {
      message: "Username tidak boleh kosong atau hanya spasi",
    }),
  email: z
    .string()
    .min(3, { message: "Email minimal 3 karakter" })
    .max(100, { message: "Email maksimal 100 karakter" })
    .email({ message: "Format email tidak valid" })
    .refine((val) => val.trim().length > 0, {
      message: "Email tidak boleh kosong atau hanya spasi",
    }),
});

export type UsersForm = z.infer<typeof usersSchema>;
