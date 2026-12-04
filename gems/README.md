# Gems

Each gem is an extension of an existing, open-source design system, used to explore how to engineer extensions: what layer to extend at, how to stay in step with the base system's themes, and how to know what an extension changed.

A gem is named for a gemstone and records three things:

- **Base system** — the design system it extends, pinned as a peer dependency.
- **Layer** — what it extends: tokens, components, or design files.
- **Idea** — the one-line brand or product idea that decides its values.

| Gem | Base system | Layer | Idea |
| --- | --- | --- | --- |
| [Onyx](onyx/README.md) | [GitHub Primer](https://primer.style) (`@primer/primitives`) | Tokens | Primer in monochrome: the accent is ink |

Candidates for later gems, not yet started: IBM Carbon (themes built in from the start, React and Web Components) and Adobe Spectrum 2 (the most omnichannel; see [omnichannel-design-systems](../research/omnichannel-design-systems.md)).

Findings that hold across gems go in [extending-design-systems](../research/extending-design-systems.md).
