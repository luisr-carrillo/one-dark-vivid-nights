import { oneDarkVividNights as coreTheme } from '@one-dark-vivid-nights/core';

/** Unique, readable core-resolved colors used by the fixed OpenCode TUI theme. */
export const definitions = Object.freeze({
  primary: coreTheme.interaction.accent,
  secondary: coreTheme.syntax.keyword,
  accent: coreTheme.syntax.operator,
  error: coreTheme.diagnostics.error,
  warning: coreTheme.diagnostics.warning,
  success: coreTheme.syntax.string,
  info: coreTheme.diagnostics.info,
  text: coreTheme.content.foreground,
  textMuted: coreTheme.content.foregroundMuted,
  background: coreTheme.surfaces.canvas,
  backgroundPanel: coreTheme.surfaces.chrome,
  backgroundElement: coreTheme.surfaces.active,
  border: coreTheme.boundaries.strong,
  borderActive: coreTheme.boundaries.focus,
  borderSubtle: coreTheme.boundaries.subtle,
  comment: coreTheme.syntax.comment,
  variable: coreTheme.syntax.variable,
  type: coreTheme.syntax.type,
  constant: coreTheme.syntax.constant,
  added: coreTheme.versionControl.added,
  deleted: coreTheme.versionControl.deleted,
});

export type DefinitionKey = keyof typeof definitions;

export function definitionReference(name: DefinitionKey): DefinitionKey {
  return name;
}
