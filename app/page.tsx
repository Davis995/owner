'use client';

import { useEffect, useState } from 'react';
import { AppShell, Burger, Group, Text, UnstyledButton, rem } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconDashboard, IconUsers, IconCreditCard, IconBell, IconDatabase, IconChartBar, IconSettings, IconMail } from '@tabler/icons-react';
import { DashboardOverview } from '@/components/DashboardOverview';
import { UserManagement } from '@/components/UserManagement';
import { BillingOverview } from '@/components/BillingOverview';
import { NotificationManagement } from '@/components/NotificationManagement';
import { TenantManagement } from '@/components/TenantManagement';
import { Analytics } from '@/components/Analytics';
import { Settings } from '@/components/Settings';

const navigation = [
  { icon: IconDashboard, label: 'Dashboard', value: 'dashboard' },
  { icon: IconUsers, label: 'User Management', value: 'users' },
  { icon: IconCreditCard, label: 'Billing', value: 'billing' },
  { icon: IconBell, label: 'Notifications', value: 'notifications' },
  { icon: IconDatabase, label: 'Tenants', value: 'tenants' },
  { icon: IconChartBar, label: 'Analytics', value: 'analytics' },
  { icon: IconMail, label: 'Email Config', value: 'email' },
  { icon: IconSettings, label: 'Settings', value: 'settings' },
];

export default function OwnerPortal() {
  const [opened, { toggle }] = useDisclosure();
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'users':
        return <UserManagement />;
      case 'billing':
        return <BillingOverview />;
      case 'notifications':
        return <NotificationManagement />;
      case 'tenants':
        return <TenantManagement />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Text size="xl" fw={700} c="blue">
            Smart Learning Owner Portal
          </Text>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Text size="sm" fw={500} c="dimmed" mb="md">
          Navigation
        </Text>
        {navigation.map((item) => (
          <UnstyledButton
            key={item.value}
            onClick={() => setActiveTab(item.value)}
            style={{
              display: 'block',
              width: '100%',
              padding: rem(12),
              borderRadius: rem(8),
              backgroundColor: activeTab === item.value ? 'var(--mantine-color-blue-light)' : 'transparent',
              color: activeTab === item.value ? 'var(--mantine-color-blue-filled)' : 'inherit',
            }}
            mb="xs"
          >
            <Group>
              <item.icon size={20} />
              <Text size="sm">{item.label}</Text>
            </Group>
          </UnstyledButton>
        ))}
      </AppShell.Navbar>

      <AppShell.Main>
        <div className="fade-in">
          {renderContent()}
        </div>
      </AppShell.Main>
    </AppShell>
  );
}
