import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { Icon, type IconName } from './Icon';

export interface BottomNavItem {
  label: string;
  href: string;
  icon?: IconName;
  /** Marks the current page: aria-current="page" and the accent indicator. */
  current?: boolean;
  /** Lets an app navigate without a reload; call preventDefault to cancel the native navigation. */
  onClick?: (event: MouseEvent) => void;
}
export interface BottomNavProps {
  /** Accessible name of the navigation landmark. */
  label: string;
  items: BottomNavItem[];
  class?: string;
}

/** Fixed bottom navigation: icon above the label on narrow screens, inline on wide ones. */
export function BottomNav(props: BottomNavProps) {
  return <nav class={`plz-bottomnav ${props.class ?? ''}`} aria-label={props.label}>
    <div class="plz-bottomnav__inner">
      <For each={props.items}>{item => <a class="plz-bottomnav__item" href={item.href} aria-current={item.current ? 'page' : undefined} onClick={event => item.onClick?.(event)}>
        <Show when={item.icon}>{name => <Icon name={name()} size={20}/>}</Show>
        <span>{item.label}</span>
      </a>}</For>
    </div>
  </nav>;
}
