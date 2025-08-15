# Multi-Tenant Node.js Backend

A multi-tenant backend system built with Node.js, Express, Sequelize, and MySQL. Supports organisation management, user authentication, PAN verification, and tenant-specific resources.

## Features

- Multi-tenant architecture with dynamic database creation per organisation
- User authentication (JWT)
- Role-based access control (Super Admin, Sub Admin)
- PAN card verification workflow
- Organisation, warehouse, chamber, and mobile settings management
- File uploads (PAN card images/PDFs)
- Global and tenant-specific settings

## Project Structure

```
src/
  server.js
  config/
  constants/
  controllers/
  middlewares/
  models/
  routes/
  seeders/
  services/
  utils/
  validations/
uploads/
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- MySQL

### Installation

1. Clone the repository
2. Install dependencies:

   ```sh
   yarn install
   ```

3. Configure environment variables in `.env`:

   ```
   DB_NAME=master_db
   DB_USER=root
   DB_PASSWORD=''
   DB_HOST=localhost
   PORT=3002
   JWT_SECRET=super-secret-key
   ```

4. Run database seed to create a super admin:

   ```sh
   yarn seed:superadmin
   ```

5. Start the development server:

   ```sh
   yarn dev
   ```

## API Endpoints

- `/api/auth` - Authentication routes
- `/api/organisation` - Organisation management
- `/api/pan` - PAN verification
- `/api/settings` - Global settings
- `/api/tenant` - Tenant-specific resources (warehouses, chambers, mobile settings)

## Scripts

- `yarn dev` - Start server with nodemon
- `yarn start` - Start server
- `yarn seed:superadmin` - Seed initial super admin user

## License

MIT