type FieldType = "text" | "email" | "password" | "date" | "select";
type FormIDs =
  | "name"
  | "username"
  | "email"
  | "dateOfBirth"
  | "gender"
  | "password"
  | "rePassword";

type LoginFormIDs = "email" | "password";

interface SelectOption {
  value: string;
  label: string;
}

interface Field {
  id: FormIDs;
  label: string;
  type: FieldType;
  placeholder?: string;
  autoComplete?: string;
  options?: SelectOption[];
}

interface LoginField {
  id: LoginFormIDs;
  label: string;
  type: FieldType;
  placeholder?: string;
  autoComplete?: string;
  options?: SelectOption[];
}

interface RegisterTypes {
  name: string
  username: string
  email: string
  dateOfBirth: string
  gender: string
  password: string
  rePassword: string
}

interface LoginTypes {
  email: string
  password: string
}
