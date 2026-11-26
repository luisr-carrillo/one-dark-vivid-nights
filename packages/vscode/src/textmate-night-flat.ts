import {
  oneDarkVividNights as baseTheme,
  palette as basePalette,
} from '@one-dark-vivid-nights/core';
import type { ThemeRoles } from '@one-dark-vivid-nights/core';
import type { TextMateRule } from './textmate.ts';

/**
 * Reviewed Night Flat/Vivid compatibility matrix. Selector order is retained
 * because TextMate precedence is behavioral; all colors resolve through core.
 */
export function createNightFlatTextMateRules(
  theme: ThemeRoles,
  palette: { readonly [K in keyof typeof basePalette]: string },
): readonly TextMateRule[] {
  return Object.freeze([
    {
      name: 'compatibility-rule-1',
      scope: 'meta.embedded',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'unison punctuation',
      scope:
        'punctuation.definition.delayed.unison,punctuation.definition.list.begin.unison,punctuation.definition.list.end.unison,punctuation.definition.ability.begin.unison,punctuation.definition.ability.end.unison,punctuation.operator.assignment.as.unison,punctuation.separator.pipe.unison,punctuation.separator.delimiter.unison,punctuation.definition.hash.unison',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'haskell variable generic-type',
      scope: 'variable.other.generic-type.haskell',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'haskell storage type',
      scope: 'storage.type.haskell',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'support.variable.magic.python',
      scope: 'support.variable.magic.python',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'punctuation.separator.parameters.python',
      scope:
        'punctuation.separator.period.python,punctuation.separator.element.python,punctuation.parenthesis.begin.python,punctuation.parenthesis.end.python',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'variable.parameter.function.language.special.self.python',
      scope: 'variable.parameter.function.language.special.self.python',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'variable.parameter.function.language.special.cls.python',
      scope: 'variable.parameter.function.language.special.cls.python',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'storage.modifier.lifetime.rust',
      scope: 'storage.modifier.lifetime.rust',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'support.function.std.rust',
      scope: 'support.function.std.rust',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'entity.name.lifetime.rust',
      scope: 'entity.name.lifetime.rust',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'variable.language.rust',
      scope: 'variable.language.rust',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'support.constant.edge',
      scope: 'support.constant.edge',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'regexp constant character-class',
      scope: 'constant.other.character-class.regexp',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'keyword.operator',
      scope: ['keyword.operator.word'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'regexp operator.quantifier',
      scope: 'keyword.operator.quantifier.regexp',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Text',
      scope: 'variable.parameter.function',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Comment Markup Link',
      scope: 'comment markup.link',
      settings: { foreground: theme.syntax.comment },
    },
    {
      name: 'markup diff',
      scope: 'markup.changed.diff',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'diff',
      scope:
        'meta.diff.header.from-file,meta.diff.header.to-file,punctuation.definition.from-file.diff,punctuation.definition.to-file.diff',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'inserted.diff',
      scope: 'markup.inserted.diff',
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'deleted.diff',
      scope: 'markup.deleted.diff',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'c++ function',
      scope: 'meta.function.c,meta.function.cpp',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'c++ block',
      scope:
        'punctuation.section.block.begin.bracket.curly.cpp,punctuation.section.block.end.bracket.curly.cpp,punctuation.terminator.statement.c,punctuation.section.block.begin.bracket.curly.c,punctuation.section.block.end.bracket.curly.c,punctuation.section.parens.begin.bracket.round.c,punctuation.section.parens.end.bracket.round.c,punctuation.section.parameters.begin.bracket.round.c,punctuation.section.parameters.end.bracket.round.c',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'js/ts punctuation separator key-value',
      scope: 'punctuation.separator.key-value',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'js/ts import keyword',
      scope: 'keyword.operator.expression.import',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'math js/ts',
      scope: 'support.constant.math',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'math property js/ts',
      scope: 'support.constant.property.math',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'js/ts variable.other.constant',
      scope: 'variable.other.constant',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'java type',
      scope: ['storage.type.annotation.java', 'storage.type.object.array.java'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'java source',
      scope: 'source.java',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'java modifier.import',
      scope:
        'punctuation.section.block.begin.java,punctuation.section.block.end.java,punctuation.definition.method-parameters.begin.java,punctuation.definition.method-parameters.end.java,meta.method.identifier.java,punctuation.section.method.begin.java,punctuation.section.method.end.java,punctuation.terminator.java,punctuation.section.class.begin.java,punctuation.section.class.end.java,punctuation.section.inner-class.begin.java,punctuation.section.inner-class.end.java,meta.method-call.java,punctuation.section.class.begin.bracket.curly.java,punctuation.section.class.end.bracket.curly.java,punctuation.section.method.begin.bracket.curly.java,punctuation.section.method.end.bracket.curly.java,punctuation.separator.period.java,punctuation.bracket.angle.java,punctuation.definition.annotation.java,meta.method.body.java',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'java modifier.import',
      scope: 'meta.method.java',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'java modifier.import',
      scope: 'storage.modifier.import.java,storage.type.java,storage.type.generic.java',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'java instanceof',
      scope: 'keyword.operator.instanceof.java',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'java variable.name',
      scope: 'meta.definition.variable.name.java',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'operator logical',
      scope: 'keyword.operator.logical',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'operator bitwise',
      scope: 'keyword.operator.bitwise',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'operator channel',
      scope: 'keyword.operator.channel',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'support.constant.property-value.scss',
      scope: 'support.constant.property-value.scss,support.constant.property-value.css',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'CSS/SCSS/LESS Operators',
      scope: 'keyword.operator.css,keyword.operator.scss,keyword.operator.less',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'css color standard name',
      scope:
        'support.constant.color.w3c-standard-color-name.css,support.constant.color.w3c-standard-color-name.scss',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'css comma',
      scope: 'punctuation.separator.list.comma.css',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'css attribute-name.id',
      scope: 'support.constant.color.w3c-standard-color-name.css',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'css property-name',
      scope: 'support.type.vendored.property-name.css',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'js/ts module',
      scope: 'support.module.node,support.type.object.module,support.module.node',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'entity.name.type.module',
      scope: 'entity.name.type.module',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'js variable readwrite',
      scope:
        'variable.other.readwrite,meta.object-literal.key,support.variable.property,support.variable.object.process,support.variable.object.node',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'js/ts json',
      scope: 'support.constant.json',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'js/ts Keyword',
      scope: [
        'keyword.operator.expression.instanceof',
        'keyword.operator.new',
        'keyword.operator.ternary',
        'keyword.operator.optional',
        'keyword.operator.expression.keyof',
      ],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'js/ts console',
      scope: 'support.type.object.console',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'js/ts support.variable.property.process',
      scope: 'support.variable.property.process',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'js console function',
      scope: 'entity.name.function,support.function.console',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'keyword.operator.misc.rust',
      scope: 'keyword.operator.misc.rust',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'keyword.operator.sigil.rust',
      scope: 'keyword.operator.sigil.rust',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'operator',
      scope: 'keyword.operator.delete',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'js dom',
      scope: 'support.type.object.dom',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'js dom variable',
      scope: 'support.variable.dom,support.variable.property.dom',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'keyword.operator',
      scope:
        'keyword.operator.arithmetic,keyword.operator.comparison,keyword.operator.decrement,keyword.operator.increment,keyword.operator.relational',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'C operator assignment',
      scope:
        'keyword.operator.assignment.c,keyword.operator.comparison.c,keyword.operator.c,keyword.operator.increment.c,keyword.operator.decrement.c,keyword.operator.bitwise.shift.c,keyword.operator.assignment.cpp,keyword.operator.comparison.cpp,keyword.operator.cpp,keyword.operator.increment.cpp,keyword.operator.decrement.cpp,keyword.operator.bitwise.shift.cpp',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Punctuation',
      scope: 'punctuation.separator.delimiter',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Other punctuation .c',
      scope: 'punctuation.separator.c,punctuation.separator.cpp',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'C type posix-reserved',
      scope: 'support.type.posix-reserved.c,support.type.posix-reserved.cpp',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'keyword.operator.sizeof.c',
      scope: 'keyword.operator.sizeof.c,keyword.operator.sizeof.cpp',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'python parameter',
      scope: 'variable.parameter.function.language.python',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'python type',
      scope: 'support.type.python',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'python logical',
      scope: 'keyword.operator.logical.python',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'pyCs',
      scope: 'variable.parameter.function.python',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'python block',
      scope:
        'punctuation.definition.arguments.begin.python,punctuation.definition.arguments.end.python,punctuation.separator.arguments.python,punctuation.definition.list.begin.python,punctuation.definition.list.end.python',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'python function-call.generic',
      scope: 'meta.function-call.generic.python',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'python placeholder reset to normal string',
      scope: 'constant.character.format.placeholder.other.python',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Operators',
      scope: 'keyword.operator',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Compound Assignment Operators',
      scope: 'keyword.operator.assignment.compound',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Compound Assignment Operators js/ts',
      scope: 'keyword.operator.assignment.compound.js,keyword.operator.assignment.compound.ts',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'Keywords',
      scope: 'keyword',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Namespaces',
      scope: 'entity.name.namespace',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Variables',
      scope: 'variable',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Variables',
      scope: 'variable.c',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Language variables',
      scope: 'variable.language',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Java Variables',
      scope: 'token.variable.parameter.java',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Java Imports',
      scope: 'import.storage.java',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Packages',
      scope: 'token.package.keyword',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Packages',
      scope: 'token.package',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Functions',
      scope: [
        'entity.name.function',
        'meta.require',
        'support.function.any-method',
        'variable.function',
      ],
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'Classes',
      scope: 'entity.name.type.namespace',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Classes',
      scope: 'support.class, entity.name.type.class',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Class name',
      scope: 'entity.name.class.identifier.namespace.type',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Class name',
      scope: ['entity.name.class', 'variable.other.class.js', 'variable.other.class.ts'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Class name php',
      scope: 'variable.other.class.php',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Type Name',
      scope: 'entity.name.type',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Keyword Control',
      scope: 'keyword.control',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Control Elements',
      scope: 'control.elements, keyword.operator.less',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Methods',
      scope: 'keyword.other.special-method',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'Storage',
      scope: 'storage',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Storage JS TS',
      scope: 'token.storage',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Source Js Keyword Operator Delete,source Js Keyword Operator In,source Js Keyword Operator Of,source Js Keyword Operator Instanceof,source Js Keyword Operator New,source Js Keyword Operator Typeof,source Js Keyword Operator Void',
      scope:
        'keyword.operator.expression.delete,keyword.operator.expression.in,keyword.operator.expression.of,keyword.operator.expression.instanceof,keyword.operator.new,keyword.operator.expression.typeof,keyword.operator.expression.void',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Java Storage',
      scope: 'token.storage.type.java',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Support',
      scope: 'support.function',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'Support type',
      scope: 'support.type.property-name',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: '[VSCODE-CUSTOM] toml support',
      scope:
        'support.type.property-name.toml, support.type.property-name.table.toml, support.type.property-name.array.toml',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Support type',
      scope: 'support.constant.property-value',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Support type',
      scope: 'support.constant.font-name',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Meta tag',
      scope: 'meta.tag',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Strings',
      scope: 'string',
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'Constant other symbol',
      scope: 'constant.other.symbol',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'Integers',
      scope: 'constant.numeric',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Constants',
      scope: 'constant',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Constants',
      scope: 'punctuation.definition.constant',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Tags',
      scope: 'entity.name.tag',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Attributes',
      scope: 'entity.other.attribute-name',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Attribute IDs',
      scope: 'entity.other.attribute-name.id',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'Attribute class',
      scope: 'entity.other.attribute-name.class.css',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Selector',
      scope: 'meta.selector',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Headings',
      scope: 'markup.heading',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Headings',
      scope: 'markup.heading punctuation.definition.heading, entity.name.section',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'Units',
      scope: 'keyword.other.unit',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Bold',
      scope: 'markup.bold,todo.bold',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Bold',
      scope: 'punctuation.definition.bold',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'markup Italic',
      scope: 'markup.italic, punctuation.definition.italic,todo.emphasis',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'emphasis md',
      scope: 'emphasis md',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown headings',
      scope: 'entity.name.section.markdown',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown heading Punctuation Definition',
      scope: 'punctuation.definition.heading.markdown',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'punctuation.definition.list.begin.markdown',
      scope: 'punctuation.definition.list.begin.markdown',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown heading setext',
      scope: 'markup.heading.setext',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Punctuation Definition Bold',
      scope: 'punctuation.definition.bold.markdown',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Inline Raw',
      scope: 'markup.inline.raw.markdown',
      settings: { foreground: theme.syntax.string },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Inline Raw',
      scope: 'markup.inline.raw.string.markdown',
      settings: { foreground: theme.syntax.string },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Inline Raw punctuation',
      scope: 'punctuation.definition.raw.markdown',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown List Punctuation Definition',
      scope: 'punctuation.definition.list.markdown',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Punctuation Definition String',
      scope: [
        'punctuation.definition.string.begin.markdown',
        'punctuation.definition.string.end.markdown',
        'punctuation.definition.metadata.markdown',
      ],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'beginning.punctuation.definition.list.markdown',
      scope: ['beginning.punctuation.definition.list.markdown'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Punctuation Definition Link',
      scope: 'punctuation.definition.metadata.markdown',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Underline Link/Image',
      scope: 'markup.underline.link.markdown,markup.underline.link.image.markdown',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Link Title/Description',
      scope: 'string.other.link.title.markdown,string.other.link.description.markdown',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: '[VSCODE-CUSTOM] Asciidoc Inline Raw',
      scope: 'markup.raw.monospace.asciidoc',
      settings: { foreground: theme.syntax.string },
    },
    {
      name: '[VSCODE-CUSTOM] Asciidoc Inline Raw Punctuation Definition',
      scope: 'punctuation.definition.asciidoc',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: '[VSCODE-CUSTOM] Asciidoc List Punctuation Definition',
      scope: 'markup.list.asciidoc',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: '[VSCODE-CUSTOM] Asciidoc underline link',
      scope: 'markup.link.asciidoc,markup.other.url.asciidoc',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: '[VSCODE-CUSTOM] Asciidoc link name',
      scope: 'string.unquoted.asciidoc,markup.other.url.asciidoc',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'Regular Expressions',
      scope: 'string.regexp',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'Embedded',
      scope: 'punctuation.section.embedded, variable.interpolation',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Embedded',
      scope: 'punctuation.section.embedded.begin,punctuation.section.embedded.end',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'illegal',
      scope: 'invalid.illegal',
      settings: { foreground: palette.pureWhite },
    },
    {
      name: 'illegal',
      scope: 'invalid.illegal.bad-ampersand.html',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'compatibility-rule-145',
      scope: 'invalid.illegal.unrecognized-tag.html',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Broken',
      scope: 'invalid.broken',
      settings: { foreground: palette.pureWhite },
    },
    {
      name: 'Deprecated',
      scope: 'invalid.deprecated',
      settings: { foreground: palette.pureWhite },
    },
    {
      name: 'html Deprecated',
      scope: 'invalid.deprecated.entity.other.attribute-name.html',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'Unimplemented',
      scope: 'invalid.unimplemented',
      settings: { foreground: palette.pureWhite },
    },
    {
      name: 'Source Json Meta Structure Dictionary Json > String Quoted Json',
      scope: 'source.json meta.structure.dictionary.json > string.quoted.json',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Source Json Meta Structure Dictionary Json > String Quoted Json > Punctuation String',
      scope: 'source.json meta.structure.dictionary.json > string.quoted.json > punctuation.string',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Source Json Meta Structure Dictionary Json > Value Json > String Quoted Json,source Json Meta Structure Array Json > Value Json > String Quoted Json,source Json Meta Structure Dictionary Json > Value Json > String Quoted Json > Punctuation,source Json Meta Structure Array Json > Value Json > String Quoted Json > Punctuation',
      scope:
        'source.json meta.structure.dictionary.json > value.json > string.quoted.json,source.json meta.structure.array.json > value.json > string.quoted.json,source.json meta.structure.dictionary.json > value.json > string.quoted.json > punctuation,source.json meta.structure.array.json > value.json > string.quoted.json > punctuation',
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'Source Json Meta Structure Dictionary Json > Constant Language Json,source Json Meta Structure Array Json > Constant Language Json',
      scope:
        'source.json meta.structure.dictionary.json > constant.language.json,source.json meta.structure.array.json > constant.language.json',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: '[VSCODE-CUSTOM] JSON Property Name',
      scope: 'support.type.property-name.json',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: '[VSCODE-CUSTOM] JSON Punctuation for Property Name',
      scope: 'support.type.property-name.json punctuation',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'laravel blade tag',
      scope: 'text.html.laravel-blade source.php.embedded.line.html entity.name.tag.laravel-blade',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'laravel blade @',
      scope: 'text.html.laravel-blade source.php.embedded.line.html support.constant.laravel-blade',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'use statement for other classes',
      scope:
        'support.other.namespace.use.php,support.other.namespace.use-as.php,entity.other.alias.php,meta.interface.php',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'error suppression',
      scope: 'keyword.operator.error-control.php',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'php instanceof',
      scope: 'keyword.operator.type.php',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'style double quoted array index normal begin',
      scope: 'punctuation.section.array.begin.php',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'style double quoted array index normal end',
      scope: 'punctuation.section.array.end.php',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'php illegal.non-null-typehinted',
      scope: 'invalid.illegal.non-null-typehinted.php',
      settings: { foreground: theme.syntax.invalid },
    },
    {
      name: 'php types',
      scope:
        'storage.type.php,meta.other.type.phpdoc.php,keyword.other.type.php,keyword.other.array.phpdoc.php',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'php call-function',
      scope: 'meta.function-call.php,meta.function-call.object.php,meta.function-call.static.php',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'php function-resets',
      scope:
        'punctuation.definition.parameters.begin.bracket.round.php,punctuation.definition.parameters.end.bracket.round.php,punctuation.separator.delimiter.php,punctuation.section.scope.begin.php,punctuation.section.scope.end.php,punctuation.terminator.expression.php,punctuation.definition.arguments.begin.bracket.round.php,punctuation.definition.arguments.end.bracket.round.php,punctuation.definition.storage-type.begin.bracket.round.php,punctuation.definition.storage-type.end.bracket.round.php,punctuation.definition.array.begin.bracket.round.php,punctuation.definition.array.end.bracket.round.php,punctuation.definition.begin.bracket.round.php,punctuation.definition.end.bracket.round.php,punctuation.definition.begin.bracket.curly.php,punctuation.definition.end.bracket.curly.php,punctuation.definition.section.switch-block.end.bracket.curly.php,punctuation.definition.section.switch-block.start.bracket.curly.php,punctuation.definition.section.switch-block.begin.bracket.curly.php,punctuation.definition.section.switch-block.end.bracket.curly.php',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'support php constants',
      scope: 'support.constant.core.rust',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'support php constants',
      scope:
        'support.constant.ext.php,support.constant.std.php,support.constant.core.php,support.constant.parser-token.php',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'php goto',
      scope: 'entity.name.goto-label.php,support.other.php',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'php logical/bitwise operator',
      scope:
        'keyword.operator.logical.php,keyword.operator.bitwise.php,keyword.operator.arithmetic.php',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'php regexp operator',
      scope: 'keyword.operator.regexp.php',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'php comparison',
      scope: 'keyword.operator.comparison.php',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'php heredoc/nowdoc',
      scope: 'keyword.operator.heredoc.php,keyword.operator.nowdoc.php',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'python function decorator @',
      scope: 'meta.function.decorator.python',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'python function support',
      scope: 'support.token.decorator.python,meta.function.decorator.identifier.python',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'parameter function js/ts',
      scope: 'function.parameter',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'brace function',
      scope: 'function.brace',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'parameter function ruby cs',
      scope: 'function.parameter.ruby, function.parameter.cs',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'constant.language.symbol.ruby',
      scope: 'constant.language.symbol.ruby',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'constant.language.symbol.hashkey.ruby',
      scope: 'constant.language.symbol.hashkey.ruby',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'rgb-value',
      scope: 'rgb-value',
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'rgb value',
      scope: 'inline-color-decoration rgb-value',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'rgb value less',
      scope: 'less rgb-value',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'sass selector',
      scope: 'selector.sass',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'ts primitive/builtin types',
      scope:
        'support.type.primitive.ts,support.type.builtin.ts,support.type.primitive.tsx,support.type.builtin.tsx',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'block scope',
      scope: 'block.scope.end,block.scope.begin',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'cs storage type',
      scope: 'storage.type.cs',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'cs local variable',
      scope: 'entity.name.variable.local.cs',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'compatibility-rule-189',
      scope: 'token.info-token',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'compatibility-rule-190',
      scope: 'token.warn-token',
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'compatibility-rule-191',
      scope: 'token.error-token',
      settings: { foreground: theme.syntax.invalid },
    },
    {
      name: 'compatibility-rule-192',
      scope: 'token.debug-token',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'String interpolation',
      scope: [
        'punctuation.definition.template-expression.begin',
        'punctuation.definition.template-expression.end',
        'punctuation.section.embedded',
      ],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Reset JavaScript string interpolation expression',
      scope: ['meta.template.expression'],
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Import module JS',
      scope: ['keyword.operator.module'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'js Flowtype',
      scope: ['support.type.type.flowtype'],
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'js Flow',
      scope: ['support.type.primitive'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'js class prop',
      scope: ['meta.property.object'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'js func parameter',
      scope: ['variable.parameter.function.js'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'js template literals begin',
      scope: ['keyword.other.template.begin'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'js template literals end',
      scope: ['keyword.other.template.end'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'js template literals variable braces begin',
      scope: ['keyword.other.substitution.begin'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'js template literals variable braces end',
      scope: ['keyword.other.substitution.end'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'js operator.assignment',
      scope: ['keyword.operator.assignment'],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'go operator',
      scope: ['keyword.operator.assignment.go'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'go operator',
      scope: ['keyword.operator.arithmetic.go', 'keyword.operator.address.go'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'c arithmetic',
      scope: ['keyword.operator.arithmetic.c', 'keyword.operator.arithmetic.cpp'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'Go package name',
      scope: ['entity.name.package.go'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'elm prelude',
      scope: ['support.type.prelude.elm'],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'elm constant',
      scope: ['support.constant.elm'],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'template literal',
      scope: ['punctuation.quasi.element'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'html/pug (jade) escaped characters and entities',
      scope: ['constant.character.entity'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'styling css pseudo-elements/classes to be able to differentiate from classes which are the same colour',
      scope: [
        'entity.other.attribute-name.pseudo-element',
        'entity.other.attribute-name.pseudo-class',
      ],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'Clojure globals',
      scope: ['entity.global.clojure'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Clojure symbols',
      scope: ['meta.symbol.clojure'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Clojure constants',
      scope: ['constant.keyword.clojure'],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'CoffeeScript Function Argument',
      scope: ['meta.arguments.coffee', 'variable.parameter.function.coffee'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Ini Default Text',
      scope: ['source.ini'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'Makefile prerequisities',
      scope: ['meta.scope.prerequisites.makefile'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Makefile text colour',
      scope: ['source.makefile'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Groovy import names',
      scope: ['storage.modifier.import.groovy'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Groovy Methods',
      scope: ['meta.method.groovy'],
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'Groovy Variables',
      scope: ['meta.definition.variable.name.groovy'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Groovy Inheritance',
      scope: ['meta.definition.class.inherited.classes.groovy'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'HLSL Semantic',
      scope: ['support.variable.semantic.hlsl'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'HLSL Types',
      scope: [
        'support.type.texture.hlsl',
        'support.type.sampler.hlsl',
        'support.type.object.hlsl',
        'support.type.object.rw.hlsl',
        'support.type.fx.hlsl',
        'support.type.object.hlsl',
      ],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'SQL Variables',
      scope: ['text.variable', 'text.bracketed'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'types',
      scope: ['support.type.swift', 'support.type.vb.asp'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'heading 1, keyword',
      scope: ['entity.name.function.xi'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'heading 2, callable',
      scope: ['entity.name.class.xi'],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'heading 3, property',
      scope: ['constant.character.character-class.regexp.xi'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'heading 4, type, class, interface',
      scope: ['constant.regexp.xi'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'heading 5, enums, preprocessor, constant, decorator',
      scope: ['keyword.control.xi'],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'heading 6, number',
      scope: ['invalid.xi'],
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'string',
      scope: ['beginning.punctuation.definition.quote.markdown.xi'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'comments',
      scope: ['beginning.punctuation.definition.list.markdown.xi'],
      settings: { foreground: theme.syntax.comment },
    },
    {
      name: 'link',
      scope: ['constant.character.xi'],
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'accent',
      scope: ['accent.xi'],
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'wikiword',
      scope: ['wikiword.xi'],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: "language operators like '+', '-' etc",
      scope: ['constant.other.color.rgb-value.xi'],
      settings: { foreground: palette.pureWhite },
    },
    {
      name: 'elements to dim',
      scope: ['punctuation.definition.tag.xi'],
      settings: { foreground: theme.syntax.comment },
    },
    {
      name: 'C++/C#',
      scope: [
        'entity.name.label.cs',
        'entity.name.scope-resolution.function.call',
        'entity.name.scope-resolution.function.definition',
      ],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'Markdown underscore-style headers',
      scope: [
        'entity.name.label.cs',
        'markup.heading.setext.1.markdown',
        'markup.heading.setext.2.markdown',
      ],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'meta.brace.square',
      scope: [' meta.brace.square'],
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Comments',
      scope: 'comment, punctuation.definition.comment',
      settings: { foreground: theme.syntax.comment },
    },
    {
      name: '[VSCODE-CUSTOM] Markdown Quote',
      scope: 'markup.quote.markdown',
      settings: { foreground: theme.syntax.comment },
    },
    {
      name: 'punctuation.definition.block.sequence.item.yaml',
      scope: 'punctuation.definition.block.sequence.item.yaml',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'compatibility-rule-248',
      scope: ['constant.language.symbol.elixir', 'constant.language.symbol.double-quoted.elixir'],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'compatibility-rule-249',
      scope: ['entity.name.variable.parameter.cs'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'compatibility-rule-250',
      scope: ['entity.name.variable.field.cs'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Deleted',
      scope: 'markup.deleted',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'Inserted',
      scope: 'markup.inserted',
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'Underline',
      scope: 'markup.underline',
      settings: { fontStyle: 'underline' },
    },
    {
      name: 'punctuation.section.embedded.begin.php',
      scope: ['punctuation.section.embedded.begin.php', 'punctuation.section.embedded.end.php'],
      settings: { foreground: palette.embeddedBoundary },
    },
    {
      name: 'support.other.namespace.php',
      scope: ['support.other.namespace.php'],
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Latex variable parameter',
      scope: ['variable.parameter.function.latex'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'variable.other.object',
      scope: ['variable.other.object'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'variable.other.constant.property',
      scope: ['variable.other.constant.property'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'entity.other.inherited-class',
      scope: ['entity.other.inherited-class'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'c variable readwrite',
      scope: 'variable.other.readwrite.c',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'php scope',
      scope:
        'entity.name.variable.parameter.php,punctuation.separator.colon.php,constant.other.php',
      settings: { foreground: theme.syntax.foreground },
    },
    {
      name: 'Assembly',
      scope: ['constant.numeric.decimal.asm.x86_64'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'compatibility-rule-263',
      scope: ['support.other.parenthesis.regexp'],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'compatibility-rule-264',
      scope: ['constant.character.escape'],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'compatibility-rule-265',
      scope: ['string.regexp'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'compatibility-rule-266',
      scope: ['log.info'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'compatibility-rule-267',
      scope: ['log.warning'],
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'compatibility-rule-268',
      scope: ['log.error'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'compatibility-rule-269',
      scope: 'keyword.operator.expression.is',
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'compatibility-rule-270',
      scope: 'entity.name.label',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'compatibility-rule-271',
      scope: ['support.class.math.block.environment.latex', 'constant.other.general.math.tex'],
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'compatibility-rule-272',
      scope: ['constant.character.math.tex'],
      settings: { foreground: theme.syntax.string },
    },
  ]);
}
export const nightFlatTextMateRules = createNightFlatTextMateRules(baseTheme, basePalette);
