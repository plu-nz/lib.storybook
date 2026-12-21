import type { JSX } from '@solidjs/web';
import { type IconName } from './Icon';
export interface BottomNavItem {
    label: string;
    /** Makes the item a link. Omit it for a button item that reports its value through onSelect. */
    href?: string;
    /** Identifies a button item: it is current when it equals the nav value, and it is what onSelect receives. Falls back to the label. */
    value?: string;
    icon?: IconName;
    /** Marks the current page: aria-current="page" and the accent indicator. Overrides the nav value. */
    current?: boolean;
    /** Lets an app navigate without a reload; call preventDefault to cancel the native navigation (or, on a button item, onSelect). */
    onClick?: (event: MouseEvent) => void;
}
export interface BottomNavProps {
    /** Accessible name of the navigation landmark. */
    label: string;
    items: BottomNavItem[];
    /** The selected value for button items: the item whose value (or label) matches gets aria-current="page". */
    value?: string;
    /** Called with the value of a clicked button item. Link items keep navigating through href. */
    onSelect?: (value: string) => void;
    class?: string;
}
/** Fixed bottom navigation: icon above the label on narrow screens, inline on wide ones. Items are links (href) or buttons (value and onSelect, for in-page tabs). */
export declare function BottomNav(props: BottomNavProps): JSX.Element;
