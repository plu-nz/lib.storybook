import type { JSX } from '@solidjs/web';
export interface ListProps extends JSX.HTMLAttributes<HTMLUListElement> {
}
/** A divided list of ListRow items. */
export declare function List(props: ListProps): JSX.Element;
export interface ListRowProps {
    /** An icon box, thumbnail or Avatar. */
    leading?: JSX.Element;
    title: JSX.Element;
    /** Secondary lines under the title. */
    description?: JSX.Element;
    detail?: JSX.Element;
    /** Free trailing content, such as a Badge. It replaces value and caption. */
    trailing?: JSX.Element;
    /** A prominent trailing value and a small caption under it. */
    value?: JSX.Element;
    caption?: JSX.Element;
    /** With href the row is a link; with only onClick it is a button; otherwise static. */
    href?: string;
    onClick?: (event: MouseEvent) => void;
    class?: string;
}
/** One list item: leading slot, title and description lines, trailing slot. */
export declare function ListRow(props: ListRowProps): JSX.Element;
