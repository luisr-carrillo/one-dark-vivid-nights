/** Valid Zed schema version for this adapter. */
export type SchemaVersion = 'https://zed.dev/schema/themes/v0.2.0.json';

/** Theme family metadata in Zed's native format. */
export interface ThemeFamily {
  readonly $schema: SchemaVersion;
  readonly name: string;
  readonly author: string;
  readonly themes: readonly Theme[];
}

/** One theme inside a family. */
export interface Theme {
  readonly name: string;
  readonly appearance: 'dark' | 'light';
  readonly style: Style;
}

/** A single syntax highlight entry. Only color is emitted; all other fields are omitted. */
export interface SyntaxEntry {
  readonly color: ZedColor;
}

/** Zed requires every color as explicit RGBA. */
export type ZedColor = string;

/** Optional overrides for one of Zed's player colors. */
export interface PlayerStyle {
  readonly cursor?: ZedColor;
  readonly background?: ZedColor;
  readonly selection?: ZedColor;
}

/** The mutable shape of the style object before freezing. */
export interface Style {
  accents?: readonly ZedColor[];
  players?: readonly PlayerStyle[];
  background?: ZedColor;
  'background.appearance'?: 'opaque' | 'transparent' | 'blurred';
  border?: ZedColor;
  'border.variant'?: ZedColor;
  'border.focused'?: ZedColor;
  'border.selected'?: ZedColor;
  'border.transparent'?: ZedColor;
  'border.disabled'?: ZedColor;
  'elevated_surface.background'?: ZedColor;
  'surface.background'?: ZedColor;
  'element.background'?: ZedColor;
  'element.hover'?: ZedColor;
  'element.active'?: ZedColor;
  'element.selected'?: ZedColor;
  'element.disabled'?: ZedColor;
  'element.selection_background'?: ZedColor;
  'drop_target.background'?: ZedColor;
  'drop_target.border'?: ZedColor;
  'ghost_element.background'?: ZedColor;
  'ghost_element.hover'?: ZedColor;
  'ghost_element.active'?: ZedColor;
  'ghost_element.selected'?: ZedColor;
  'ghost_element.disabled'?: ZedColor;
  text?: ZedColor;
  'text.muted'?: ZedColor;
  'text.placeholder'?: ZedColor;
  'text.disabled'?: ZedColor;
  'text.accent'?: ZedColor;
  icon?: ZedColor;
  'icon.muted'?: ZedColor;
  'icon.disabled'?: ZedColor;
  'icon.placeholder'?: ZedColor;
  'icon.accent'?: ZedColor;
  'debugger.accent'?: ZedColor;
  'status_bar.background'?: ZedColor;
  'title_bar.background'?: ZedColor;
  'title_bar.inactive_background'?: ZedColor;
  'toolbar.background'?: ZedColor;
  'tab_bar.background'?: ZedColor;
  'tab.inactive_background'?: ZedColor;
  'tab.active_background'?: ZedColor;
  'panel.background'?: ZedColor;
  'panel.focused_border'?: ZedColor;
  'panel.indent_guide'?: ZedColor;
  'panel.indent_guide_active'?: ZedColor;
  'panel.indent_guide_hover'?: ZedColor;
  'panel.overlay_background'?: ZedColor;
  'panel.overlay_hover'?: ZedColor;
  'pane.focused_border'?: ZedColor;
  'pane_group.border'?: ZedColor;
  'scrollbar.thumb.background'?: ZedColor;
  'scrollbar.thumb.hover_background'?: ZedColor;
  'scrollbar.thumb.active_background'?: ZedColor;
  'scrollbar.thumb.border'?: ZedColor;
  'scrollbar.track.background'?: ZedColor;
  'scrollbar.track.border'?: ZedColor;
  'minimap.thumb.background'?: ZedColor;
  'minimap.thumb.hover_background'?: ZedColor;
  'minimap.thumb.active_background'?: ZedColor;
  'minimap.thumb.border'?: ZedColor;
  'editor.foreground'?: ZedColor;
  'editor.code_lens.foreground'?: ZedColor;
  'editor.background'?: ZedColor;
  'editor.gutter.background'?: ZedColor;
  'editor.subheader.background'?: ZedColor;
  'editor.active_line.background'?: ZedColor;
  'editor.highlighted_line.background'?: ZedColor;
  'editor.debugger_active_line.background'?: ZedColor;
  'editor.line_number'?: ZedColor;
  'editor.active_line_number'?: ZedColor;
  'editor.hover_line_number'?: ZedColor;
  'editor.invisible'?: ZedColor;
  'editor.indent_guide'?: ZedColor;
  'editor.indent_guide_active'?: ZedColor;
  'editor.wrap_guide'?: ZedColor;
  'editor.active_wrap_guide'?: ZedColor;
  'editor.document_highlight.read_background'?: ZedColor;
  'editor.document_highlight.write_background'?: ZedColor;
  'editor.document_highlight.bracket_background'?: ZedColor;
  'editor.diff_hunk.added.background'?: ZedColor;
  'editor.diff_hunk.added.hollow_background'?: ZedColor;
  'editor.diff_hunk.added.hollow_border'?: ZedColor;
  'editor.diff_hunk.deleted.background'?: ZedColor;
  'editor.diff_hunk.deleted.hollow_background'?: ZedColor;
  'editor.diff_hunk.deleted.hollow_border'?: ZedColor;
  'search.match_background'?: ZedColor;
  'search.active_match_background'?: ZedColor;
  'link_text.hover'?: ZedColor;
  'version_control.added'?: ZedColor;
  'version_control.modified'?: ZedColor;
  'version_control.deleted'?: ZedColor;
  'version_control.renamed'?: ZedColor;
  'version_control.conflict'?: ZedColor;
  'version_control.ignored'?: ZedColor;
  'version_control.word_added'?: ZedColor;
  'version_control.word_deleted'?: ZedColor;
  'version_control.conflict_marker.ours'?: ZedColor;
  'version_control.conflict_marker.theirs'?: ZedColor;
  conflict?: ZedColor;
  'conflict.background'?: ZedColor;
  'conflict.border'?: ZedColor;
  created?: ZedColor;
  'created.background'?: ZedColor;
  'created.border'?: ZedColor;
  deleted?: ZedColor;
  'deleted.background'?: ZedColor;
  'deleted.border'?: ZedColor;
  error?: ZedColor;
  'error.background'?: ZedColor;
  'error.border'?: ZedColor;
  hidden?: ZedColor;
  'hidden.background'?: ZedColor;
  'hidden.border'?: ZedColor;
  hint?: ZedColor;
  'hint.background'?: ZedColor;
  'hint.border'?: ZedColor;
  ignored?: ZedColor;
  'ignored.background'?: ZedColor;
  'ignored.border'?: ZedColor;
  info?: ZedColor;
  'info.background'?: ZedColor;
  'info.border'?: ZedColor;
  modified?: ZedColor;
  'modified.background'?: ZedColor;
  'modified.border'?: ZedColor;
  predictive?: ZedColor;
  'predictive.background'?: ZedColor;
  'predictive.border'?: ZedColor;
  renamed?: ZedColor;
  'renamed.background'?: ZedColor;
  'renamed.border'?: ZedColor;
  success?: ZedColor;
  'success.background'?: ZedColor;
  'success.border'?: ZedColor;
  unreachable?: ZedColor;
  'unreachable.background'?: ZedColor;
  'unreachable.border'?: ZedColor;
  warning?: ZedColor;
  'warning.background'?: ZedColor;
  'warning.border'?: ZedColor;
  'terminal.foreground'?: ZedColor;
  'terminal.background'?: ZedColor;
  'terminal.ansi.background'?: ZedColor;
  'terminal.bright_foreground'?: ZedColor;
  'terminal.dim_foreground'?: ZedColor;
  'terminal.ansi.black'?: ZedColor;
  'terminal.ansi.bright_black'?: ZedColor;
  'terminal.ansi.dim_black'?: ZedColor;
  'terminal.ansi.red'?: ZedColor;
  'terminal.ansi.bright_red'?: ZedColor;
  'terminal.ansi.dim_red'?: ZedColor;
  'terminal.ansi.green'?: ZedColor;
  'terminal.ansi.bright_green'?: ZedColor;
  'terminal.ansi.dim_green'?: ZedColor;
  'terminal.ansi.yellow'?: ZedColor;
  'terminal.ansi.bright_yellow'?: ZedColor;
  'terminal.ansi.dim_yellow'?: ZedColor;
  'terminal.ansi.blue'?: ZedColor;
  'terminal.ansi.bright_blue'?: ZedColor;
  'terminal.ansi.dim_blue'?: ZedColor;
  'terminal.ansi.magenta'?: ZedColor;
  'terminal.ansi.bright_magenta'?: ZedColor;
  'terminal.ansi.dim_magenta'?: ZedColor;
  'terminal.ansi.cyan'?: ZedColor;
  'terminal.ansi.bright_cyan'?: ZedColor;
  'terminal.ansi.dim_cyan'?: ZedColor;
  'terminal.ansi.white'?: ZedColor;
  'terminal.ansi.bright_white'?: ZedColor;
  'terminal.ansi.dim_white'?: ZedColor;
  syntax?: { readonly [capture: string]: SyntaxEntry };
}

/** Mutable helper for building the style object. */
export type MutableStyle = {
  -readonly [K in keyof Style]?: K extends 'syntax' ? { [capture: string]: SyntaxEntry } : Style[K];
};

/** Core color as accepted by the serializer. */
export type { HexColor } from '@one-dark-vivid-nights/core';
