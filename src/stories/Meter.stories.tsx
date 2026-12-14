import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { Meter } from '../components/Meter';
import { Frame, narrow } from './Frame';

const meta = {
  title: 'Components/Meter',
  component: Meter,
  argTypes: { tone: { control: 'select', options: ['success', 'info', 'warning', 'danger'] }, value: { control: { type: 'range', min: 0, max: 100 } } },
  args: { label: 'Rollout', value: 40, valueText: '40 percent', tone: 'success' },
  render: args => <Frame><div style={{ display: 'flex', 'align-items': 'center', gap: '12px' }}><div style={{ width: '120px' }}><Meter {...args} /></div><span>{args.value}%</span></div></Frame>,
} satisfies Meta<typeof Meter>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Empty: Story = { args: { value: 0, valueText: '0 percent' } };
export const Full: Story = { args: { value: 100, valueText: '100 percent' } };
export const Tones: Story = { render: () => <Frame><div style={{ display: 'grid', gap: '12px' }}>
  <Meter label="Success" value={60} tone="success" /><Meter label="Info" value={60} tone="info" /><Meter label="Warning" value={60} tone="warning" /><Meter label="Danger" value={60} tone="danger" />
</div></Frame> };
export const Light: Story = { render: args => <Frame mode="light"><Meter {...args} /></Frame> };
export const Narrow: Story = { render: args => <Frame width={narrow}><Meter {...args} /></Frame> };
