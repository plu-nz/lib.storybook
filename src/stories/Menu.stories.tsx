import type { Meta, StoryObj } from 'storybook-solidjs-vite';
import { createSignal, For } from 'solid-js';
import { Menu, MenuGroup, MenuItem, MenuSeparator, type MenuProps } from '../components/Menu';
import { Dialog } from '../components/Dialog';
import { TopBar } from '../components/TopBar';
import { Frame, narrow, wide } from './Frame';

const languages = [['system', 'System'], ['en', 'English'], ['pt-BR', 'Português'], ['es', 'Español']] as const;

/** The Account menu of a top bar: a language radio group, a Privacy item that opens a Dialog, and Sign out. */
function AccountMenu(props: Omit<MenuProps, 'label' | 'children'>) {
  const [language, setLanguage] = createSignal<string>('system');
  const [privacy, setPrivacy] = createSignal(false);
  const [signedOut, setSignedOut] = createSignal(false);
  return <>
    <Menu {...props} label="Account" icon="account">
      <MenuGroup label="Language">
        <For each={languages}>{lang => <MenuItem checked={language() === lang[0]} onSelect={() => setLanguage(lang[0])}>{lang[1]}</MenuItem>}</For>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem icon="settings" onSelect={() => setPrivacy(true)}>Privacy</MenuItem>
      <MenuSeparator />
      <MenuItem icon="sign-out" tone="destructive" onSelect={() => setSignedOut(true)}>Sign out</MenuItem>
    </Menu>
    <Dialog open={privacy()} title="Privacy" description="Only the data needed to run the service is stored, and it is never sold."
      confirmLabel="Got it" cancelLabel="Close" onConfirm={() => setPrivacy(false)} onClose={() => setPrivacy(false)} />
    {signedOut() && <span style={{ 'font-size': '.8125rem' }}>Signed out</span>}
  </>;
}

const meta = {
  title: 'Components/Menu',
  component: Menu,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    variant: { control: 'select', options: ['solid', 'outline', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md'] },
    align: { control: 'select', options: ['end', 'start'] },
    collapseLabel: { control: 'boolean' },
  },
  args: { label: 'Account', icon: 'account', variant: 'ghost', size: 'sm', align: 'end', collapseLabel: true },
  render: args => <Frame width="100%" contain><TopBar start={<strong>Pallet</strong>} end={<AccountMenu variant={args.variant} size={args.size} align={args.align} collapseLabel={args.collapseLabel} />} /></Frame>,
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AlignStart: Story = { args: { align: 'start' }, render: args => <Frame width="100%" contain><div style={{ padding: '16px' }}><AccountMenu align={args.align} variant="outline" size="md" /></div></Frame> };
export const Actions: Story = {
  render: () => <Frame contain>
    <Menu label="Actions" variant="outline" align="start">
      <MenuItem icon="plus" onSelect={() => {}}>New product</MenuItem>
      <MenuItem icon="import" onSelect={() => {}}>Import</MenuItem>
      <MenuSeparator />
      <MenuItem disabled>Archived</MenuItem>
      <MenuItem tone="destructive" onSelect={() => {}}>Delete</MenuItem>
    </Menu>
  </Frame>,
};
export const Narrow: Story = { render: args => <Frame width={narrow} contain><TopBar start={<strong>Pallet</strong>} end={<AccountMenu variant={args.variant} size={args.size} align={args.align} collapseLabel={args.collapseLabel} />} /></Frame> };
export const Wide: Story = { render: args => <Frame width={wide} contain><TopBar start={<strong>Pallet</strong>} end={<AccountMenu variant={args.variant} size={args.size} align={args.align} collapseLabel={false} />} /></Frame> };
