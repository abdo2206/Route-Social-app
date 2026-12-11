export const SIGNUP_FIELDS: Field[] = [
  {
    id: "name",
    label: "Full name",
    type: "text",
    placeholder: "John Doe",
    autoComplete: "name",
  },
  {
    id: "username",
    label: "Username",
    type: "text",
    placeholder: "john_doe",
    autoComplete: "username",
  },
  {
    id: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    id: "dateOfBirth",
    label: "Date of birth",
    type: "date",
    autoComplete: "bday",
  },
  {
    id: "gender",
    label: "Gender",
    type: "select",
    options: [
      { value: "", label: "Select gender" },
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
    ],
  },
  {
    id: "password",
    label: "Password",
    type: "password",
    placeholder: "••••••••",
    autoComplete: "new-password",
  },
  {
    id: "rePassword",
    label: "Confirm password",
    type: "password",
    placeholder: "••••••••",
    autoComplete: "new-password",
  },
];

export const LOGIN_FIELDS: LoginField[] = [
  {
    id: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    id: "password",
    label: "Password",
    type: "password",
    placeholder: "••••••••",
    autoComplete: "current-password",
  },
];