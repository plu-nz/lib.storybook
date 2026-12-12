export interface AvatarProps {
  /** A name or an email address; the initials are derived from it. */
  name: string;
  size?: 'sm' | 'md';
  /** Avatars are decorative by default because the name is usually shown next to them. */
  label?: string;
  class?: string;
}

export function initials(name: string): string {
  const text = name.trim();
  if (!text) return '?';
  const words = (text.includes('@') ? text.split('@')[0] : text).split(/[\s._-]+/).filter(Boolean);
  const letters = words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? text).slice(0, 2);
  return letters.toUpperCase();
}

/** A circle (a square in the square shape) with initials. */
export function Avatar(props: AvatarProps) {
  return <span class={`plz-avatar plz-avatar--${props.size ?? 'md'} ${props.class ?? ''}`} aria-hidden={props.label ? undefined : 'true'} role={props.label ? 'img' : undefined} aria-label={props.label}>{initials(props.name)}</span>;
}
