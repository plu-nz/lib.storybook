import { omit, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';

export interface ToggleProps extends Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'role' | 'aria-checked' | 'aria-label' | 'children'> {
  /** Accessible name: what the switch controls. */
  label: string;
  checked: boolean;
  /** Called with the requested state. The owner decides whether to apply it (it may open a confirmation first). */
  onChange: (checked: boolean) => void;
  /** Visible state text next to the track, such as On or Off. Decorative: the state is announced through aria-checked. */
  stateLabel?: string;
}

/** An on/off switch (role switch) on a native button, so Tab, Space and Enter work. It is controlled: it never flips itself. */
export function Toggle(props: ToggleProps) {
  const rest = omit(props, 'label', 'checked', 'onChange', 'stateLabel', 'class', 'type');
  return <button {...rest} type="button" role="switch" aria-checked={props.checked ? 'true' : 'false'} aria-label={props.label} class={`plz-toggle ${props.class ?? ''}`} onClick={() => props.onChange(!props.checked)}>
    <span class="plz-toggle__track" aria-hidden="true"><span class="plz-toggle__thumb" /></span>
    <Show when={props.stateLabel}><span class="plz-toggle__text" aria-hidden="true">{props.stateLabel}</span></Show>
  </button>;
}
