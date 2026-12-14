import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { createSignal, For } from 'solid-js';
import { Chip } from '../components/Chip';
import { Frame, narrow } from './Frame';

function Filters(props: { options: string[]; mono?: boolean }) {
  const [selected, setSelected] = createSignal<string[]>([props.options[0]!]);
  const toggle = (name: string, on: boolean) => setSelected(on ? [...selected(), name] : selected().filter(item => item !== name));
  return <div style={{ display: 'flex', 'flex-wrap': 'wrap', gap: '8px' }}>
    <For each={props.options}>{name => <Chip mono={props.mono} selected={selected().includes(name)} onSelectedChange={on => toggle(name, on)}>{name}</Chip>}</For>
  </div>;
}
const meta = {
  title: 'Components/Chip',
  component: Chip,
  argTypes: { mono: { control: 'boolean' }, selected: { control: 'boolean' }, disabled: { control: 'boolean' }, onSelectedChange: { control: false } },
  args: { children: 'feature/checkout', mono: true },
  render: args => <Frame><Chip {...args} /></Frame>,
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Tag: Story = { args: { mono: false, children: 'Beta' } };
export const FilterChips: Story = { render: () => <Frame><Filters options={['All', 'Enabled', 'Disabled', 'Stale']} /></Frame> };
export const MonoFilterChips: Story = { render: () => <Frame><Filters mono options={['main', 'staging', 'production']} /></Frame> };
export const Disabled: Story = { render: () => <Frame><Chip disabled selected onSelectedChange={() => undefined}>Disabled</Chip></Frame> };
export const Light: Story = { render: () => <Frame mode="light"><Filters options={['All', 'Enabled', 'Disabled']} /><div style={{ 'margin-top': '12px' }}><Chip mono>feature/checkout</Chip></div></Frame> };
export const Narrow: Story = { render: () => <Frame width={narrow}><Filters options={['All', 'Enabled', 'Disabled', 'Stale', 'Archived']} /></Frame> };
