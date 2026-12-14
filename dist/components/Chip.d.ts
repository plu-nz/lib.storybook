import type { JSX } from '@solidjs/web';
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
export declare function Chip(props: ChipProps): JSX.Element;
