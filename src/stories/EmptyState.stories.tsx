import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { EmptyState } from '../components/EmptyState';
import { LinkButton } from '../components/LinkButton';
import { Card } from '../components/Card';
import { iconNames } from '../components/Icon';
import { Frame, narrow, wide } from './Frame';

const meta = {
  title: 'Components/Empty state',
  component: EmptyState,
  argTypes: { icon: { control: 'select', options: [undefined, ...iconNames] } },
  args: { children: 'No products yet. Register the first one to start recording movements.' },
  render: args => <Frame><Card><EmptyState {...args} /></Card></Frame>,
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithAction: Story = { args: { icon: 'product', title: 'Nothing here', action: <LinkButton href="#new">New product</LinkButton> } };
export const Narrow: Story = { render: args => <Frame width={narrow}><Card><EmptyState {...args} /></Card></Frame> };
export const Wide: Story = { render: args => <Frame width={wide}><Card><EmptyState {...args} /></Card></Frame> };
