import { createEffect, createUniqueId, onSettled, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { Icon } from "./Icon";

export interface SheetProps {
  open: boolean;
  /** Visible heading and accessible name of the dialog. */
  title: string;
  /** Accessible name of the close button in the header. */
  closeLabel: string;
  /** Called on the close button, Escape and a click on the backdrop. The owner sets open to false; the sheet then closes and returns focus to the opener. */
  onClose: () => void;
  /** Scrolling content. The first input, select or textarea takes focus on open (an element with data-plz-initial wins). */
  children?: JSX.Element;
  /** Pinned under the scrolling body and above the safe area, such as the primary action. */
  footer?: JSX.Element;
}

/** A modal sheet on the native dialog element: docked to the bottom edge below 600px (riding above the on-screen keyboard through the visual viewport) and a centered dialog above it. Focus is trapped by the browser, starts on the first field and returns to the opener. */
export function Sheet(props: SheetProps) {
  const id = createUniqueId();
  let dialog!: HTMLDialogElement;
  let opener: HTMLElement | null = null;
  createEffect(() => props.open, open => {
    if (open) {
      opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (typeof dialog.showModal === "function") { if (!dialog.open) dialog.showModal(); } else dialog.setAttribute("open", "");
      const first = dialog.querySelector<HTMLElement>("[data-plz-initial]") ?? dialog.querySelector<HTMLElement>(".plz-sheet__body :is(input:not([type=hidden]), select, textarea):not(:disabled)");
      first?.focus();
    } else {
      if (typeof dialog.close === "function" && dialog.open) dialog.close(); else dialog.removeAttribute("open");
      const target = opener; opener = null;
      if (target?.isConnected) target.focus();
    }
  });
  onSettled(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () => {
      dialog.style.setProperty("--plz-sheet-kb", `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`);
      dialog.style.setProperty("--plz-sheet-max", `${viewport.height}px`);
    };
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      if (dialog.open && typeof dialog.close === "function") dialog.close();
    };
  });
  return <dialog ref={dialog} class="plz-sheet" aria-labelledby={`${id}-title`}
    onCancel={event => { event.preventDefault(); props.onClose(); }}
    onClose={() => { if (props.open) props.onClose(); }}
    onClick={event => { if (event.target === dialog) props.onClose(); }}>
    <Show when={props.open}>
      <div class="plz-sheet__head">
        <h2 id={`${id}-title`} class="plz-sheet__title">{props.title}</h2>
        <button type="button" class="plz-sheet__close" aria-label={props.closeLabel} onClick={() => props.onClose()}><Icon name="x" size={18} /></button>
      </div>
      <div class="plz-sheet__body">{props.children}</div>
      <Show when={props.footer}><div class="plz-sheet__footer">{props.footer}</div></Show>
    </Show>
  </dialog>;
}
