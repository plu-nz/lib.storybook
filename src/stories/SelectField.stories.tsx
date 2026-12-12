import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { SelectField } from '../components/SelectField';
import { Frame, narrow, wide } from './Frame';

const options = <><option value="receipt">Receipt</option><option value="issue">Issue</option><option value="return">Return</option></>;
const meta = {
  title: 'Components/Select field',
  component: SelectField,
  argTypes: { variant: { control: 'select', options: ['field', 'inline'] }, disabled: { control: 'boolean' } },
  args: { label: 'Kind', hint: 'Choose what happened.', variant: 'field', children: options },
  render: args => <Frame><SelectField {...args} /></Frame>,
} satisfies Meta<typeof SelectField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Error: Story = { args: { error: 'Choose a kind to continue.', hint: undefined } };
export const Disabled: Story = { args: { disabled: true } };
export const Inline: Story = { args: { variant: 'inline', label: 'Current stock', hint: undefined } };
export const Narrow: Story = { render: args => <Frame width={narrow}><SelectField {...args} /></Frame> };
export const Wide: Story = { render: args => <Frame width={wide}><SelectField {...args} /></Frame> };
