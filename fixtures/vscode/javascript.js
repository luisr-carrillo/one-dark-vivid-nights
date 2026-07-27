// JAVASCRIPT_COMMENT
import { readFile } from "node:fs/promises";

export const JAVASCRIPT_READ_FILE = readFile;

export function formatUser(userName) {
  let useNameLowerCase = userName?.trim();

  if (!useNameLowerCase) {
    useNameLowerCase = "guest";
  }

  const greeting = `Hello, ${useNameLowerCase}! Welcome to our application.`;

  return greeting.toUpperCase();
}

export const JAVASCRIPT_NUMBER = 123;
