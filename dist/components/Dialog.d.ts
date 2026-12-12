import type { JSX } from '@solidjs/web';
export interface DialogProps {
    open: boolean;
    title: string;
    description?: string;
    /** Extra content between the description and the actions, such as a summary. */
    children?: JSX.Element;
    confirmLabel: string;
    cancelLabel: string;
    /** Destructive paints the confirm button red (Tinta red). The cancel button is always the initial focus. */
    tone?: 'default' | 'destructive';
    /** Disables both buttons while the confirmed work runs. */
    busy?: boolean;
    onConfirm: () => void;
    /** Called on Cancel, Escape and a click on the backdrop. The owner sets open to false. */
    onClose: () => void;
}
/** A modal confirmation built on the native dialog element: focus is trapped by the browser, starts on Cancel and returns to the opener. */
export declare function Dialog(props: DialogProps): JSX.Element;
