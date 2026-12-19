import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs';

function SettingsTabs({
  activationMode,
  orientation,
}: {
  activationMode?: 'automatic' | 'manual';
  orientation?: 'horizontal' | 'vertical';
}) {
  return (
    <Tabs defaultValue="account" activationMode={activationMode} orientation={orientation}>
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account panel</TabsContent>
      <TabsContent value="password">Password panel</TabsContent>
      <TabsContent value="billing">Billing panel</TabsContent>
    </Tabs>
  );
}

describe('Tabs', () => {
  it('switches panels on click with tablist/tab/tabpanel ARIA wiring', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="account" className="custom">
        <TabsList aria-label="Settings">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">Account panel</TabsContent>
        <TabsContent value="password">Password panel</TabsContent>
      </Tabs>,
    );

    const tablist = screen.getByRole('tablist', { name: 'Settings' });
    expect(tablist).toHaveAttribute('aria-orientation', 'horizontal');
    const account = screen.getByRole('tab', { name: 'Account' });
    const password = screen.getByRole('tab', { name: 'Password' });
    const panel = screen.getByRole('tabpanel', { name: 'Account' });

    expect(account).toHaveAttribute('aria-selected', 'true');
    expect(account).toHaveAttribute('tabindex', '0');
    expect(account).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', account.id);
    expect(panel).toHaveTextContent('Account panel');
    expect(password).toHaveAttribute('aria-selected', 'false');
    expect(password).toHaveAttribute('tabindex', '-1');
    expect(screen.queryByRole('tabpanel', { name: 'Password' })).not.toBeInTheDocument();

    await user.click(password);
    expect(password).toHaveAttribute('aria-selected', 'true');
    expect(password).toHaveAttribute('tabindex', '0');
    expect(account).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tabpanel', { name: 'Password' })).toHaveTextContent('Password panel');
  });

  it('moves with arrows, Home and End and selects automatically by default, skipping disabled', async () => {
    const user = userEvent.setup();
    render(<SettingsTabs />);

    const account = screen.getByRole('tab', { name: 'Account' });
    const password = screen.getByRole('tab', { name: 'Password' });
    account.focus();

    await user.keyboard('{ArrowRight}');
    expect(password).toHaveFocus();
    expect(password).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowRight}');
    expect(account).toHaveFocus();
    expect(account).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{End}');
    expect(password).toHaveFocus();
    expect(password).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Home}');
    expect(account).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(password).toHaveFocus();
    expect(password).toHaveAttribute('aria-selected', 'true');
  });

  it('only moves focus in manual activation and selects on activation', async () => {
    const user = userEvent.setup();
    render(<SettingsTabs activationMode="manual" />);

    const account = screen.getByRole('tab', { name: 'Account' });
    const password = screen.getByRole('tab', { name: 'Password' });
    account.focus();
    await user.keyboard('{ArrowRight}');
    expect(password).toHaveFocus();
    expect(password).toHaveAttribute('aria-selected', 'false');
    expect(account).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Enter}');
    expect(password).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Password' })).toBeInTheDocument();
  });

  it('supports controlled value and onValueChange', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    function Controlled() {
      const [value, setValue] = useState('account');
      return (
        <Tabs
          value={value}
          onValueChange={(next) => {
            onValueChange(next);
            setValue(next);
          }}
        >
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account">Account panel</TabsContent>
          <TabsContent value="password">Password panel</TabsContent>
        </Tabs>
      );
    }

    render(<Controlled />);
    await user.click(screen.getByRole('tab', { name: 'Password' }));
    expect(onValueChange).toHaveBeenCalledWith('password');
    expect(screen.getByRole('tabpanel', { name: 'Password' })).toBeInTheDocument();

    const { container } = render(
      <Tabs value="account" onValueChange={onValueChange}>
        <TabsList aria-label="Fixed">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">Account panel</TabsContent>
        <TabsContent value="password">Password panel</TabsContent>
      </Tabs>,
    );
    await user.click(container.querySelector('[role="tab"][data-value="password"]') as HTMLElement);
    expect(onValueChange).toHaveBeenLastCalledWith('password');
    expect(container.querySelector('[data-value="account"]')).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it('exposes vertical orientation, disabled triggers and forwarded refs', () => {
    const tabsRef = createRef<HTMLDivElement>();
    const triggerRef = createRef<HTMLButtonElement>();
    const contentRef = createRef<HTMLDivElement>();
    render(
      <Tabs ref={tabsRef} defaultValue="account" orientation="vertical">
        <TabsList aria-label="Settings">
          <TabsTrigger ref={triggerRef} value="account">
            Account
          </TabsTrigger>
          <TabsTrigger value="billing" disabled>
            Billing
          </TabsTrigger>
        </TabsList>
        <TabsContent ref={contentRef} value="account">
          Account panel
        </TabsContent>
      </Tabs>,
    );

    expect(tabsRef.current).toHaveClass('kern-tabs');
    expect(tabsRef.current).toHaveAttribute('data-orientation', 'vertical');
    expect(screen.getByRole('tablist', { name: 'Settings' })).toHaveAttribute(
      'aria-orientation',
      'vertical',
    );
    expect(triggerRef.current).toBe(screen.getByRole('tab', { name: 'Account' }));
    expect(screen.getByRole('tab', { name: 'Billing' })).toBeDisabled();
    expect(contentRef.current).toBe(screen.getByRole('tabpanel', { name: 'Account' }));
  });
});
