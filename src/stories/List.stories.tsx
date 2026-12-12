import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { List, ListRow } from '../components/List';
import { Card } from '../components/Card';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Icon } from '../components/Icon';
import { Frame, narrow, wide } from './Frame';

const box = <span class="plz-iconbox"><Icon name="product" /></span>;
const rows = <>
  <ListRow href="#cream" leading={box} title="Moisturizing cream" description="Acme · 7891234567895" value="12" caption="Balance" />
  <ListRow href="#shampoo" leading={box} title="Shampoo with a very long name that has to wrap on narrow screens" description="Acme · 7891234567896" value="0" caption="Balance" />
</>;
const meta = {
  title: 'Components/List',
  component: List,
  render: () => <Frame><Card><List>{rows}</List></Card></Frame>,
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;
export const LinkRows: Story = {};
export const ButtonRows: Story = { render: () => <Frame><Card><List><ListRow onClick={() => console.log('open')} title="Open the details" description="A button row" trailing={<Icon name="chevron-right" />} /></List></Card></Frame> };
export const PeopleWithBadges: Story = { render: () => <Frame><Card><List><ListRow leading={<Avatar name="ana.lima@example.com" />} title="ana.lima@example.com" trailing={<Badge tone="accent">Manager</Badge>} /><ListRow leading={<Avatar name="Bruno Souza" />} title="Bruno Souza" description="Joined 3 days ago" trailing={<Badge>Operator</Badge>} /></List></Card></Frame> };
export const History: Story = { render: () => <Frame><Card><List><ListRow leading={<span class="plz-iconbox"><Icon name="arrow-up" /></span>} title="Moisturizing cream" description="Receipt · Ana" detail="12/12/2026, 10:30" value="+5" caption="units" /><ListRow leading={<span class="plz-iconbox"><Icon name="arrow-down" /></span>} title="Moisturizing cream" description="Issue · Bruno" detail="11/12/2026, 16:02" value="-2" caption="units" /></List></Card></Frame> };
export const Narrow: Story = { render: () => <Frame width={narrow}><Card><List>{rows}</List></Card></Frame> };
export const Wide: Story = { render: () => <Frame width={wide}><Card><List>{rows}</List></Card></Frame> };
