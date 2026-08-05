import { readdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { collectLeaves, oneDarkVividNights as coreTheme } from '@one-dark-vivid-nights/core';
import { describe, expect, it } from 'vitest';
import { definitions } from '../src/definitions.ts';
import { createThemeDocument } from '../src/theme-document.ts';
import { renderThemeDocument } from '../src/render.ts';
import { stableThemeKeys } from '../src/theme-contract.ts';
import { THEME_FILE_NAME, themeFilePath } from '../src/theme-file.ts';

describe('OpenCode TUI document', () => {
  it('maps every stable key to the approved core relationship', () => {
    const document = createThemeDocument();

    expect(document.theme).toEqual({
      primary: 'primary',
      secondary: 'secondary',
      accent: 'accent',
      error: 'error',
      warning: 'warning',
      success: 'success',
      info: 'info',
      text: 'text',
      textMuted: 'textMuted',
      background: 'background',
      backgroundPanel: 'backgroundPanel',
      backgroundElement: 'backgroundElement',
      border: 'border',
      borderActive: 'borderActive',
      borderSubtle: 'borderSubtle',
      diffAdded: 'added',
      diffRemoved: 'deleted',
      diffContext: 'textMuted',
      diffHunkHeader: 'accent',
      diffHighlightAdded: 'success',
      diffHighlightRemoved: 'variable',
      diffAddedBg: 'backgroundElement',
      diffRemovedBg: 'backgroundPanel',
      diffContextBg: 'background',
      diffLineNumber: 'textMuted',
      diffAddedLineNumberBg: 'borderSubtle',
      diffRemovedLineNumberBg: 'border',
      markdownText: 'text',
      markdownHeading: 'variable',
      markdownLink: 'secondary',
      markdownLinkText: 'primary',
      markdownCode: 'success',
      markdownBlockQuote: 'comment',
      markdownEmph: 'type',
      markdownStrong: 'constant',
      markdownHorizontalRule: 'borderSubtle',
      markdownListItem: 'type',
      markdownListEnumeration: 'accent',
      markdownImage: 'secondary',
      markdownImageText: 'primary',
      markdownCodeBlock: 'text',
      syntaxComment: 'comment',
      syntaxKeyword: 'secondary',
      syntaxFunction: 'primary',
      syntaxVariable: 'variable',
      syntaxString: 'success',
      syntaxNumber: 'warning',
      syntaxType: 'type',
      syntaxOperator: 'accent',
      syntaxPunctuation: 'text',
    });
    expect(Object.keys(document.theme)).toEqual(stableThemeKeys);
    expect(definitions).toEqual({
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
  });

  it('uses only colors resolved from the shared core', () => {
    const coreColors = new Set(
      collectLeaves(coreTheme)
        .map((leaf) => leaf.value)
        .filter(
          (value): value is string => typeof value === 'string' && /^#[0-9A-Fa-f]{6}$/.test(value),
        ),
    );

    for (const color of Object.values(definitions)) {
      expect(coreColors).toContain(color);
    }
  });

  it('uses every definition and preserves Markdown, syntax, and diff relationships', () => {
    const document = createThemeDocument();
    const usedDefinitions = new Set(Object.values(document.theme));

    expect(usedDefinitions).toEqual(new Set(Object.keys(definitions)));
    expect(document.theme.markdownHeading).toBe('variable');
    expect(document.theme.markdownLinkText).toBe('primary');
    expect(document.theme.markdownLink).toBe('secondary');
    expect(document.theme.markdownCode).toBe('success');
    expect(document.theme.markdownBlockQuote).toBe('comment');
    expect(document.theme.markdownEmph).toBe('type');
    expect(document.theme.markdownStrong).toBe('constant');
    expect(document.theme.markdownListItem).toBe('type');
    expect(document.theme.markdownListEnumeration).toBe('accent');
    expect(document.theme.markdownLinkText).not.toBe(document.theme.markdownLink);
    expect(definitions.comment).toBe(coreTheme.syntax.comment);
    expect(definitions.comment).toBe(coreTheme.content.foregroundMuted);
    expect(document.theme.syntaxComment).toBe('comment');
    expect(document.theme.syntaxKeyword).toBe('secondary');
    expect(document.theme.syntaxFunction).toBe('primary');
    expect(document.theme.syntaxVariable).toBe('variable');
    expect(document.theme.syntaxString).toBe('success');
    expect(document.theme.syntaxNumber).toBe('warning');
    expect(document.theme.syntaxType).toBe('type');
    expect(document.theme.syntaxOperator).toBe('accent');
    expect(document.theme.syntaxPunctuation).toBe('text');
    expect(document.theme.diffAdded).toBe('added');
    expect(document.theme.diffRemoved).toBe('deleted');
    expect(document.theme.diffHighlightAdded).toBe('success');
    expect(document.theme.diffHighlightRemoved).toBe('variable');
    expect(document.theme.diffContext).toBe('textMuted');
    expect(document.theme.diffLineNumber).toBe('textMuted');
    expect(document.theme.diffHunkHeader).toBe('accent');
    expect(document.theme.diffAddedBg).not.toBe(document.theme.diffRemovedBg);
    expect(document.theme.diffAddedBg).not.toBe(document.theme.diffContextBg);
    expect(document.theme.diffRemovedBg).not.toBe(document.theme.diffContextBg);
  });

  it('renders all 50 keys deterministically with definition references and no variants', () => {
    const first = renderThemeDocument(createThemeDocument());
    const second = renderThemeDocument(createThemeDocument());
    const parsed = JSON.parse(first) as {
      defs: Record<string, string>;
      theme: Record<string, string>;
    };

    expect(first).toBe(second);
    expect(first.endsWith('\n')).toBe(true);
    expect(Object.keys(parsed.theme)).toEqual(stableThemeKeys);
    for (const reference of Object.values(parsed.theme)) {
      expect(parsed.defs).toHaveProperty(reference);
    }
  });
});

describe('generated artifact', () => {
  it('tracks exactly one current generated file', () => {
    const artifactPath = themeFilePath();
    expect(readdirSync(dirname(artifactPath))).toEqual([THEME_FILE_NAME]);
    expect(readFileSync(artifactPath, 'utf8')).toBe(renderThemeDocument(createThemeDocument()));
  });
});
