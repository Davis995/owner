'use client';

import { useState } from 'react';
import {
  Stack,
  Group,
  Text,
  Button,
  Card,
  Badge,
  Table,
  Modal,
  TextInput,
  Textarea,
  Select,
  Switch,
  Grid,
  ActionIcon,
  Menu,
  rem,
  Tabs,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import {
  IconPlus,
  IconBell,
  IconMail,
  IconSend,
  IconEdit,
  IconTrash,
  IconDots,
  IconAlertTriangle,
  IconInfoCircle,
  IconCheck,
} from '@tabler/icons-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  target: 'all' | 'schools' | 'teachers' | 'students' | 'admins';
  status: 'draft' | 'sent' | 'scheduled';
  createdAt: string;
  sentAt?: string;
  scheduledFor?: string;
  recipients: number;
  opened: number;
}

interface TrialAlert {
  id: string;
  schoolName: string;
  adminEmail: string;
  trialEndDate: string;
  daysRemaining: number;
  plan: string;
  status: 'pending' | 'sent' | 'converted' | 'expired';
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New AI Features Available',
    message: 'Exciting new AI-powered grading tools are now available in your dashboard.',
    type: 'info',
    target: 'teachers',
    status: 'sent',
    createdAt: '2024-01-15',
    sentAt: '2024-01-15',
    recipients: 2847,
    opened: 1923,
  },
  {
    id: '2',
    title: 'System Maintenance Scheduled',
    message: 'Planned maintenance will occur on January 20th from 2-4 AM EST.',
    type: 'warning',
    target: 'all',
    status: 'scheduled',
    createdAt: '2024-01-14',
    scheduledFor: '2024-01-18',
    recipients: 48470,
    opened: 0,
  },
  {
    id: '3',
    title: 'Payment Method Update Required',
    message: 'Your payment method will expire soon. Please update your billing information.',
    type: 'error',
    target: 'schools',
    status: 'draft',
    createdAt: '2024-01-13',
    recipients: 0,
    opened: 0,
  },
];

const mockTrialAlerts: TrialAlert[] = [
  {
    id: '1',
    schoolName: 'Sunset Academy',
    adminEmail: 'admin@sunset.edu',
    trialEndDate: '2024-01-25',
    daysRemaining: 10,
    plan: 'Premium',
    status: 'pending',
  },
  {
    id: '2',
    schoolName: 'Mountain View School',
    adminEmail: 'contact@mountainview.edu',
    trialEndDate: '2024-01-22',
    daysRemaining: 7,
    plan: 'Enterprise',
    status: 'sent',
  },
  {
    id: '3',
    schoolName: 'Valley Elementary',
    adminEmail: 'info@valley.edu',
    trialEndDate: '2024-01-20',
    daysRemaining: 5,
    plan: 'Basic',
    status: 'pending',
  },
];

const typeColors: Record<string, string> = {
  info: 'blue',
  warning: 'yellow',
  success: 'green',
  error: 'red',
};

const typeIcons: Record<string, any> = {
  info: IconInfoCircle,
  warning: IconAlertTriangle,
  success: IconCheck,
  error: IconAlertTriangle,
};

const statusColors: Record<string, string> = {
  draft: 'gray',
  sent: 'green',
  scheduled: 'blue',
  pending: 'orange',
  converted: 'green',
  expired: 'red',
};

export function NotificationManagement() {
  const [notifications_list, setNotificationsList] = useState<Notification[]>(mockNotifications);
  const [trialAlerts, setTrialAlerts] = useState<TrialAlert[]>(mockTrialAlerts);
  const [opened, { open, close }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState('notifications');

  const form = useForm({
    initialValues: {
      title: '',
      message: '',
      type: 'info',
      target: 'all',
      scheduleFor: '',
      sendNow: true,
    },
    validate: {
      title: (value) => (value.length < 3 ? 'Title must be at least 3 characters' : null),
      message: (value) => (value.length < 10 ? 'Message must be at least 10 characters' : null),
    },
  });

  const handleSubmit = (values: any) => {
    const newNotification: Notification = {
      id: Date.now().toString(),
      title: values.title,
      message: values.message,
      type: values.type,
      target: values.target,
      status: values.sendNow ? 'sent' : 'scheduled',
      createdAt: new Date().toISOString().split('T')[0],
      sentAt: values.sendNow ? new Date().toISOString().split('T')[0] : undefined,
      scheduledFor: values.sendNow ? undefined : values.scheduleFor,
      recipients: Math.floor(Math.random() * 10000) + 1000,
      opened: values.sendNow ? Math.floor(Math.random() * 5000) + 500 : 0,
    };

    setNotificationsList([newNotification, ...notifications_list]);
    notifications.show({
      title: 'Success',
      message: values.sendNow ? 'Notification sent successfully' : 'Notification scheduled successfully',
      color: 'green',
    });
    form.reset();
    close();
  };

  const sendTrialAlert = (alert: TrialAlert) => {
    setTrialAlerts(trialAlerts.map(a => 
      a.id === alert.id ? { ...a, status: 'sent' } : a
    ));
    notifications.show({
      title: 'Success',
      message: `Trial expiration alert sent to ${alert.schoolName}`,
      color: 'green',
    });
  };

  const notificationRows = notifications_list.map((notif) => {
    const TypeIcon = typeIcons[notif.type];
    return (
      <Table.Tr key={notif.id}>
        <Table.Td>
          <Group gap="sm">
            <TypeIcon size={16} color={typeColors[notif.type]} />
            <div>
              <Text fw={500} size="sm">{notif.title}</Text>
              <Text c="dimmed" size="xs" truncate="end" maw={200}>
                {notif.message}
              </Text>
            </div>
          </Group>
        </Table.Td>
        <Table.Td>
          <Badge color={typeColors[notif.type]} variant="light">
            {notif.type}
          </Badge>
        </Table.Td>
        <Table.Td>
          <Text size="sm">{notif.target}</Text>
        </Table.Td>
        <Table.Td>
          <Badge color={statusColors[notif.status]} variant="light">
            {notif.status}
          </Badge>
        </Table.Td>
        <Table.Td>
          <Text size="sm">{notif.recipients.toLocaleString()}</Text>
        </Table.Td>
        <Table.Td>
          <Text size="sm">
            {notif.opened > 0 ? `${((notif.opened / notif.recipients) * 100).toFixed(1)}%` : 'N/A'}
          </Text>
        </Table.Td>
        <Table.Td>
          <Menu shadow="md" width={200}>
            <Menu.Target>
              <ActionIcon variant="subtle" color="gray">
                <IconDots size={16} />
              </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item leftSection={<IconEdit style={{ width: rem(14), height: rem(14) }} />}>
                Edit
              </Menu.Item>
              {notif.status === 'draft' && (
                <Menu.Item leftSection={<IconSend style={{ width: rem(14), height: rem(14) }} />}>
                  Send Now
                </Menu.Item>
              )}
              <Menu.Item 
                leftSection={<IconTrash style={{ width: rem(14), height: rem(14) }} />}
                color="red"
              >
                Delete
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Table.Td>
      </Table.Tr>
    );
  });

  const trialAlertRows = trialAlerts.map((alert) => (
    <Table.Tr key={alert.id}>
      <Table.Td>
        <div>
          <Text fw={500} size="sm">{alert.schoolName}</Text>
          <Text c="dimmed" size="xs">{alert.adminEmail}</Text>
        </div>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{alert.plan}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{alert.trialEndDate}</Text>
      </Table.Td>
      <Table.Td>
        <Badge 
          color={alert.daysRemaining <= 3 ? 'red' : alert.daysRemaining <= 7 ? 'orange' : 'blue'} 
          variant="light"
        >
          {alert.daysRemaining} days
        </Badge>
      </Table.Td>
      <Table.Td>
        <Badge color={statusColors[alert.status]} variant="light">
          {alert.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          {alert.status === 'pending' && (
            <Button size="xs" onClick={() => sendTrialAlert(alert)}>
              Send Alert
            </Button>
          )}
          <ActionIcon variant="subtle" color="gray">
            <IconDots size={16} />
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Stack gap="lg">
      <Group justify="between">
        <Text size="xl" fw={700}>Notification Management</Text>
        <Button leftSection={<IconPlus size={16} />} onClick={open}>
          Create Notification
        </Button>
      </Group>

      <Tabs value={activeTab} onChange={(value) => setActiveTab(value || 'notifications')}>
        <Tabs.List>
          <Tabs.Tab value="notifications" leftSection={<IconBell size={16} />}>
            Global Notifications
          </Tabs.Tab>
          <Tabs.Tab value="trials" leftSection={<IconAlertTriangle size={16} />}>
            Trial Alerts ({trialAlerts.filter(a => a.status === 'pending').length})
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="notifications" pt="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Notification</Table.Th>
                  <Table.Th>Type</Table.Th>
                  <Table.Th>Target</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Recipients</Table.Th>
                  <Table.Th>Open Rate</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{notificationRows}</Table.Tbody>
            </Table>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="trials" pt="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="between" mb="md">
              <Text fw={600}>Trial Expiration Alerts</Text>
              <Button size="sm" variant="outline">
                Send All Pending
              </Button>
            </Group>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>School</Table.Th>
                  <Table.Th>Plan</Table.Th>
                  <Table.Th>Trial End</Table.Th>
                  <Table.Th>Days Left</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{trialAlertRows}</Table.Tbody>
            </Table>
          </Card>
        </Tabs.Panel>
      </Tabs>

      <Modal
        opened={opened}
        onClose={close}
        title="Create New Notification"
        size="lg"
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Title"
              placeholder="Enter notification title"
              {...form.getInputProps('title')}
              required
            />
            <Textarea
              label="Message"
              placeholder="Enter notification message"
              rows={4}
              {...form.getInputProps('message')}
              required
            />
            <Grid>
              <Grid.Col span={6}>
                <Select
                  label="Type"
                  data={[
                    { value: 'info', label: 'Information' },
                    { value: 'warning', label: 'Warning' },
                    { value: 'success', label: 'Success' },
                    { value: 'error', label: 'Error' },
                  ]}
                  {...form.getInputProps('type')}
                  required
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <Select
                  label="Target Audience"
                  data={[
                    { value: 'all', label: 'All Users' },
                    { value: 'schools', label: 'School Admins' },
                    { value: 'teachers', label: 'Teachers' },
                    { value: 'students', label: 'Students' },
                    { value: 'admins', label: 'Platform Admins' },
                  ]}
                  {...form.getInputProps('target')}
                  required
                />
              </Grid.Col>
            </Grid>
            <Switch
              label="Send immediately"
              description="Turn off to schedule for later"
              {...form.getInputProps('sendNow', { type: 'checkbox' })}
            />
            {!form.values.sendNow && (
              <TextInput
                label="Schedule For"
                type="datetime-local"
                {...form.getInputProps('scheduleFor')}
                required
              />
            )}
            <Group justify="flex-end" mt="md">
              <Button variant="subtle" onClick={close}>
                Cancel
              </Button>
              <Button type="submit" leftSection={<IconSend size={16} />}>
                {form.values.sendNow ? 'Send Now' : 'Schedule'}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </Stack>
  );
}
