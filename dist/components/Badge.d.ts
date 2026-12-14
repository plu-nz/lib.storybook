import type { JSX } from '@solidjs/web';
export interface BadgeProps extends JSX.HTMLAttributes<HTMLSpanElement> {
    /** Neutral is muted text; accent uses the Theme accent; success, warning and danger use the readable status colors. Pair status tones with text, never color alone. */
    tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
}
/** A small outlined pill for status or counts. */
export declare function Badge(props: BadgeProps): JSX.Element;
