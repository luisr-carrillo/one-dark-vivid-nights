import {
  collectLeaves,
  isHexColor,
  oneDarkVividNights as theme,
  palette,
  zincWorkbench,
} from '@one-dark-vivid-nights/core';
import { describe, expect, it } from 'vitest';
import { toZedColor, transparentZedColor } from '../src/serialize-color.ts';
import { zedStyleExceptions } from '../src/style-exceptions.ts';
import { zedStyleKeys } from '../src/style-registry.ts';
import { createThemeFamily } from '../src/theme-family.ts';

describe('Zed 1.30.2 style coverage', () => {
  const supported = new Set(zedStyleKeys);
  const style = createThemeFamily().themes[0]!.style;

  it('records the complete pinned inventory without duplicates', () => {
    expect(zedStyleKeys).toHaveLength(193);
    expect(supported.size).toBe(zedStyleKeys.length);
  });

  it('classifies every supported key and emits no unknown keys', () => {
    for (const key of Object.keys(style)) {
      expect(supported.has(key), `unsupported style key: ${key}`).toBe(true);
      expect(Object.hasOwn(zedStyleExceptions, key), `emitted exception: ${key}`).toBe(false);
    }
    for (const [key, reason] of Object.entries(zedStyleExceptions)) {
      expect(supported.has(key), `unknown exception: ${key}`).toBe(true);
      expect(reason.trim(), `missing exception reason: ${key}`).not.toBe('');
    }
    expect(
      zedStyleKeys.filter(
        (key) => !Object.hasOwn(style, key) && !Object.hasOwn(zedStyleExceptions, key),
      ),
    ).toEqual([]);
  });

  it('serializes all emitted colors from the shared core', () => {
    const coreColors = new Set(
      [...collectLeaves(theme), ...collectLeaves(palette), ...collectLeaves(zincWorkbench)]
        .map((leaf) => leaf.value)
        .filter(isHexColor)
        .map(toZedColor),
    );
    coreColors.add(transparentZedColor);

    for (const [key, value] of Object.entries(style)) {
      if (key === 'background.appearance') {
        expect(value).toBe('opaque');
        continue;
      }
      const colors =
        key === 'syntax'
          ? Object.values(style.syntax ?? {}).map((entry) => entry.color)
          : key === 'players'
            ? (style.players ?? []).flatMap((player) => Object.values(player))
            : Array.isArray(value)
              ? value
              : [value];
      for (const color of colors) {
        expect(color, key).toMatch(/^#[\da-f]{8}$/);
        expect(coreColors.has(color), `color outside shared core: ${key}`).toBe(true);
      }
    }
  });

  it('uses the shared interaction and diagnostic roles for newly covered controls', () => {
    const zinc = zincWorkbench;
    expect(style['element.selection_background']).toBe(theme.interaction.selection);
    expect(style['drop_target.border']).toBe(toZedColor(theme.interaction.accent));
    expect(style['panel.focused_border']).toBe(toZedColor(zinc.boundaries.focus));
    expect(style['pane.focused_border']).toBe(toZedColor(zinc.boundaries.focus));
    expect(style['panel.overlay_background']).toBe(toZedColor(zinc.surfaces.workbench));
    expect(style['panel.overlay_hover']).toBe(toZedColor(zinc.surfaces.hover));
    expect(style['scrollbar.thumb.active_background']).toBe(theme.interaction.scrollbarActive);
    expect(style['minimap.thumb.background']).toBe(theme.interaction.scrollbar);
    expect(style['minimap.thumb.hover_background']).toBe(theme.interaction.scrollbarHover);
    expect(style['minimap.thumb.active_background']).toBe(theme.interaction.scrollbarActive);
    expect(style['minimap.thumb.border']).toBe(transparentZedColor);
    expect(style['editor.code_lens.foreground']).toBe(toZedColor(zinc.content.foregroundMuted));
    expect(style['debugger.accent']).toBe(toZedColor(theme.syntax.variable));
    expect(style['editor.debugger_active_line.background']).toBe(theme.interaction.findMatch);
  });

  it('keeps Git states distinct and diff layers translucent', () => {
    expect(style['version_control.renamed']).toBe(toZedColor(theme.versionControl.renamed));
    expect(style['version_control.conflict']).toBe(toZedColor(theme.diagnostics.warning));
    expect(style['version_control.ignored']).toBe(toZedColor(theme.versionControl.ignored));
    expect(style['version_control.word_added']).toBe(palette.addedTextOverlay);
    expect(style['version_control.word_deleted']).toBe(palette.deletedTextOverlay);
    expect(style['version_control.conflict_marker.ours']).toBe(theme.versionControl.addedOverlay);
    expect(style['version_control.conflict_marker.theirs']).toBe(palette.infoOverlay);

    for (const key of [
      'editor.diff_hunk.added.background',
      'editor.diff_hunk.added.hollow_background',
      'editor.diff_hunk.added.hollow_border',
      'editor.diff_hunk.deleted.background',
      'editor.diff_hunk.deleted.hollow_background',
      'editor.diff_hunk.deleted.hollow_border',
    ] as const) {
      expect(style[key], key).toMatch(/^#[\da-f]{6}(?!ff)[\da-f]{2}$/);
    }
    expect(style['editor.diff_hunk.added.background']).toBe(theme.versionControl.addedOverlay);
    expect(style['editor.diff_hunk.deleted.background']).toBe(theme.versionControl.deletedOverlay);
  });
});
