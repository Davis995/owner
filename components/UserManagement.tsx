'use client';

import { useState } from 'react';
import {
  Stack,
  Group,
  Text,
  Button,
  TextInput,
  Select,
  Table,
  Badge,
  ActionIcon,
  Modal,
  Card,
  Grid,
  Avatar,
  Pagination,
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
  IconSearch,
  IconDots,
  IconEye,
  IconUserCheck,
  IconUserX,
  IconMail,
} from '@tabler/icons-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'school_admin' | 'teacher' | 'student';
  status: 'active' | 'inactive' | 'suspended';
  school?: string;
  lastLogin: string;
  createdAt: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@smartlearning.com',
    role: 'owner',
    status: 'active',
    lastLogin: '2024-01-15',
    createdAt: '2023-01-01',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@greenwood.edu',
    role: 'school_admin',
    status: 'active',
    school: 'Greenwood Elementary',
    lastLogin: '2024-01-14',
    createdAt: '2023-03-15',
  },
  {
    id: '3',
    name: 'Mike Davis',
    email: 'mike@riverside.edu',
    role: 'teacher',
    status: 'active',
    school: 'Riverside High School',
    lastLogin: '2024-01-13',
    createdAt: '2023-06-20',
  },
  {
    id: '4',
    name: 'Emily Wilson',
    email: 'emily@oakville.edu',
    role: 'teacher',
    status: 'suspended',
    school: 'Oakville Middle School',
    lastLogin: '2024-01-10',
    createdAt: '2023-08-12',
  },
];

const roleColors: Record<string, string> = {
  owner: 'red',
  admin: 'blue',
  school_admin: 'green',
  teacher: 'orange',
  student: 'violet',
};

const statusColors: Record<string, string> = {
  active: 'green',
  inactive: 'gray',
  suspended: 'red',
};

export function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [activePage, setActivePage] = useState(1);
  const [opened, { open, close }] = useDisclosure(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      role: 'teacher',
      status: 'active',
      school: '',
    },
    validate: {
      name: (value) => (value.length < 2 ? 'Name must have at least 2 letters' : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
    },
  });

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = !roleFilter || user.role === roleFilter;
    const matchesStatus = !statusFilter || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleSubmit = (values: any) => {
    if (editingUser) {
      setUsers(users.map(user => 
        user.id === editingUser.id 
          ? { ...user, ...values }
          : user
      ));
      notifications.show({
        title: 'Success',
        message: 'User updated successfully',
        color: 'green',
      });
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        ...values,
        lastLogin: 'Never',
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUsers([...users, newUser]);
      notifications.show({
        title: 'Success',
        message: 'User created successfully',
        color: 'green',
      });
    }
    form.reset();
    setEditingUser(null);
    close();
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    form.setValues({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      school: user.school || '',
    });
    open();
  };

  const handleDelete = (user: User) => {
    modals.openConfirmModal({
      title: 'Delete User',
      children: (
        <Text size="sm">
          Are you sure you want to delete <strong>{user.name}</strong>? This action cannot be undone.
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => {
        setUsers(users.filter(u => u.id !== user.id));
        notifications.show({
          title: 'Success',
          message: 'User deleted successfully',
          color: 'green',
        });
      },
    });
  };

  const handleStatusChange = (user: User, newStatus: string) => {
    setUsers(users.map(u => 
      u.id === user.id 
        ? { ...u, status: newStatus as User['status'] }
        : u
    ));
    notifications.show({
      title: 'Success',
      message: `User ${newStatus === 'active' ? 'activated' : newStatus} successfully`,
      color: 'green',
    });
  };

  const rows = filteredUsers.slice((activePage - 1) * 10, activePage * 10).map((user) => (
    <Table.Tr key={user.id}>
      <Table.Td>
        <Group gap="sm">
          <Avatar size={30} radius="xl" color="blue">
            {user.name.split(' ').map(n => n[0]).join('')}
          </Avatar>
          <div>
            <Text fw={500} size="sm">{user.name}</Text>
            <Text c="dimmed" size="xs">{user.email}</Text>
          </div>
        </Group>
      </Table.Td>
      <Table.Td>
        <Badge color={roleColors[user.role]} variant="light">
          {user.role.replace('_', ' ')}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Badge color={statusColors[user.status]} variant="light">
          {user.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{user.school || 'N/A'}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{user.lastLogin}</Text>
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
            <Menu.Item 
              leftSection={<IconEdit style={{ width: rem(14), height: rem(14) }} />}
              onClick={() => handleEdit(user)}
            >
              Edit User
            </Menu.Item>
            <Menu.Item leftSection={<IconMail style={{ width: rem(14), height: rem(14) }} />}>
              Send Email
            </Menu.Item>
            <Menu.Divider />
            {user.status === 'active' ? (
              <Menu.Item 
                leftSection={<IconUserX style={{ width: rem(14), height: rem(14) }} />}
                onClick={() => handleStatusChange(user, 'suspended')}
                color="orange"
              >
                Suspend User
              </Menu.Item>
            ) : (
              <Menu.Item 
                leftSection={<IconUserCheck style={{ width: rem(14), height: rem(14) }} />}
                onClick={() => handleStatusChange(user, 'active')}
                color="green"
              >
                Activate User
              </Menu.Item>
            )}
            <Menu.Item 
              leftSection={<IconTrash style={{ width: rem(14), height: rem(14) }} />}
              onClick={() => handleDelete(user)}
              color="red"
            >
              Delete User
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Stack gap="lg">
      <Group justify="between">
        <Text size="xl" fw={700}>User Management</Text>
        <Button leftSection={<IconPlus size={16} />} onClick={open}>
          Add User
        </Button>
      </Group>

      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Grid mb="md">
          <Grid.Col span={{ base: 12, md: 4 }}>
            <TextInput
              placeholder="Search users..."
              leftSection={<IconSearch size={16} />}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.currentTarget.value)}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Select
              placeholder="Filter by role"
              data={[
                { value: 'owner', label: 'Owner' },
                { value: 'admin', label: 'Admin' },
                { value: 'school_admin', label: 'School Admin' },
                { value: 'teacher', label: 'Teacher' },
                { value: 'student', label: 'Student' },
              ]}
              value={roleFilter}
              onChange={setRoleFilter}
              clearable
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Select
              placeholder="Filter by status"
              data={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
                { value: 'suspended', label: 'Suspended' },
              ]}
              value={statusFilter}
              onChange={setStatusFilter}
              clearable
            />
          </Grid.Col>
        </Grid>

        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>User</Table.Th>
              <Table.Th>Role</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>School</Table.Th>
              <Table.Th>Last Login</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>

        <Group justify="center" mt="md">
          <Pagination
            value={activePage}
            onChange={setActivePage}
            total={Math.ceil(filteredUsers.length / 10)}
          />
        </Group>
      </Card>

      <Modal
        opened={opened}
        onClose={() => {
          close();
          setEditingUser(null);
          form.reset();
        }}
        title={editingUser ? 'Edit User' : 'Add New User'}
        size="md"
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Full Name"
              placeholder="Enter full name"
              {...form.getInputProps('name')}
              required
            />
            <TextInput
              label="Email"
              placeholder="Enter email address"
              {...form.getInputProps('email')}
              required
            />
            <Select
              label="Role"
              data={[
                { value: 'owner', label: 'Owner' },
                { value: 'admin', label: 'Admin' },
                { value: 'school_admin', label: 'School Admin' },
                { value: 'teacher', label: 'Teacher' },
                { value: 'student', label: 'Student' },
              ]}
              {...form.getInputProps('role')}
              required
            />
            <Select
              label="Status"
              data={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
                { value: 'suspended', label: 'Suspended' },
              ]}
              {...form.getInputProps('status')}
              required
            />
            <TextInput
              label="School (Optional)"
              placeholder="Enter school name"
              {...form.getInputProps('school')}
            />
            <Group justify="flex-end" mt="md">
              <Button variant="subtle" onClick={close}>
                Cancel
              </Button>
              <Button type="submit">
                {editingUser ? 'Update User' : 'Create User'}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </Stack>
  );
}
