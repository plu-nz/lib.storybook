import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { createSignal } from 'solid-js';
import { NumberStepper, type NumberStepperProps } from '../components/NumberStepper';
import { Frame, narrow, wide } from './Frame';

function Controlled(props: Omit<NumberStepperProps, 'value'> & { start?: string }) {
  const [value, setValue] = createSignal(props.start ?? '1');
  return <NumberStepper {...props} value={value()} onValueChange={setValue} />;
}
const meta = {
  title: 'Components/Number stepper',
  component: NumberStepper,
  argTypes: { min: { control: 'number' }, max: { control: 'number' }, step: { control: 'number' }, disabled: { control: 'boolean' } },
  args: { label: 'Quantity', decrementLabel: 'Decrease quantity', incrementLabel: 'Increase quantity', value: '1', min: 1, step: 1, hint: 'Whole units' },
  render: args => <Frame><Controlled {...args} start={String(args.value)} /></Frame>,
} satisfies Meta<typeof NumberStepper>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const AllowsNegative: Story = { args: { min: undefined, value: '0', hint: 'Negative values subtract (correction).' } };
export const WithMax: Story = { args: { min: 0, max: 10, value: '9' } };
export const DecimalStep: Story = { args: { step: 0.1, value: '0.2', min: 0, hint: 'Steps of 0.1 stay exact: 0.2 plus one step is 0.3.' } };
export const Error: Story = { args: { error: 'Enter a whole number.', hint: undefined } };
export const Disabled: Story = { args: { disabled: true } };
export const Narrow: Story = { render: args => <Frame width={narrow}><Controlled {...args} start={String(args.value)} /></Frame> };
export const Wide: Story = { render: args => <Frame width={wide}><Controlled {...args} start={String(args.value)} /></Frame> };
