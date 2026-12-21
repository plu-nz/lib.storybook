import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { createSignal } from 'solid-js';
import { Sheet, type SheetProps } from '../components/Sheet';
import { Button } from '../components/Button';
import { TextField } from '../components/TextField';
import { Frame } from './Frame';

function Demo(props: Pick<SheetProps, 'title' | 'closeLabel'> & { fields?: number; single?: boolean }) {
  const [open, setOpen] = createSignal(false);
  const close = () => setOpen(false);
  return <>
    <Button type="button" onClick={() => setOpen(true)}>Open sheet</Button>
    <Sheet title={props.title} closeLabel={props.closeLabel} open={open()} onClose={close}
      footer={props.single
        ? <Button type="button" variant="solid" onClick={close}>Save</Button>
        : <><Button type="button" variant="outline" onClick={close}>Cancel</Button><Button type="button" variant="solid" onClick={close}>Save</Button></>}>
      {fields(props.fields ?? 2)}
    </Sheet>
  </>;
}
const fields = (count: number) => Array.from({ length: count }, (_, i) => <TextField label={`Field ${i + 1}`} name={`f${i}`} />);
const meta = {
  title: 'Components/Sheet',
  component: Sheet,
  parameters: { docs: { description: { component: 'A modal sheet on the native dialog element: a bottom sheet below 600px (it rides above the on-screen keyboard through the visual viewport) and a centered dialog above. The first field takes focus on open, Escape, the backdrop and the close button call onClose, focus returns to the opener, and the footer stays pinned under the scrolling body above the safe area. Inputs are at least 16px so iOS does not zoom.' } } },
  args: { open: false, title: 'Edit entry', closeLabel: 'Close', onClose: () => {} },
  render: args => <Frame width="min(calc(100vw - 32px), 420px)"><Demo title={args.title} closeLabel={args.closeLabel} /></Frame>,
} satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
/** Many fields: the body scrolls and the footer stays visible. */
export const LongContent: Story = { render: args => <Frame width="min(calc(100vw - 32px), 420px)"><Demo title={args.title} closeLabel={args.closeLabel} fields={14} /></Frame> };
export const SingleAction: Story = { render: args => <Frame width="min(calc(100vw - 32px), 420px)"><Demo title={args.title} closeLabel={args.closeLabel} fields={1} single /></Frame> };
export const OpenOnLoad: Story = { render: args => <Frame width="min(calc(100vw - 32px), 420px)"><Sheet {...args} open footer={<Button type="button" variant="solid">Save</Button>}>{fields(2)}</Sheet></Frame> };
/** Uses the phone viewport from the Storybook toolbar: below 600px the sheet docks to the bottom edge. */
export const Phone: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } } };
export const Light: Story = { render: args => <Frame mode="light" width="min(calc(100vw - 32px), 420px)"><Demo title={args.title} closeLabel={args.closeLabel} /></Frame> };
