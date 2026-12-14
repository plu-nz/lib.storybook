import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { createSignal } from 'solid-js';
import { Toggle, type ToggleProps } from '../components/Toggle';
import { Frame, narrow } from './Frame';

function Controlled(props: ToggleProps) {
  const [checked, setChecked] = createSignal(props.checked);
  return <Toggle {...props} checked={checked()} stateLabel={props.stateLabel ? (checked() ? 'On' : 'Off') : undefined} onChange={next => { setChecked(next); props.onChange(next); }} />;
}
const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  args: { label: 'New checkout', checked: false, stateLabel: 'Off', disabled: false, onChange: () => undefined },
  render: args => <Frame><Controlled {...args} /></Frame>,
} satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const On: Story = { args: { checked: true, stateLabel: 'On' } };
export const WithoutStateText: Story = { args: { stateLabel: undefined } };
export const Disabled: Story = { args: { disabled: true, checked: true, stateLabel: 'On' } };
export const Light: Story = { render: args => <Frame mode="light"><Controlled {...args} checked /></Frame> };
export const Square: Story = { render: args => <Frame shape="square"><Controlled {...args} checked /></Frame> };
export const Narrow: Story = { render: args => <Frame width={narrow}><Controlled {...args} /></Frame> };
