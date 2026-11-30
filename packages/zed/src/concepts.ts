import type { Theme } from '@one-dark-vivid-nights/core';

export type SyntaxRole = keyof Theme['syntax'];

export interface SyntaxConcept {
  readonly fixture: string;
  readonly marker: string;
  readonly target?: string;
  readonly role: SyntaxRole;
  readonly capture: string;
  readonly queryCapture?: string;
}

/** Captures documented by Zed as the stable theme syntax vocabulary. */
export const documentedZedCaptures = Object.freeze([
  'attribute',
  'boolean',
  'comment',
  'comment.doc',
  'constant',
  'constant.builtin',
  'constructor',
  'embedded',
  'emphasis',
  'emphasis.strong',
  'enum',
  'function',
  'hint',
  'keyword',
  'label',
  'link_text',
  'link_uri',
  'number',
  'operator',
  'predictive',
  'preproc',
  'primary',
  'property',
  'punctuation',
  'punctuation.bracket',
  'punctuation.delimiter',
  'punctuation.list_marker',
  'punctuation.special',
  'string',
  'string.escape',
  'string.regex',
  'string.special',
  'string.special.symbol',
  'tag',
  'tag.doctype',
  'text.literal',
  'title',
  'type',
  'type.builtin',
  'variable',
  'variable.parameter',
  'variable.special',
  'variant',
] as const);

/** Additional captures used by Zed's official built-in One theme. */
export const builtInZedCaptures = Object.freeze([
  'diff.minus',
  'diff.plus',
  'namespace',
  'punctuation.markup',
  'selector',
  'selector.pseudo',
] as const);

/** Exact captures emitted by official JSON, Markdown, Git commit, and Rust queries. */
export const officialQueryZedCaptures = Object.freeze([
  'diff.delta',
  'diff.delta.moved',
  'lifetime',
  'link_text.markup',
  'link_uri.markup',
  'property.json_key',
  'punctuation.list_marker.markup',
  'text',
  'text.literal.markup',
  'title.markup',
] as const);

/**
 * All style names in Zed 1.30.2's default semantic-token rules, plus the
 * existing keyword.operator compatibility style. This keeps LSP overlays on
 * the same palette when `semantic_tokens` is "combined" or "full".
 */
export const semanticTokenStyleNames = Object.freeze([
  'attribute',
  'class',
  'comment',
  'comment.doc',
  'comment.documentation',
  'constant',
  'constant.builtin',
  'enum',
  'function',
  'function.annotation',
  'function.builtin',
  'function.decorator',
  'function.macro',
  'function.method',
  'interface',
  'keyword',
  'keyword.modifier',
  'keyword.operator',
  'label',
  'module',
  'namespace',
  'number',
  'operator',
  'property',
  'string',
  'string.doc',
  'string.regexp',
  'struct',
  'type',
  'type.class',
  'type.class.definition',
  'type.definition',
  'type.enum',
  'type.enum.definition',
  'type.enum.member',
  'type.event',
  'type.interface',
  'type.interface.definition',
  'type.parameter',
  'type.parameter.definition',
  'type.struct',
  'type.struct.definition',
  'variable',
  'variable.builtin',
  'variable.parameter',
  'variant',
] as const);

/**
 * Zed-specific fixture-to-role evidence matrix. Markers must exist in the shared
 * fixture source, targets identify the actual inspected span when a parity
 * marker is only a label, and captures identify the theme fallback used by the
 * Zed Tree-sitter query capture.
 */
export const syntaxConcepts: readonly SyntaxConcept[] = Object.freeze([
  // TypeScript
  { fixture: 'typescript.ts', marker: 'LINE_COMMENT', role: 'comment', capture: 'comment' },
  { fixture: 'typescript.ts', marker: 'BLOCK_COMMENT', role: 'comment', capture: 'comment' },
  { fixture: 'typescript.ts', marker: '"member"', role: 'string', capture: 'string' },
  { fixture: 'typescript.ts', marker: '42', role: 'number', capture: 'number' },
  {
    fixture: 'typescript.ts',
    marker: 'READONLY_CONSTANT',
    role: 'type',
    capture: 'constant',
  },
  { fixture: 'typescript.ts', marker: 'mutableVariable', role: 'variable', capture: 'variable' },
  {
    fixture: 'typescript.ts',
    marker: 'constructorParameter',
    role: 'variable',
    capture: 'variable.parameter',
  },
  { fixture: 'typescript.ts', marker: 'propertyName', role: 'property', capture: 'property' },
  { fixture: 'typescript.ts', marker: 'declaredFunction', role: 'function', capture: 'function' },
  { fixture: 'typescript.ts', marker: 'methodName', role: 'function', capture: 'function' },
  { fixture: 'typescript.ts', marker: 'UserService', role: 'type', capture: 'type' },
  { fixture: 'typescript.ts', marker: 'UserShape', role: 'type', capture: 'type' },
  { fixture: 'typescript.ts', marker: 'UserAlias', role: 'type', capture: 'type' },
  { fixture: 'typescript.ts', marker: 'TValue', role: 'type', capture: 'type' },
  { fixture: 'typescript.ts', marker: 'UserKind', role: 'type', capture: 'enum' },
  { fixture: 'typescript.ts', marker: 'Member', role: 'property', capture: 'property' },
  { fixture: 'typescript.ts', marker: 'Decorator', role: 'function', capture: 'function' },
  {
    fixture: 'typescript.ts',
    marker: 'import',
    role: 'keyword',
    capture: 'keyword',
    queryCapture: 'keyword.import',
  },
  { fixture: 'typescript.ts', marker: 'export', role: 'keyword', capture: 'keyword' },
  {
    fixture: 'typescript.ts',
    marker: 'OPERATOR_TOKEN',
    target: 'testVar > 0',
    role: 'foreground',
    capture: 'operator',
  },
  {
    fixture: 'typescript.ts',
    marker: 'INTERPOLATION_TOKEN',
    target: '${String(mutableVariable)}',
    role: 'keyword',
    capture: 'punctuation.special',
  },

  // TSX
  { fixture: 'component.tsx', marker: 'GreetingCard', role: 'function', capture: 'function' },
  { fixture: 'component.tsx', marker: 'GreetingProps', role: 'type', capture: 'type' },
  { fixture: 'component.tsx', marker: 'onActivate', role: 'property', capture: 'property' },
  { fixture: 'component.tsx', marker: 'data-testid', role: 'constant', capture: 'attribute' },
  { fixture: 'component.tsx', marker: 'jsxMessage', role: 'variable', capture: 'variable' },

  // JSON
  {
    fixture: 'settings.json',
    marker: 'editor.tabSize',
    role: 'property',
    capture: 'property.json_key',
  },
  { fixture: 'settings.json', marker: 'true', role: 'constant', capture: 'boolean' },

  // JSONC
  { fixture: 'settings.jsonc', marker: 'JSONC_COMMENT', role: 'comment', capture: 'comment' },

  // HTML
  { fixture: 'index.html', marker: 'main', role: 'variable', capture: 'tag' },
  { fixture: 'index.html', marker: 'aria-label', role: 'constant', capture: 'attribute' },
  { fixture: 'index.html', marker: '&amp;', role: 'constant', capture: 'string.special' },

  // CSS
  {
    fixture: 'styles.css',
    marker: '.card',
    role: 'constant',
    capture: 'selector',
    queryCapture: 'selector.class',
  },
  { fixture: 'styles.css', marker: '--accent', role: 'variable', capture: 'variable' },
  { fixture: 'styles.css', marker: 'position', role: 'property', capture: 'property' },
  { fixture: 'styles.css', marker: '@media', role: 'keyword', capture: 'keyword' },

  // Markdown
  {
    fixture: 'README.md',
    marker: 'Fixture Heading',
    role: 'variable',
    capture: 'title.markup',
  },
  {
    fixture: 'README.md',
    marker: 'Fixture Link',
    role: 'function',
    capture: 'link_text.markup',
  },
  {
    fixture: 'README.md',
    marker: 'inline code',
    role: 'string',
    capture: 'text.literal.markup',
  },
  {
    fixture: 'README.md',
    marker: 'MARKUP_PUNCTUATION',
    role: 'foreground',
    capture: 'text',
  },

  // JavaScript
  { fixture: 'javascript.js', marker: 'JAVASCRIPT_COMMENT', role: 'comment', capture: 'comment' },
  {
    fixture: 'javascript.js',
    marker: 'JAVASCRIPT_READ_FILE',
    role: 'type',
    capture: 'constant',
  },
  { fixture: 'javascript.js', marker: 'formatUser', role: 'function', capture: 'function' },
  { fixture: 'javascript.js', marker: 'userName', role: 'variable', capture: 'variable' },
  { fixture: 'javascript.js', marker: 'JAVASCRIPT_NUMBER', role: 'type', capture: 'constant' },

  // SCSS
  { fixture: 'styles.scss', marker: '.card', role: 'constant', capture: 'selector' },
  { fixture: 'styles.scss', marker: '$accent', role: 'variable', capture: 'variable' },
  { fixture: 'styles.scss', marker: '@media', role: 'keyword', capture: 'preproc' },

  // TOML
  { fixture: 'config.toml', marker: 'TOML_COMMENT', role: 'comment', capture: 'comment' },
  { fixture: 'config.toml', marker: 'title', role: 'property', capture: 'property' },
  { fixture: 'config.toml', marker: 'enabled', role: 'constant', capture: 'boolean' },

  // Vue
  { fixture: 'component.vue', marker: 'VUE_MESSAGE', role: 'variable', capture: 'variable' },
  { fixture: 'component.vue', marker: 'aria-label', role: 'constant', capture: 'attribute' },

  // XML
  { fixture: 'document.xml', marker: 'XML_COMMENT', role: 'comment', capture: 'comment' },
  { fixture: 'document.xml', marker: 'catalog', role: 'variable', capture: 'tag' },
  { fixture: 'document.xml', marker: 'aria-label', role: 'constant', capture: 'attribute' },

  // YAML
  { fixture: 'config.yaml', marker: 'YAML_COMMENT', role: 'comment', capture: 'comment' },
  { fixture: 'config.yaml', marker: 'name', role: 'property', capture: 'property' },
  { fixture: 'config.yaml', marker: 'enabled', role: 'constant', capture: 'boolean' },
]);
