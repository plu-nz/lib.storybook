import type { JSX } from '@solidjs/web';
import type { Accent } from '../theme';
import { type IconName } from './Icon';
export interface MenuProps {
    /** Text of the trigger. It is also the accessible name of the trigger and of the panel. */
    label: string;
    icon?: IconName;
    /** Trigger variant, as in Button. */
    variant?: 'solid' | 'outline' | 'ghost';
    accent?: Accent;
    size?: 'sm' | 'md';
    /** Hides the label visually on narrow screens (it stays available to screen readers). */
    collapseLabel?: boolean;
    /** Which edge of the trigger the panel lines up with. */
    align?: 'end' | 'start';
    /** Called when the panel opens or closes. */
    onOpenChange?: (open: boolean) => void;
    class?: string;
    /** MenuItem, MenuGroup and MenuSeparator elements. Every focusable part of the panel is a menu item. */
    children?: JSX.Element;
}
/** A dropdown menu button (WAI-ARIA menu button pattern). Compose the panel from MenuItem, MenuGroup and MenuSeparator. */
export declare function Menu(props: MenuProps): JSX.Element;
export interface MenuItemProps extends Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect'> {
    icon?: IconName;
    /** Destructive paints the item icon red (the label keeps the text color for contrast), for actions such as signing out or deleting. */
    tone?: 'default' | 'destructive';
    /** With href the item is a link; otherwise it is a button. */
    href?: string;
    /** Called on click, Enter or Space. The menu closes afterwards and focus returns to the trigger. */
    onSelect?: () => void;
    /** Leaves the menu open after selecting. */
    keepOpen?: boolean;
    /** Makes the item a radio (role menuitemradio): true marks the selected choice of its MenuGroup. Leave undefined for a plain action. */
    checked?: boolean;
}
/** One action of a Menu, or with `checked` one choice of a radio group. */
export declare function MenuItem(props: MenuItemProps): JSX.Element;
/** A divider between groups of items. */
export declare function MenuSeparator(): JSX.Element;
/** A named group of items with a small heading. Put MenuItem elements with `checked` in it to make a radio group. */
export declare function MenuGroup(props: {
    label: string;
    children?: JSX.Element;
}): JSX.Element;
