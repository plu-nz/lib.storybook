import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { Badge } from '../components/Badge';
import { Frame } from './Frame';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  argTypes: { tone: { control: 'select', options: ['neutral', 'accent', 'success', 'warning', 'danger'] } },
  args: { tone: 'neutral', children: 'Latest 200' },
  render: args => <Frame><Badge {...args} /></Frame>,
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Accent: Story = { args: { tone: 'accent', children: 'Manager' } };
export const StatusTones: Story = { render: () => <Frame><div style={{ display: 'flex', 'flex-wrap': 'wrap', gap: '8px' }}>
  <Badge tone="success">Live</Badge><Badge tone="warning">Pull request</Badge><Badge tone="danger">Failed</Badge>
</div></Frame> };
export const StatusTonesLight: Story = { render: () => <Frame mode="light"><div style={{ display: 'flex', 'flex-wrap': 'wrap', gap: '8px' }}>
  <Badge tone="success">Live</Badge><Badge tone="warning">Pull request</Badge><Badge tone="danger">Failed</Badge>
</div></Frame> };
