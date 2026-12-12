import { Show } from 'solid-js';
import { Dynamic } from '@solidjs/web';
import type { JSX } from '@solidjs/web';
import { Icon, type IconName } from './Icon';

export interface CardHeaderProps {
  title: string;
  description?: string;
  /** Shows the icon in an outlined box before the title. */
  icon?: IconName;
  /** Content aligned to the end, such as a Badge. */
  aside?: JSX.Element;
  /** Heading level of the title. */
  level?: 2 | 3;
  /** Id of the heading, so a Card can name itself with aria-labelledby. */
  id?: string;
  class?: string;
}

/** A section heading inside a Card. */
export function CardHeader(props: CardHeaderProps) {
  return <div class={`plz-cardheader ${props.class ?? ''}`}>
    <Show when={props.icon}>{name => <span class="plz-iconbox"><Icon name={name()} size={20}/></span>}</Show>
    <div class="plz-cardheader__text">
      <Dynamic component={`h${props.level ?? 2}`} id={props.id} class="plz-cardheader__title">{props.title}</Dynamic>
      <Show when={props.description}><p class="plz-cardheader__description">{props.description}</p></Show>
    </div>
    <Show when={props.aside}><div class="plz-cardheader__aside">{props.aside}</div></Show>
  </div>;
}
