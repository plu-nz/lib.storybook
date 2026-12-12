import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { Avatar } from '../components/Avatar';
import { Frame } from './Frame';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  argTypes: { size: { control: 'select', options: ['sm', 'md'] } },
  args: { name: 'Ana Lima', size: 'md' },
  render: args => <Frame><Avatar {...args} /></Frame>,
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const FromEmail: Story = { args: { name: 'bruno.souza@example.com' } };
export const Small: Story = { args: { size: 'sm' } };
export const Square: Story = { render: args => <Frame shape="square"><Avatar {...args} /></Frame> };
