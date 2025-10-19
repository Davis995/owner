'use client';

import { useState } from 'react';
import {
  Stack,
  Group,
  Text,
  Card,
  Grid,
  Select,
  Button,
  Table,
  Badge,
  Progress,
  SimpleGrid,
  ThemeIcon,
} from '@mantine/core';
import {
  IconChartBar,
  IconUsers,
  IconSchool,
  IconTrendingUp,
  IconDownload,
  IconRefresh,
  IconEye,
  IconClock,
} from '@tabler/icons-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const usageData = [
  { date: '2024-01-01', activeUsers: 12500, sessions: 18750, pageViews: 45600 },
  { date: '2024-01-02', activeUsers: 13200, sessions: 19800, pageViews: 48200 },
  { date: '2024-01-03', activeUsers: 11800, sessions: 17700, pageViews: 42300 },
  { date: '2024-01-04', activeUsers: 14100, sessions: 21150, pageViews: 51200 },
  { date: '2024-01-05', activeUsers: 13800, sessions: 20700, pageViews: 49800 },
  { date: '2024-01-06', activeUsers: 12900, sessions: 19350, pageViews: 46500 },
  { date: '2024-01-07', activeUsers: 15200, sessions: 22800, pageViews: 54700 },
];

const featureUsageData = [
  { feature: 'Lesson Planning', usage: 85, color: '#228be6' },
  { feature: 'Grading Tools', usage: 72, color: '#40c057' },
  { feature: 'Student Analytics', usage: 68, color: '#fab005' },
  { feature: 'Communication', usage: 91, color: '#fd7e14' },
  { feature: 'AI Assistant', usage: 56, color: '#e64980' },
  { feature: 'Resource Library', usage: 79, color: '#9775fa' },
];

const performanceData = [
  { metric: 'Page Load Time', value: '1.2s', status: 'good', target: '< 2s' },
  { metric: 'API Response Time', value: '245ms', status: 'good', target: '< 500ms' },
  { metric: 'Database Query Time', value: '89ms', status: 'excellent', target: '< 100ms' },
  { metric: 'Error Rate', value: '0.12%', status: 'excellent', target: '< 1%' },
  { metric: 'Uptime', value: '99.97%', status: 'excellent', target: '> 99.9%' },
];

const topSchoolsData = [
  { name: 'Riverside High School', users: 1250, sessions: 8750, engagement: 94 },
  { name: 'Greenwood Elementary', users: 890, sessions: 6230, engagement: 87 },
  { name: 'Mountain View Academy', users: 756, sessions: 5292, engagement: 91 },
  { name: 'Sunset Middle School', users: 634, sessions: 4438, engagement: 82 },
  { name: 'Valley Elementary', users: 523, sessions: 3661, engagement: 79 },
];

const StatCard = ({ icon: Icon, title, value, subtitle, color, change }: any) => (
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
    {change && (
      <Group mt="md">
        <IconTrendingUp size={16} color={change > 0 ? "green" : "red"} />
        <Text c={change > 0 ? "green" : "red"} size="sm" fw={500}>
          {change > 0 ? '+' : ''}{change}% from last week
        </Text>
      </Group>
    )}
  </Card>
);

export function Analytics() {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('users');

  return (
    <Stack gap="lg">
      <Group justify="between">
        <Text size="xl" fw={700}>Analytics & Logs</Text>
        <Group>
          <Select
            value={timeRange}
            onChange={(value) => setTimeRange(value || '7d')}
            data={[
              { value: '24h', label: 'Last 24 Hours' },
              { value: '7d', label: 'Last 7 Days' },
              { value: '30d', label: 'Last 30 Days' },
              { value: '90d', label: 'Last 90 Days' },
            ]}
            w={150}
          />
          <Button leftSection={<IconDownload size={16} />} variant="outline">
            Export
          </Button>
          <Button leftSection={<IconRefresh size={16} />}>
            Refresh
          </Button>
        </Group>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        <StatCard
          icon={IconUsers}
          title="Active Users"
          value="48,623"
          subtitle="Daily active users"
          color="blue"
          change={12.5}
        />
        <StatCard
          icon={IconSchool}
          title="Active Schools"
          value="156"
          subtitle="Schools using platform"
          color="green"
          change={8.2}
        />
        <StatCard
          icon={IconEye}
          title="Page Views"
          value="2.4M"
          subtitle="This month"
          color="orange"
          change={15.7}
        />
        <StatCard
          icon={IconClock}
          title="Avg Session"
          value="24m 32s"
          subtitle="User engagement time"
          color="violet"
          change={-2.1}
        />
      </SimpleGrid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder h={400}>
            <Group justify="between" mb="md">
              <Text fw={600}>User Activity Trends</Text>
              <Select
                value={selectedMetric}
                onChange={(value) => setSelectedMetric(value || 'users')}
                data={[
                  { value: 'users', label: 'Active Users' },
                  { value: 'sessions', label: 'Sessions' },
                  { value: 'pageViews', label: 'Page Views' },
                ]}
                w={150}
              />
            </Group>
            <ResponsiveContainer width="100%" height="90%">
              <AreaChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey={selectedMetric === 'users' ? 'activeUsers' : selectedMetric} 
                  stroke="#228be6" 
                  fill="#228be6" 
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder h={400}>
            <Text fw={600} mb="md">Feature Usage</Text>
            <Stack gap="md">
              {featureUsageData.map((item) => (
                <div key={item.feature}>
                  <Group justify="between" mb={5}>
                    <Text size="sm">{item.feature}</Text>
                    <Text size="sm" fw={500}>{item.usage}%</Text>
                  </Group>
                  <Progress value={item.usage} color={item.color} />
                </div>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Text fw={600} mb="md">Top Performing Schools</Text>
            <Table>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>School</Table.Th>
                  <Table.Th>Users</Table.Th>
                  <Table.Th>Sessions</Table.Th>
                  <Table.Th>Engagement</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {topSchoolsData.map((school) => (
                  <Table.Tr key={school.name}>
                    <Table.Td>
                      <Text size="sm" fw={500}>{school.name}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{school.users.toLocaleString()}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{school.sessions.toLocaleString()}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge 
                        color={school.engagement >= 90 ? 'green' : school.engagement >= 80 ? 'yellow' : 'red'} 
                        variant="light"
                      >
                        {school.engagement}%
                      </Badge>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Text fw={600} mb="md">System Performance</Text>
            <Stack gap="md">
              {performanceData.map((item) => (
                <Group key={item.metric} justify="between">
                  <div>
                    <Text size="sm" fw={500}>{item.metric}</Text>
                    <Text size="xs" c="dimmed">Target: {item.target}</Text>
                  </div>
                  <Group gap="xs">
                    <Text size="sm" fw={600}>{item.value}</Text>
                    <Badge 
                      color={
                        item.status === 'excellent' ? 'green' : 
                        item.status === 'good' ? 'blue' : 'red'
                      } 
                      variant="light" 
                      size="sm"
                    >
                      {item.status}
                    </Badge>
                  </Group>
                </Group>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
