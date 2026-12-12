import type { JSX } from '@solidjs/web';
import { type IconName } from './Icon';
export interface CardHeaderProps {
    title: string;
    description?: string;
    /** Shows the icon in an outlined box before the title. */
    icon?: IconName;
    /** Content aligned to the end, such as a Badge. */
    aside?: JSX.Element;
    /** Heading level of the title. */
    level?: 2 | 3;
    /** Id of the heading, so a Card can name itself with aria-labelledby. */
    id?: string;
    class?: string;
}
/** A section heading inside a Card. */
export declare function CardHeader(props: CardHeaderProps): JSX.Element;
