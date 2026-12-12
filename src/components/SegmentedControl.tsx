import { For, Show } from 'solid-js';

export interface SegmentedOption { value: string; label: string; /** Shown after the label, such as a number of items. */ count?: number }
export interface SegmentedControlProps {
  /** Accessible name of the group. */
  label: string;
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  class?: string;
}

/** A row of toggle buttons where exactly one is pressed (aria-pressed). Every option is a native button, so Tab and Enter or Space work. */
export function SegmentedControl(props: SegmentedControlProps) {
  return <div class={`plz-segmented ${props.class ?? ''}`} role="group" aria-label={props.label}>
    <For each={props.options}>{option => <button type="button" class="plz-segmented__option" aria-pressed={option.value === props.value ? 'true' : 'false'} onClick={() => props.onChange(option.value)}>
      {option.label}<Show when={option.count !== undefined}><span class="plz-segmented__count">{option.count}</span></Show>
    </button>}</For>
  </div>;
}
