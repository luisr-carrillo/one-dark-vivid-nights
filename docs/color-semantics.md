# Color Semantics

The canonical palette lives in `packages/core/src/palette.ts`. Adapters use named core
roles, never copied hex values.

## Core surfaces

These roles remain available to adapters using the original Vivid Nights workbench.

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

## Zinc workbench

VS Code and Zed use the shared `zincWorkbench` roles for black canvases and neutral UI
surfaces. Editor syntax and terminal ANSI colors retain the shared Vivid palette.

| Role          | Color     | Use                              |
| ------------- | --------- | -------------------------------- |
| Canvas        | `#000000` | Editor and terminal              |
| Chrome        | `#09090b` | Outer shell                      |
| Workbench     | `#0c0c0e` | Sidebar and application bars     |
| Active        | `#101013` | Active tab and editor line       |
| Elevated      | `#151518` | Menus and floating surfaces      |
| Input / hover | `#1c1c20` | Inputs and list hover            |
| Selected      | `#242429` | Selected controls and list items |
| Focus         | `#8c8c96` | Focus boundaries                 |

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
