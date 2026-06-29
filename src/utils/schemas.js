import { z } from "zod";


export const companySchema = z.object({
  companyName: z
    .string()
    .min(1, "Company name is required"),

  password: z
    .string()
    .min(
      8,
      "Password must be 8 characters"
    )
    .regex(
      /(?=.*[A-Z])/,
      "One uppercase required"
    )
    .regex(
      /(?=.*\d)/,
      "One number required"
    ),
});

export const userDetailsSchema =
  z.object({
    email: z
      .string()
      .email("Invalid email"),

    firstName: z
      .string()
      .min(
        1,
        "First name required"
      )
      .regex(
        /^[A-Za-z ]+$/,
        "Only alphabets allowed"
      ),

    lastName: z
      .string()
      .min(
        1,
        "Last name required"
      )
      .regex(
        /^[A-Za-z ]+$/,
        "Only alphabets allowed"
      ),
  });

export const credentialsSchema = z
  .object({
    password: z
      .string()
      .min(
        8,
        "Minimum 8 characters"
      )
      .regex(
        /(?=.*[A-Z])/,
        "One uppercase required"
      )
      .regex(
        /(?=.*\d)/,
        "One number required"
      ),

    confirmPassword:
      z.string(),

    phone: z
      .string()
      .min(
        10,
        "Phone number required"
      ),

    birthday: z
      .date({
        required_error:
          "Birthday required",
      }),


    acceptedTerms:
      z.boolean().refine(
        value => value === true,
        {
          message:
            "You must accept terms",
        }
      ),
  })
  .refine(
    data =>
      data.password ===
      data.confirmPassword,
    {
      message:
        "Passwords do not match",
      path: [
        "confirmPassword",
      ],
    }
  );