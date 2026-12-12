import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { BottomNav, type BottomNavItem } from '../components/BottomNav';
import { Frame, narrow, wide } from './Frame';

const items: BottomNavItem[] = [
  { label: 'Move', href: '#move', icon: 'move', current: true },
  { label: 'Products', href: '#products', icon: 'products' },
  { label: 'History', href: '#history', icon: 'history' },
  { label: 'People', href: '#people', icon: 'people' },
  { label: 'Import', href: '#import', icon: 'import' },
];
const meta = {
  title: 'Components/Bottom nav',
  component: BottomNav,
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Fixed to the viewport in an app. These stories contain it in a box. The layout switches from stacked to inline above 600px of viewport width.' } } },
  args: { label: 'Sections', items },
  render: args => <Frame width="100%" contain><BottomNav {...args} /></Frame>,
} satisfies Meta<typeof BottomNav>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const ThreeItems: Story = { args: { items: items.slice(0, 3) } };
export const Narrow: Story = { render: args => <Frame width={narrow} contain><BottomNav {...args} /></Frame> };
export const Wide: Story = { render: args => <Frame width={wide} contain><BottomNav {...args} /></Frame> };
export const ClickHandler: Story = { args: { items: items.map(i => ({ ...i, onClick: (e: MouseEvent) => { e.preventDefault(); console.log('navigate', i.href); } })) } };
