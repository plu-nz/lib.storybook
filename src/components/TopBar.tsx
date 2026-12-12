import { omit } from 'solid-js';
import type { JSX } from '@solidjs/web';

export interface TopBarProps extends JSX.HTMLAttributes<HTMLElement> {
  /** Leading content, such as a title or a selector. It shrinks before the end slot does. */
  start?: JSX.Element;
  /** Trailing content, such as account links. */
  end?: JSX.Element;
}

/** A sticky page banner on the surface color with a bottom border and a safe-area inset. */
export function TopBar(props: TopBarProps) {
  const rest = omit(props, 'start', 'end', 'class', 'children');
  return <header {...rest} class={`plz-topbar ${props.class ?? ''}`}>
    <div class="plz-topbar__inner">
      <div class="plz-topbar__start">{props.start}</div>
      <div class="plz-topbar__end">{props.end}</div>
    </div>
  </header>;
}
