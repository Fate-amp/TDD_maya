import { ERROR_MESSAGES } from "./assets/error-messages.js";

export function sayhello(input: string): string {
  if (typeof input !== "string") {
    throw new Error(ERROR_MESSAGES.stringError);
  }

  return `Hello ${input.toUpperCase()}`;
}

export function sayHello(name: any): string {
  if (typeof name !== "string") {
    throw new Error(ERROR_MESSAGES.stringErr);
  }
  return `Hello ${name}`;
}
