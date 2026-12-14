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
export declare function Meter(props: MeterProps): JSX.Element;
