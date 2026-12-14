import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { Kbd } from '../components/Kbd';
import { Frame } from './Frame';

const meta = {
  title: 'Components/Kbd',
  component: Kbd,
  args: { children: '/' },
  render: args => <Frame><Kbd {...args} /></Frame>,
} satisfies Meta<typeof Kbd>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Shortcut: Story = { render: () => <Frame><span>Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> to search</span></Frame> };
export const Light: Story = { render: () => <Frame mode="light"><span>Press <Kbd>Esc</Kbd> to close</span></Frame> };
