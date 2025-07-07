# Divine Life Memorial Park - Cemetery Management System

A web-based lot management system with digital map and ownership management for Divine Life Memorial Park, Cabuyao, Laguna.

## Current Status: Sample Data Mode

**⚠️ IMPORTANT:** This version uses sample data and does not require any backend database connection. All authentication and data operations are simulated locally.

## Features

### User Roles
- **Admin**: Full system access, user management, reports
- **Cemetery Staff**: Lot management, customer records, map view
- **Cashier**: Payment processing, transaction management
- **Customer**: View own lots, payment history, map navigation

### Core Modules
- **Map View**: Interactive cemetery map with lot status indicators
- **Ownership Management**: Customer and lot ownership records
- **Transaction Processing**: Payment tracking and history
- **User Management**: Role-based access control
- **Reports**: Analytics and financial reports

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd IT24---Capstone-Project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and go to `http://localhost:5173`

## Sample Login Credentials

Use these credentials to test different user roles:

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `123` |
| Cemetery Staff | `staff` | `123` |
| Cashier | `cashier` | `123` |
| Customer | `customer` | `123` |

## Sample Data

The system includes realistic sample data for:
- **14,250 total lots** with status distribution
- **11,403 customers** with ownership records
- **Monthly revenue tracking** (₱2.45M average)
- **Weekly lot sales** and customer registrations
- **Payment history** and transaction logs

## Project Structure

```
Project1/
├── src/
│   ├── components/          # Reusable UI components
│   ├── context/            # Authentication and state management
│   ├── data/               # Sample data files
│   ├── layouts/            # Page layouts
│   ├── pages/              # Main application pages
│   │   ├── admin-dashboard/ # Admin-specific pages
│   │   ├── auth/           # Authentication pages
│   │   └── dashboard/      # General dashboard pages
│   └── widgets/            # Dashboard widgets and charts
├── public/                 # Static assets
└── api/                    # Backend API files (not used in sample mode)
```

## Key Components

### Authentication
- **AuthContext**: Manages user authentication state
- **ProtectedRoute**: Route protection (currently disabled for sample mode)
- **SignIn**: Login page with sample credentials

### Dashboard
- **Statistics Cards**: Key metrics display
- **Charts**: Revenue, sales, and customer analytics
- **Activity Feed**: Recent system activities

### Admin Features
- **Customer Records**: Customer management with sample data
- **User Management**: User creation and role assignment
- **Payment Monitoring**: Transaction tracking
- **Reports**: Financial and operational reports

## Development Notes

### Sample Data Mode
- All backend API calls have been replaced with local sample data
- Authentication is simulated with hardcoded credentials
- Data persistence is handled through browser localStorage
- No database connection required

### Backend Integration (Future)
When ready to connect to a real backend:
1. Update `src/context/AuthContext.jsx` to use real API calls
2. Restore authentication checks in `src/components/ProtectedRoute.jsx`
3. Update all components to fetch data from backend APIs
4. Configure database connection in `api/config.php`

## Technologies Used

- **Frontend**: React 18, Vite, Material Tailwind CSS
- **Charts**: ApexCharts
- **Icons**: Heroicons
- **Routing**: React Router DOM
- **State Management**: React Context API

## License

MIT License - see LICENSE file for details.

## Support

For questions or issues, please refer to the project documentation or contact the development team.
