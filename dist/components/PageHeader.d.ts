import type { JSX } from '@solidjs/web';
export interface PageHeaderProps {
    title: string;
    /** Small uppercase line above the title, marked with an accent dot. */
    eyebrow?: string;
    description?: string;
    /** Buttons or links aligned to the end of the header. */
    actions?: JSX.Element;
    /** A back link, rendered above the eyebrow. */
    back?: JSX.Element;
    class?: string;
}
/** The title block of a page: optional back link, eyebrow, h1, description and actions. */
export declare function PageHeader(props: PageHeaderProps): JSX.Element;
