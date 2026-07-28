# Provenance

One Dark Vivid Nights is an independent theme by luisr-carrillo. This document records
where its visual decisions come from and what role each reference plays.

## Upstream inspiration

- **Atom One Dark** (GitHub, MIT): the original One Dark concept and palette lineage
  that every later One Dark derivative builds on. Consulted as design inspiration only;
  no Atom source material is copied into this repository.
- **Binaryify One Dark Pro** (Binaryify, MIT): the conceptual and color reference for
  the vivid syntax relationships. The approved vivid syntax colors correspond to
  [One Dark Pro 3.19.0](https://github.com/Binaryify/OneDark-Pro/tree/6305452802975b158e34dfe634de02153bdcc34a)
  at immutable revision `6305452802975b158e34dfe634de02153bdcc34a`, variant
  `One Dark Pro Vivid`. The Vivid Nights surface direction is informed by One Dark Pro
  Max and `onedark.nvim` Darker; no source from those comparison themes was copied.

One Dark Pro is not a package dependency. Upstream source, theme files, and selector
lists are never fetched during deterministic builds, and this project independently
authors its own TextMate and semantic-token rules rather than copying One Dark Pro's
historical rule list.

## The previous repository

The earlier `one-dark-vivid-nights-OLD` project initially served this repository as a
documented color reference and source of visual evidence. Phase 3 installed review found
that an independently reconstructed compact selector set did not preserve the expected
syntax across file types. By explicit user direction, the old generated syntax behavior
was then used to create a tracked symbolic compatibility matrix. Its selector order is
retained, but raw colors are replaced by new core role references, the retired second
comment shade is normalized to `#7f848e`, and no old architecture, tooling, runtime code,
or build dependency is carried over.

## Independence and branding

The product name is `One Dark Vivid Nights`. Neither Atom One Dark nor Binaryify One
Dark Pro publishes, co-publishes, or endorses this project. Original One Dark Pro
branding appears only where attribution requires it. Binaryify's MIT notice is retained
in `LICENSE` and `NOTICE.md` because the vivid syntax color data is substantially
adapted from One Dark Pro.
