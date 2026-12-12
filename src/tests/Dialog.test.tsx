import { afterEach, describe, expect, it, vi } from 'vitest';
import { flush } from 'solid-js';
import { render } from '@solidjs/web';
import { Dialog } from '../components/Dialog';

let dispose: (() => void) | undefined;
afterEach(() => { dispose?.(); dispose = undefined; document.body.innerHTML = ''; });

function setup(props: { cancelLabel?: string; onClose?: () => void; onConfirm?: () => void } = {}) {
  const host = document.createElement('div');
  const opener = document.createElement('button');
  document.body.append(opener, host);
  opener.focus();
  dispose = render(() => <Dialog open title="Privacy" description="Notice" confirmLabel="Got it" cancelLabel={props.cancelLabel}
    onClose={props.onClose ?? (() => {})} onConfirm={props.onConfirm ?? (() => {})} />, host);
  flush();
  const dialog = host.querySelector('dialog')!;
  return { host, dialog, opener, buttons: () => Array.from(host.querySelectorAll<HTMLButtonElement>('.plz-dialog__actions button')) };
}

describe('Dialog', () => {
  it('renders a single confirm button, focused first, when cancelLabel is absent', () => {
    const { buttons } = setup();
    expect(buttons().map(b => b.textContent)).toEqual(['Got it']);
    expect(document.activeElement).toBe(buttons()[0]);
  });

  it('renders Cancel then confirm, with Cancel focused first, when cancelLabel is present', () => {
    const { buttons } = setup({ cancelLabel: 'Close' });
    expect(buttons().map(b => b.textContent)).toEqual(['Close', 'Got it']);
    expect(document.activeElement).toBe(buttons()[0]);
  });

  it('calls onClose on Escape (cancel event) in both forms', () => {
    for (const cancelLabel of [undefined, 'Close']) {
      const onClose = vi.fn();
      const { dialog } = setup({ cancelLabel, onClose });
      const event = new Event('cancel', { cancelable: true });
      dialog.dispatchEvent(event);
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(event.defaultPrevented).toBe(true);
      dispose?.(); dispose = undefined; document.body.innerHTML = '';
    }
  });

  it('calls onClose on a backdrop click and onConfirm on the confirm button', () => {
    const onClose = vi.fn(); const onConfirm = vi.fn();
    const { dialog, buttons } = setup({ onClose, onConfirm });
    dialog.click();
    expect(onClose).toHaveBeenCalledTimes(1);
    buttons()[0].click();
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
