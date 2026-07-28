import { isHexColor, type HexColor } from '@one-dark-vivid-nights/core'

/** Normalizes a core hex color to the explicit RGBA format Zed expects. */
export function toZedColor(color: HexColor): string {
  if (!isHexColor(color)) {
    throw new Error(`Invalid core color value: ${String(color)}`)
  }

  return color.length === 7 ? `${color}ff` : color
}
