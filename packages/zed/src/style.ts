import type { HexColor } from '@one-dark-vivid-nights/core';
import { oneDarkVividNights as theme, palette, zincWorkbench } from '@one-dark-vivid-nights/core';
import type { MutableStyle } from './theme-contract.ts';
import { toZedColor, transparentZedColor } from './serialize-color.ts';

const { content, interaction, surfaces, boundaries } = zincWorkbench;
const diagnostics = theme.diagnostics;
const versionControl = theme.versionControl;
const terminal = theme.terminal;
const explorerStatus = {
  added: theme.syntax.string,
  modified: theme.syntax.type,
  deleted: theme.syntax.variable,
};

/**
 * Maps the shared Zinc workbench roles to Zed's native style keys.
 */
export function applyWorkbenchStyle(style: MutableStyle): void {
  // Zed cycles these five accents for each nested bracket-pair depth.
  style.accents = [
    toZedColor(theme.syntax.keyword),
    toZedColor(theme.syntax.string),
    toZedColor(theme.syntax.constant),
    toZedColor(theme.syntax.operator),
    toZedColor(theme.syntax.type),
  ];
  // Zed merges this first entry with its defaults and keeps collaborator colors.
  style.players = [
    {
      cursor: toZedColor(interaction.cursor),
      selection: toZedColor(interaction.editorSelection),
    },
  ];

  // App chrome and grounded surfaces
  style.background = toZedColor(surfaces.chrome);
  style['background.appearance'] = 'opaque';
  style['surface.background'] = toZedColor(surfaces.workbench);
  style['elevated_surface.background'] = toZedColor(surfaces.elevated);

  // Element hierarchy on surfaces
  style['element.background'] = toZedColor(surfaces.input);
  style['element.hover'] = toZedColor(surfaces.controlHover);
  style['element.active'] = toZedColor(surfaces.inactiveSelected);
  style['element.selected'] = toZedColor(surfaces.selected);
  style['element.disabled'] = toZedColor(surfaces.workbench);
  style['element.selection_background'] = toZedColor(interaction.selection);

  style['ghost_element.background'] = transparentZedColor;
  style['ghost_element.hover'] = toZedColor(surfaces.hover);
  style['ghost_element.active'] = toZedColor(surfaces.inactiveSelected);
  style['ghost_element.selected'] = toZedColor(surfaces.selected);
  style['ghost_element.disabled'] = toZedColor(surfaces.workbench);

  style['drop_target.background'] = toZedColor(interaction.selection);
  style['drop_target.border'] = toZedColor(interaction.accent);

  // Text and icon hierarchy
  style.text = toZedColor(content.foreground);
  style['text.muted'] = toZedColor(content.foregroundMuted);
  style['text.placeholder'] = toZedColor(content.foregroundMuted);
  style['text.disabled'] = toZedColor(content.foregroundDisabled);
  style['text.accent'] = toZedColor(interaction.accent);

  style.icon = toZedColor(content.foreground);
  style['icon.muted'] = toZedColor(content.foregroundMuted);
  style['icon.disabled'] = toZedColor(content.foregroundDisabled);
  style['icon.placeholder'] = toZedColor(content.foregroundMuted);
  style['icon.accent'] = toZedColor(interaction.accent);
  style['debugger.accent'] = toZedColor(theme.syntax.variable);

  // Borders
  style.border = toZedColor(boundaries.strong);
  style['border.variant'] = toZedColor(boundaries.subtle);
  style['border.focused'] = toZedColor(boundaries.focus);
  style['border.selected'] = toZedColor(boundaries.focus);
  style['border.transparent'] = transparentZedColor;
  style['border.disabled'] = toZedColor(boundaries.subtle);

  // Title, status, toolbar, tabs, panels
  style['title_bar.background'] = toZedColor(surfaces.workbench);
  style['title_bar.inactive_background'] = toZedColor(surfaces.workbench);
  style['status_bar.background'] = toZedColor(surfaces.workbench);
  style['toolbar.background'] = toZedColor(surfaces.workbench);

  style['tab_bar.background'] = toZedColor(surfaces.canvas);
  style['tab.inactive_background'] = toZedColor(surfaces.canvas);
  style['tab.active_background'] = toZedColor(surfaces.active);

  style['panel.background'] = toZedColor(surfaces.workbench);
  style['panel.focused_border'] = toZedColor(boundaries.focus);
  style['panel.indent_guide'] = toZedColor(boundaries.subtle);
  style['panel.indent_guide_active'] = toZedColor(boundaries.strong);
  style['panel.indent_guide_hover'] = toZedColor(boundaries.focus);
  style['panel.overlay_background'] = toZedColor(surfaces.workbench);
  style['panel.overlay_hover'] = toZedColor(surfaces.hover);
  style['pane.focused_border'] = toZedColor(boundaries.focus);
  style['pane_group.border'] = toZedColor(boundaries.subtle);

  // Scrollbars
  style['scrollbar.thumb.background'] = toZedColor(interaction.scrollbar);
  style['scrollbar.thumb.hover_background'] = toZedColor(interaction.scrollbarHover);
  style['scrollbar.thumb.active_background'] = toZedColor(interaction.scrollbarActive);
  style['scrollbar.thumb.border'] = toZedColor(boundaries.subtle);
  style['scrollbar.track.background'] = transparentZedColor;
  style['scrollbar.track.border'] = toZedColor(boundaries.subtle);
  style['minimap.thumb.background'] = toZedColor(interaction.scrollbar);
  style['minimap.thumb.hover_background'] = toZedColor(interaction.scrollbarHover);
  style['minimap.thumb.active_background'] = toZedColor(interaction.scrollbarActive);
  style['minimap.thumb.border'] = transparentZedColor;

  // Editor surfaces
  style['editor.foreground'] = toZedColor(theme.syntax.foreground);
  style['editor.code_lens.foreground'] = toZedColor(content.foregroundMuted);
  style['editor.background'] = toZedColor(surfaces.canvas);
  style['editor.gutter.background'] = toZedColor(surfaces.canvas);
  style['editor.subheader.background'] = toZedColor(surfaces.elevated);
  style['editor.active_line.background'] = toZedColor(surfaces.active);
  style['editor.highlighted_line.background'] = toZedColor(surfaces.selected);
  style['editor.debugger_active_line.background'] = toZedColor(interaction.findMatch);
  style['editor.line_number'] = toZedColor(content.foregroundMuted);
  style['editor.active_line_number'] = toZedColor(content.foregroundBright);
  style['editor.hover_line_number'] = toZedColor(content.foreground);
  style['editor.invisible'] = toZedColor(palette.inkFaint);
  style['editor.indent_guide'] = toZedColor(boundaries.subtle);
  style['editor.indent_guide_active'] = toZedColor(boundaries.strong);
  style['editor.wrap_guide'] = toZedColor(boundaries.subtle);
  style['editor.active_wrap_guide'] = toZedColor(boundaries.strong);

  style['editor.document_highlight.read_background'] = toZedColor(content.foregroundFaint);
  style['editor.document_highlight.write_background'] = toZedColor(content.foregroundFaint);
  style['editor.document_highlight.bracket_background'] = toZedColor(interaction.bracketMatch);

  // Keep diff backgrounds translucent so syntax colors stay visible.
  style['editor.diff_hunk.added.background'] = toZedColor(versionControl.addedOverlay);
  style['editor.diff_hunk.added.hollow_background'] = toZedColor(palette.addedSubtleOverlay);
  style['editor.diff_hunk.added.hollow_border'] = toZedColor(versionControl.addedOverlay);
  style['editor.diff_hunk.deleted.background'] = toZedColor(versionControl.deletedOverlay);
  style['editor.diff_hunk.deleted.hollow_background'] = toZedColor(palette.deletedSubtleOverlay);
  style['editor.diff_hunk.deleted.hollow_border'] = toZedColor(versionControl.deletedOverlay);

  style['search.match_background'] = toZedColor(interaction.findMatch);
  style['search.active_match_background'] = toZedColor(interaction.selectionHighlight);

  style['link_text.hover'] = toZedColor(interaction.link);
}

/** Adds diagnostics, status, version-control, and terminal mappings. */
export function applyStatusAndTerminalStyle(style: MutableStyle): void {
  // Diagnostics
  style.error = toZedColor(diagnostics.error);
  style['error.background'] = toZedColor(surfaces.elevated);
  style['error.border'] = toZedColor(diagnostics.error);
  style.warning = toZedColor(diagnostics.warning);
  style['warning.background'] = toZedColor(surfaces.elevated);
  style['warning.border'] = toZedColor(diagnostics.warning);
  style.info = toZedColor(diagnostics.info);
  style['info.background'] = toZedColor(surfaces.elevated);
  style['info.border'] = toZedColor(diagnostics.info);
  style.hint = toZedColor(diagnostics.hint);
  style['hint.background'] = toZedColor(surfaces.elevated);
  style['hint.border'] = toZedColor(diagnostics.hint);

  // Match the approved VS Code Explorer's vivid green, yellow, and red states.
  style.created = toZedColor(explorerStatus.added);
  style['created.background'] = toZedColor(surfaces.elevated);
  style['created.border'] = toZedColor(explorerStatus.added);
  style.modified = toZedColor(explorerStatus.modified);
  style['modified.background'] = toZedColor(surfaces.elevated);
  style['modified.border'] = toZedColor(explorerStatus.modified);
  style.deleted = toZedColor(explorerStatus.deleted);
  style['deleted.background'] = toZedColor(surfaces.elevated);
  style['deleted.border'] = toZedColor(explorerStatus.deleted);
  style.renamed = toZedColor(versionControl.renamed);
  style['renamed.background'] = toZedColor(surfaces.elevated);
  style['renamed.border'] = toZedColor(versionControl.renamed);

  style['version_control.added'] = toZedColor(explorerStatus.added);
  style['version_control.modified'] = toZedColor(explorerStatus.modified);
  style['version_control.deleted'] = toZedColor(explorerStatus.deleted);
  style['version_control.renamed'] = toZedColor(versionControl.renamed);
  style['version_control.conflict'] = toZedColor(diagnostics.warning);
  style['version_control.ignored'] = toZedColor(versionControl.ignored);
  style['version_control.word_added'] = toZedColor(palette.addedTextOverlay);
  style['version_control.word_deleted'] = toZedColor(palette.deletedTextOverlay);
  style['version_control.conflict_marker.ours'] = toZedColor(versionControl.addedOverlay);
  style['version_control.conflict_marker.theirs'] = toZedColor(palette.infoOverlay);

  style.conflict = toZedColor(diagnostics.warning);
  style['conflict.background'] = toZedColor(surfaces.elevated);
  style['conflict.border'] = toZedColor(diagnostics.warning);

  style.ignored = toZedColor(versionControl.ignored);
  style['ignored.background'] = toZedColor(surfaces.canvas);
  style['ignored.border'] = toZedColor(boundaries.subtle);

  // Zed-only muted states reuse the ignored/comment family
  style.hidden = toZedColor(versionControl.ignored);
  style['hidden.background'] = toZedColor(surfaces.canvas);
  style['hidden.border'] = toZedColor(boundaries.subtle);

  style.predictive = toZedColor(content.foregroundMuted);
  style['predictive.background'] = toZedColor(surfaces.elevated);
  style['predictive.border'] = toZedColor(boundaries.subtle);

  style.unreachable = toZedColor(content.foregroundMuted);
  style['unreachable.background'] = toZedColor(surfaces.canvas);
  style['unreachable.border'] = toZedColor(boundaries.subtle);

  style.success = toZedColor(explorerStatus.added);
  style['success.background'] = toZedColor(surfaces.elevated);
  style['success.border'] = toZedColor(explorerStatus.added);

  // Terminal
  style['terminal.foreground'] = toZedColor(terminal.foreground);
  style['terminal.background'] = toZedColor(surfaces.canvas);
  style['terminal.ansi.background'] = toZedColor(surfaces.canvas);
  style['terminal.bright_foreground'] = toZedColor(theme.content.foregroundBright);
  style['terminal.dim_foreground'] = toZedColor(theme.content.foregroundMuted);

  const ansi = terminal.ansi;
  style['terminal.ansi.black'] = toZedColor(ansi.black);
  style['terminal.ansi.red'] = toZedColor(ansi.red);
  style['terminal.ansi.green'] = toZedColor(ansi.green);
  style['terminal.ansi.yellow'] = toZedColor(ansi.yellow);
  style['terminal.ansi.blue'] = toZedColor(ansi.blue);
  style['terminal.ansi.magenta'] = toZedColor(ansi.magenta);
  style['terminal.ansi.cyan'] = toZedColor(ansi.cyan);
  style['terminal.ansi.white'] = toZedColor(ansi.white);
  style['terminal.ansi.bright_black'] = toZedColor(ansi.brightBlack);
  style['terminal.ansi.bright_red'] = toZedColor(ansi.brightRed);
  style['terminal.ansi.bright_green'] = toZedColor(ansi.brightGreen);
  style['terminal.ansi.bright_yellow'] = toZedColor(ansi.brightYellow);
  style['terminal.ansi.bright_blue'] = toZedColor(ansi.brightBlue);
  style['terminal.ansi.bright_magenta'] = toZedColor(ansi.brightMagenta);
  style['terminal.ansi.bright_cyan'] = toZedColor(ansi.brightCyan);
  style['terminal.ansi.bright_white'] = toZedColor(ansi.brightWhite);
  style['terminal.ansi.dim_black'] = toZedColor(palette.ansiBlack);
  style['terminal.ansi.dim_red'] = toZedColor(ansi.red);
  style['terminal.ansi.dim_green'] = toZedColor(ansi.green);
  style['terminal.ansi.dim_yellow'] = toZedColor(ansi.yellow);
  style['terminal.ansi.dim_blue'] = toZedColor(ansi.blue);
  style['terminal.ansi.dim_magenta'] = toZedColor(ansi.magenta);
  style['terminal.ansi.dim_cyan'] = toZedColor(ansi.cyan);
  style['terminal.ansi.dim_white'] = toZedColor(theme.content.foregroundMuted);
}

/** Adds a compact native Zed capture-to-core-role syntax map. */
export function applySyntaxStyle(style: MutableStyle): void {
  const syntax = theme.syntax;

  const add = (capture: string, color: HexColor): void => {
    style.syntax = style.syntax ?? {};
    style.syntax[capture] = { color: toZedColor(color) };
  };

  add('comment', syntax.comment);
  add('comment.doc', syntax.comment);

  add('variable', syntax.variable);
  add('variable.special', syntax.type);
  add('variable.parameter', syntax.variable);

  // Zed shares this capture across TypeScript, CSS/SCSS, TOML, and YAML; the
  // user accepts red properties in CSS/SCSS to keep TypeScript/JSON parity.
  add('property', syntax.property);
  add('property.json_key', syntax.property);

  add('type', syntax.type);
  add('type.builtin', syntax.type);
  // Rust uses one capture for both the apostrophe and the lifetime name.
  add('lifetime', syntax.type);
  add('enum', syntax.type);

  add('function', syntax.function);
  add('constructor', syntax.keyword);
  add('variant', syntax.enumMember);

  add('constant', syntax.type);
  add('constant.builtin', syntax.constant);
  add('boolean', syntax.constant);
  add('number', syntax.number);

  add('string', syntax.string);
  add('string.escape', syntax.escape);
  add('string.regex', syntax.constant);
  add('string.special', syntax.constant);
  add('string.special.symbol', syntax.constant);
  add('text.literal', syntax.string);
  add('text', syntax.foreground);

  add('keyword', syntax.keyword);
  add('preproc', syntax.keyword);

  add('operator', syntax.foreground);

  add('tag', syntax.variable);
  add('tag.doctype', syntax.variable);
  add('title', syntax.variable);
  add('title.markup', syntax.variable);

  add('attribute', syntax.constant);
  add('selector', syntax.constant);
  add('selector.pseudo', syntax.operator);

  add('namespace', syntax.foreground);
  add('embedded', syntax.foreground);
  add('primary', syntax.foreground);

  add('punctuation', syntax.foreground);
  add('punctuation.bracket', syntax.foreground);
  add('punctuation.delimiter', syntax.foreground);
  add('punctuation.list_marker', syntax.type);
  add('punctuation.list_marker.markup', syntax.type);
  add('punctuation.markup', syntax.comment);
  add('punctuation.special', syntax.keyword);

  add('diff.plus', syntax.string);
  add('diff.minus', syntax.variable);
  add('diff.delta', syntax.type);
  add('diff.delta.moved', syntax.type);

  add('hint', syntax.comment);
  add('emphasis', syntax.foreground);
  add('emphasis.strong', syntax.constant);
  add('link_text', syntax.function);
  add('link_text.markup', syntax.function);
  add('link_uri', syntax.keyword);
  add('link_uri.markup', syntax.keyword);
  add('text.literal.markup', syntax.string);
  add('label', syntax.foreground);
  add('predictive', syntax.comment);

  // Style names referenced by Zed's default semantic-token rules. Defining
  // them keeps LSP semantic-token overlays on the same palette as Tree-sitter.
  add('class', syntax.type);
  add('interface', syntax.type);
  add('module', syntax.foreground);
  add('struct', syntax.type);
  add('type.class', syntax.type);
  add('type.class.definition', syntax.type);
  add('type.definition', syntax.type);
  add('type.enum', syntax.type);
  add('type.enum.definition', syntax.type);
  add('type.enum.member', syntax.enumMember);
  add('type.event', syntax.type);
  add('type.interface', syntax.type);
  add('type.interface.definition', syntax.type);
  add('type.parameter', syntax.type);
  add('type.parameter.definition', syntax.type);
  add('type.struct', syntax.type);
  add('type.struct.definition', syntax.type);
  add('variable.builtin', syntax.type);
  add('function.annotation', syntax.constant);
  add('function.builtin', syntax.function);
  add('function.decorator', syntax.constant);
  add('function.macro', syntax.function);
  add('function.method', syntax.function);
  add('comment.documentation', syntax.comment);
  add('string.doc', syntax.string);
  add('string.regexp', syntax.constant);
  add('keyword.modifier', syntax.keyword);
  add('keyword.operator', syntax.foreground);
}
