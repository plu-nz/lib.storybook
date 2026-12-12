export interface AvatarProps {
    /** A name or an email address; the initials are derived from it. */
    name: string;
    size?: 'sm' | 'md';
    /** Avatars are decorative by default because the name is usually shown next to them. */
    label?: string;
    class?: string;
}
export declare function initials(name: string): string;
/** A circle (a square in the square shape) with initials. */
export declare function Avatar(props: AvatarProps): import("@solidjs/web").JSX.Element;
