import { createUniqueId, omit } from 'solid-js';
import type { JSX } from '@solidjs/web';

export interface NumberStepperProps extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'value' | 'min' | 'max' | 'step' | 'type'> {
  label: string;
  /** Accessible names of the two buttons. */
  decrementLabel: string;
  incrementLabel: string;
  /** The current value as text, so an empty field stays empty. */
  value: string | number;
  /** Called with the new text value from typing and from the buttons. */
  onValueChange?: (value: string) => void;
  /** A negative min, or no min, allows negative values. */
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
  error?: string;
}

/** A numeric input with minus and plus buttons. The buttons keep the value inside min and max. */
export function NumberStepper(props: NumberStepperProps) {
  const generatedId = createUniqueId();
  const rest = omit(props, 'label', 'decrementLabel', 'incrementLabel', 'value', 'onValueChange', 'min', 'max', 'step', 'hint', 'error', 'id', 'class', 'aria-describedby', 'aria-invalid', 'onInput');
  const id = () => typeof props.id === 'string' ? props.id : generatedId;
  const hintId = () => `${id()}-hint`;
  const errorId = () => `${id()}-error`;
  const step = () => props.step ?? 1;
  const describedBy = () => [props['aria-describedby'], props.hint ? hintId() : '', props.error ? errorId() : ''].filter(Boolean).join(' ') || undefined;
  const current = () => { const n = Number(props.value); return Number.isFinite(n) ? n : 0; };
  const clamp = (n: number) => Math.min(props.max ?? Infinity, Math.max(props.min ?? -Infinity, n));
  const move = (direction: 1 | -1) => props.onValueChange?.(String(clamp(current() + direction * step())));
  return <div class={`plz-field ${props.class ?? ''}`}>
    <label class="plz-field__label" for={id()}>{props.label}</label>
    <div class="plz-stepper" data-invalid={props.error ? 'true' : undefined}>
      <button type="button" class="plz-stepper__button" aria-label={props.decrementLabel} disabled={props.disabled || (props.min !== undefined && current() <= props.min)} onClick={() => move(-1)}><span aria-hidden="true">−</span></button>
      <input {...rest} id={id()} class="plz-stepper__input" type="number" inputmode="numeric" min={props.min} max={props.max} step={step()} value={props.value} aria-describedby={describedBy()} aria-invalid={props.error ? 'true' : props['aria-invalid']} onInput={event => props.onValueChange?.(event.currentTarget.value)}/>
      <button type="button" class="plz-stepper__button" aria-label={props.incrementLabel} disabled={props.disabled || (props.max !== undefined && current() >= props.max)} onClick={() => move(1)}><span aria-hidden="true">+</span></button>
    </div>
    {props.hint && <p id={hintId()} class="plz-field__hint">{props.hint}</p>}
    {props.error && <p id={errorId()} class="plz-field__error">{props.error}</p>}
  </div>;
}
