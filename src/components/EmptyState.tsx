import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { Icon, type IconName } from './Icon';

export interface EmptyStateProps {
  /** The message. */
  children: JSX.Element;
  title?: string;
  icon?: IconName;
  /** An optional button or link under the message. */
  action?: JSX.Element;
  class?: string;
}
/** Explains an empty list and what to do next. */
export function EmptyState(props: EmptyStateProps) {
  return <div class={`plz-empty ${props.class ?? ''}`}>
    <Show when={props.icon}>{name => <span class="plz-iconbox"><Icon name={name()} size={20}/></span>}</Show>
    <Show when={props.title}><p class="plz-empty__title">{props.title}</p></Show>
    <div class="plz-empty__message">{props.children}</div>
    <Show when={props.action}><div class="plz-empty__action">{props.action}</div></Show>
  </div>;
}
