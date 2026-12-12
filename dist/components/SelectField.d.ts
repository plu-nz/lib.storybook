import type { JSX } from '@solidjs/web';
export interface SelectFieldProps extends JSX.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    hint?: string;
    error?: string;
    /** Inline is a compact, borderless select for bars and toolbars; its label stays small and muted. */
    variant?: 'field' | 'inline';
}
/** A native select with the same label, hint and error pattern as TextField. Pass option elements as children. */
export declare function SelectField(props: SelectFieldProps): JSX.Element;
