import { afterEach, describe, expect, it, vi } from 'vitest';
import { flush } from 'solid-js';
import { render } from '@solidjs/web';
import { Menu, MenuGroup, MenuItem, MenuSeparator } from '../components/Menu';

let dispose: (() => void) | undefined;
afterEach(() => { dispose?.(); dispose = undefined; document.body.innerHTML = ''; });

function setup(props: { onSelect?: () => void; onLanguage?: () => void; onOpenChange?: (open: boolean) => void } = {}) {
  const host = document.createElement('div');
  const outside = document.createElement('button');
  document.body.append(host, outside);
  dispose = render(() => <Menu label="Account" icon="account" onOpenChange={props.onOpenChange}>
    <MenuGroup label="Language">
      <MenuItem checked={true} onSelect={props.onLanguage}>English</MenuItem>
      <MenuItem checked={false}>Portugues</MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuItem onSelect={() => {}}>Privacy</MenuItem>
    <MenuItem tone="destructive" onSelect={props.onSelect}>Sign out</MenuItem>
  </Menu>, host);
  const trigger = host.querySelector<HTMLButtonElement>('button[aria-haspopup]')!;
  const panel = host.querySelector<HTMLElement>('[role=menu]')!;
  const items = () => Array.from(host.querySelectorAll<HTMLElement>('[role=menuitem]'));
  const radios = () => Array.from(host.querySelectorAll<HTMLElement>('[role=menuitemradio]'));
  return { host, outside, trigger, panel, items, radios };
}
const key = (el: Element, k: string) => { el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })); flush(); };

describe('Menu', () => {
  it('links the trigger and the panel with ARIA attributes', () => {
    const { trigger, panel } = setup();
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.getAttribute('aria-labelledby')).toBe(trigger.id);
    expect(panel.hidden).toBe(true);
    trigger.click(); flush();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hidden).toBe(false);
  });

  it('opens on click and focuses the first item', () => {
    const onOpenChange = vi.fn();
    const { trigger, radios } = setup({ onOpenChange });
    trigger.click(); flush();
    expect(document.activeElement).toBe(radios()[0]);
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('opens with ArrowDown on the first item and ArrowUp on the last', () => {
    const { trigger, items, radios } = setup();
    key(trigger, 'ArrowDown');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(radios()[0]);
    key(trigger, 'Escape');
    key(trigger, 'ArrowUp');
    expect(document.activeElement).toBe(items()[1]);
  });

  it('moves with the arrow keys, wraps, and supports Home and End', () => {
    const { trigger, items, radios } = setup();
    trigger.click(); flush();
    const [english, portuguese] = radios();
    const [privacy, signOut] = items();
    key(english, 'ArrowDown');
    expect(document.activeElement).toBe(portuguese);
    key(portuguese, 'ArrowDown');
    expect(document.activeElement).toBe(privacy);
    key(privacy, 'End');
    expect(document.activeElement).toBe(signOut);
    key(signOut, 'ArrowDown');
    expect(document.activeElement).toBe(english);
    key(english, 'ArrowUp');
    expect(document.activeElement).toBe(signOut);
    key(signOut, 'Home');
    expect(document.activeElement).toBe(english);
  });

  it('exposes radio items with aria-checked and calls onSelect', () => {
    const onLanguage = vi.fn();
    const { trigger, panel, radios, host } = setup({ onLanguage });
    expect(host.querySelector('[role=group]')?.getAttribute('aria-labelledby')).toBeTruthy();
    expect(radios().map(r => r.getAttribute('aria-checked'))).toEqual(['true', 'false']);
    trigger.click(); flush();
    radios()[0].click(); flush();
    expect(onLanguage).toHaveBeenCalledTimes(1);
    expect(panel.hidden).toBe(true);
  });

  it('keeps every focusable element in the panel a menu item', () => {
    const { panel } = setup();
    const focusables = panel.querySelectorAll('button, a, input, select, textarea, summary, [tabindex]');
    expect(focusables.length).toBeGreaterThan(0);
    focusables.forEach(el => expect(el.getAttribute('role')).toMatch(/^menuitem(radio)?$/));
  });

  it('closes on Escape and returns focus to the trigger', () => {
    const { trigger, panel, items } = setup();
    trigger.click(); flush();
    items()[0].focus();
    key(items()[0], 'Escape');
    expect(panel.hidden).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(trigger);
  });

  it('closes on a click outside without stealing focus', () => {
    const { trigger, panel, outside } = setup();
    trigger.click(); flush();
    outside.focus();
    outside.dispatchEvent(new Event('pointerdown', { bubbles: true })); flush();
    expect(panel.hidden).toBe(true);
    expect(document.activeElement).toBe(outside);
  });

  it('stays open on a pointer down inside the panel', () => {
    const { trigger, panel, items } = setup();
    trigger.click(); flush();
    items()[0].dispatchEvent(new Event('pointerdown', { bubbles: true })); flush();
    expect(panel.hidden).toBe(false);
  });

  it('closes when Tab leaves the menu and when focus moves outside', () => {
    const { trigger, panel, outside, items } = setup();
    trigger.click(); flush();
    key(items()[0], 'Tab');
    expect(panel.hidden).toBe(true);
    trigger.click(); flush();
    items()[0].dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: outside })); flush();
    expect(panel.hidden).toBe(true);
  });

  it('closes after selecting an action, calls onSelect and returns focus', () => {
    const onSelect = vi.fn();
    const { trigger, panel, items } = setup({ onSelect });
    trigger.click(); flush();
    items()[1].click(); flush();
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(panel.hidden).toBe(true);
    expect(document.activeElement).toBe(trigger);
  });

  it('toggles closed on a second click of the trigger', () => {
    const { trigger, panel } = setup();
    trigger.click(); flush();
    trigger.click(); flush();
    expect(panel.hidden).toBe(true);
  });

  it('renders separators, group labels and the destructive tone', () => {
    const { host, items } = setup();
    expect(host.querySelector('[role=separator]')).not.toBeNull();
    expect(host.querySelector('[role=group]')?.getAttribute('aria-labelledby')).toBeTruthy();
    expect(items()[1].className).toContain('plz-menu__item--destructive');
  });
});
