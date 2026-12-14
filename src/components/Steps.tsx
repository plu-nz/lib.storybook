import { For, Show } from 'solid-js';
import { Icon } from './Icon';

export type StepState = 'pending' | 'current' | 'running' | 'done' | 'failed';
export interface Step {
  label: string;
  state: StepState;
  /** Localized state text for assistive technology, such as "done". Shown visually hidden. */
  stateLabel?: string;
}
export interface StepsProps {
  /** Accessible name of the sequence. */
  label: string;
  steps: Step[];
  class?: string;
}

/** A horizontal progress sequence (ordered list). Each step has a bar and a label; the current or running step carries aria-current=step, done and failed add a check or cross so color is not the only cue. Running animates unless the user prefers reduced motion. */
export function Steps(props: StepsProps) {
  return <ol class={`plz-steps ${props.class ?? ''}`} aria-label={props.label}>
    <For each={props.steps}>{step => <li class="plz-step" data-state={step.state} aria-current={step.state === 'current' || step.state === 'running' ? 'step' : undefined}>
      <span class="plz-step__bar" aria-hidden="true"><Show when={step.state === 'running'}><span class="plz-step__run" /></Show></span>
      <span class="plz-step__label">
        <Show when={step.state === 'done'}><Icon name="check" size={14} /></Show>
        <Show when={step.state === 'failed'}><Icon name="x" size={14} /></Show>
        {step.label}
        <Show when={step.stateLabel}><span class="plz-sr">{step.stateLabel}</span></Show>
      </span>
    </li>}</For>
  </ol>;
}
