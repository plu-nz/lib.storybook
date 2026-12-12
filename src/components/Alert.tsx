import { omit, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';

export interface AlertProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Error is announced at once (role alert); info and success are polite (role status). */
  tone?: 'info' | 'success' | 'error';
  title?: string;
}
/** A notice or form error with a colored edge. */
export function Alert(props: AlertProps) {
  const tone = () => props.tone ?? 'info';
  const rest = omit(props, 'tone', 'title', 'class', 'children', 'role');
  return <div {...rest} role={tone() === 'error' ? 'alert' : 'status'} class={`plz-alert plz-alert--${tone()} ${props.class ?? ''}`}>
    <Show when={props.title}><p class="plz-alert__title">{props.title}</p></Show>
    <div class="plz-alert__body">{props.children}</div>
  </div>;
}
