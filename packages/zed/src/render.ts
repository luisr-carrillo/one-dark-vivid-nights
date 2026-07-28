import type { ThemeFamily } from './theme-contract.ts'

/** Renders a Zed theme family to deterministic JSON. */
export function renderThemeFamily(family: ThemeFamily): string {
  return `${JSON.stringify(family, null, 2)}\n`
}
