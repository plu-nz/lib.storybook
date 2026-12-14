import type { JSX } from '@solidjs/web';
export interface SearchFieldProps extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onInput' | 'type' | 'aria-label'> {
    /** Accessible name. The field shows no visible label, only the placeholder. */
    label: string;
    value: string;
    onValueChange: (value: string) => void;
    /** Accessible name of the clear button. */
    clearLabel: string;
}
/** A search box with a leading icon and a clear button (also cleared by Escape). Controlled through value and onValueChange; focus returns to the input after clearing. */
export declare function SearchField(props: SearchFieldProps): JSX.Element;
