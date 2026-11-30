/** Reviewed Zed style fields that intentionally use the platform defaults. */
export const zedStyleExceptions: Readonly<Record<string, string>> = Object.freeze({
  'scrollbar_thumb.background': 'Deprecated alias; scrollbar.thumb.background is defined.',
  version_control_conflict_ours_background:
    'Deprecated alias; version_control.conflict_marker.ours is defined.',
  version_control_conflict_theirs_background:
    'Deprecated alias; version_control.conflict_marker.theirs is defined.',

  // Native modal-editing indicators default to transparent backgrounds and foregrounds.
  'vim.normal.background': 'Keep the native Normal-mode indicator.',
  'vim.normal.foreground': 'Keep the native Normal-mode indicator.',
  'vim.insert.background': 'Keep the native Insert-mode indicator.',
  'vim.insert.foreground': 'Keep the native Insert-mode indicator.',
  'vim.replace.background': 'Keep the native Replace-mode indicator.',
  'vim.replace.foreground': 'Keep the native Replace-mode indicator.',
  'vim.visual.background': 'Keep the native Visual-mode indicator.',
  'vim.visual.foreground': 'Keep the native Visual-mode indicator.',
  'vim.visual_line.background': 'Keep the native Visual Line indicator.',
  'vim.visual_line.foreground': 'Keep the native Visual Line indicator.',
  'vim.visual_block.background': 'Keep the native Visual Block indicator.',
  'vim.visual_block.foreground': 'Keep the native Visual Block indicator.',
  'vim.helix_normal.background': 'Keep the native Helix Normal-mode indicator.',
  'vim.helix_normal.foreground': 'Keep the native Helix Normal-mode indicator.',
  'vim.helix_select.background': 'Keep the native Helix Select-mode indicator.',
  'vim.helix_select.foreground': 'Keep the native Helix Select-mode indicator.',
  'vim.helix_jump_label.foreground': 'Keep the native Helix jump-label color.',
  'vim.yank.background': 'Keep the native temporary yank highlight.',
});
