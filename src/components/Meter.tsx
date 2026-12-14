import { omit } from 'solid-js';
import type { JSX } from '@solidjs/web';

export interface MeterProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'role' | 'aria-label'> {
  /** Accessible name of the measurement. */
  label: string;
  value: number;
  min?: number;
  max?: number;
  /** Localized value text for assistive technology, such as "25 percent". Defaults to the number. */
  valueText?: string;
  tone?: 'success' | 'info' | 'warning' | 'danger';
}

/** A thin bar for a bounded quantity such as a rollout percentage (role meter). The value is clamped to min and max. The number itself belongs next to it as text. */
export function Meter(props: MeterProps) {
  const rest = omit(props, 'label', 'value', 'min', 'max', 'valueText', 'tone', 'class', 'style');
  const min = () => props.min ?? 0;
  const max = () => props.max ?? 100;
  const value = () => Math.min(max(), Math.max(min(), props.value));
  const percent = () => max() > min() ? ((value() - min()) / (max() - min())) * 100 : 0;
  return <div {...rest} role="meter" aria-label={props.label} aria-valuemin={min()} aria-valuemax={max()} aria-valuenow={value()} aria-valuetext={props.valueText} class={`plz-meter plz-meter--${props.tone ?? 'success'} ${props.class ?? ''}`}>
    <div class="plz-meter__fill" style={{ width: `${percent()}%` }} />
  </div>;
}
