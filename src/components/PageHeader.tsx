import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';

export interface PageHeaderProps {
  title: string;
  /** Small uppercase line above the title, marked with an accent dot. */
  eyebrow?: string;
  description?: string;
  /** Buttons or links aligned to the end of the header. */
  actions?: JSX.Element;
  /** A back link, rendered above the eyebrow. */
  back?: JSX.Element;
  class?: string;
}

/** The title block of a page: optional back link, eyebrow, h1, description and actions. */
export function PageHeader(props: PageHeaderProps) {
  return <header class={`plz-pageheader ${props.class ?? ''}`}>
    {props.back}
    <div class="plz-pageheader__row">
      <div class="plz-pageheader__text">
        <Show when={props.eyebrow}><p class="plz-eyebrow"><span class="plz-eyebrow__dot" aria-hidden="true"/>{props.eyebrow}</p></Show>
        <h1 class="plz-pageheader__title">{props.title}</h1>
        <Show when={props.description}><p class="plz-pageheader__description">{props.description}</p></Show>
      </div>
      <Show when={props.actions}><div class="plz-pageheader__actions">{props.actions}</div></Show>
    </div>
  </header>;
}
