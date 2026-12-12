import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { PageHeader } from '../components/PageHeader';
import { LinkButton } from '../components/LinkButton';
import { Frame, narrow, wide } from './Frame';

const meta = {
  title: 'Components/Page header',
  component: PageHeader,
  args: { eyebrow: 'Main stock', title: 'Products', description: 'Your stock, organized in one place.' },
  render: args => <Frame width="min(92vw, 640px)"><PageHeader {...args} /></Frame>,
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithActions: Story = { args: { actions: <LinkButton href="#new" size="sm">New product</LinkButton> } };
export const WithBack: Story = { args: { eyebrow: undefined, back: <a href="#back" style={{ display: 'inline-flex', 'min-height': '44px', 'align-items': 'center', color: 'var(--plz-accent)' }}>‹ Products</a> } };
export const TitleOnly: Story = { args: { eyebrow: undefined, description: undefined } };
export const Narrow: Story = { args: { actions: <LinkButton href="#new" size="sm">New product</LinkButton> }, render: args => <Frame width={narrow}><PageHeader {...args} /></Frame> };
export const Wide: Story = { args: { actions: <LinkButton href="#new" size="sm">New product</LinkButton> }, render: args => <Frame width={wide}><PageHeader {...args} /></Frame> };
