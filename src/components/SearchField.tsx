import { omit, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { Icon } from './Icon';

export interface SearchFieldProps extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onInput' | 'type' | 'aria-label'> {
  /** Accessible name. The field shows no visible label, only the placeholder. */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Accessible name of the clear button. */
  clearLabel: string;
}

/** A search box with a leading icon and a clear button (also cleared by Escape). Controlled through value and onValueChange; focus returns to the input after clearing. */
export function SearchField(props: SearchFieldProps) {
  let input!: HTMLInputElement;
  const rest = omit(props, 'label', 'value', 'onValueChange', 'clearLabel', 'class', 'onKeyDown');
  const clear = () => { props.onValueChange(''); input.focus(); };
  return <div class={`plz-search ${props.class ?? ''}`}>
    <Icon name="search" size={18} class="plz-search__icon" />
    <input {...rest} ref={input} type="search" class="plz-field__input plz-search__input" aria-label={props.label} value={props.value}
      onInput={event => props.onValueChange(event.currentTarget.value)}
      onKeyDown={event => { if (typeof props.onKeyDown === 'function') props.onKeyDown(event); if (event.key === 'Escape' && props.value && !event.defaultPrevented) { event.preventDefault(); clear(); } }} />
    <Show when={props.value}>
      <button type="button" class="plz-search__clear" aria-label={props.clearLabel} onClick={clear}><Icon name="x" size={16} /></button>
    </Show>
  </div>;
}
