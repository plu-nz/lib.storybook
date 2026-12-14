import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { Steps, type Step } from '../components/Steps';
import { Frame, narrow } from './Frame';

const steps = (...states: Step['state'][]): Step[] => ['Commit', 'Deploy', 'Live'].map((label, index) => ({ label, state: states[index] ?? 'pending', stateLabel: states[index] }));
const meta = {
  title: 'Components/Steps',
  component: Steps,
  args: { label: 'Change status', steps: steps('done', 'running', 'pending') },
  render: args => <Frame><Steps {...args} /></Frame>,
} satisfies Meta<typeof Steps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Pending: Story = { args: { steps: steps('current', 'pending', 'pending') } };
export const Deploying: Story = { args: { steps: steps('done', 'running', 'pending') } };
export const Live: Story = { args: { steps: steps('done', 'done', 'done') } };
export const Failed: Story = { args: { steps: steps('done', 'failed', 'pending') } };
export const Light: Story = { render: args => <Frame mode="light"><Steps {...args} steps={steps('done', 'running', 'pending')} /><div style={{ height: '16px' }} /><Steps {...args} steps={steps('done', 'failed', 'pending')} /></Frame> };
export const Narrow: Story = { render: args => <Frame width={narrow}><Steps {...args} /></Frame> };
