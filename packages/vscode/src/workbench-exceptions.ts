/**
 * Reviewed omissions. Do not emulate these with transparent or inherited
 * colors: VS Code can distinguish an unset value from an explicit color.
 */
export const workbenchColorExceptions: Readonly<Record<string, string>> = Object.freeze({
  // Documented, but not registered in the pinned stable source.
  'aiCustomizationManagement.sashBorder': 'Not registered in VS Code 1.147.0.',
  'chatManagement.sashBorder': 'Not registered in VS Code 1.147.0.',
  'gauge.background': 'Not registered in VS Code 1.147.0.',
  'gauge.border': 'Not registered in VS Code 1.147.0.',
  'gauge.errorBackground': 'Not registered in VS Code 1.147.0.',
  'gauge.errorForeground': 'Not registered in VS Code 1.147.0.',
  'gauge.foreground': 'Not registered in VS Code 1.147.0.',
  'gauge.warningBackground': 'Not registered in VS Code 1.147.0.',
  'gauge.warningForeground': 'Not registered in VS Code 1.147.0.',

  // Deprecated aliases or unused keys with live replacements.
  'chat.inputWorkingBorderColor2': 'Use chat.inputWorkingBorderColor1.',
  'chat.inputWorkingBorderColor3': 'Use chat.inputWorkingBorderColor1.',
  'chat.voiceSpeakingGlow': 'Use chat.voiceListeningGlow.',
  'editorActiveLineNumber.foreground': 'Use editorLineNumber.activeForeground.',
  'editorIndentGuide.activeBackground': 'Use editorIndentGuide.activeBackground1.',
  'editorIndentGuide.background': 'Use editorIndentGuide.background1.',
  'modernActivityBar.activeBackground': 'Use modernActivityBarItem.activeBackground.',
  'modernActivityBar.activeForeground': 'Use modernActivityBarItem.activeForeground.',
  'modernActivityBar.hoverBackground': 'Use modernActivityBarItem.hoverBackground.',
  'modernActivityBar.hoverForeground': 'Use modernActivityBarItem.hoverForeground.',
  'quickInput.list.focusBackground': 'Use quickInputList.focusBackground.',

  // High-contrast alternatives, not part of this regular dark theme.
  contrastActiveBorder: 'Reserved for high-contrast themes.',
  contrastBorder: 'Reserved for high-contrast themes.',
  'editor.selectionForeground': 'High-contrast override; preserve selected syntax colors.',
  'editorUnnecessaryCode.border': 'High-contrast alternative to editorUnnecessaryCode.opacity.',
  'menu.selectionBorder': 'High-contrast outline; the dark menu uses a filled selection.',
  'menubar.selectionBorder': 'High-contrast outline; the dark menu bar uses a filled selection.',

  // Intentional rendering invariants.
  'editor.findMatchForeground': 'Preserve syntax colors in the current search match.',
  'editor.findMatchHighlightForeground': 'Preserve syntax colors in the other search matches.',
  'editor.lineHighlightBorder': 'Highlight the active line with a fill, not a box.',
  'editorBracketMatch.foreground': 'Preserve bracket-pair colorization at the cursor.',
  'editorError.background': 'Keep the error squiggle without tinting text behind it.',
  'editorError.border': 'Keep the error squiggle without a secondary border.',
  'editorGroupHeader.border': 'Leave editor-group header borders to the native layout.',
  'editorGroupHeader.tabsBorder': 'Avoid a persistent line below the native tab strip.',
  'editorHint.border': 'Keep the hint decoration without a secondary border.',
  'editorInfo.background': 'Keep the info squiggle without tinting text behind it.',
  'editorInfo.border': 'Keep the info squiggle without a secondary border.',
  'editorWarning.background': 'Keep the warning squiggle without tinting text behind it.',
  'editorWarning.border': 'Keep the warning squiggle without a secondary border.',
  'editorWidget.resizeBorder': 'Use native resize affordances without an extra widget border.',
  'tab.hoverBorder': 'Preserve the active tab indicator on hover.',
  'tab.unfocusedHoverBorder': 'Preserve the unfocused active tab indicator on hover.',
  'terminal.selectionForeground': 'Preserve ANSI foreground colors and the minimum contrast logic.',
});
