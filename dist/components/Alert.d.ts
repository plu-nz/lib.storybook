import type { JSX } from '@solidjs/web';
export interface AlertProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Error is announced at once (role alert); info and success are polite (role status). */
    tone?: 'info' | 'success' | 'error';
    title?: string;
}
/** A notice or form error with a colored edge. */
export declare function Alert(props: AlertProps): JSX.Element;
