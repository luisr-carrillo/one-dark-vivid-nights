// JAVASCRIPT_COMMENT
import { readFile } from 'node:fs/promises'

export const JAVASCRIPT_READ_FILE = readFile

export function formatUser(userName) {
  let userNameLowerCase = userName?.trim()

  if (!userNameLowerCase) {
    userNameLowerCase = 'guest'
  }

  const greeting = `Hello, ${userNameLowerCase}! Welcome to our application.`

  return greeting.toUpperCase()
}

export const JAVASCRIPT_NUMBER = 123

const arrow = () => {
  console.log("test")
}