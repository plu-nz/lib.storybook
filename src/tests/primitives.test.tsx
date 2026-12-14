import { afterEach, describe, expect, it, vi } from 'vitest';
import { createSignal, flush } from 'solid-js';
import { render } from '@solidjs/web';
import { Toggle } from '../components/Toggle';
import { Chip } from '../components/Chip';
import { Meter } from '../components/Meter';
import { Steps } from '../components/Steps';
import { SearchField } from '../components/SearchField';
import { Alert } from '../components/Alert';
import { iconPaths } from '../components/Icon';
import { Dialog } from '../components/Dialog';

let dispose: (() => void) | undefined;
afterEach(() => { dispose?.(); dispose = undefined; document.body.innerHTML = ''; });
function mount(view: () => any) {
  const host = document.createElement('div');
  document.body.append(host);
  dispose = render(view, host);
  flush();
  return host;
}

describe('Toggle', () => {
  it('is a switch that reports the requested state and does not flip itself', () => {
    const onChange = vi.fn();
    const host = mount(() => <Toggle label="Checkout" checked={false} stateLabel="Off" onChange={onChange} />);
    const button = host.querySelector('button')!;
    expect(button.getAttribute('role')).toBe('switch');
    expect(button.getAttribute('aria-label')).toBe('Checkout');
    expect(button.getAttribute('aria-checked')).toBe('false');
    button.click();
    expect(onChange).toHaveBeenCalledWith(true);
    expect(button.getAttribute('aria-checked')).toBe('false');
  });
  it('follows its checked prop and ignores clicks while disabled', () => {
    const onChange = vi.fn();
    const [checked, setChecked] = createSignal(true);
    const host = mount(() => <Toggle label="Checkout" checked={checked()} disabled onChange={onChange} />);
    const button = host.querySelector('button')!;
    expect(button.getAttribute('aria-checked')).toBe('true');
    setChecked(false); flush();
    expect(button.getAttribute('aria-checked')).toBe('false');
    button.click();
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('Chip', () => {
  it('is a static tag without onSelectedChange', () => {
    const host = mount(() => <Chip mono>feature-x</Chip>);
    expect(host.querySelector('button')).toBeNull();
    expect(host.querySelector('.plz-chip--mono')?.textContent).toBe('feature-x');
  });
  it('is a toggle button with aria-pressed and a check mark when selected', () => {
    const onSelectedChange = vi.fn();
    const [selected, setSelected] = createSignal(false);
    const host = mount(() => <Chip selected={selected()} onSelectedChange={on => { onSelectedChange(on); setSelected(on); }}>On</Chip>);
    const button = host.querySelector('button')!;
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(button.querySelector('svg')).toBeNull();
    button.click(); flush();
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.querySelector('svg')).not.toBeNull();
    button.click(); flush();
    expect(onSelectedChange).toHaveBeenLastCalledWith(false);
  });
});

describe('Meter', () => {
  it('exposes aria values and clamps to the range', () => {
    const host = mount(() => <><Meter label="Rollout" value={25} valueText="25 percent" /><Meter label="Over" value={140} /><Meter label="Under" value={-5} /></>);
    const [a, over, under] = Array.from(host.querySelectorAll<HTMLElement>('[role=meter]'));
    expect(a!.getAttribute('aria-valuenow')).toBe('25');
    expect(a!.getAttribute('aria-valuemin')).toBe('0');
    expect(a!.getAttribute('aria-valuemax')).toBe('100');
    expect(a!.getAttribute('aria-valuetext')).toBe('25 percent');
    expect((a!.firstElementChild as HTMLElement).style.width).toBe('25%');
    expect(over!.getAttribute('aria-valuenow')).toBe('100');
    expect(under!.getAttribute('aria-valuenow')).toBe('0');
  });
});

describe('Steps', () => {
  it('marks the current step, adds icons for done and failed, and exposes state text', () => {
    const host = mount(() => <Steps label="Change status" steps={[
      { label: 'Commit', state: 'done', stateLabel: 'done' },
      { label: 'Deploy', state: 'running', stateLabel: 'in progress' },
      { label: 'Live', state: 'pending' },
    ]} />);
    const items = Array.from(host.querySelectorAll('li'));
    expect(host.querySelector('ol')?.getAttribute('aria-label')).toBe('Change status');
    expect(items.map(li => li.getAttribute('aria-current'))).toEqual([null, 'step', null]);
    expect(items[0]!.querySelector('svg')).not.toBeNull();
    expect(items[1]!.querySelector('.plz-step__run')).not.toBeNull();
    expect(items[1]!.querySelector('.plz-sr')?.textContent).toBe('in progress');
  });
  it('shows a cross for a failed step', () => {
    const host = mount(() => <Steps label="s" steps={[{ label: 'Deploy', state: 'failed' }]} />);
    expect(host.querySelector('li')?.getAttribute('data-state')).toBe('failed');
    expect(host.querySelector('li svg')).not.toBeNull();
  });
});

describe('SearchField', () => {
  it('reports input, clears with the button and with Escape, and returns focus to the input', () => {
    const [value, setValue] = createSignal('');
    const host = mount(() => <SearchField label="Search flags" clearLabel="Clear search" placeholder="Search" value={value()} onValueChange={setValue} />);
    const input = host.querySelector('input')!;
    expect(input.type).toBe('search');
    expect(input.getAttribute('aria-label')).toBe('Search flags');
    expect(host.querySelector('.plz-search__clear')).toBeNull();
    input.value = 'check'; input.dispatchEvent(new InputEvent('input', { bubbles: true })); flush();
    expect(value()).toBe('check');
    const clear = host.querySelector<HTMLButtonElement>('.plz-search__clear')!;
    expect(clear.getAttribute('aria-label')).toBe('Clear search');
    clear.click(); flush();
    expect(value()).toBe('');
    expect(document.activeElement).toBe(input);
    setValue('abc'); flush();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); flush();
    expect(value()).toBe('');
  });
});

describe('Alert', () => {
  it('announces error at once and the rest politely', () => {
    const host = mount(() => <><Alert tone="error">e</Alert><Alert tone="warning">w</Alert></>);
    expect(Array.from(host.querySelectorAll('.plz-alert')).map(el => el.getAttribute('role'))).toEqual(['alert', 'status']);
  });
  it('shows an icon and an action only when asked', () => {
    const host = mount(() => <><Alert>plain</Alert><Alert tone="warning" icon action={<button type="button">Retry</button>}>with</Alert></>);
    const [plain, rich] = Array.from(host.querySelectorAll('.plz-alert'));
    expect(plain!.querySelector('.plz-alert__icon')).toBeNull();
    expect(plain!.querySelector('.plz-alert__action')).toBeNull();
    expect(rich!.querySelector('.plz-alert__icon svg')).not.toBeNull();
    expect(rich!.querySelector('.plz-alert__action button')?.textContent).toBe('Retry');
  });
});

describe('Alert role and icon', () => {
  it('lets the role override the tone default and keeps defaults when omitted', () => {
    const host = mount(() => <><Alert tone="warning" role="alert">a</Alert><Alert tone="info" role="note">n</Alert><Alert tone="error" role="status">s</Alert><Alert tone="error">d</Alert></>);
    expect(Array.from(host.querySelectorAll('.plz-alert')).map(el => el.getAttribute('role'))).toEqual(['alert', 'note', 'status', 'alert']);
  });
  it('draws the tone icon for true and the named icon for an Icon name', () => {
    const path = (el: Element) => el.querySelector('.plz-alert__icon path')?.getAttribute('d');
    const host = mount(() => <><Alert tone="info" icon>t</Alert><Alert tone="info" icon="lock">l</Alert><Alert tone="info" icon={false}>n</Alert></>);
    const [tone, lock, none] = Array.from(host.querySelectorAll('.plz-alert'));
    expect(path(tone!)).toBe(iconPaths.info);
    expect(path(lock!)).toBe(iconPaths.lock);
    expect(none!.querySelector('.plz-alert__icon')).toBeNull();
  });
});

describe('Dialog sheet', () => {
  function open(props: { variant?: 'centered' | 'sheet'; closeLabel?: string; onClose?: () => void } = {}) {
    const host = mount(() => <Dialog open title="Change" confirmLabel="Save" cancelLabel="Cancel" variant={props.variant} closeLabel={props.closeLabel} onConfirm={() => {}} onClose={props.onClose ?? (() => {})} />);
    return host.querySelector('dialog')!;
  }
  it('is centered by default and a sheet on request', () => {
    expect(open().dataset.plzVariant).toBe('centered');
    dispose?.(); document.body.innerHTML = '';
    expect(open({ variant: 'sheet' }).dataset.plzVariant).toBe('sheet');
  });
  it('renders a named close button only when closeLabel is set, and it calls onClose', () => {
    const none = open();
    expect(none.querySelector('.plz-dialog__close')).toBeNull();
    dispose?.(); document.body.innerHTML = '';
    const onClose = vi.fn();
    const dialog = open({ closeLabel: 'Close dialog', onClose });
    const close = dialog.querySelector<HTMLButtonElement>('.plz-dialog__close')!;
    expect(close.getAttribute('aria-label')).toBe('Close dialog');
    close.click();
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
