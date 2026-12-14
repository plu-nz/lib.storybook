import { omit } from 'solid-js';
import type { JSX } from '@solidjs/web';

export type KbdProps = JSX.HTMLAttributes<HTMLElement>;

/** A keyboard key cap, such as `/` or `Esc`. */
export function Kbd(props: KbdProps) {
  const rest = omit(props, 'class', 'children');
  return <kbd {...rest} class={`plz-kbd ${props.class ?? ''}`}>{props.children}</kbd>;
}
