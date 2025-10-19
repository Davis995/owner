'use client';

import { useState } from 'react';
import {
  Stack,
  Group,
  Text,
  Card,
  Grid,
  Badge,
  Table,
  Button,
  Select,
  TextInput,
  Progress,
  ThemeIcon,
  SimpleGrid,
  ActionIcon,
  Menu,
  rem,
} from '@mantine/core';
import {
  IconCurrencyDollar,
  IconTrendingUp,
  IconTrendingDown,
  IconCreditCard,
  IconAlertTriangle,
  IconDownload,
  IconDots,
  IconEye,
  IconRefresh,
  IconMail,
} from '@tabler/icons-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Subscription {
  id: string;
  schoolName: string;
  plan: 'basic' | 'premium' | 'enterprise';
  status: 'active' | 'past_due' | 'canceled' | 'trialing';
  amount: number;
  nextBilling: string;
  customerId: string;
  trialEnd?: string;
}

interface Transaction {
  id: string;
  schoolName: string;
  amount: number;
  status: 'succeeded' | 'failed' | 'pending';
  date: string;
  description: string;
}

const mockSubscriptions: Subscription[] = [
  {
    id: 'sub_1',
    schoolName: 'Greenwood Elementary',
    plan: 'premium',
    status: 'active',
    amount: 299,
    nextBilling: '2024-02-15',
    customerId: 'cus_1',
  },
  {
    id: 'sub_2',
    schoolName: 'Riverside High School',
    plan: 'enterprise',
    status: 'active',
    amount: 599,
    nextBilling: '2024-02-20',
    customerId: 'cus_2',
  },
  {
    id: 'sub_3',
    schoolName: 'Oakville Middle School',
    plan: 'basic',
    status: 'past_due',
    amount: 99,
    nextBilling: '2024-01-10',
    customerId: 'cus_3',
  },
  {
    id: 'sub_4',
    schoolName: 'Sunset Academy',
    plan: 'premium',
    status: 'trialing',
    amount: 299,
    nextBilling: '2024-01-25',
    customerId: 'cus_4',
    trialEnd: '2024-01-25',
  },
];

const mockTransactions: Transaction[] = [
  {
    id: 'pi_1',
    schoolName: 'Greenwood Elementary',
    amount: 299,
    status: 'succeeded',
    date: '2024-01-15',
    description: 'Premium Plan - Monthly',
  },
  {
    id: 'pi_2',
    schoolName: 'Riverside High School',
    amount: 599,
    status: 'succeeded',
    date: '2024-01-14',
    description: 'Enterprise Plan - Monthly',
  },
  {
    id: 'pi_3',
    schoolName: 'Oakville Middle School',
    amount: 99,
    status: 'failed',
    date: '2024-01-10',
    description: 'Basic Plan - Monthly',
  },
];

const revenueData = [
  { month: 'Jul', revenue: 45000, subscriptions: 120 },
  { month: 'Aug', revenue: 52000, subscriptions: 135 },
  { month: 'Sep', revenue: 48000, subscriptions: 142 },
  { month: 'Oct', revenue: 61000, subscriptions: 148 },
  { month: 'Nov', revenue: 58000, subscriptions: 152 },
  { month: 'Dec', revenue: 67000, subscriptions: 156 },
];

const planColors: Record<string, string> = {
  basic: 'blue',
  premium: 'green',
  enterprise: 'purple',
};

const statusColors: Record<string, string> = {
  active: 'green',
  past_due: 'red',
  canceled: 'gray',
  trialing: 'orange',
  succeeded: 'green',
  failed: 'red',
  pending: 'yellow',
};

const StatCard = ({ icon: Icon, title, value, subtitle, color, trend, trendValue }: any) => (
  <Card shadow="sm" padding="lg" radius="md" withBorder>
    <Group justify="apart">
      <div>
        <Text c="dimmed" size="sm" fw={500}>
          {title}
        </Text>
        <Text fw={700} size="xl">
          {value}
        </Text>
        {subtitle && (
          <Text c="dimmed" size="xs">
            {subtitle}
          </Text>
        )}
      </div>
      <ThemeIcon color={color} variant="light" size={60} radius="md">
        <Icon size={30} />
      </ThemeIcon>
    </Group>
    {trend && (
      <Group mt="md">
        {trend === 'up' ? (
          <IconTrendingUp size={16} color="green" />
        ) : (
          <IconTrendingDown size={16} color="red" />
        )}
        <Text c={trend === 'up' ? 'green' : 'red'} size="sm" fw={500}>
          {trend === 'up' ? '+' : ''}{trendValue}% from last month
        </Text>
      </Group>
    )}
  </Card>
);

export function BillingOverview() {
  const [subscriptions] = useState<Subscription[]>(mockSubscriptions);
  const [transactions] = useState<Transaction[]>(mockTransactions);

  const totalRevenue = subscriptions
    .filter(sub => sub.status === 'active')
    .reduce((sum, sub) => sum + sub.amount, 0);

  const pastDueCount = subscriptions.filter(sub => sub.status === 'past_due').length;
  const trialingCount = subscriptions.filter(sub => sub.status === 'trialing').length;
  const failedPayments = transactions.filter(tx => tx.status === 'failed').length;

  const subscriptionRows = subscriptions.map((sub) => (
    <Table.Tr key={sub.id}>
      <Table.Td>
        <Text fw={500} size="sm">{sub.schoolName}</Text>
        <Text c="dimmed" size="xs">{sub.customerId}</Text>
      </Table.Td>
      <Table.Td>
        <Badge color={planColors[sub.plan]} variant="light">
          {sub.plan}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Badge color={statusColors[sub.status]} variant="light">
          {sub.status.replace('_', ' ')}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text fw={500}>${sub.amount}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{sub.nextBilling}</Text>
        {sub.trialEnd && (
          <Text c="orange" size="xs">Trial ends: {sub.trialEnd}</Text>
        )}
      </Table.Td>
      <Table.Td>
        <Menu shadow="md" width={200}>
          <Menu.Target>
            <ActionIcon variant="subtle" color="gray">
              <IconDots size={16} />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item leftSection={<IconEye style={{ width: rem(14), height: rem(14) }} />}>
              View Details
            </Menu.Item>
            <Menu.Item leftSection={<IconRefresh style={{ width: rem(14), height: rem(14) }} />}>
              Retry Payment
            </Menu.Item>
            <Menu.Item leftSection={<IconMail style={{ width: rem(14), height: rem(14) }} />}>
              Send Invoice
            </Menu.Item>
            <Menu.Item leftSection={<IconDownload style={{ width: rem(14), height: rem(14) }} />}>
              Download Receipt
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  ));

  const transactionRows = transactions.map((tx) => (
    <Table.Tr key={tx.id}>
      <Table.Td>
        <Text fw={500} size="sm">{tx.schoolName}</Text>
        <Text c="dimmed" size="xs">{tx.description}</Text>
      </Table.Td>
      <Table.Td>
        <Text fw={500}>${tx.amount}</Text>
      </Table.Td>
      <Table.Td>
        <Badge color={statusColors[tx.status]} variant="light">
          {tx.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{tx.date}</Text>
      </Table.Td>
      <Table.Td>
        <Menu shadow="md" width={200}>
          <Menu.Target>
            <ActionIcon variant="subtle" color="gray">
              <IconDots size={16} />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item leftSection={<IconEye style={{ width: rem(14), height: rem(14) }} />}>
              View Details
            </Menu.Item>
            <Menu.Item leftSection={<IconDownload style={{ width: rem(14), height: rem(14) }} />}>
              Download Receipt
            </Menu.Item>
            {tx.status === 'failed' && (
              <Menu.Item leftSection={<IconRefresh style={{ width: rem(14), height: rem(14) }} />}>
                Retry Payment
              </Menu.Item>
            )}
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Stack gap="lg">
      <Group justify="between">
        <Text size="xl" fw={700}>Billing Overview</Text>
        <Group>
          <Button leftSection={<IconDownload size={16} />} variant="outline">
            Export Data
          </Button>
          <Button leftSection={<IconRefresh size={16} />}>
            Sync Stripe
          </Button>
        </Group>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        <StatCard
          icon={IconCurrencyDollar}
          title="Monthly Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          subtitle="Active subscriptions"
          color="green"
          trend="up"
          trendValue={12.5}
        />
        <StatCard
          icon={IconCreditCard}
          title="Active Subscriptions"
          value={subscriptions.filter(s => s.status === 'active').length}
          subtitle="Paying customers"
          color="blue"
          trend="up"
          trendValue={8.3}
        />
        <StatCard
          icon={IconAlertTriangle}
          title="Past Due"
          value={pastDueCount}
          subtitle="Requires attention"
          color="red"
          trend="down"
          trendValue={-15.2}
        />
        <StatCard
          icon={IconTrendingUp}
          title="Trial Conversions"
          value={`${((subscriptions.length - trialingCount) / subscriptions.length * 100).toFixed(1)}%`}
          subtitle="Success rate"
          color="orange"
          trend="up"
          trendValue={5.7}
        />
      </SimpleGrid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder h={400}>
            <Text fw={600} mb="md">Revenue Trends</Text>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#40c057" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder h={400}>
            <Text fw={600} mb="md">Payment Health</Text>
            <Stack gap="md">
              <div>
                <Group justify="between" mb={5}>
                  <Text size="sm">Success Rate</Text>
                  <Text size="sm" c="green">94.2%</Text>
                </Group>
                <Progress value={94.2} color="green" />
              </div>
              <div>
                <Group justify="between" mb={5}>
                  <Text size="sm">Failed Payments</Text>
                  <Text size="sm" c="red">{failedPayments}</Text>
                </Group>
                <Progress value={(failedPayments / transactions.length) * 100} color="red" />
              </div>
              <div>
                <Group justify="between" mb={5}>
                  <Text size="sm">Churn Rate</Text>
                  <Text size="sm" c="yellow">2.1%</Text>
                </Group>
                <Progress value={2.1} color="yellow" />
              </div>
            </Stack>

            <Text fw={600} mt="xl" mb="md">Quick Actions</Text>
            <Stack gap="xs">
              <Button variant="light" size="xs" fullWidth>
                Send Payment Reminders
              </Button>
              <Button variant="light" size="xs" fullWidth>
                Update Failed Payments
              </Button>
              <Button variant="light" size="xs" fullWidth>
                Generate Revenue Report
              </Button>
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="between" mb="md">
              <Text fw={600}>Active Subscriptions</Text>
              <Group>
                <Select
                  placeholder="Filter by plan"
                  data={[
                    { value: 'basic', label: 'Basic' },
                    { value: 'premium', label: 'Premium' },
                    { value: 'enterprise', label: 'Enterprise' },
                  ]}
                  size="xs"
                />
              </Group>
            </Group>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>School</Table.Th>
                  <Table.Th>Plan</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Amount</Table.Th>
                  <Table.Th>Next Billing</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{subscriptionRows}</Table.Tbody>
            </Table>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="between" mb="md">
              <Text fw={600}>Recent Transactions</Text>
              <Button variant="subtle" size="xs">
                View All
              </Button>
            </Group>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>School</Table.Th>
                  <Table.Th>Amount</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Date</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{transactionRows}</Table.Tbody>
            </Table>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
