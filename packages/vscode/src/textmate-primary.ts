import { oneDarkVividNights as baseTheme } from '@one-dark-vivid-nights/core';
import type { ThemeRoles } from '@one-dark-vivid-nights/core';
import type { TextMateRule } from './textmate.ts';

/**
 * Primary-language refinements appended after the reviewed compatibility matrix.
 * YAML scopes come from the installed Red Hat grammar; Vue and XML scopes follow the
 * standard VS Code extension grammars and are covered by fixture inspection.
 */
export function createPrimaryLanguageTextMateRules(theme: ThemeRoles): readonly TextMateRule[] {
  return Object.freeze([
    {
      name: 'cpp-wordlike-operators',
      scope: ['keyword.operator.wordlike', 'keyword.operator.wordlike keyword.operator'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'git-commit-long-subject',
      scope: [
        'invalid.deprecated.line-too-long.git-commit',
        'invalid.illegal.line-too-long.git-commit',
      ],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'git-commit-changed',
      scope: 'markup.changed.git-commit',
      settings: { foreground: theme.syntax.type },
    },
    {
      name: 'git-commit-inserted',
      scope: 'markup.inserted.git-commit',
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'git-commit-deleted',
      scope: 'markup.deleted.git-commit',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'javascript-readwrite-variables',
      scope: 'variable.other.readwrite.js',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'javascript-parameters',
      scope: 'variable.parameter.function.js',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'javascript-functions',
      scope: 'entity.name.function.js',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'javascript-import-expressions',
      scope: 'keyword.operator.expression.import.js',
      settings: { foreground: theme.syntax.function },
    },
    {
      name: 'scss-selectors',
      scope: ['entity.other.attribute-name.class.scss', 'entity.other.attribute-name.id.scss'],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'scss-properties',
      scope: ['support.type.property-name.scss', 'support.type.vendored.property-name.scss'],
      settings: { foreground: theme.syntax.operator },
    },
    {
      name: 'scss-values',
      scope: ['support.constant.property-value.scss', 'constant.numeric.scss'],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'scss-at-rules',
      scope: ['keyword.control.at-rule.scss', 'keyword.control.directive.scss'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'toml-properties',
      scope: [
        'support.type.property-name.toml',
        'support.type.property-name.table.toml',
        'support.type.property-name.array.toml',
      ],
      settings: { foreground: theme.syntax.property },
    },
    {
      name: 'toml-strings',
      scope: ['string.quoted.basic.toml', 'string.quoted.literal.toml'],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'toml-constants',
      scope: [
        'constant.numeric.toml',
        'constant.language.boolean.toml',
        'constant.language.datetime.toml',
      ],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'toml-comments',
      scope: 'comment.line.number-sign.toml',
      settings: { foreground: theme.syntax.comment },
    },
    {
      name: 'yaml-properties',
      scope: 'entity.name.tag.yaml',
      settings: { foreground: theme.syntax.property },
    },
    {
      name: 'yaml-strings',
      scope: [
        'string.quoted.double.yaml',
        'string.quoted.single.yaml',
        'string.unquoted.plain.out.yaml',
      ],
      settings: { foreground: theme.syntax.string },
    },
    {
      name: 'yaml-constants',
      scope: [
        'constant.language.boolean.yaml',
        'constant.language.null.yaml',
        'constant.numeric.float.yaml',
        'constant.numeric.integer.yaml',
      ],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'yaml-directives',
      scope: ['keyword.other.directive.yaml.yaml', 'keyword.other.directive.tag.yaml'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'yaml-aliases',
      scope: 'variable.other.alias.yaml',
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'vue-tags',
      scope: ['entity.name.tag.vue', 'entity.name.tag.other.vue'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'vue-attributes',
      scope: ['entity.other.attribute-name.vue', 'entity.other.attribute-name.id.vue'],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'vue-directives',
      scope: ['entity.other.attribute-name.directive.vue', 'keyword.directive.vue'],
      settings: { foreground: theme.syntax.keyword },
    },
    {
      name: 'xml-tags',
      scope: ['entity.name.tag.xml', 'entity.name.tag.other.xml'],
      settings: { foreground: theme.syntax.variable },
    },
    {
      name: 'xml-attributes',
      scope: ['entity.other.attribute-name.xml', 'entity.other.attribute-name.id.xml'],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'xml-entities',
      scope: ['constant.character.entity.xml', 'punctuation.definition.entity.xml'],
      settings: { foreground: theme.syntax.constant },
    },
    {
      name: 'xml-comments',
      scope: 'comment.block.xml',
      settings: { foreground: theme.syntax.comment },
    },
  ]);
}
export const primaryLanguageTextMateRules = createPrimaryLanguageTextMateRules(baseTheme);
