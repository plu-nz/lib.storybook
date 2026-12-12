import type { JSX } from '@solidjs/web';
export interface TopBarProps extends JSX.HTMLAttributes<HTMLElement> {
    /** Leading content, such as a title or a selector. It shrinks before the end slot does. */
    start?: JSX.Element;
    /** Trailing content, such as account links. */
    end?: JSX.Element;
}
/** A sticky page banner on the surface color with a bottom border and a safe-area inset. */
export declare function TopBar(props: TopBarProps): JSX.Element;
