import z from "zod";

const emailValidator = z
  .email("Invalid email address")
  .nonempty("Email is required");

const passwordValidator = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .max(20, "Password must be at most 20 characters long")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]+$/,
    "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character and dont contain ( - ) character",
  )
  .nonempty("Password is required");

export const loginSchema = z.object({
  email: emailValidator,
  password: passwordValidator,
});

export const signupSchema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters long")
      .max(15, "Name must be at most 15 characters long")
      .nonempty("Name is required"),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters long")
      .max(20, "Username must be at most 20 characters long")
      .nonempty("Username is required"),
    email: emailValidator,
    dateOfBirth: z
      .string()
      .regex(
        /^\d{4}-\d{2}-\d{2}$/,
        "Date of Birth must be in the format YYYY-MM-DD",
      )
      .nonempty("Date of Birth is required")
      .refine((date) => {
        const userDate = new Date(date);
        const today = new Date().setHours(0, 0, 0, 0);
        return userDate < new Date(today);
      }, "Date of Birth must be in the past"),
    gender: z.string().pipe(z.enum(["male", "female"], "Gender is required")),
    password: passwordValidator,
    rePassword: z.string(),
  })
  .refine((data) => data.password === data.rePassword, {
    error: "Passwords do not match",
    path: ["rePassword"],
  });

export type SignupInput = z.input<typeof signupSchema>;
export type SignupOutput = z.output<typeof signupSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().nonempty("Current password is required"),
    newPassword: passwordValidator,
    confirmPassword: z.string().nonempty("Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
