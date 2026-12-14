import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { createSignal } from 'solid-js';
import { SearchField, type SearchFieldProps } from '../components/SearchField';
import { Frame, narrow } from './Frame';

function Controlled(props: SearchFieldProps) {
  const [value, setValue] = createSignal(props.value);
  return <SearchField {...props} value={value()} onValueChange={next => { setValue(next); props.onValueChange(next); }} />;
}
const meta = {
  title: 'Components/Search field',
  component: SearchField,
  args: { label: 'Search flags', clearLabel: 'Clear search', placeholder: 'Search flags', value: '', disabled: false, onValueChange: () => undefined },
  render: args => <Frame><Controlled {...args} /></Frame>,
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Filled: Story = { args: { value: 'checkout' } };
export const Disabled: Story = { args: { disabled: true } };
export const Light: Story = { render: args => <Frame mode="light"><Controlled {...args} value="checkout" /></Frame> };
export const Narrow: Story = { render: args => <Frame width={narrow}><Controlled {...args} /></Frame> };
