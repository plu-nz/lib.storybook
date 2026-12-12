import type { JSX } from '@solidjs/web';
export interface NumberStepperProps extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'value' | 'min' | 'max' | 'step' | 'type'> {
    label: string;
    /** Accessible names of the two buttons. */
    decrementLabel: string;
    incrementLabel: string;
    /** The current value as text, so an empty field stays empty. */
    value: string | number;
    /** Called with the new text value from typing and from the buttons. A supplied `onInput` is also called, for typing only (not the buttons). */
    onValueChange?: (value: string) => void;
    /** A negative min, or no min, allows negative values. */
    min?: number;
    max?: number;
    step?: number;
    hint?: string;
    error?: string;
}
/** A numeric input with minus and plus buttons. The buttons keep the value inside min and max. */
export declare function NumberStepper(props: NumberStepperProps): JSX.Element;
