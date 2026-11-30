import * as z from "zod";

export const Comment = z.object({
  name: z
    .string()
    .nonempty("Input cannot be empty")
    .trim()
    .regex(
      /^!@#$%^&*()-_=+{}|;:'",.<>?`~0123456789/,
      "Name can't contain numbers or special characters",
    ),
  email: z
    .string()
    .includes("@", "Please enter a valid email")
    .trim()
    .min(1, "Input cannot be empty"),
  content: z.string().trim(),
});

export const initialCommentForm = { name: "", content: "" };
