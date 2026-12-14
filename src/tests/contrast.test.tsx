import { describe, expect, it } from 'vitest';

type NodeFs = { readFileSync(path: string, encoding: 'utf8'): string };
// The Vitest CSS pipeline blanks imported stylesheets and the project ships no Node types, so read the file through the runtime.
const fs = (globalThis as unknown as { process: { getBuiltinModule(id: 'node:fs'): NodeFs } }).process.getBuiltinModule('node:fs');
const css = fs.readFileSync('src/styles.css', 'utf8');

// Resolves the real tokens of both modes from src/styles.css and checks WCAG contrast of the pairs the components use.

function declarations(block: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of block.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) out[m[1]!] = m[2]!.trim();
  return out;
}
function blockAfter(opener: string): string {
  const start = css.indexOf(opener);
  if (start === -1) throw new Error(`missing ${opener}`);
  const open = css.indexOf('{', start);
  return css.slice(open + 1, css.indexOf('}', open));
}
const dark = declarations(blockAfter('.plz-theme{'));
const lightOverrides = declarations(blockAfter('.plz-theme[data-plz-mode=light]'));
const systemOverrides = declarations(blockAfter('prefers-color-scheme:light){.plz-theme[data-plz-mode=system]'));
const light = { ...dark, ...lightOverrides };

function resolve(tokens: Record<string, string>, name: string): string {
  let value = tokens[name];
  for (let i = 0; i < 6 && value?.startsWith('var('); i++) value = tokens[value.slice(4, -1).trim()];
  if (!value || !/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`cannot resolve ${name}: ${value}`);
  return value;
}
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background, minimum]. 4.5 for text, 3 for component boundaries, state graphics and the focus ring.
const PAIRS: [string, string, number][] = [
  ['--plz-text', '--plz-bg', 4.5], ['--plz-text', '--plz-surface', 4.5], ['--plz-text', '--plz-raised', 4.5], ['--plz-text', '--plz-line', 4.5],
  ['--plz-muted', '--plz-bg', 4.5], ['--plz-muted', '--plz-surface', 4.5], ['--plz-muted', '--plz-raised', 4.5],
  ['--plz-green-text', '--plz-bg', 4.5], ['--plz-green-text', '--plz-surface', 4.5],
  ['--plz-yellow-text', '--plz-bg', 4.5], ['--plz-yellow-text', '--plz-surface', 4.5],
  ['--plz-blue-text', '--plz-bg', 4.5], ['--plz-blue-text', '--plz-surface', 4.5],
  ['--plz-red-text', '--plz-bg', 4.5], ['--plz-red-text', '--plz-surface', 4.5],
  // Toggle: off border and thumb (muted, because subtle is 2.98:1 on the light page), on track and thumb. Filter chips sit on the surface and carry a text label, so their subtle border is not the only cue.
  ['--plz-subtle', '--plz-surface', 3],
  ['--plz-muted', '--plz-bg', 3], ['--plz-muted', '--plz-surface', 3],
  ['--plz-green-text', '--plz-surface', 3], ['--plz-surface', '--plz-green-text', 3],
  // Alert edges, steps and meters on the surface.
  ['--plz-blue-text', '--plz-surface', 3], ['--plz-yellow-text', '--plz-surface', 3], ['--plz-red-text', '--plz-surface', 3],
  ['--plz-focus', '--plz-bg', 3], ['--plz-focus', '--plz-surface', 3],
];

describe('theme tokens', () => {
  it('keeps the system-preference block equal to the light mode block', () => {
    expect(systemOverrides).toEqual(lightOverrides);
  });
});

describe.each([['dark', dark], ['light', light]] as const)('contrast, %s mode', (_name, tokens) => {
  it.each(PAIRS)('%s on %s is at least %s:1', (fg, bg, min) => {
    expect(contrast(resolve(tokens, fg), resolve(tokens, bg))).toBeGreaterThanOrEqual(min);
  });
});
