import { createUniqueId, omit } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { Icon } from './Icon';

export interface SelectFieldProps extends JSX.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  error?: string;
  /** Inline is a compact, borderless select for bars and toolbars; its label stays small and muted. */
  variant?: 'field' | 'inline';
}

/** A native select with the same label, hint and error pattern as TextField. Pass option elements as children. */
export function SelectField(props: SelectFieldProps) {
  const generatedId = createUniqueId();
  const rest = omit(props, 'label', 'hint', 'error', 'variant', 'id', 'class', 'aria-describedby', 'aria-invalid', 'children');
  const id = () => typeof props.id === 'string' ? props.id : generatedId;
  const hintId = () => `${id()}-hint`;
  const errorId = () => `${id()}-error`;
  const describedBy = () => [props['aria-describedby'], props.hint ? hintId() : '', props.error ? errorId() : ''].filter(Boolean).join(' ') || undefined;
  return <div class={`plz-field plz-field--${props.variant ?? 'field'} ${props.class ?? ''}`}>
    <label class="plz-field__label" for={id()}>{props.label}</label>
    <div class="plz-field__control">
      <select {...rest} id={id()} class="plz-field__input plz-field__select" aria-describedby={describedBy()} aria-invalid={props.error ? 'true' : props['aria-invalid']}>{props.children}</select>
      <Icon name="chevron-down" size={16} class="plz-field__chevron" />
    </div>
    {props.hint && <p id={hintId()} class="plz-field__hint">{props.hint}</p>}
    {props.error && <p id={errorId()} class="plz-field__error">{props.error}</p>}
  </div>;
}
