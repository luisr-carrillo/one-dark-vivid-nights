import { readFileSync } from 'node:fs';
import { oneDarkVividNights as theme, zincWorkbench } from '@one-dark-vivid-nights/core';
import { describe, expect, it } from 'vitest';
import { themeFilePath } from '../src/theme-file.ts';
import { renderThemeDocument } from '../src/render.ts';
import { createThemeDocument } from '../src/theme-document.ts';

describe('theme document shape', () => {
  const document = JSON.parse(renderThemeDocument(createThemeDocument())) as Record<
    string,
    unknown
  >;

  it('has the expected top-level structure', () => {
    expect(Object.keys(document)).toEqual([
      'name',
      'type',
      'semanticHighlighting',
      'colors',
      'tokenColors',
      'semanticTokenColors',
    ]);
    expect(document.name).toBe('One Dark Vivid Nights');
    expect(document.type).toBe('dark');
    expect(typeof document.semanticHighlighting).toBe('boolean');
    expect(Array.isArray(document.tokenColors)).toBe(true);
    expect(typeof document.colors).toBe('object');
    expect(typeof document.semanticTokenColors).toBe('object');
  });

  it('emits a non-empty workbench color map of valid colors', () => {
    const colors = document.colors as Record<string, string>;
    expect(Object.keys(colors).length).toBeGreaterThan(0);
    for (const [id, value] of Object.entries(colors)) {
      expect(value, `${id} must be a string color`).toEqual(expect.any(String));
    }
  });

  it('uses the active surface with a bottom active-tab indicator', () => {
    const colors = document.colors as Record<string, string>;
    expect(colors['tab.activeBackground']).toBe(zincWorkbench.surfaces.active);
    expect(colors['tab.activeBorder']).toBe(zincWorkbench.boundaries.activeIndicator);
    expect(colors['tab.activeBorderTop']).toBe(colors['tab.activeBackground']);
    expect(colors['tab.unfocusedActiveBackground']).toBe(zincWorkbench.surfaces.active);
    expect(colors['tab.unfocusedActiveBorder']).toBe(zincWorkbench.boundaries.inactiveIndicator);
    expect(colors['tab.unfocusedActiveBorderTop']).toBe(colors['tab.unfocusedActiveBackground']);
    expect(colors['tab.activeBackground']).not.toBe(colors['tab.inactiveBackground']);
  });

  it('uses a shared active indicator across editor, Explorer, and Panel', () => {
    const colors = document.colors as Record<string, string>;
    const indicators = ['activityBar.activeBorder', 'tab.activeBorder', 'panelTitle.activeBorder'];

    for (const id of indicators) {
      expect(colors[id], `${id} must use the active indicator`).toBe(
        zincWorkbench.boundaries.activeIndicator,
      );
    }
  });

  it('emits the approved five-level bracket colorization cycle', () => {
    const colors = document.colors as Record<string, string>;

    expect(colors['editorBracketHighlight.foreground1']).toBe(theme.syntax.keyword);
    expect(colors['editorBracketHighlight.foreground2']).toBe(theme.syntax.string);
    expect(colors['editorBracketHighlight.foreground3']).toBe(theme.syntax.constant);
    expect(colors['editorBracketHighlight.foreground4']).toBe(theme.syntax.operator);
    expect(colors['editorBracketHighlight.foreground5']).toBe(theme.syntax.type);
    expect(colors['editorBracketHighlight.foreground6']).toBe(theme.syntax.keyword);
  });

  it('uses diagnostic foregrounds without secondary diagnostic borders', () => {
    const colors = document.colors as Record<string, string>;
    expect(colors['editorError.foreground']).toBe(theme.diagnostics.errorStrong);
    expect(colors['editorWarning.foreground']).toBe(theme.diagnostics.warning);
    expect(colors['editorInfo.foreground']).toBe(theme.diagnostics.info);
    expect(colors['editorHint.foreground']).toBe(theme.diagnostics.hint);
    expect(colors['editorError.border']).toBeUndefined();
    expect(colors['editorWarning.border']).toBeUndefined();
    expect(colors['editorInfo.border']).toBeUndefined();
    expect(colors['editorHint.border']).toBeUndefined();
  });

  it('uses the active surface for TypeScript inlay hints', () => {
    const colors = document.colors as Record<string, string>;
    for (const [background, foreground] of [
      ['editorInlayHint.background', 'editorInlayHint.foreground'],
      ['editorInlayHint.parameterBackground', 'editorInlayHint.parameterForeground'],
      ['editorInlayHint.typeBackground', 'editorInlayHint.typeForeground'],
    ] as const) {
      expect(colors[background]).toBe(zincWorkbench.surfaces.active);
      expect(colors[foreground]).toBe(zincWorkbench.content.foreground);
    }
  });

  it('separates persistent workbench chrome from the editor canvas', () => {
    const colors = document.colors as Record<string, string>;
    const canvas = colors['editor.background'];
    const persistentSurfaces = [
      'activityBar.background',
      'sideBar.background',
      'sideBarSectionHeader.background',
      'titleBar.activeBackground',
      'titleBar.inactiveBackground',
      'statusBar.background',
    ];

    for (const id of persistentSurfaces) {
      expect(colors[id], `${id} must use the workbench surface`).toBe(
        zincWorkbench.surfaces.workbench,
      );
      expect(colors[id], `${id} must be distinct from the editor canvas`).not.toBe(canvas);
    }
    for (const id of [
      'editorGroupHeader.tabsBackground',
      'tab.inactiveBackground',
      'tab.unfocusedInactiveBackground',
      'panel.background',
      'panelSectionHeader.background',
      'breadcrumb.background',
      'terminal.background',
    ]) {
      expect(colors[id], `${id} must use the editor canvas`).toBe(canvas);
    }
  });

  it('uses subtle dividers between persistent regions', () => {
    const colors = document.colors as Record<string, string>;
    const dividers = [
      'activityBar.border',
      'sideBar.border',
      'sideBarSectionHeader.border',
      'titleBar.border',
      'statusBar.border',
      'editorGroup.border',
      'panel.border',
      'panelSection.border',
    ];

    for (const id of dividers) {
      expect(colors[id], `${id} must use the subtle boundary`).toBe(
        zincWorkbench.boundaries.subtle,
      );
    }
  });

  it('uses a filled menu-bar hover state without an outline', () => {
    const colors = document.colors as Record<string, string>;
    expect(colors['menubar.selectionBackground']).toBe(zincWorkbench.surfaces.elevated);
    expect(colors['menubar.selectionBorder']).toBeUndefined();
  });

  it('uses distinct semantic colors for each Git decoration state', () => {
    const colors = document.colors as Record<string, string>;
    const gitDecorations = Object.fromEntries(
      Object.entries(colors).filter(([id]) => id.startsWith('gitDecoration.')),
    );

    expect(gitDecorations).toEqual({
      'gitDecoration.addedResourceForeground': theme.syntax.string,
      'gitDecoration.conflictingResourceForeground': theme.diagnostics.error,
      'gitDecoration.deletedResourceForeground': theme.syntax.variable,
      'gitDecoration.ignoredResourceForeground': theme.versionControl.ignored,
      'gitDecoration.modifiedResourceForeground': theme.syntax.type,
      'gitDecoration.renamedResourceForeground': theme.interaction.link,
      'gitDecoration.stageDeletedResourceForeground': theme.syntax.variable,
      'gitDecoration.stageModifiedResourceForeground': theme.syntax.type,
      'gitDecoration.submoduleResourceForeground': theme.syntax.operator,
      'gitDecoration.untrackedResourceForeground': theme.syntax.string,
    });
  });

  it('uses the approved surfaces and readable labels for badges and primary buttons', () => {
    const colors = document.colors as Record<string, string>;
    expect(colors['activityBarBadge.background']).toBe(theme.interaction.indicator);
    expect(colors['activityBarBadge.foreground']).toBe(zincWorkbench.content.foregroundOnAccent);
    expect(colors['badge.background']).toBe(zincWorkbench.surfaces.selected);
    expect(colors['badge.foreground']).toBe('#ffffff');
    expect(colors['button.background']).toBe(zincWorkbench.interaction.primaryAction);
    expect(colors['button.foreground']).toBe('#ffffff');
    expect(colors['button.hoverBackground']).toBe(zincWorkbench.interaction.primaryActionHover);
    expect(colors['statusBarItem.remoteBackground']).toBe(theme.interaction.indicator);
    expect(colors['statusBarItem.remoteForeground']).toBe(zincWorkbench.content.foregroundOnAccent);
  });

  it('uses the elevated surface for ancillary overlays', () => {
    const colors = document.colors as Record<string, string>;
    const elevatedSurfaces = [
      'editorHoverWidget.statusBarBackground',
      'notificationCenterHeader.background',
      'chat.requestBackground',
      'chat.slashCommandBackground',
      'debugExceptionWidget.background',
      'keybindingLabel.background',
    ];

    for (const id of elevatedSurfaces) {
      expect(colors[id], `${id} must use the shared elevated surface`).toBe(
        zincWorkbench.surfaces.elevated,
      );
    }

    for (const id of ['chat.requestBubbleBackground', 'chat.requestBubbleHoverBackground']) {
      expect(colors[id]?.slice(0, 7), `${id} must tint with the elevated surface`).toBe(
        zincWorkbench.surfaces.elevated,
      );
    }
  });
});

describe('deterministic rendering', () => {
  it('renders byte-identical output across runs', () => {
    const first = renderThemeDocument(createThemeDocument());
    const second = renderThemeDocument(createThemeDocument());
    expect(first).toBe(second);
  });

  it('keeps the tracked theme artifact in sync with generation', () => {
    const tracked = readFileSync(themeFilePath(), 'utf8');
    const fresh = renderThemeDocument(createThemeDocument());
    expect(tracked, 'tracked theme is stale; run `pnpm generate` and commit the result').toBe(
      fresh,
    );
  });
});
