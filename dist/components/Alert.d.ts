import type { JSX } from '@solidjs/web';
import { type IconName } from './Icon';
export interface AlertProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Error is announced at once (role alert); info, success and warning are polite (role status). */
    tone?: 'info' | 'success' | 'warning' | 'error';
    title?: string;
    /** Overrides the ARIA role, which defaults to alert for the error tone and status otherwise. Use alert for urgent messages of any tone, status for polite updates, and note for static information that should not be announced. */
    role?: 'status' | 'alert' | 'note';
    /** Shows an icon, so the tone is not conveyed by color alone. True draws the tone icon; an Icon name (such as lock) draws that icon instead. Off by default. */
    icon?: boolean | IconName;
    /** A trailing control, such as a Button, for the notice. */
    action?: JSX.Element;
}
/** A notice or form error with a colored edge, an optional icon and an optional action. */
export declare function Alert(props: AlertProps): JSX.Element;
