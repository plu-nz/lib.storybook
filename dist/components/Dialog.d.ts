import type { JSX } from '@solidjs/web';
export interface DialogProps {
    open: boolean;
    title: string;
    description?: string;
    /** Extra content between the description and the actions, such as a summary. */
    children?: JSX.Element;
    confirmLabel: string;
    /** Omit it for a notice with a single action: only the confirm button renders, and it takes the initial focus. Escape, the backdrop and onClose still close the dialog. */
    cancelLabel?: string;
    /** Destructive paints the confirm button red (Tinta red). With a cancel button, Cancel is always the initial focus. */
    tone?: 'default' | 'destructive';
    /** Disables both buttons while the confirmed work runs. */
    busy?: boolean;
    onConfirm: () => void;
    /** Called on Cancel, Escape and a click on the backdrop. The owner sets open to false. */
    onClose: () => void;
}
/** A modal confirmation built on the native dialog element: focus is trapped by the browser, starts on Cancel (or on the confirm button when there is no cancelLabel) and returns to the opener. */
export declare function Dialog(props: DialogProps): JSX.Element;
