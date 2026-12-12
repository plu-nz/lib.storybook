import { createContext, createEffect, createSignal, createUniqueId, flush, omit, Show, useContext } from 'solid-js';
import { Dynamic } from '@solidjs/web';
import type { JSX } from '@solidjs/web';
import type { Accent } from '../theme';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';

export interface MenuProps {
  /** Text of the trigger. It is also the accessible name of the trigger and of the panel. */
  label: string;
  icon?: IconName;
  /** Trigger variant, as in Button. */
  variant?: 'solid' | 'outline' | 'ghost';
  accent?: Accent;
  size?: 'sm' | 'md';
  /** Hides the label visually on narrow screens (it stays available to screen readers). */
  collapseLabel?: boolean;
  /** Which edge of the trigger the panel lines up with. */
  align?: 'end' | 'start';
  /** Called when the panel opens or closes. */
  onOpenChange?: (open: boolean) => void;
  class?: string;
  /** MenuItem, MenuGroup and MenuSeparator elements. Every focusable part of the panel is a menu item. */
  children?: JSX.Element;
}

const MenuContext = createContext<{ close: () => void }>();
const focusable = '[role="menuitem"]:not(:disabled), [role="menuitemradio"]:not(:disabled)';

/** A dropdown menu button (WAI-ARIA menu button pattern). Compose the panel from MenuItem, MenuGroup and MenuSeparator. */
export function Menu(props: MenuProps) {
  const id = createUniqueId();
  const [open, setOpenSignal] = createSignal(false);
  let root!: HTMLDivElement;
  let trigger!: HTMLButtonElement;
  let panel!: HTMLDivElement;

  const items = () => Array.from(panel.querySelectorAll<HTMLElement>(focusable));
  const focusAt = (index: number) => { const list = items(); list[(index + list.length) % list.length]?.focus(); };
  const setOpen = (next: boolean) => { if (next !== open()) { setOpenSignal(next); props.onOpenChange?.(next); } };
  /** Keeps the panel inside the viewport, which matters when the trigger sits near the opposite edge. */
  const fit = () => {
    panel.style.removeProperty('--plz-menu-shift');
    const box = panel.getBoundingClientRect(); const margin = 8;
    const shift = box.left < margin ? margin - box.left : box.right > window.innerWidth - margin ? window.innerWidth - margin - box.right : 0;
    if (shift) panel.style.setProperty('--plz-menu-shift', `${shift}px`);
  };
  const show = (focus: 'first' | 'last') => { setOpen(true); flush(); fit(); focusAt(focus === 'first' ? 0 : -1); };
  const close = (restoreFocus: boolean) => { setOpen(false); if (restoreFocus) trigger.focus(); };

  createEffect(() => open(), isOpen => {
    if (!isOpen) return;
    const onPointerDown = (event: Event) => { if (!root.contains(event.target as Node)) close(false); };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  });

  const onKeyDown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;
    const inPanel = panel.contains(target);
    if (event.key === 'Escape' && open()) { event.preventDefault(); close(true); return; }
    if (event.key === 'Tab' && open()) { close(inPanel); return; }
    if (!inPanel) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); show(event.key === 'ArrowDown' ? 'first' : 'last'); }
      return;
    }
    const list = items(); const current = list.indexOf(target);
    const moves: Record<string, number> = { ArrowDown: current + 1, ArrowUp: current < 0 ? -1 : current - 1, Home: 0, End: -1 };
    if (event.key in moves) { event.preventDefault(); focusAt(moves[event.key]); }
  };

  return <div ref={root} class={`plz-menu ${props.class ?? ''}`} onKeyDown={onKeyDown}
    onFocusOut={event => { const next = event.relatedTarget as Node | null; if (open() && next && !root.contains(next)) close(false); }}>
    <Button ref={trigger} type="button" id={`${id}-trigger`} variant={props.variant ?? 'ghost'} accent={props.accent} size={props.size}
      class="plz-menu__trigger" aria-haspopup="menu" aria-expanded={open() ? 'true' : 'false'} aria-controls={`${id}-panel`}
      onClick={() => { if (open()) close(false); else show('first'); }}>
      <Show when={props.icon}>{icon => <Icon name={icon()} />}</Show>
      <span class={props.collapseLabel ? 'plz-menu__label plz-menu__label--collapse' : 'plz-menu__label'}>{props.label}</span>
      <Icon name="chevron-down" size={16} />
    </Button>
    <div ref={panel} id={`${id}-panel`} role="menu" aria-labelledby={`${id}-trigger`} hidden={!open()}
      class={`plz-menu__panel plz-menu__panel--${props.align ?? 'end'}`}>
      <MenuContext value={{ close: () => close(true) }}>{props.children}</MenuContext>
    </div>
  </div>;
}

export interface MenuItemProps extends Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect'> {
  icon?: IconName;
  /** Destructive paints the item icon red (the label keeps the text color for contrast), for actions such as signing out or deleting. */
  tone?: 'default' | 'destructive';
  /** With href the item is a link; otherwise it is a button. */
  href?: string;
  /** Called on click, Enter or Space. The menu closes afterwards and focus returns to the trigger. */
  onSelect?: () => void;
  /** Leaves the menu open after selecting. */
  keepOpen?: boolean;
  /** Makes the item a radio (role menuitemradio): true marks the selected choice of its MenuGroup. Leave undefined for a plain action. */
  checked?: boolean;
}

/** One action of a Menu, or with `checked` one choice of a radio group. */
export function MenuItem(props: MenuItemProps) {
  const menu = useContext(MenuContext);
  const rest = omit(props, 'icon', 'tone', 'href', 'onSelect', 'keepOpen', 'checked', 'class', 'children', 'onClick');
  return <Dynamic component={props.href !== undefined ? 'a' : 'button'} {...rest} href={props.href} type={props.href !== undefined ? undefined : 'button'}
    role={props.checked === undefined ? 'menuitem' : 'menuitemradio'} aria-checked={props.checked === undefined ? undefined : props.checked ? 'true' : 'false'} tabindex="-1" class={`plz-menu__item plz-menu__item--${props.tone ?? 'default'} ${props.class ?? ''}`}
    onClick={(event: MouseEvent) => { (props.onClick as ((e: MouseEvent) => void) | undefined)?.(event); props.onSelect?.(); if (!props.keepOpen) menu.close(); }}>
    <Show when={props.icon}>{icon => <Icon name={icon()} />}</Show>
    <span class="plz-menu__item-text">{props.children}</span>
    <Show when={props.checked}><Icon name="check" size={18} class="plz-menu__check" /></Show>
  </Dynamic>;
}

/** A divider between groups of items. */
export function MenuSeparator() {
  return <div role="separator" class="plz-menu__separator" />;
}

/** A named group of items with a small heading. Put MenuItem elements with `checked` in it to make a radio group. */
export function MenuGroup(props: { label: string; children?: JSX.Element }) {
  const id = createUniqueId();
  return <div role="group" aria-labelledby={id} class="plz-menu__group">
    <div id={id} role="presentation" class="plz-menu__group-label">{props.label}</div>
    {props.children}
  </div>;
}
