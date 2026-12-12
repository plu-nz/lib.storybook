import { omit, Show } from 'solid-js';
import { Dynamic } from '@solidjs/web';
import type { JSX } from '@solidjs/web';

export interface ListProps extends JSX.HTMLAttributes<HTMLUListElement> {}
/** A divided list of ListRow items. */
export function List(props: ListProps) {
  const rest = omit(props, 'class', 'children');
  return <ul {...rest} class={`plz-list ${props.class ?? ''}`}>{props.children}</ul>;
}

export interface ListRowProps {
  /** An icon box, thumbnail or Avatar. */
  leading?: JSX.Element;
  title: JSX.Element;
  /** Secondary lines under the title. */
  description?: JSX.Element;
  detail?: JSX.Element;
  /** Free trailing content, such as a Badge. It replaces value and caption. */
  trailing?: JSX.Element;
  /** A prominent trailing value and a small caption under it. */
  value?: JSX.Element;
  caption?: JSX.Element;
  /** With href the row is a link; with only onClick it is a button; otherwise static. */
  href?: string;
  onClick?: (event: MouseEvent) => void;
  class?: string;
}

/** One list item: leading slot, title and description lines, trailing slot. */
export function ListRow(props: ListRowProps) {
  const tag = () => props.href !== undefined ? 'a' : props.onClick ? 'button' : 'div';
  return <li class="plz-list__item">
    <Dynamic component={tag()} class={`plz-row ${tag() === 'div' ? '' : 'plz-row--interactive'} ${props.class ?? ''}`} href={props.href} type={tag() === 'button' ? 'button' : undefined} onClick={props.onClick}>
      <Show when={props.leading}><span class="plz-row__leading">{props.leading}</span></Show>
      <span class="plz-row__text">
        <span class="plz-row__title">{props.title}</span>
        <Show when={props.description}><span class="plz-row__description">{props.description}</span></Show>
        <Show when={props.detail}><span class="plz-row__description">{props.detail}</span></Show>
      </span>
      <Show when={props.trailing} fallback={<Show when={props.value !== undefined || props.caption}><span class="plz-row__trailing plz-row__end"><Show when={props.value !== undefined}><strong class="plz-row__value">{props.value}</strong></Show><Show when={props.caption}><span class="plz-row__caption">{props.caption}</span></Show></span></Show>}><span class="plz-row__trailing">{props.trailing}</span></Show>
    </Dynamic>
  </li>;
}
