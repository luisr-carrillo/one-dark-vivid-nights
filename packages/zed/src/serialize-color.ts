import { isHexColor, type HexColor } from '@one-dark-vivid-nights/core';

/** Zed's explicit fully transparent RGBA sentinel; it is not a theme hue. */
export const transparentZedColor = '#00000000';

/** Normalizes a core hex color to the explicit RGBA format Zed expects. */
export function toZedColor(color: HexColor): string {
  if (!isHexColor(color)) {
    throw new Error(`Invalid core color value: ${String(color)}`);
  }

  return color.length === 7 ? `${color}ff` : color;
}
