import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { For } from 'solid-js';
import { Icon, iconNames } from '../components/Icon';
import { Frame, wide } from './Frame';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  argTypes: { name: { control: 'select', options: iconNames }, size: { control: { type: 'range', min: 12, max: 48 } } },
  args: { name: 'scan', size: 24 },
  render: args => <Frame><Icon {...args} /></Frame>,
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithLabel: Story = { args: { label: 'Scan a barcode' } };
export const AllIcons: Story = { render: () => <Frame width={wide}><div style={{ display: 'grid', 'grid-template-columns': 'repeat(auto-fill, minmax(110px, 1fr))', gap: '16px' }}><For each={iconNames}>{name => <div style={{ display: 'flex', 'flex-direction': 'column', 'align-items': 'center', gap: '6px' }}><Icon name={name} size={24} /><code style={{ 'font-size': '12px' }}>{name}</code></div>}</For></div></Frame> };
