import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { BottomNav, type BottomNavItem } from '../components/BottomNav';
import { createSignal } from 'solid-js';
import { Frame, wide } from './Frame';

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
/** Uses the phone viewport from Storybook's toolbar, because the layout depends on viewport width and not on the frame. */
export const Narrow: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } } };
export const Wide: Story = { render: args => <Frame width={wide} contain><BottomNav {...args} /></Frame> };
export const ClickHandler: Story = { args: { items: items.map(i => ({ ...i, onClick: (e: MouseEvent) => { e.preventDefault(); console.log('navigate', i.href); } })) } };
const tabs: BottomNavItem[] = items.slice(0, 4).map(({ href: _href, current: _current, ...rest }) => ({ ...rest, value: rest.label.toLowerCase() }));
/** Items without href are buttons: the nav value marks the active one with aria-current="page" and onSelect receives the clicked value. Use it for in-page tabs. */
export const Tabs: Story = { render: args => {
  const [value, setValue] = createSignal('move');
  return <Frame width="100%" contain><BottomNav {...args} items={tabs} value={value()} onSelect={setValue} /></Frame>;
} };
