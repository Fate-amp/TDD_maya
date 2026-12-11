import { ERROR_MESSAGES } from "./assets/error-messages.js";

type User = {
  avatar: string;
  email: string;
  name: string;
};

const checkEmail = (inputEmail: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputEmail);
};

const emailError = ERROR_MESSAGES.emailError ?? "Please provide a valid email address.";

export function createUser(input: any): User {
  if (!checkEmail(input.email)) {
    throw new Error(emailError);
  }

  return {
    avatar: input.avatar,
    email: input.email,
    name: input.name,
  };
}