import { z } from "zod";

export const formSchema = z.object({
  login: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(20, "Username must be at most 10 characters.")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores."
    ),
  password: z
    .string()
    .min(5, "Pass must be at least 20 characters.")
    .max(10, "Pass must be at most 100 characters."),
});
