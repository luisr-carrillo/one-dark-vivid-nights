import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isHexColor, oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';
import { assertGeneratedThemesCurrent } from './check-generated.ts';
import { pluginDirectory } from './files.ts';
import { renderAppTheme, renderTerminalTheme } from './generated.ts';
import { orcaTokenInventory } from './token-inventory.ts';
import { appTokens } from './tokens.ts';
import { terminalTheme } from './terminal.ts';
import { createSyntaxRules } from './syntax.ts';

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function channels(color: string): number[] {
  return [1, 3, 5].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16));
}

function composite(color: string, background: number[]): number[] {
  const alpha = color.length === 9 ? Number.parseInt(color.slice(7), 16) / 255 : 1;
  return channels(color).map(
    (channel, index) => channel * alpha + background[index]! * (1 - alpha),
  );
}

function luminance(color: number[]): number {
  const linear = color.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return linear[0]! * 0.2126 + linear[1]! * 0.7152 + linear[2]! * 0.0722;
}

function contrast(foreground: string, background: string, under: string): number {
  const paintedBackground = composite(background, channels(under));
  const foregroundLuminance = luminance(composite(foreground, paintedBackground));
  const backgroundLuminance = luminance(paintedBackground);
  return (
    (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) /
    (Math.min(foregroundLuminance, backgroundLuminance) + 0.05)
  );
}

function verifyContrast(): void {
  const tokens: Readonly<Record<string, string>> = appTokens;
  const pairs: readonly [string, string, number, string?][] = [
    ['--foreground', '--background', 4.5],
    ['--muted-foreground', '--background', 4.5],
    ['--foreground', '--editor-surface', 4.5],
    ['--muted-foreground', '--editor-surface', 4.5],
    ['--card-foreground', '--card', 4.5],
    ['--popover-foreground', '--popover', 4.5],
    ['--primary-foreground', '--primary', 4.5],
    ['--secondary-foreground', '--secondary', 4.5],
    ['--muted-foreground', '--muted', 4.5],
    ['--accent-foreground', '--accent', 4.5],
    ['--sidebar-foreground', '--sidebar', 4.5],
    ['--sidebar-primary-foreground', '--sidebar-primary', 4.5],
    ['--sidebar-accent-foreground', '--sidebar-accent', 4.5],
    ['--worktree-sidebar-foreground', '--worktree-sidebar', 4.5],
    ['--worktree-sidebar-accent-foreground', '--worktree-sidebar-accent', 4.5],
    ['--worktree-sidebar-foreground', '--worktree-sidebar-active', 4.5, '--worktree-sidebar'],
    ['--host-badge-foreground', '--host-badge', 4.5, '--worktree-sidebar'],
    ['--tab-active-foreground', '--tab-active', 4.5],
    ['--tab-active-foreground', '--tab-inactive', 4.5],
    ['--tab-inactive-foreground', '--tab-inactive', 4.5],
    ['--chat-bold-foreground', '--chat-user-message', 4.5],
    ['--chat-muted-foreground', '--chat-code-block', 4.5],
    ['--chat-inline-code-foreground', '--chat-inline-code', 4.5],
    ['--text-link', '--chat-inline-code', 4.5],
    ['--text-link', '--editor-surface', 4.5],
    ['--theme-accent-foreground', '--text-link', 4.5],
    ['--foreground', '--editor-selection', 4.5, '--editor-surface'],
    ['--chat-selection-foreground', '--chat-selection', 4.5, '--chat-code-block'],
    ['--foreground', '--diff-added-background', 4.5, '--editor-surface'],
    ['--foreground', '--diff-added-emphasis', 4.5, '--editor-surface'],
    ['--foreground', '--diff-removed-background', 4.5, '--editor-surface'],
    ['--foreground', '--diff-removed-emphasis', 4.5, '--editor-surface'],
    ['--ring', '--background', 2],
    ['--sidebar-ring', '--sidebar', 2],
    ['--worktree-sidebar-ring', '--worktree-sidebar', 2],
    ['--tab-active-indicator', '--tab-active', 2],
    ['--tab-active-indicator', '--sidebar', 2],
    ...Object.keys(tokens)
      .filter((key) => key.startsWith('--git-decoration-'))
      .map((key): [string, string, number] => [key, '--sidebar', 3]),
  ];

  for (const [foreground, background, minimum, under = '--background'] of pairs) {
    assert(
      contrast(tokens[foreground]!, tokens[background]!, tokens[under]!) >= minimum,
      'Orca contrast too low for ' + foreground + ' on ' + background,
    );
  }
  for (const rule of createSyntaxRules()) {
    if (rule.settings.foreground !== undefined) {
      assert(
        contrast(rule.settings.foreground, tokens['--editor-surface']!, tokens['--background']!) >=
          3,
        'Orca would drop the syntax color for ' + rule.scope,
      );
    }
  }
}

export function verifyOrca(): void {
  const manifest = JSON.parse(readFileSync(join(pluginDirectory, 'orca-plugin.json'), 'utf8'));
  assert(manifest.manifestVersion === 2, 'Orca manifest must use version 2');
  assert(manifest.id === 'one-dark-vivid-nights', 'Unexpected Orca plugin ID');
  assert(manifest.execution === 'data', 'Orca plugin must contain only data');
  assert(manifest.engines?.orca === '>=1.4.281', 'Unexpected Orca compatibility requirement');
  for (const [kind, path] of [
    ['themes', 'themes/one-dark-vivid-nights.json'],
    ['terminalThemes', 'terminal/one-dark-vivid-nights.json'],
  ]) {
    const contributions = manifest.contributes?.[kind!];
    assert(
      Array.isArray(contributions) &&
        contributions.length === 1 &&
        contributions[0].id === 'one-dark-vivid-nights' &&
        contributions[0].title === theme.name &&
        contributions[0].path === path,
      'Invalid Orca ' + kind + ' contribution',
    );
  }
  const syntaxes = manifest.contributes.syntaxes;
  const [toml] = syntaxes ?? [];
  assert(
    Object.keys(manifest.contributes).length === 3 &&
      syntaxes?.length === 1 &&
      toml.id === 'toml' &&
      toml.scopeName === 'source.toml' &&
      JSON.stringify(toml.extensions) === '[".toml"]' &&
      toml.filenames.length === 0,
    'Orca plugin must contribute the app and terminal themes and TOML syntax',
  );
  const grammar = JSON.parse(readFileSync(join(pluginDirectory, toml.path), 'utf8'));
  assert(
    grammar.scopeName === toml.scopeName,
    'Orca TOML grammar scope does not match the manifest',
  );
  assert(
    JSON.stringify(Object.keys(appTokens).toSorted()) ===
      JSON.stringify([...orcaTokenInventory].toSorted()),
    'Orca app token inventory does not match version 1.4.281',
  );
  assert(Object.values(appTokens).every(isHexColor), 'Invalid Orca app color');
  const terminal = terminalTheme.terminal;
  for (const [name, color] of Object.entries(theme.terminal.ansi)) {
    assert(
      terminal[name as keyof typeof terminal] === color,
      'Incorrect Orca terminal ANSI color: ' + name,
    );
  }
  assert(
    Object.values(terminal).every((color) => /^#[0-9a-f]{6}$/.test(color)),
    'Orca terminal colors must be opaque hex',
  );
  for (const rule of createSyntaxRules()) {
    const scopes = typeof rule.scope === 'string' ? [rule.scope] : rule.scope;
    assert(scopes.length <= 64, 'Orca syntax rule has more than 64 scope entries');
    assert(
      scopes.every((scope) => scope.length > 0 && scope.length <= 512),
      'Orca syntax scope must be 1 to 512 characters',
    );
    assert(
      rule.settings.foreground === undefined || isHexColor(rule.settings.foreground),
      'Invalid Orca syntax color: ' + rule.scope,
    );
  }
  assert(renderAppTheme() === renderAppTheme(), 'Orca app generation is not deterministic');
  assert(
    renderTerminalTheme() === renderTerminalTheme(),
    'Orca terminal generation is not deterministic',
  );
  assertGeneratedThemesCurrent();
  verifyContrast();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  verifyOrca();
  console.log('Verified Orca plugin, colors, contrast, and generated themes');
}
