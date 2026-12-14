import { omit, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { Icon, type IconName } from './Icon';

export interface AlertProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Error is announced at once (role alert); info, success and warning are polite (role status). */
  tone?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  /** Shows the tone icon, so the tone is not conveyed by color alone. Off by default. */
  icon?: boolean;
  /** A trailing control, such as a Button, for the notice. */
  action?: JSX.Element;
}
const icons: Record<NonNullable<AlertProps['tone']>, IconName> = { info: 'info', success: 'check', warning: 'alert', error: 'alert' };

/** A notice or form error with a colored edge, an optional icon and an optional action. */
export function Alert(props: AlertProps) {
  const tone = () => props.tone ?? 'info';
  const rest = omit(props, 'tone', 'title', 'icon', 'action', 'class', 'children', 'role');
  return <div {...rest} role={tone() === 'error' ? 'alert' : 'status'} class={`plz-alert plz-alert--${tone()} ${props.class ?? ''}`}>
    <Show when={props.icon}><span class="plz-alert__icon"><Icon name={icons[tone()]} size={18} /></span></Show>
    <div class="plz-alert__content">
      <Show when={props.title}><p class="plz-alert__title">{props.title}</p></Show>
      <div class="plz-alert__body">{props.children}</div>
    </div>
    <Show when={props.action}><div class="plz-alert__action">{props.action}</div></Show>
  </div>;
}
