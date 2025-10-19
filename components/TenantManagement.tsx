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
  Select,
  Grid,
  ActionIcon,
  Menu,
  rem,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import {
  IconPlus,
  IconEdit,
  IconTrash,
  IconDots,
  IconEye,
  IconSettings,
  IconCloud,
} from '@tabler/icons-react';

interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  status: 'active' | 'inactive' | 'suspended';
  plan: 'basic' | 'premium' | 'enterprise';
  users: number;
  storage: string;
  createdAt: string;
  lastActivity: string;
}

const mockTenants: Tenant[] = [
  {
    id: '1',
    name: 'Greenwood Elementary',
    subdomain: 'greenwood',
    status: 'active',
    plan: 'premium',
    users: 245,
    storage: '2.3 GB',
    createdAt: '2023-03-15',
    lastActivity: '2024-01-15',
  },
  {
    id: '2',
    name: 'Riverside High School',
    subdomain: 'riverside',
    status: 'active',
    plan: 'enterprise',
    users: 1250,
    storage: '8.7 GB',
    createdAt: '2023-01-20',
    lastActivity: '2024-01-14',
  },
];

const statusColors: Record<string, string> = {
  active: 'green',
  inactive: 'gray',
  suspended: 'red',
};

const planColors: Record<string, string> = {
  basic: 'blue',
  premium: 'green',
  enterprise: 'purple',
};

export function TenantManagement() {
  const [tenants, setTenants] = useState<Tenant[]>(mockTenants);
  const [opened, { open, close }] = useDisclosure(false);

  const form = useForm({
    initialValues: {
      name: '',
      subdomain: '',
      plan: 'basic',
      status: 'active',
    },
  });

  const handleDelete = (tenant: Tenant) => {
    modals.openConfirmModal({
      title: 'Deactivate Tenant',
      children: (
        <Text size="sm">
          Are you sure you want to deactivate <strong>{tenant.name}</strong>?
        </Text>
      ),
      labels: { confirm: 'Deactivate', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => {
        setTenants(tenants.filter(t => t.id !== tenant.id));
        notifications.show({
          title: 'Success',
          message: 'Tenant deactivated successfully',
          color: 'green',
        });
      },
    });
  };

  const rows = tenants.map((tenant) => (
    <Table.Tr key={tenant.id}>
      <Table.Td>
        <div>
          <Text fw={500} size="sm">{tenant.name}</Text>
          <Text c="dimmed" size="xs">{tenant.subdomain}.myapp.com</Text>
        </div>
      </Table.Td>
      <Table.Td>
        <Badge color={statusColors[tenant.status]} variant="light">
          {tenant.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Badge color={planColors[tenant.plan]} variant="light">
          {tenant.plan}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{tenant.users}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{tenant.storage}</Text>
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
            <Menu.Item leftSection={<IconSettings style={{ width: rem(14), height: rem(14) }} />}>
              Manage Schema
            </Menu.Item>
            <Menu.Item 
              leftSection={<IconTrash style={{ width: rem(14), height: rem(14) }} />}
              onClick={() => handleDelete(tenant)}
              color="red"
            >
              Deactivate
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Stack gap="lg">
      <Group justify="between">
        <Text size="xl" fw={700}>Multi-Tenant Management</Text>
        <Button leftSection={<IconPlus size={16} />} onClick={open}>
          Add Tenant
        </Button>
      </Group>

      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Tenant</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Plan</Table.Th>
              <Table.Th>Users</Table.Th>
              <Table.Th>Storage</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Card>
    </Stack>
  );
}
