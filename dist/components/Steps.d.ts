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
export declare function Steps(props: StepsProps): import("@solidjs/web").JSX.Element;
