import type { HexColor } from '@one-dark-vivid-nights/core'
import { oneDarkVividNights as theme, palette } from '@one-dark-vivid-nights/core'
import type { MutableStyle } from './theme-contract.ts'
import { toZedColor } from './serialize-color.ts'

const content = theme.content
const interaction = theme.interaction
const surfaces = theme.surfaces
const boundaries = theme.boundaries
const diagnostics = theme.diagnostics
const versionControl = theme.versionControl
const terminal = theme.terminal

/**
 * Maps approved Vivid Nights surfaces, elements, and borders to Zed's native
 * semantic style keys. Optional keys with no sound approved relationship are
 * omitted rather than assigned an arbitrary color.
 */
export function applyWorkbenchStyle(style: MutableStyle): void {
  // App chrome and grounded surfaces
  style.background = toZedColor(surfaces.chrome)
  style['background.appearance'] = 'opaque'
  style['surface.background'] = toZedColor(surfaces.canvas)
  style['elevated_surface.background'] = toZedColor(surfaces.elevated)

  // Element hierarchy on surfaces
  style['element.background'] = toZedColor(surfaces.canvas)
  style['element.hover'] = toZedColor(surfaces.selected)
  style['element.active'] = toZedColor(surfaces.active)
  style['element.selected'] = toZedColor(surfaces.selected)
  style['element.disabled'] = toZedColor(surfaces.canvas)

  style['ghost_element.background'] = 'transparent'
  style['ghost_element.hover'] = toZedColor(surfaces.selected)
  style['ghost_element.active'] = toZedColor(surfaces.active)
  style['ghost_element.selected'] = toZedColor(surfaces.selected)
  style['ghost_element.disabled'] = toZedColor(surfaces.canvas)

  style['drop_target.background'] = toZedColor(palette.selectionHighlight)

  // Text and icon hierarchy
  style.text = toZedColor(content.foreground)
  style['text.muted'] = toZedColor(content.foregroundMuted)
  style['text.placeholder'] = toZedColor(content.foregroundMuted)
  style['text.disabled'] = toZedColor(content.foregroundMuted)
  style['text.accent'] = toZedColor(interaction.accent)

  style.icon = toZedColor(content.foreground)
  style['icon.muted'] = toZedColor(content.foregroundMuted)
  style['icon.disabled'] = toZedColor(content.foregroundMuted)
  style['icon.placeholder'] = toZedColor(content.foregroundMuted)
  style['icon.accent'] = toZedColor(interaction.accent)

  // Borders
  style.border = toZedColor(boundaries.strong)
  style['border.variant'] = toZedColor(boundaries.subtle)
  style['border.focused'] = toZedColor(boundaries.focus)
  style['border.selected'] = toZedColor(interaction.accent)
  style['border.transparent'] = 'transparent'
  style['border.disabled'] = toZedColor(boundaries.subtle)

  // Title, status, toolbar, tabs, panels
  style['title_bar.background'] = toZedColor(surfaces.chrome)
  style['title_bar.inactive_background'] = toZedColor(surfaces.canvas)
  style['status_bar.background'] = toZedColor(surfaces.chrome)
  style['toolbar.background'] = toZedColor(surfaces.chrome)

  style['tab_bar.background'] = toZedColor(surfaces.canvas)
  style['tab.inactive_background'] = toZedColor(surfaces.canvas)
  style['tab.active_background'] = toZedColor(surfaces.active)

  style['panel.background'] = toZedColor(surfaces.canvas)
  style['panel.focused_border'] = null
  style['pane.focused_border'] = null
  style['pane_group.border'] = toZedColor(boundaries.subtle)

  // Scrollbars
  style['scrollbar.thumb.background'] = toZedColor(interaction.scrollbar)
  style['scrollbar.thumb.hover_background'] = toZedColor(interaction.scrollbarHover)
  style['scrollbar.thumb.border'] = toZedColor(boundaries.subtle)
  style['scrollbar.track.background'] = 'transparent'
  style['scrollbar.track.border'] = toZedColor(boundaries.subtle)

  // Editor surfaces
  style['editor.foreground'] = toZedColor(content.foreground)
  style['editor.background'] = toZedColor(surfaces.canvas)
  style['editor.gutter.background'] = toZedColor(surfaces.canvas)
  style['editor.subheader.background'] = toZedColor(surfaces.elevated)
  style['editor.active_line.background'] = toZedColor(surfaces.active)
  style['editor.highlighted_line.background'] = toZedColor(surfaces.selected)
  style['editor.line_number'] = toZedColor(content.foregroundMuted)
  style['editor.active_line_number'] = toZedColor(content.foregroundBright)
  style['editor.invisible'] = toZedColor(palette.inkFaint)
  style['editor.indent_guide'] = toZedColor(boundaries.subtle)
  style['editor.indent_guide_active'] = toZedColor(boundaries.strong)
  style['editor.wrap_guide'] = toZedColor(boundaries.subtle)
  style['editor.active_wrap_guide'] = toZedColor(boundaries.strong)

  style['editor.document_highlight.read_background'] = toZedColor(interaction.selection)
  style['editor.document_highlight.write_background'] = toZedColor(interaction.selectionHighlight)

  style['search.match_background'] = toZedColor(interaction.findMatch)

  style['link_text.hover'] = toZedColor(interaction.link)
}

/** Adds diagnostics, status, version-control, and terminal mappings. */
export function applyStatusAndTerminalStyle(style: MutableStyle): void {
  // Diagnostics
  style.error = toZedColor(diagnostics.error)
  style['error.background'] = toZedColor(surfaces.elevated)
  style['error.border'] = toZedColor(diagnostics.error)
  style.warning = toZedColor(diagnostics.warning)
  style['warning.background'] = toZedColor(surfaces.elevated)
  style['warning.border'] = toZedColor(diagnostics.warning)
  style.info = toZedColor(diagnostics.info)
  style['info.background'] = toZedColor(surfaces.elevated)
  style['info.border'] = toZedColor(diagnostics.info)
  style.hint = toZedColor(diagnostics.hint)
  style['hint.background'] = toZedColor(surfaces.elevated)
  style['hint.border'] = toZedColor(diagnostics.hint)

  // Version-control states (created/success reuse the added green family)
  style.created = toZedColor(versionControl.added)
  style['created.background'] = toZedColor(surfaces.elevated)
  style['created.border'] = toZedColor(versionControl.added)
  style.modified = toZedColor(versionControl.modified)
  style['modified.background'] = toZedColor(surfaces.elevated)
  style['modified.border'] = toZedColor(versionControl.modified)
  style.deleted = toZedColor(versionControl.deleted)
  style['deleted.background'] = toZedColor(surfaces.elevated)
  style['deleted.border'] = toZedColor(versionControl.deleted)
  style.renamed = toZedColor(versionControl.renamed)
  style['renamed.background'] = toZedColor(surfaces.elevated)
  style['renamed.border'] = toZedColor(versionControl.renamed)

  style.conflict = toZedColor(diagnostics.warning)
  style['conflict.background'] = toZedColor(surfaces.elevated)
  style['conflict.border'] = toZedColor(diagnostics.warning)

  style.ignored = toZedColor(versionControl.ignored)
  style['ignored.background'] = toZedColor(surfaces.canvas)
  style['ignored.border'] = toZedColor(boundaries.subtle)

  // Zed-only muted states reuse the ignored/comment family
  style.hidden = toZedColor(versionControl.ignored)
  style['hidden.background'] = toZedColor(surfaces.canvas)
  style['hidden.border'] = toZedColor(boundaries.subtle)

  style.predictive = toZedColor(content.foregroundMuted)
  style['predictive.background'] = toZedColor(surfaces.elevated)
  style['predictive.border'] = toZedColor(boundaries.subtle)

  style.unreachable = toZedColor(content.foregroundMuted)
  style['unreachable.background'] = toZedColor(surfaces.canvas)
  style['unreachable.border'] = toZedColor(boundaries.subtle)

  style.success = toZedColor(versionControl.added)
  style['success.background'] = toZedColor(surfaces.elevated)
  style['success.border'] = toZedColor(versionControl.added)

  // Terminal
  style['terminal.foreground'] = toZedColor(terminal.foreground)
  style['terminal.background'] = toZedColor(terminal.background)
  style['terminal.bright_foreground'] = toZedColor(content.foregroundBright)
  style['terminal.dim_foreground'] = toZedColor(content.foregroundMuted)

  const ansi = terminal.ansi
  style['terminal.ansi.black'] = toZedColor(ansi.black)
  style['terminal.ansi.red'] = toZedColor(ansi.red)
  style['terminal.ansi.green'] = toZedColor(ansi.green)
  style['terminal.ansi.yellow'] = toZedColor(ansi.yellow)
  style['terminal.ansi.blue'] = toZedColor(ansi.blue)
  style['terminal.ansi.magenta'] = toZedColor(ansi.magenta)
  style['terminal.ansi.cyan'] = toZedColor(ansi.cyan)
  style['terminal.ansi.white'] = toZedColor(ansi.white)
  style['terminal.ansi.bright_black'] = toZedColor(ansi.brightBlack)
  style['terminal.ansi.bright_red'] = toZedColor(ansi.brightRed)
  style['terminal.ansi.bright_green'] = toZedColor(ansi.brightGreen)
  style['terminal.ansi.bright_yellow'] = toZedColor(ansi.brightYellow)
  style['terminal.ansi.bright_blue'] = toZedColor(ansi.brightBlue)
  style['terminal.ansi.bright_magenta'] = toZedColor(ansi.brightMagenta)
  style['terminal.ansi.bright_cyan'] = toZedColor(ansi.brightCyan)
  style['terminal.ansi.bright_white'] = toZedColor(ansi.brightWhite)
  style['terminal.ansi.dim_black'] = toZedColor(palette.ansiBlack)
  style['terminal.ansi.dim_red'] = toZedColor(ansi.red)
  style['terminal.ansi.dim_green'] = toZedColor(ansi.green)
  style['terminal.ansi.dim_yellow'] = toZedColor(ansi.yellow)
  style['terminal.ansi.dim_blue'] = toZedColor(ansi.blue)
  style['terminal.ansi.dim_magenta'] = toZedColor(ansi.magenta)
  style['terminal.ansi.dim_cyan'] = toZedColor(ansi.cyan)
  style['terminal.ansi.dim_white'] = toZedColor(content.foregroundMuted)
}

/** Adds a compact native Zed capture-to-core-role syntax map. */
export function applySyntaxStyle(style: MutableStyle): void {
  const syntax = theme.syntax

  const add = (capture: string, color: HexColor): void => {
    style.syntax = style.syntax ?? {}
    style.syntax[capture] = { color: toZedColor(color) }
  }

  add('comment', syntax.comment)
  add('comment.doc', syntax.comment)

  add('variable', syntax.variable)
  add('variable.special', syntax.type)
  add('variable.parameter', syntax.variable)

  add('property', syntax.property)

  add('type', syntax.type)
  add('enum', syntax.type)

  add('function', syntax.function)
  add('constructor', syntax.keyword)
  add('variant', syntax.enumMember)

  add('constant', syntax.constant)
  add('boolean', syntax.constant)
  add('number', syntax.number)

  add('string', syntax.string)
  add('string.escape', syntax.escape)
  add('string.regex', syntax.constant)
  add('string.special', syntax.constant)
  add('string.special.symbol', syntax.constant)
  add('text.literal', syntax.string)

  add('keyword', syntax.keyword)
  add('preproc', syntax.keyword)

  add('operator', syntax.foreground)

  add('tag', syntax.variable)
  add('title', syntax.variable)

  add('attribute', syntax.constant)
  add('selector', syntax.constant)
  add('selector.pseudo', syntax.constant)

  add('namespace', syntax.foreground)
  add('embedded', syntax.foreground)
  add('primary', syntax.foreground)

  add('punctuation', syntax.foreground)
  add('punctuation.bracket', syntax.foreground)
  add('punctuation.delimiter', syntax.foreground)
  add('punctuation.list_marker', syntax.foreground)
  add('punctuation.markup', syntax.foreground)
  add('punctuation.special', syntax.foreground)

  add('diff.plus', syntax.string)
  add('diff.minus', syntax.variable)

  add('hint', syntax.comment)
  add('emphasis', syntax.foreground)
  add('emphasis.strong', syntax.constant)
  add('link_text', syntax.keyword)
  add('link_uri', syntax.foreground)
  add('label', syntax.foreground)
  add('predictive', syntax.comment)
}
