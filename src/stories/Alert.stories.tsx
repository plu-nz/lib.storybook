import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';
import { Frame, narrow, wide } from './Frame';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  argTypes: { role: { control: 'select', options: [undefined, 'status', 'alert', 'note'] }, icon: { control: 'select', options: [false, true, 'lock', 'file', 'pull-request', 'info', 'alert'] }, tone: { control: 'select', options: ['info', 'success', 'warning', 'error'] } },
  args: { tone: 'info', children: 'You were redirected to your stock.' },
  render: args => <Frame><Alert {...args} /></Frame>,
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Success: Story = { args: { tone: 'success', children: 'Saved.' } };
export const Error: Story = { args: { tone: 'error', title: 'Operation failed', children: 'Check your connection and permissions.' } };
export const Warning: Story = { args: { tone: 'warning', title: 'Production change', children: 'This change reaches users once it is deployed.' } };
export const WithIcons: Story = { render: () => <Frame><div style={{ display: 'grid', gap: '12px' }}>
  <Alert icon tone="info" title="Heads up">Read-only access.</Alert><Alert icon tone="success">Saved.</Alert><Alert icon tone="warning" title="Production change">Needs a pull request.</Alert><Alert icon tone="error" title="Deploy failed">Check the workflow run.</Alert>
</div></Frame> };
export const WithAction: Story = { render: () => <Frame><Alert icon tone="error" title="Could not load flags" action={<Button size="sm" variant="outline">Retry</Button>}>Check your connection.</Alert></Frame> };
export const RoleOverride: Story = { render: () => <Frame><div style={{ display: 'grid', gap: '12px' }}>
  <Alert icon tone="warning" role="alert" title="Conflict">Someone changed this flag while you were editing. (warning tone, role alert)</Alert>
  <Alert icon="lock" tone="info" role="note" title="Read-only">You can view flags but not change them. (role note)</Alert>
</div></Frame> };
export const CustomIcon: Story = { render: () => <Frame><div style={{ display: 'grid', gap: '12px' }}>
  <Alert icon="lock" tone="info" role="note">Read-only access.</Alert><Alert icon="file" tone="error">Two files are invalid.</Alert><Alert icon="pull-request" tone="warning">Changes here go through a pull request.</Alert>
</div></Frame> };
export const Light: Story = { render: () => <Frame mode="light"><div style={{ display: 'grid', gap: '12px' }}>
  <Alert icon tone="info">Info.</Alert><Alert icon tone="success">Success.</Alert><Alert icon tone="warning">Warning.</Alert><Alert icon tone="error">Error.</Alert>
</div></Frame> };
export const Narrow: Story = { render: args => <Frame width={narrow}><Alert {...args} /></Frame> };
export const Wide: Story = { render: args => <Frame width={wide}><Alert {...args} /></Frame> };
