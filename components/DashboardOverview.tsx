'use client';

import { Grid, Card, Text, Group, ThemeIcon, SimpleGrid, Progress, Badge, Stack } from '@mantine/core';
import { IconSchool, IconUsers, IconCurrencyDollar, IconBrain, IconTrendingUp, IconAlertTriangle } from '@tabler/icons-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const mockData = {
  totalSchools: 156,
  totalTeachers: 2847,
  totalStudents: 45623,
  monthlyRevenue: 284750,
  aiUsage: 89.5,
  trialExpirations: 23,
};

const revenueData = [
  { month: 'Jan', revenue: 245000, schools: 120 },
  { month: 'Feb', revenue: 267000, schools: 135 },
  { month: 'Mar', revenue: 289000, schools: 142 },
  { month: 'Apr', revenue: 298000, schools: 148 },
  { month: 'May', revenue: 315000, schools: 152 },
  { month: 'Jun', revenue: 284750, schools: 156 },
];

const aiUsageData = [
  { name: 'Lesson Planning', value: 35, color: '#228be6' },
  { name: 'Grading', value: 25, color: '#40c057' },
  { name: 'Analytics', value: 20, color: '#fab005' },
  { name: 'Communication', value: 15, color: '#fd7e14' },
  { name: 'Other', value: 5, color: '#e64980' },
];

const StatCard = ({ icon: Icon, title, value, subtitle, color, trend }: any) => (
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
        <IconTrendingUp size={16} color="green" />
        <Text c="green" size="sm" fw={500}>
          +{trend}% from last month
        </Text>
      </Group>
    )}
  </Card>
);

export function DashboardOverview() {
  return (
    <Stack gap="lg">
      <Group justify="between">
        <Text size="xl" fw={700}>
          Global Overview Dashboard
        </Text>
        <Badge color="red" variant="light">
          {mockData.trialExpirations} trials expiring soon
        </Badge>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        <StatCard
          icon={IconSchool}
          title="Total Schools"
          value={mockData.totalSchools.toLocaleString()}
          subtitle="Active subscriptions"
          color="blue"
          trend={8.2}
        />
        <StatCard
          icon={IconUsers}
          title="Total Teachers"
          value={mockData.totalTeachers.toLocaleString()}
          subtitle="Platform users"
          color="green"
          trend={12.5}
        />
        <StatCard
          icon={IconUsers}
          title="Total Students"
          value={mockData.totalStudents.toLocaleString()}
          subtitle="Learning accounts"
          color="violet"
          trend={15.3}
        />
        <StatCard
          icon={IconCurrencyDollar}
          title="Monthly Revenue"
          value={`$${mockData.monthlyRevenue.toLocaleString()}`}
          subtitle="Current month"
          color="orange"
          trend={6.8}
        />
      </SimpleGrid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder h={400}>
            <Text fw={600} mb="md">Revenue & School Growth</Text>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Bar yAxisId="right" dataKey="schools" fill="#228be6" opacity={0.3} />
                <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#40c057" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder h={400}>
            <Text fw={600} mb="md">AI Feature Usage</Text>
            <ResponsiveContainer width="100%" height="70%">
              <PieChart>
                <Pie
                  data={aiUsageData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {aiUsageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <Group mt="md">
              <ThemeIcon color="blue" variant="light" size="sm">
                <IconBrain size={16} />
              </ThemeIcon>
              <Text size="sm">
                Overall AI Usage: <Text span fw={600}>{mockData.aiUsage}%</Text>
              </Text>
            </Group>
          </Card>
        </Grid.Col>
      </Grid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Text fw={600} mb="md">System Health</Text>
            <Stack gap="md">
              <div>
                <Group justify="between" mb={5}>
                  <Text size="sm">Server Performance</Text>
                  <Text size="sm" c="green">98.5%</Text>
                </Group>
                <Progress value={98.5} color="green" />
              </div>
              <div>
                <Group justify="between" mb={5}>
                  <Text size="sm">Database Health</Text>
                  <Text size="sm" c="green">96.2%</Text>
                </Group>
                <Progress value={96.2} color="green" />
              </div>
              <div>
                <Group justify="between" mb={5}>
                  <Text size="sm">API Response Time</Text>
                  <Text size="sm" c="yellow">87.3%</Text>
                </Group>
                <Progress value={87.3} color="yellow" />
              </div>
            </Stack>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="between" mb="md">
              <Text fw={600}>Recent Alerts</Text>
              <ThemeIcon color="red" variant="light" size="sm">
                <IconAlertTriangle size={16} />
              </ThemeIcon>
            </Group>
            <Stack gap="xs">
              <Group justify="between">
                <Text size="sm">23 trials expiring in 7 days</Text>
                <Badge color="red" size="sm">High</Badge>
              </Group>
              <Group justify="between">
                <Text size="sm">Server load spike detected</Text>
                <Badge color="yellow" size="sm">Medium</Badge>
              </Group>
              <Group justify="between">
                <Text size="sm">Payment failed for 3 schools</Text>
                <Badge color="orange" size="sm">Medium</Badge>
              </Group>
              <Group justify="between">
                <Text size="sm">New feature requests: 12</Text>
                <Badge color="blue" size="sm">Low</Badge>
              </Group>
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
