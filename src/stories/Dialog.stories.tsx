import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { createSignal } from 'solid-js';
import { Dialog, type DialogProps } from '../components/Dialog';
import { Button } from '../components/Button';
import { Frame } from './Frame';

function Demo(props: Omit<DialogProps, 'open' | 'onClose' | 'onConfirm'>) {
  const [open, setOpen] = createSignal(false);
  return <>
    <Button type="button" onClick={() => setOpen(true)}>Open dialog</Button>
    <Dialog {...props} open={open()} onClose={() => setOpen(false)} onConfirm={() => setOpen(false)} />
  </>;
}
const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  argTypes: { variant: { control: 'select', options: ['centered', 'sheet'] }, tone: { control: 'select', options: ['default', 'destructive'] }, busy: { control: 'boolean' }, open: { control: false }, onClose: { control: false }, onConfirm: { control: false } },
  args: { title: 'Confirm movement?', description: 'Issue of 3 units of Moisturizing cream.', confirmLabel: 'Confirm', cancelLabel: 'Back', tone: 'default', open: false, onClose: () => undefined, onConfirm: () => undefined },
  render: args => <Frame><Demo title={args.title} description={args.description} confirmLabel={args.confirmLabel} cancelLabel={args.cancelLabel} tone={args.tone} busy={args.busy} variant={args.variant} closeLabel={args.closeLabel}>{args.children}</Demo></Frame>,
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Destructive: Story = { args: { title: 'Delete this product?', description: 'This cannot be undone.', confirmLabel: 'Delete', cancelLabel: 'Cancel', tone: 'destructive' } };
export const SingleAction: Story = { args: { title: 'Privacy', description: 'Only the data needed to run the service is stored.', confirmLabel: 'Got it', cancelLabel: undefined } };
export const WithBody: Story = { args: { children: <p style={{ margin: 0 }}>Balance after: <strong>9</strong></p> } };
export const OpenOnLoad: Story = { render: args => <Frame><Dialog {...args} open /></Frame> };
export const Narrow: Story = { render: args => <Frame width="360px"><Demo title={args.title} description={args.description} confirmLabel={args.confirmLabel} cancelLabel={args.cancelLabel} /></Frame> };
export const WithCloseButton: Story = { args: { closeLabel: 'Close dialog' } };
/** Below 600px the sheet docks to the bottom edge; this story opens in a phone viewport. */
export const Sheet: Story = { args: { variant: 'sheet', closeLabel: 'Close dialog', children: <p style={{ margin: 0 }}>Balance after: <strong>9</strong></p> }, globals: { viewport: { value: 'mobile1', isRotated: false } }, render: args => <Frame><Dialog {...args} open /></Frame> };
export const SheetDestructive: Story = { args: { variant: 'sheet', tone: 'destructive', title: 'Delete this product?', description: 'This cannot be undone.', confirmLabel: 'Delete', cancelLabel: 'Cancel' }, globals: { viewport: { value: 'mobile1', isRotated: false } }, render: args => <Frame><Demo title={args.title} description={args.description} confirmLabel={args.confirmLabel} cancelLabel={args.cancelLabel} tone={args.tone} variant={args.variant} /></Frame> };
export const Light: Story = { render: args => <Frame mode="light"><Demo title={args.title} description={args.description} confirmLabel={args.confirmLabel} cancelLabel={args.cancelLabel} closeLabel="Close dialog" /></Frame> };
