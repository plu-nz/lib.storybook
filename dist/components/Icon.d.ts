export declare const iconPaths: {
    readonly move: "M7 7h13m-3-3 3 3-3 3M17 17H4m3-3-3 3 3 3";
    readonly products: "M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4";
    readonly product: "m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9";
    readonly history: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2";
    readonly people: "M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.3M15.5 4.2a3.5 3.5 0 0 1 0 6.6";
    readonly import: "M12 16V4m-4 4 4-4 4 4M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4";
    readonly scan: "M3 7V4h4M17 4h4v3M21 17v3h-4M7 20H3v-3M7 8v8M10 8v8M14 8v8M17 8v8";
    readonly 'chevron-down': "m6 9 6 6 6-6";
    readonly 'chevron-right': "m9 6 6 6-6 6";
    readonly back: "m15 6-6 6 6 6";
    readonly 'arrow-up': "M12 19V5m-6 6 6-6 6 6";
    readonly 'arrow-down': "M12 5v14m-6-6 6 6 6-6";
    readonly plus: "M12 5v14M5 12h14";
    readonly minus: "M5 12h14";
    readonly search: "m21 21-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14";
    readonly account: "M20 21a8 8 0 0 0-16 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8";
    readonly check: "m5 12 5 5 9-10";
    readonly lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4";
    readonly 'sign-out': "M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4M16 17l5-5-5-5M21 12H9";
    readonly info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 11v5M12 8h.01";
    readonly alert: "M12 4 3 20h18zM12 10v4M12 17h.01";
    readonly x: "M6 6l12 12M18 6 6 18";
    readonly file: "M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7zM14 3v4h4M9 13h6M9 17h6";
    readonly 'pull-request': "M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 8v8M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 16V9a3 3 0 0 0-3-3h-3M14 3l-2 3 2 3";
    readonly settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6";
};
export declare const iconNames: IconName[];
export type IconName = keyof typeof iconPaths;
export interface IconProps {
    name: IconName;
    /** Width and height in pixels. */
    size?: number;
    /** Accessible name. Icons are decorative (aria-hidden) unless a label is given. */
    label?: string;
    class?: string;
}
/** A stroke icon drawn with currentColor, so it follows the text color of its parent. */
export declare function Icon(props: IconProps): import("@solidjs/web").JSX.Element;
