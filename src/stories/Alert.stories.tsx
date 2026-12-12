import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { Alert } from '../components/Alert';
import { Frame, narrow, wide } from './Frame';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  argTypes: { tone: { control: 'select', options: ['info', 'success', 'error'] } },
  args: { tone: 'info', children: 'You were redirected to your stock.' },
  render: args => <Frame><Alert {...args} /></Frame>,
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Success: Story = { args: { tone: 'success', children: 'Saved.' } };
export const Error: Story = { args: { tone: 'error', title: 'Operation failed', children: 'Check your connection and permissions.' } };
export const Narrow: Story = { render: args => <Frame width={narrow}><Alert {...args} /></Frame> };
export const Wide: Story = { render: args => <Frame width={wide}><Alert {...args} /></Frame> };
