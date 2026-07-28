import { describe, expect, it } from 'vitest';
import { oneDarkVividNights as theme } from '../packages/core/src/theme.ts';
import { syntaxConcepts as vscodeConcepts } from '../packages/vscode/src/concepts.ts';
import { syntaxConcepts as zedConcepts } from '../packages/zed/src/concepts.ts';
import { createThemeFamily } from '../packages/zed/src/theme-family.ts';

type DivergenceClass = 'approved-divergence' | 'platform-constraint';

interface ParityDivergence {
  readonly classification: DivergenceClass;
  readonly rationale: string;
  readonly evidence: string;
  readonly owner: 'theme-maintainer' | 'zed-platform';
}

const parityKey = (fixture: string, marker: string): string => `${fixture}:${marker}`;

const parityDivergences = {
  [parityKey('typescript.ts', 'Member')]: {
    classification: 'platform-constraint',
    rationale: 'Tree-sitter classifies TypeScript enum members as properties without semantics.',
    evidence: 'Zed crates/grammars/src/typescript/highlights.scm',
    owner: 'zed-platform',
  },
  [parityKey('typescript.ts', 'import')]: {
    classification: 'platform-constraint',
    rationale: 'Zed groups import and export under keyword.import with keyword fallback.',
    evidence: 'Zed crates/grammars/src/typescript/highlights.scm',
    owner: 'zed-platform',
  },
  [parityKey('typescript.ts', 'OPERATOR_TOKEN')]: {
    classification: 'approved-divergence',
    rationale: 'Phase 1 approved neutral operators for a lower-noise Zed presentation.',
    evidence: 'openspec/changes/add-zed-theme/verification/phase-1.md',
    owner: 'theme-maintainer',
  },
  [parityKey('README.md', 'Fixture Link')]: {
    classification: 'approved-divergence',
    rationale: 'The user approved blue Zed Markdown links and task-list checkboxes.',
    evidence: 'phase-2 review decision',
    owner: 'theme-maintainer',
  },
  [parityKey('styles.css', '--accent')]: {
    classification: 'platform-constraint',
    rationale: 'The Zed CSS query emits variable for custom properties and property otherwise.',
    evidence: 'Zed crates/grammars/src/css/highlights.scm',
    owner: 'zed-platform',
  },
  [parityKey('styles.css', 'position')]: {
    classification: 'platform-constraint',
    rationale:
      'The user accepts red CSS properties because Zed shares one property capture across languages.',
    evidence: 'Zed crates/grammars/src/css/highlights.scm; phase-2 review decision',
    owner: 'zed-platform',
  },
} satisfies Record<string, ParityDivergence>;

describe('cross-adapter syntax parity', () => {
  it('requires every color mismatch to have current evidence and an owner', () => {
    const vscodeByKey = new Map(
      vscodeConcepts.map((concept) => [parityKey(concept.fixture, concept.marker), concept]),
    );
    const zedByKey = new Map(
      zedConcepts.map((concept) => [parityKey(concept.fixture, concept.marker), concept]),
    );
    const syntax = createThemeFamily().themes[0]!.style.syntax ?? {};
    const observedDivergences = new Set<string>();

    expect(new Set(zedByKey.keys())).toEqual(new Set(vscodeByKey.keys()));

    for (const [key, vscodeConcept] of vscodeByKey) {
      const zedConcept = zedByKey.get(key)!;
      const vscodeColor = `${theme.syntax[vscodeConcept.role]}ff`;
      const zedColor = syntax[zedConcept.capture]?.color;
      const divergence = parityDivergences[key as keyof typeof parityDivergences];

      expect(zedColor, `${key} must resolve through ${zedConcept.capture}`).toBeDefined();
      if (zedColor === vscodeColor) {
        expect(divergence, `${key} has a stale parity exception`).toBeUndefined();
      } else {
        expect(divergence, `${key} needs an approved parity exception`).toBeDefined();
        expect(divergence?.rationale.length).toBeGreaterThan(0);
        expect(divergence?.evidence.length).toBeGreaterThan(0);
        expect(divergence?.owner.length).toBeGreaterThan(0);
        observedDivergences.add(key);
      }
    }

    expect(observedDivergences).toEqual(new Set(Object.keys(parityDivergences)));
    expect(
      Object.entries(parityDivergences)
        .filter(([, divergence]) => divergence.classification === 'approved-divergence')
        .map(([key]) => key),
    ).toEqual([
      parityKey('typescript.ts', 'OPERATOR_TOKEN'),
      parityKey('README.md', 'Fixture Link'),
    ]);
  });
});
