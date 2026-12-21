import { afterEach, describe, expect, it, vi } from 'vitest';
import { createSignal, flush } from 'solid-js';
import { render } from '@solidjs/web';
import { Sheet } from '../components/Sheet';
import { BottomNav } from '../components/BottomNav';

let dispose: (() => void) | undefined;
afterEach(() => { dispose?.(); dispose = undefined; document.body.innerHTML = ''; });

function setup(onClose = () => {}) {
  const host = document.createElement('div');
  const opener = document.createElement('button');
  document.body.append(opener, host);
  opener.focus();
  const [open, setOpen] = createSignal(true);
  dispose = render(() => <Sheet open={open()} title="Edit" closeLabel="Close" onClose={onClose} footer={<button class="primary">Save</button>}><input name="a" /><input name="b" /></Sheet>, host);
  flush();
  return { host, opener, setOpen, dialog: host.querySelector('dialog')! };
}

describe('Sheet', () => {
  it('is labelled by its title, has a close button and a footer', () => {
    const { host, dialog } = setup();
    const title = host.querySelector('.plz-sheet__title')!;
    expect(dialog.getAttribute('aria-labelledby')).toBe(title.id);
    expect(host.querySelector('.plz-sheet__close')!.getAttribute('aria-label')).toBe('Close');
    expect(host.querySelector('.plz-sheet__footer .primary')).not.toBeNull();
  });
  it('focuses the first field on open and returns focus to the opener on close', () => {
    const { host, opener, setOpen } = setup();
    expect(document.activeElement).toBe(host.querySelector('input[name=a]'));
    setOpen(false); flush();
    expect(document.activeElement).toBe(opener);
  });
  it('calls onClose on Escape, the backdrop and the close button', () => {
    const onClose = vi.fn();
    const { host, dialog } = setup(onClose);
    const event = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    dialog.click();
    host.querySelector<HTMLButtonElement>('.plz-sheet__close')!.click();
    expect(onClose).toHaveBeenCalledTimes(3);
  });
});

describe('BottomNav buttons', () => {
  it('marks the selected value and reports clicks through onSelect; links keep href', () => {
    const host = document.createElement('div');
    document.body.append(host);
    const onSelect = vi.fn();
    const [value, setValue] = createSignal('a');
    dispose = render(() => <BottomNav label="Tabs" value={value()} onSelect={v => { onSelect(v); setValue(v); }} items={[{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }, { label: 'C', href: '#c' }]} />, host);
    flush();
    const items = () => Array.from(host.querySelectorAll<HTMLElement>('.plz-bottomnav__item'));
    expect(items().map(i => i.tagName)).toEqual(['BUTTON', 'BUTTON', 'A']);
    expect(items().map(i => i.getAttribute('aria-current'))).toEqual(['page', null, null]);
    items()[1].click(); flush();
    expect(onSelect).toHaveBeenCalledWith('b');
    expect(items().map(i => i.getAttribute('aria-current'))).toEqual([null, 'page', null]);
    expect(items()[2].getAttribute('href')).toBe('#c');
  });
});
