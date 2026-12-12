import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { Badge } from '../components/Badge';
import { Frame } from './Frame';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  argTypes: { tone: { control: 'select', options: ['neutral', 'accent'] } },
  args: { tone: 'neutral', children: 'Latest 200' },
  render: args => <Frame><Badge {...args} /></Frame>,
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Accent: Story = { args: { tone: 'accent', children: 'Manager' } };
