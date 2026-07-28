# Color Semantics

The canonical palette lives in `packages/core/src/palette.ts`. Adapters use named core
roles, never copied hex values.

## Surfaces

| Role            | Color     | Use                                      |
| --------------- | --------- | ---------------------------------------- |
| Chrome          | `#080909` | Legacy outer chrome reference            |
| Canvas          | `#0e1013` | Persistent workbench and editor surfaces |
| Active          | `#16191d` | Active tabs, inlay hints, line emphasis  |
| Elevated        | `#1d1f23` | Menus, inputs, popovers, widgets         |
| Selected        | `#23272e` | Selected controls and rows               |
| Subtle boundary | `#181b20` | Persistent section separation            |
| Strong boundary | `#30363f` | Control and floating-widget borders      |
| Focus boundary  | `#3e4452` | Focus outlines                           |

## Syntax

| Concept                                             | Color     |
| --------------------------------------------------- | --------- |
| Foreground / parameter text                         | `#abb2bf` |
| Comment                                             | `#7f848e` |
| Variable / property / tag                           | `#ef596f` |
| Type / class / readonly declaration                 | `#e5c07b` |
| Function / import expression / decorator            | `#61afef` |
| Operator / enum member / CSS property               | `#2bbac5` |
| Constant / attribute / CSS selector                 | `#d19a66` |
| String / inline code                                | `#89ca78` |
| Keyword / interpolation punctuation / Markdown link | `#d55fde` |
| Invalid                                             | `#f44747` |

The compatibility matrix preserves reviewed Night Flat/Vivid selector behavior while
normalizing every comment scope to the one approved comment color. It does not emit bold
or italic styling; the one underline rule is semantic markup underline only.
