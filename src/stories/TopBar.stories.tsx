import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { TopBar } from '../components/TopBar';
import { SelectField } from '../components/SelectField';
import { LinkButton } from '../components/LinkButton';
import { Icon } from '../components/Icon';
import { Frame, narrow, wide } from './Frame';

const stockSwitcher = <SelectField variant="inline" label="Current stock"><option>Main stock</option><option>Warehouse</option></SelectField>;
const account = <LinkButton href="#account" variant="ghost" size="sm"><Icon name="account" />Account</LinkButton>;
const meta = {
  title: 'Components/Top bar',
  component: TopBar,
  parameters: { layout: 'fullscreen' },
  args: { start: stockSwitcher, end: account },
  render: args => <Frame width="100%"><TopBar {...args} /></Frame>,
} satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const TitleOnly: Story = { args: { start: <strong>Administration</strong> } };
export const Narrow: Story = { render: args => <Frame width={narrow}><TopBar {...args} /></Frame> };
export const Wide: Story = { render: args => <Frame width={wide}><TopBar {...args} /></Frame> };
