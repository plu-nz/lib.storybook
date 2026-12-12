import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { CardHeader } from '../components/CardHeader';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { iconNames } from '../components/Icon';
import { Frame, narrow, wide } from './Frame';

const meta = {
  title: 'Components/Card header',
  component: CardHeader,
  argTypes: { icon: { control: 'select', options: [undefined, ...iconNames] }, level: { control: 'select', options: [2, 3] } },
  args: { title: 'Find a product', description: 'Scan a barcode or type it below.', icon: 'scan', level: 2 },
  render: args => <Frame><Card><CardHeader {...args} /></Card></Frame>,
} satisfies Meta<typeof CardHeader>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithAside: Story = { args: { icon: undefined, title: 'Recent movements', description: 'The latest activity appears here.', aside: <Badge>Latest 200</Badge> } };
export const TitleOnly: Story = { args: { icon: undefined, description: undefined } };
export const Narrow: Story = { args: { aside: <Badge>Whole units</Badge> }, render: args => <Frame width={narrow}><Card><CardHeader {...args} /></Card></Frame> };
export const Wide: Story = { args: { aside: <Badge>Whole units</Badge> }, render: args => <Frame width={wide}><Card><CardHeader {...args} /></Card></Frame> };
