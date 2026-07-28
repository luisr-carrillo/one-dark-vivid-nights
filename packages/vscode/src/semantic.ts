import { oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';

/** Semantic overrides retained by the reviewed Night Flat/Vivid behavior matrix. */
export const semanticTokenColors: Readonly<Record<string, string>> = Object.freeze({
  'annotation:dart': theme.syntax.constant,
  enumMember: theme.syntax.enumMember,
  macro: theme.syntax.constant,
  memberOperatorOverload: theme.syntax.keyword,
  'parameter.label:dart': theme.syntax.foreground,
  'property:dart': theme.syntax.constant,
  tomlArrayKey: theme.syntax.type,
  'variable:dart': theme.syntax.constant,
  'variable.constant': theme.syntax.constant,
  'variable.defaultLibrary': theme.syntax.type,
});
