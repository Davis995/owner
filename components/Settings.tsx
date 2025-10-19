'use client';

import { useState } from 'react';
import {
  Stack,
  Group,
  Text,
  Card,
  Grid,
  TextInput,
  Textarea,
  Button,
  Switch,
  Select,
  Tabs,
  Divider,
  Badge,
  Table,
  ActionIcon,
  Modal,
  PasswordInput,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import {
  IconSettings,
  IconMail,
  IconWorld,
  IconShield,
  IconPlus,
  IconEdit,
  IconTrash,
  IconKey,
} from '@tabler/icons-react';

interface SEOConfig {
  id: string;
  subdomain: string;
  title: string;
  description: string;
  keywords: string;
  status: 'active' | 'inactive';
}

interface EmailConfig {
  id: string;
  name: string;
  host: string;
  port: number;
  username: string;
  status: 'active' | 'inactive';
}

const mockSEOConfigs: SEOConfig[] = [
  {
    id: '1',
    subdomain: 'greenwood',
    title: 'Greenwood Elementary - Smart Learning Platform',
    description: 'AI-powered learning management system for Greenwood Elementary School',
    keywords: 'education, elementary, AI, learning, management',
    status: 'active',
  },
  {
    id: '2',
    subdomain: 'riverside',
    title: 'Riverside High School - Digital Education Hub',
    description: 'Advanced learning platform for high school students and teachers',
    keywords: 'high school, education, digital learning, students',
    status: 'active',
  },
];

const mockEmailConfigs: EmailConfig[] = [
  {
    id: '1',
    name: 'Primary SMTP',
    host: 'smtp.gmail.com',
    port: 587,
    username: 'noreply@smartlearning.com',
    status: 'active',
  },
  {
    id: '2',
    name: 'Backup SMTP',
    host: 'smtp.sendgrid.net',
    port: 587,
    username: 'apikey',
    status: 'inactive',
  },
];

export function Settings() {
  const [seoConfigs, setSeoConfigs] = useState<SEOConfig[]>(mockSEOConfigs);
  const [emailConfigs, setEmailConfigs] = useState<EmailConfig[]>(mockEmailConfigs);
  const [seoOpened, { open: openSeo, close: closeSeo }] = useDisclosure(false);
  const [emailOpened, { open: openEmail, close: closeEmail }] = useDisclosure(false);

  const generalForm = useForm({
    initialValues: {
      platformName: 'Smart Learning Platform',
      supportEmail: 'support@smartlearning.com',
      maintenanceMode: false,
      allowRegistration: true,
      requireEmailVerification: true,
      sessionTimeout: '24',
    },
  });

  const seoForm = useForm({
    initialValues: {
      subdomain: '',
      title: '',
      description: '',
      keywords: '',
    },
  });

  const emailForm = useForm({
    initialValues: {
      name: '',
      host: '',
      port: 587,
      username: '',
      password: '',
    },
  });

  const handleGeneralSubmit = (values: any) => {
    notifications.show({
      title: 'Success',
      message: 'General settings updated successfully',
      color: 'green',
    });
  };

  const handleSeoSubmit = (values: any) => {
    const newConfig: SEOConfig = {
      id: Date.now().toString(),
      ...values,
      status: 'active',
    };
    setSeoConfigs([...seoConfigs, newConfig]);
    notifications.show({
      title: 'Success',
      message: 'SEO configuration added successfully',
      color: 'green',
    });
    seoForm.reset();
    closeSeo();
  };

  const handleEmailSubmit = (values: any) => {
    const newConfig: EmailConfig = {
      id: Date.now().toString(),
      name: values.name,
      host: values.host,
      port: values.port,
      username: values.username,
      status: 'active',
    };
    setEmailConfigs([...emailConfigs, newConfig]);
    notifications.show({
      title: 'Success',
      message: 'Email configuration added successfully',
      color: 'green',
    });
    emailForm.reset();
    closeEmail();
  };

  const seoRows = seoConfigs.map((config) => (
    <Table.Tr key={config.id}>
      <Table.Td>
        <Text fw={500} size="sm">{config.subdomain}.myapp.com</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" truncate="end" maw={200}>{config.title}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" truncate="end" maw={250}>{config.description}</Text>
      </Table.Td>
      <Table.Td>
        <Badge color={config.status === 'active' ? 'green' : 'gray'} variant="light">
          {config.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          <ActionIcon variant="subtle" color="blue">
            <IconEdit size={16} />
          </ActionIcon>
          <ActionIcon variant="subtle" color="red">
            <IconTrash size={16} />
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  const emailRows = emailConfigs.map((config) => (
    <Table.Tr key={config.id}>
      <Table.Td>
        <Text fw={500} size="sm">{config.name}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{config.host}:{config.port}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{config.username}</Text>
      </Table.Td>
      <Table.Td>
        <Badge color={config.status === 'active' ? 'green' : 'gray'} variant="light">
          {config.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          <ActionIcon variant="subtle" color="blue">
            <IconEdit size={16} />
          </ActionIcon>
          <ActionIcon variant="subtle" color="green">
            <IconKey size={16} />
          </ActionIcon>
          <ActionIcon variant="subtle" color="red">
            <IconTrash size={16} />
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Stack gap="lg">
      <Text size="xl" fw={700}>Platform Settings</Text>

      <Tabs defaultValue="general">
        <Tabs.List>
          <Tabs.Tab value="general" leftSection={<IconSettings size={16} />}>
            General
          </Tabs.Tab>
          <Tabs.Tab value="seo" leftSection={<IconWorld size={16} />}>
            SEO Configuration
          </Tabs.Tab>
          <Tabs.Tab value="email" leftSection={<IconMail size={16} />}>
            Email Configuration
          </Tabs.Tab>
          <Tabs.Tab value="security" leftSection={<IconShield size={16} />}>
            Security
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="general" pt="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <form onSubmit={generalForm.onSubmit(handleGeneralSubmit)}>
              <Stack gap="md">
                <Text fw={600} mb="md">General Settings</Text>
                
                <Grid>
                  <Grid.Col span={{ base: 12, md: 6 }}>
                    <TextInput
                      label="Platform Name"
                      {...generalForm.getInputProps('platformName')}
                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, md: 6 }}>
                    <TextInput
                      label="Support Email"
                      {...generalForm.getInputProps('supportEmail')}
                    />
                  </Grid.Col>
                </Grid>

                <Divider my="md" />

                <Text fw={600}>Platform Controls</Text>
                <Switch
                  label="Maintenance Mode"
                  description="Enable to put the platform in maintenance mode"
                  {...generalForm.getInputProps('maintenanceMode', { type: 'checkbox' })}
                />
                <Switch
                  label="Allow New Registrations"
                  description="Allow new schools to register for trials"
                  {...generalForm.getInputProps('allowRegistration', { type: 'checkbox' })}
                />
                <Switch
                  label="Require Email Verification"
                  description="Require email verification for new accounts"
                  {...generalForm.getInputProps('requireEmailVerification', { type: 'checkbox' })}
                />

                <Select
                  label="Session Timeout (hours)"
                  data={[
                    { value: '1', label: '1 hour' },
                    { value: '8', label: '8 hours' },
                    { value: '24', label: '24 hours' },
                    { value: '168', label: '1 week' },
                  ]}
                  {...generalForm.getInputProps('sessionTimeout')}
                />

                <Group justify="flex-end" mt="md">
                  <Button type="submit">Save General Settings</Button>
                </Group>
              </Stack>
            </form>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="seo" pt="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="between" mb="md">
              <Text fw={600}>SEO Configuration per Subdomain</Text>
              <Button leftSection={<IconPlus size={16} />} onClick={openSeo}>
                Add SEO Config
              </Button>
            </Group>
            
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Subdomain</Table.Th>
                  <Table.Th>Title</Table.Th>
                  <Table.Th>Description</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{seoRows}</Table.Tbody>
            </Table>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="email" pt="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="between" mb="md">
              <Text fw={600}>Email Server Configuration</Text>
              <Button leftSection={<IconPlus size={16} />} onClick={openEmail}>
                Add Email Config
              </Button>
            </Group>
            
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Name</Table.Th>
                  <Table.Th>Server</Table.Th>
                  <Table.Th>Username</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{emailRows}</Table.Tbody>
            </Table>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="security" pt="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Stack gap="md">
              <Text fw={600}>Security Settings</Text>
              
              <Switch
                label="Two-Factor Authentication Required"
                description="Require 2FA for all admin accounts"
              />
              <Switch
                label="IP Whitelist"
                description="Restrict admin access to specific IP addresses"
              />
              <Switch
                label="Audit Logging"
                description="Log all administrative actions"
              />
              
              <Divider my="md" />
              
              <Text fw={600}>Password Policy</Text>
              <Select
                label="Minimum Password Length"
                data={[
                  { value: '8', label: '8 characters' },
                  { value: '12', label: '12 characters' },
                  { value: '16', label: '16 characters' },
                ]}
                defaultValue="8"
              />
              <Switch
                label="Require Special Characters"
                description="Passwords must contain special characters"
                defaultChecked
              />
              <Switch
                label="Require Numbers"
                description="Passwords must contain numbers"
                defaultChecked
              />
              
              <Group justify="flex-end" mt="md">
                <Button>Save Security Settings</Button>
              </Group>
            </Stack>
          </Card>
        </Tabs.Panel>
      </Tabs>

      {/* SEO Modal */}
      <Modal opened={seoOpened} onClose={closeSeo} title="Add SEO Configuration" size="md">
        <form onSubmit={seoForm.onSubmit(handleSeoSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Subdomain"
              placeholder="Enter subdomain (e.g., greenwood)"
              {...seoForm.getInputProps('subdomain')}
              required
            />
            <TextInput
              label="Page Title"
              placeholder="Enter page title"
              {...seoForm.getInputProps('title')}
              required
            />
            <Textarea
              label="Meta Description"
              placeholder="Enter meta description"
              rows={3}
              {...seoForm.getInputProps('description')}
              required
            />
            <TextInput
              label="Keywords"
              placeholder="Enter keywords (comma separated)"
              {...seoForm.getInputProps('keywords')}
            />
            <Group justify="flex-end" mt="md">
              <Button variant="subtle" onClick={closeSeo}>Cancel</Button>
              <Button type="submit">Add Configuration</Button>
            </Group>
          </Stack>
        </form>
      </Modal>

      {/* Email Modal */}
      <Modal opened={emailOpened} onClose={closeEmail} title="Add Email Configuration" size="md">
        <form onSubmit={emailForm.onSubmit(handleEmailSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Configuration Name"
              placeholder="Enter configuration name"
              {...emailForm.getInputProps('name')}
              required
            />
            <TextInput
              label="SMTP Host"
              placeholder="smtp.gmail.com"
              {...emailForm.getInputProps('host')}
              required
            />
            <TextInput
              label="Port"
              type="number"
              placeholder="587"
              {...emailForm.getInputProps('port')}
              required
            />
            <TextInput
              label="Username"
              placeholder="Enter SMTP username"
              {...emailForm.getInputProps('username')}
              required
            />
            <PasswordInput
              label="Password"
              placeholder="Enter SMTP password"
              {...emailForm.getInputProps('password')}
              required
            />
            <Group justify="flex-end" mt="md">
              <Button variant="subtle" onClick={closeEmail}>Cancel</Button>
              <Button type="submit">Add Configuration</Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </Stack>
  );
}
