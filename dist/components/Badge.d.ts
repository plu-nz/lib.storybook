import type { JSX } from '@solidjs/web';
export interface BadgeProps extends JSX.HTMLAttributes<HTMLSpanElement> {
    /** Neutral is muted text; accent uses the Theme accent. */
    tone?: 'neutral' | 'accent';
}
/** A small outlined pill for status or counts. */
export declare function Badge(props: BadgeProps): JSX.Element;
