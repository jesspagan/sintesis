export type TokenTree = { [key: string]: unknown }

const ALIAS_PATTERN = /^\{(.+)\}$/

/** Looks a dot path up in a nested tree, or as a literal key in a flat `{ "a.b.c": value }` map. */
function resolvePath(path: string, tree: TokenTree): unknown {
  if (Object.hasOwn(tree, path)) return tree[path]
  return path.split('.').reduce<unknown>((node, key) => {
    return typeof node === 'object' && node !== null ? (node as TokenTree)[key] : undefined
  }, tree)
}

/** Resolves a DTCG-style `{group.token}` alias against one or more token trees, checked in order. */
export function resolveToken(ref: string, ...trees: TokenTree[]): string {
  return resolveAlias(ref, trees, new Set())
}

function resolveAlias(ref: string, trees: TokenTree[], seen: Set<string>): string {
  const match = ALIAS_PATTERN.exec(ref.trim())
  if (!match) return ref

  const path = match[1]
  if (seen.has(path)) {
    throw new Error(`Cyclic token reference: ${[...seen, path].join(' -> ')}`)
  }
  seen.add(path)

  for (const tree of trees) {
    const value = resolvePath(path, tree)
    if (value !== undefined) {
      return typeof value === 'string' ? resolveAlias(value, trees, seen) : String(value)
    }
  }
  throw new Error(`Unresolved token reference: ${ref}`)
}

const HEX_PATTERN = /^#?([0-9a-fA-F]{6})([0-9a-fA-F]{2})?$/

type Rgba = [number, number, number, number]

function hexToRgba(hex: string): Rgba {
  const match = HEX_PATTERN.exec(hex.trim())
  if (!match) {
    throw new Error(`Invalid hex color: ${hex}`)
  }
  const value = parseInt(match[1], 16)
  const alpha = match[2] === undefined ? 1 : parseInt(match[2], 16) / 255
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255, alpha]
}

/**
 * Alpha-composites a (possibly translucent) color over an opaque one, per CSS source-over.
 * Channels stay fractional: rounding to 8 bits first can fail a pair that truly passes.
 */
function composite([r, g, b, alpha]: Rgba, [br, bg, bb]: Rgba): Rgba {
  const blend = (top: number, bottom: number) => top * alpha + bottom * (1 - alpha)
  return [blend(r, br), blend(g, bg), blend(b, bb), 1]
}

function srgbChannelToLinear(channel: number): number {
  const normalized = channel / 255
  return normalized <= 0.03928 ? normalized / 12.92 : Math.pow((normalized + 0.055) / 1.055, 2.4)
}

function relativeLuminance([r, g, b]: Rgba): number {
  const [lr, lg, lb] = [r, g, b].map(srgbChannelToLinear)
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
}

/**
 * WCAG 2.x contrast ratio between two sRGB hex colors, per https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio.
 * Accepts `#rrggbbaa`: a translucent foreground is composited over the background, and a
 * translucent background over `backdrop` (the opaque surface underneath it), which is then required.
 */
export function contrastRatio(foregroundHex: string, backgroundHex: string, backdropHex?: string): number {
  let background = hexToRgba(backgroundHex)
  if (background[3] < 1) {
    if (backdropHex === undefined) {
      throw new Error(`Translucent background ${backgroundHex} needs a backdrop color`)
    }
    const backdrop = hexToRgba(backdropHex)
    if (backdrop[3] < 1) {
      throw new Error(`Backdrop ${backdropHex} must be opaque`)
    }
    background = composite(background, backdrop)
  }
  const foreground = composite(hexToRgba(foregroundHex), background)

  const luminanceA = relativeLuminance(foreground)
  const luminanceB = relativeLuminance(background)
  const [lighter, darker] = luminanceA > luminanceB ? [luminanceA, luminanceB] : [luminanceB, luminanceA]
  return (lighter + 0.05) / (darker + 0.05)
}

/** Parses a manifest ratio like "3:1" into its numeric threshold (3). */
export function parseRequiredRatio(ratio: string): number {
  const numerator = Number(ratio.split(':')[0])
  if (!Number.isFinite(numerator) || numerator <= 0) {
    throw new Error(`Invalid contrast ratio: ${ratio}`)
  }
  return numerator
}

export type ContrastCheck = {
  path: string
  background: string
  foreground: string
  required: string
  /** Opaque surface under a translucent background. */
  backdrop?: string
  /** Stricter ratio for high-contrast themes; falls back to `required`. */
  requiredHighContrast?: string
}

function isContrastCheck(node: unknown): node is Omit<ContrastCheck, 'path'> {
  const check = node as TokenTree
  return (
    typeof node === 'object' &&
    node !== null &&
    typeof check.background === 'string' &&
    typeof check.foreground === 'string' &&
    typeof check.required === 'string'
  )
}

/**
 * Recursively finds every {background, foreground, required} leaf in a manifest, at any
 * nesting depth, so the manifest's grouping can change without the checks needing an update.
 */
export function collectContrastChecks(manifest: TokenTree, path: string[] = []): ContrastCheck[] {
  if (isContrastCheck(manifest)) {
    // Optional fields are checked here, not in isContrastCheck, so a typo such as an
    // unquoted `requiredHighContrast: 7` names the entry instead of failing later
    for (const field of ['backdrop', 'requiredHighContrast'] as const) {
      if (manifest[field] !== undefined && typeof manifest[field] !== 'string') {
        throw new Error(`Contrast check ${path.join('.')}: ${field} must be a string, got ${JSON.stringify(manifest[field])}`)
      }
    }
    return [{ ...manifest, path: path.join('.') }]
  }
  return Object.entries(manifest).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null ? collectContrastChecks(value as TokenTree, [...path, key]) : [],
  )
}
