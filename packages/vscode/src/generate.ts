import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { assertValidTheme, oneDarkVividNights as theme } from '@onedark-vivid-nights/core'
import { renderThemeDocument } from './render.ts'
import { createThemeDocument } from './theme-document.ts'
import { themeFilePath } from './theme-file.ts'

// Validation runs before any platform artifact is written.
assertValidTheme(theme)

const target = themeFilePath()
mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, renderThemeDocument(createThemeDocument()))
console.log(`wrote ${target}`)
