# Owner Portal - Smart Learning Platform

The Owner Portal is the central management dashboard for the Smart Learning Platform, providing comprehensive oversight and control over all tenants, users, billing, and system operations.

## 🌟 Features

### 📊 Global Overview Dashboard
- **Real-time Metrics**: Total schools, teachers, students, revenue, and AI usage
- **Revenue Trends**: Interactive charts showing growth patterns
- **System Health**: Performance monitoring and alerts
- **Trial Expiration Alerts**: Automated notifications for expiring trials

### 👥 User Management (CRUD)
- **Complete User Control**: Create, read, update, delete users across all tenants
- **Role Management**: Owner, Admin, School Admin, Teacher, Student roles
- **Bulk Operations**: Mass user management and status changes
- **Advanced Filtering**: Search and filter by role, status, school
- **User Analytics**: Activity tracking and engagement metrics

### 💳 Billing Overview
- **Stripe Integration**: Real-time billing data and payment processing
- **Subscription Management**: View and manage all school subscriptions
- **Revenue Analytics**: Detailed financial reporting and trends
- **Payment Health**: Success rates, failed payments, churn analysis
- **Invoice Management**: Generate and send invoices automatically

### 🔔 Global Notification Management
- **Broadcast Notifications**: Send messages to all users or specific groups
- **Trial Alerts**: Automated reminders for trial expirations
- **Scheduled Messages**: Plan and schedule notifications in advance
- **Delivery Analytics**: Track open rates and engagement

### 🏢 Multi-Tenant Schema Management
- **Tenant Overview**: Manage all school instances
- **Schema Control**: Database and configuration management per tenant
- **Resource Monitoring**: Storage usage and performance per school
- **Tenant Analytics**: Usage patterns and engagement metrics

### 📈 Logs and Analytics Visualization
- **User Activity**: Detailed analytics on platform usage
- **Performance Metrics**: System performance and response times
- **Feature Usage**: Track which features are most popular
- **Custom Reports**: Generate detailed analytics reports

### ⚙️ Settings & Configuration
- **SEO Configuration**: Manage meta tags and SEO settings per subdomain
- **Email Configuration**: SMTP settings and email delivery management
- **Security Settings**: 2FA, IP restrictions, audit logging
- **Platform Controls**: Maintenance mode, registration controls

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL database
- Stripe account (for billing features)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Portal**
   - URL: http://localhost:3004
   - Demo Login: owner@smartlearning.com / password123

## 🔧 Configuration

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/owner_portal"

# Stripe Configuration
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Email Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Security
JWT_SECRET="your-super-secret-jwt-key"
NEXTAUTH_SECRET="your-nextauth-secret"
```

### Stripe Integration

The billing system integrates with Stripe for:
- Subscription management
- Payment processing
- Invoice generation
- Webhook handling
- Revenue analytics

### Email System

Supports multiple SMTP providers:
- Gmail SMTP
- SendGrid
- Amazon SES
- Custom SMTP servers

## 📱 Navigation

The portal includes the following main sections:

1. **Dashboard** - Overview metrics and alerts
2. **User Management** - CRUD operations for all users
3. **Billing** - Stripe integration and revenue analytics
4. **Notifications** - Global messaging and trial alerts
5. **Tenants** - Multi-tenant management
6. **Analytics** - Detailed usage and performance analytics
7. **Email Config** - SMTP and email delivery settings
8. **Settings** - Platform configuration and security

## 🔐 Security Features

- **Role-based Access Control**: Granular permissions system
- **Two-Factor Authentication**: Optional 2FA for admin accounts
- **IP Whitelisting**: Restrict access by IP address
- **Audit Logging**: Complete activity tracking
- **Session Management**: Configurable session timeouts
- **Data Encryption**: All sensitive data encrypted at rest

## 📊 Analytics & Reporting

### Key Metrics Tracked
- Daily/Monthly Active Users
- Revenue and subscription trends
- Feature usage patterns
- System performance metrics
- User engagement analytics
- Trial conversion rates

### Export Capabilities
- CSV/Excel exports
- PDF reports
- API access for custom integrations
- Scheduled report delivery

## 🛠️ Development

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **UI Framework**: Mantine UI v7
- **Charts**: Recharts
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Icons**: Tabler Icons

### Project Structure
```
owner-portal/
├── app/                 # Next.js app directory
├── components/          # React components
├── lib/                # Utility functions
├── public/             # Static assets
├── styles/             # Global styles
└── types/              # TypeScript definitions
```

## 🚀 Deployment

The Owner Portal can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Docker containers
- Traditional hosting

## 📞 Support

For technical support or questions:
- Email: support@smartlearning.com
- Documentation: [Internal Wiki]
- Issue Tracker: [GitHub Issues]

## 🔄 Updates

The Owner Portal is continuously updated with new features and improvements. Check the changelog for recent updates and upcoming features.
