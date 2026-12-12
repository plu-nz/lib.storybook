import { createEffect, createUniqueId, onSettled, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { Button } from './Button';

export interface DialogProps {
  open: boolean;
  title: string;
  description?: string;
  /** Extra content between the description and the actions, such as a summary. */
  children?: JSX.Element;
  confirmLabel: string;
  /** Omit it for a notice with a single action: only the confirm button renders, and it takes the initial focus. Escape, the backdrop and onClose still close the dialog. */
  cancelLabel?: string;
  /** Destructive paints the confirm button red (Tinta red). With a cancel button, Cancel is always the initial focus. */
  tone?: 'default' | 'destructive';
  /** Disables both buttons while the confirmed work runs. */
  busy?: boolean;
  onConfirm: () => void;
  /** Called on Cancel, Escape and a click on the backdrop. The owner sets open to false. */
  onClose: () => void;
}

/** A modal confirmation built on the native dialog element: focus is trapped by the browser, starts on Cancel (or on the confirm button when there is no cancelLabel) and returns to the opener. */
export function Dialog(props: DialogProps) {
  const id = createUniqueId();
  let dialog!: HTMLDialogElement;
  let opener: HTMLElement | null = null;
  createEffect(() => props.open, open => {
    if (open) {
      opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); } else dialog.setAttribute('open', '');
      dialog.querySelector<HTMLElement>('[data-plz-initial]')?.focus();
    } else {
      if (typeof dialog.close === 'function' && dialog.open) dialog.close(); else dialog.removeAttribute('open');
      const target = opener; opener = null;
      if (target?.isConnected) target.focus();
    }
  });
  onSettled(() => () => { if (dialog.open && typeof dialog.close === 'function') dialog.close(); });
  return <dialog ref={dialog} class="plz-dialog" aria-labelledby={`${id}-title`} aria-describedby={props.description ? `${id}-description` : undefined}
    onCancel={event => { event.preventDefault(); if (!props.busy) props.onClose(); }}
    onClick={event => { if (event.target === dialog && !props.busy) props.onClose(); }}>
    <Show when={props.open}>
      <div class="plz-dialog__panel">
        <h2 id={`${id}-title`} class="plz-dialog__title">{props.title}</h2>
        <Show when={props.description}><p id={`${id}-description`} class="plz-dialog__description">{props.description}</p></Show>
        <Show when={props.children}><div class="plz-dialog__body">{props.children}</div></Show>
        <div class="plz-dialog__actions">
          <Show when={props.cancelLabel}>{label => <Button type="button" variant="outline" data-plz-initial disabled={props.busy} onClick={() => props.onClose()}>{label()}</Button>}</Show>
          <Button type="button" variant="solid" data-plz-initial={props.cancelLabel ? undefined : ''} accent={props.tone === 'destructive' ? 'red' : undefined} disabled={props.busy} onClick={() => props.onConfirm()}>{props.confirmLabel}</Button>
        </div>
      </div>
    </Show>
  </dialog>;
}
