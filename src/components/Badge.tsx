import { omit } from 'solid-js';
import type { JSX } from '@solidjs/web';

export interface BadgeProps extends JSX.HTMLAttributes<HTMLSpanElement> {
  /** Neutral is muted text; accent uses the Theme accent. */
  tone?: 'neutral' | 'accent';
}
/** A small outlined pill for status or counts. */
export function Badge(props: BadgeProps) {
  const rest = omit(props, 'tone', 'class', 'children');
  return <span {...rest} class={`plz-badge plz-badge--${props.tone ?? 'neutral'} ${props.class ?? ''}`}>{props.children}</span>;
}
