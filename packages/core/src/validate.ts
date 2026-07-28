import { isHexColor } from './color.js';
import { collectLeaves } from './walk.js';

export interface ValidationIssue {
  path: string;
  message: string;
}

const THEME_NAME = 'One Dark Vivid Nights';
const COMMENT_COLOR = '#7f848e';
const METADATA_KEYS = new Set(['name', 'appearance']);
const STYLE_DIRECTIVE_PATTERN = /bold|italic/i;

function isCommentPath(path: string): boolean {
  const key = path.split('.').at(-1) ?? path;
  return key.toLowerCase().includes('comment');
}

/**
 * Checks the structural invariants of a theme object: every color leaf uses
 * normalized hexadecimal RGB or RGBA notation, all comment roles resolve to
 * the single comment color, no style directives exist, and the theme is the
 * single dark One Dark Vivid Nights definition.
 */
export function validateTheme(theme: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  for (const leaf of collectLeaves(theme)) {
    const key = leaf.path.split('.').at(-1) ?? leaf.path;

    if (leaf.path === 'name' && leaf.value !== THEME_NAME) {
      issues.push({ path: leaf.path, message: `theme name must be '${THEME_NAME}'` });
    }
    if (leaf.path === 'appearance' && leaf.value !== 'dark') {
      issues.push({ path: leaf.path, message: "theme appearance must be 'dark'" });
    }
    if (METADATA_KEYS.has(leaf.path)) {
      continue;
    }
    if (STYLE_DIRECTIVE_PATTERN.test(key)) {
      issues.push({ path: leaf.path, message: 'style directives are not allowed' });
      continue;
    }
    if (!isHexColor(leaf.value)) {
      issues.push({ path: leaf.path, message: 'expected a normalized #RRGGBB or #RRGGBBAA color' });
      continue;
    }
    if (isCommentPath(leaf.path) && leaf.value !== COMMENT_COLOR) {
      issues.push({ path: leaf.path, message: `comment roles must use ${COMMENT_COLOR}` });
    }
  }

  return issues;
}

/** Throws an error listing every issue when the theme violates an invariant. */
export function assertValidTheme(theme: unknown): void {
  const issues = validateTheme(theme);
  if (issues.length > 0) {
    const detail = issues.map((issue) => `${issue.path}: ${issue.message}`).join('\n');
    throw new Error(`Invalid One Dark Vivid Nights theme:\n${detail}`);
  }
}
