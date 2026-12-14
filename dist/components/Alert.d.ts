import type { JSX } from '@solidjs/web';
export interface AlertProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Error is announced at once (role alert); info, success and warning are polite (role status). */
    tone?: 'info' | 'success' | 'warning' | 'error';
    title?: string;
    /** Shows the tone icon, so the tone is not conveyed by color alone. Off by default. */
    icon?: boolean;
    /** A trailing control, such as a Button, for the notice. */
    action?: JSX.Element;
}
/** A notice or form error with a colored edge, an optional icon and an optional action. */
export declare function Alert(props: AlertProps): JSX.Element;
