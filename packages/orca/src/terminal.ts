import { oneDarkVividNights as theme, zincWorkbench } from '@one-dark-vivid-nights/core';

/** Composite the core selection over black because Orca terminal colors are opaque hex. */
function selectionOnBlack(color: string): string {
  const alpha = Number.parseInt(color.slice(7, 9), 16) / 255;
  const channels = [1, 3, 5].map((offset) =>
    Math.round(Number.parseInt(color.slice(offset, offset + 2), 16) * alpha)
      .toString(16)
      .padStart(2, '0'),
  );
  return `#${channels.join('')}`;
}

export const terminalTheme = {
  schemaVersion: 1,
  mode: 'dark',
  terminal: {
    foreground: theme.terminal.foreground,
    background: zincWorkbench.surfaces.canvas,
    cursor: theme.terminal.cursor,
    cursorAccent: zincWorkbench.surfaces.canvas,
    selectionBackground: selectionOnBlack(theme.terminal.selection),
    ...theme.terminal.ansi,
  },
} as const;
