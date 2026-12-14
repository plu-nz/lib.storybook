import { omit, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { Icon } from './Icon';

export interface ChipProps extends Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'type'> {
  /** Renders the value in a monospace face, for identifiers such as branch or flag names. */
  mono?: boolean;
  /** Pressed state of a filter chip. Only meaningful together with onSelectedChange. */
  selected?: boolean;
  /** Makes the chip a toggle button (aria-pressed) and receives the requested state. Omit it for a static tag. */
  onSelectedChange?: (selected: boolean) => void;
  disabled?: boolean;
}

/** A compact tag. With onSelectedChange it is a filter chip: a native button with aria-pressed and a check mark when selected, so the state is not conveyed by color alone. */
export function Chip(props: ChipProps) {
  const rest = omit(props, 'mono', 'selected', 'onSelectedChange', 'disabled', 'class', 'children');
  const cls = () => `plz-chip ${props.mono ? 'plz-chip--mono' : ''} ${props.class ?? ''}`;
  return <Show when={props.onSelectedChange} fallback={<span {...(rest as JSX.HTMLAttributes<HTMLSpanElement>)} class={cls()}>{props.children}</span>}>
    {change => <button {...rest} type="button" class={`${cls()} plz-chip--button`} aria-pressed={props.selected ? 'true' : 'false'} disabled={props.disabled} onClick={() => change()(!props.selected)}>
      <Show when={props.selected}><Icon name="check" size={14} /></Show>{props.children}
    </button>}
  </Show>;
}
