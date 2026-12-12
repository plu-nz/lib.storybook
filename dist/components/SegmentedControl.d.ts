export interface SegmentedOption {
    value: string;
    label: string; /** Shown after the label, such as a number of items. */
    count?: number;
}
export interface SegmentedControlProps {
    /** Accessible name of the group. */
    label: string;
    options: SegmentedOption[];
    value: string;
    onChange: (value: string) => void;
    class?: string;
}
/** A row of toggle buttons where exactly one is pressed (aria-pressed). Every option is a native button, so Tab and Enter or Space work. */
export declare function SegmentedControl(props: SegmentedControlProps): import("@solidjs/web").JSX.Element;
