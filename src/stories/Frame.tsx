import type { JSX } from '@solidjs/web';
import { Theme, type Accent, type Mode, type Shape } from '../theme';

/** Story helper: a Theme (dark, orange, rounded by default; pass `mode` for light) in a box of a given width. `contain` keeps position:fixed children inside the box. */
export function Frame(props: { width?: string; accent?: Accent; shape?: Shape; mode?: Mode; contain?: boolean; children: JSX.Element }) {
  return <Theme accent={props.accent ?? 'orange'} shape={props.shape ?? 'rounded'} mode={props.mode}>
    <div style={{ width: props.width ?? 'min(92vw, 420px)', padding: '16px', ...(props.contain ? { position: 'relative', height: '320px', transform: 'translateZ(0)', 'box-sizing': 'border-box' } : {}) }}>{props.children}</div>
  </Theme>;
}
export const narrow = '360px';
export const wide = 'min(96vw, 900px)';
