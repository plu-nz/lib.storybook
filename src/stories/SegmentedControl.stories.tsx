import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { createSignal } from 'solid-js';
import { SegmentedControl, type SegmentedControlProps } from '../components/SegmentedControl';
import { Frame, narrow, wide } from './Frame';

function Controlled(props: SegmentedControlProps) {
  const [value, setValue] = createSignal(props.value);
  return <SegmentedControl {...props} value={value()} onChange={next => { setValue(next); props.onChange(next); }} />;
}
const meta = {
  title: 'Components/Segmented control',
  component: SegmentedControl,
  args: { label: 'Filter products', value: 'active', options: [{ value: 'active', label: 'Active', count: 12 }, { value: 'archived', label: 'Archived', count: 3 }], onChange: () => undefined },
  render: args => <Frame><Controlled {...args} /></Frame>,
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithoutCounts: Story = { args: { options: [{ value: 'active', label: 'Active' }, { value: 'archived', label: 'Archived' }] } };
export const ThreeOptions: Story = { args: { value: 'all', options: [{ value: 'all', label: 'All', count: 40 }, { value: 'in', label: 'In', count: 25 }, { value: 'out', label: 'Out', count: 15 }] } };
export const Narrow: Story = { render: args => <Frame width={narrow}><Controlled {...args} /></Frame> };
export const Wide: Story = { render: args => <Frame width={wide}><Controlled {...args} /></Frame> };
