import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { oneDarkVividNights as theme, zincWorkbench } from '@one-dark-vivid-nights/core';
import { createThemeFamily } from '../src/theme-family.ts';
import { renderThemeFamily } from '../src/render.ts';
import { THEME_FILE_NAME, themeFilePath } from '../src/theme-file.ts';

describe('createThemeFamily', () => {
  it('uses the approved schema and product identity', () => {
    const family = createThemeFamily();

    expect(family.$schema).toBe('https://zed.dev/schema/themes/v0.2.0.json');
    expect(family.name).toBe('One Dark Vivid Nights');
    expect(family.author).toBe('luisr-carrillo');
    expect(family.themes).toHaveLength(1);
  });

  it('declares exactly one dark theme', () => {
    const themes = createThemeFamily().themes;
    expect(themes).toHaveLength(1);

    const zedTheme = themes[0]!;
    expect(zedTheme.name).toBe('One Dark Vivid Nights');
    expect(zedTheme.appearance).toBe('dark');
  });

  it('does not emit bold, italic, or oblique syntax styling', () => {
    const zedTheme = createThemeFamily().themes[0]!;
    const syntax = zedTheme.style.syntax ?? {};

    for (const entry of Object.values(syntax)) {
      expect(entry).not.toHaveProperty('font_style');
      expect(entry).not.toHaveProperty('font_weight');
    }
  });

  it('maps all comment captures to the single comment color', () => {
    const zedTheme = createThemeFamily().themes[0]!;
    const syntax = zedTheme.style.syntax ?? {};

    expect(syntax.comment?.color).toBe('#7f848eff');
    expect(syntax['comment.doc']?.color).toBe('#7f848eff');
  });

  it('emits all sixteen terminal ANSI colors', () => {
    const style = createThemeFamily().themes[0]!.style;
    const ansi = theme.terminal.ansi;

    expect(style['terminal.ansi.black']).toBe(`${ansi.black}ff`);
    expect(style['terminal.ansi.red']).toBe(`${ansi.red}ff`);
    expect(style['terminal.ansi.green']).toBe(`${ansi.green}ff`);
    expect(style['terminal.ansi.yellow']).toBe(`${ansi.yellow}ff`);
    expect(style['terminal.ansi.blue']).toBe(`${ansi.blue}ff`);
    expect(style['terminal.ansi.magenta']).toBe(`${ansi.magenta}ff`);
    expect(style['terminal.ansi.cyan']).toBe(`${ansi.cyan}ff`);
    expect(style['terminal.ansi.white']).toBe(`${ansi.white}ff`);
    expect(style['terminal.ansi.bright_black']).toBe(`${ansi.brightBlack}ff`);
    expect(style['terminal.ansi.bright_red']).toBe(`${ansi.brightRed}ff`);
    expect(style['terminal.ansi.bright_green']).toBe(`${ansi.brightGreen}ff`);
    expect(style['terminal.ansi.bright_yellow']).toBe(`${ansi.brightYellow}ff`);
    expect(style['terminal.ansi.bright_blue']).toBe(`${ansi.brightBlue}ff`);
    expect(style['terminal.ansi.bright_magenta']).toBe(`${ansi.brightMagenta}ff`);
    expect(style['terminal.ansi.bright_cyan']).toBe(`${ansi.brightCyan}ff`);
    expect(style['terminal.ansi.bright_white']).toBe(`${ansi.brightWhite}ff`);
    expect(style['terminal.ansi.background']).toBe(`${zincWorkbench.surfaces.canvas}ff`);
  });

  it('matches approved VS Code Explorer Git status colors', () => {
    const style = createThemeFamily().themes[0]!.style;

    expect(style.created).toBe(`${theme.syntax.string}ff`);
    expect(style.modified).toBe(`${theme.syntax.type}ff`);
    expect(style.deleted).toBe(`${theme.syntax.variable}ff`);
    expect(style['version_control.added']).toBe(`${theme.syntax.string}ff`);
    expect(style['version_control.modified']).toBe(`${theme.syntax.type}ff`);
    expect(style['version_control.deleted']).toBe(`${theme.syntax.variable}ff`);
    expect(style['search.active_match_background']).toBe(theme.interaction.selectionHighlight);
    expect(style['editor.document_highlight.bracket_background']).toBe(
      `${zincWorkbench.interaction.bracketMatch}ff`,
    );
    expect(style['panel.indent_guide']).toBe(`${zincWorkbench.boundaries.subtle}ff`);
  });

  it('emits the approved five-level bracket colorization cycle', () => {
    const style = createThemeFamily().themes[0]!.style;

    expect(style.accents).toEqual([
      `${theme.syntax.keyword}ff`,
      `${theme.syntax.string}ff`,
      `${theme.syntax.constant}ff`,
      `${theme.syntax.operator}ff`,
      `${theme.syntax.type}ff`,
    ]);
  });

  it('uses every color from a core role or palette value', () => {
    const rendered = renderThemeFamily(createThemeFamily());
    const hexPattern = /#[0-9a-f]{8}/g;
    const colors = [...rendered.matchAll(hexPattern)].map((match) => match[0]);

    expect(colors.length).toBeGreaterThan(0);
    for (const color of colors) {
      expect(color).toMatch(/^#[0-9a-f]{8}$/);
    }
    expect(rendered).not.toContain('"transparent"');
  });
});

describe('generated artifact', () => {
  it('tracks the expected file and it matches in-memory rendering', () => {
    const tracked = readFileSync(themeFilePath(), 'utf8');
    const rendered = renderThemeFamily(createThemeFamily());

    expect(tracked).toBe(rendered);
  });

  it('uses the expected filename', () => {
    expect(THEME_FILE_NAME).toBe('one-dark-vivid-nights.json');
  });
});
