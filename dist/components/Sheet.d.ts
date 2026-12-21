import type { JSX } from "@solidjs/web";
export interface SheetProps {
    open: boolean;
    /** Visible heading and accessible name of the dialog. */
    title: string;
    /** Accessible name of the close button in the header. */
    closeLabel: string;
    /** Called on the close button, Escape and a click on the backdrop. The owner sets open to false; the sheet then closes and returns focus to the opener. */
    onClose: () => void;
    /** Scrolling content. The first input, select or textarea takes focus on open (an element with data-plz-initial wins). */
    children?: JSX.Element;
    /** Pinned under the scrolling body and above the safe area, such as the primary action. */
    footer?: JSX.Element;
}
/** A modal sheet on the native dialog element: docked to the bottom edge below 600px (riding above the on-screen keyboard through the visual viewport) and a centered dialog above it. Focus is trapped by the browser, starts on the first field and returns to the opener. */
export declare function Sheet(props: SheetProps): JSX.Element;
