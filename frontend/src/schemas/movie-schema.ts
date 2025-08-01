import z from "zod";

export const movieSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title minimal 3 karakter" })
    .refine((val) => val.trim().length > 0, {
      message: "Title tidak boleh kosong atau hanya spasi",
    }),

  description: z
    .string()
    .min(3, { message: "Deskripsi minimal 3 karakter" })
    .refine((val) => val.trim().length > 0, {
      message: "Deskripsi tidak boleh kosong atau hanya spasi",
    }),

  status: z.enum(["wanttowatch", "watched"], {
    message: "Status wajib diisi",
  }),

  rating: z
    .number({ message: "Rating harus berupa angka" })
    .int({ message: "Rating harus bilangan bulat" })
    .nullable()
    .or(z.literal(null)),

  review: z.string().nullable().optional(),
});

export type MovieForm = z.infer<typeof movieSchema>;
