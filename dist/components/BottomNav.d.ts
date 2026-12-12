import type { JSX } from '@solidjs/web';
import { type IconName } from './Icon';
export interface BottomNavItem {
    label: string;
    href: string;
    icon?: IconName;
    /** Marks the current page: aria-current="page" and the accent indicator. */
    current?: boolean;
    /** Lets an app navigate without a reload; call preventDefault to cancel the native navigation. */
    onClick?: (event: MouseEvent) => void;
}
export interface BottomNavProps {
    /** Accessible name of the navigation landmark. */
    label: string;
    items: BottomNavItem[];
    class?: string;
}
/** Fixed bottom navigation: icon above the label on narrow screens, inline on wide ones. */
export declare function BottomNav(props: BottomNavProps): JSX.Element;
