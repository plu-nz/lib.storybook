import type { JSX } from '@solidjs/web';
import { type IconName } from './Icon';
export interface EmptyStateProps {
    /** The message. */
    children: JSX.Element;
    title?: string;
    icon?: IconName;
    /** An optional button or link under the message. */
    action?: JSX.Element;
    class?: string;
}
/** Explains an empty list and what to do next. */
export declare function EmptyState(props: EmptyStateProps): JSX.Element;
