import {
  HomeIcon,
  MapIcon,
  UserGroupIcon,
  DocumentTextIcon,
  CurrencyDollarIcon,
  UserCircleIcon,
  ArrowLeftOnRectangleIcon,
  ClockIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";
import { Home } from "@/pages/dashboard";
import { SignIn } from "@/pages/auth";
import { Unauthorized } from "@/pages/dashboard/unauthorized";
import { AccountManagement } from "@/pages/admin-dashboard/AccountManagement";
import { ActivityLog } from "@/pages/admin-dashboard/ActivityLog";
import { CustomerRecords } from "@/pages/staff-dashboard/CustomerRecords";
import { PaymentMonitoring } from "@/pages/admin-dashboard/PaymentMonitoring";
import { LotMapView } from "@/pages/admin-dashboard/LotMapView";
import { OwnershipManagement } from "@/pages/admin-dashboard/OwnershipManagement";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Reports } from "@/pages/admin-dashboard/Reports";
import { CashierCustomerTable } from "@/pages/cashier-dashboard/CashierCustomerTable";
import LotSearch from "@/pages/staff-dashboard/LotSearch";
import DeceasedRecords from "@/pages/staff-dashboard/DeceasedRecords";
import LotManagement from "@/pages/staff-dashboard/LotManagement";
import { CreateCustomerAccount } from "@/pages/staff-dashboard/CreateCustomerAccount";
import {
  MyPlots,
  MakePayment,
  Users,
  ViewLotStatus,
} from "@/pages/customer-dashboard";
import { Home as CustomerHome } from "@/pages/customer-dashboard/home";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Home as StaffHome } from "@/pages/staff-dashboard";
import { Home as CashierHome } from "@/pages/cashier-dashboard";


const icon = {
  className: "w-5 h-5 text-inherit",
};

function RoleBasedDashboard() {
  const { user } = useAuth();
  if (user?.user_type === "cemetery_staff") return <StaffHome />;
  if (user?.user_type === "cashier") return <CashierHome />;
  return <Home />;
}

export const routes = [
  {
    layout: "dashboard",
    pages: [
      {
        icon: <HomeIcon {...icon} />,
        name: "Dashboard",
        path: "",
        element: (
          <ProtectedRoute allowedRoles={["admin", "cemetery_staff", "cashier"]}>
            <RoleBasedDashboard />
          </ProtectedRoute>
        ),
      },
      {
        icon: <MapIcon {...icon} />,
        name: "Lot Map View",
        path: "/lot-map",
        element: (
          <ProtectedRoute allowedRoles={["admin", "cemetery_staff"]}>
            <LotMapView />
          </ProtectedRoute>
        ),
      },
      {
        icon: <MapIcon {...icon} />,
        name: "Lot Search",
        path: "/lot-search",
        element: (
          <ProtectedRoute allowedRoles={["cemetery_staff"]}>
            <LotSearch />
          </ProtectedRoute>
        ),
      },
      {
        icon: <UsersIcon {...icon} />,
        name: "Account Management",
        path: "/accounts",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <AccountManagement />
          </ProtectedRoute>
        ),
      },
      {
        icon: <ClockIcon {...icon} />,
        name: "Activity Log",
        path: "/activity-log",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <ActivityLog />
          </ProtectedRoute>
        ),
      },
      {
        icon: <DocumentTextIcon {...icon} />,
        name: "Ownership Management",
        path: "/ownership",
        element: (
          <ProtectedRoute allowedRoles={["admin", "cemetery_staff"]}>
            <OwnershipManagement />
          </ProtectedRoute>
        ),
      },
      {
        icon: <UserGroupIcon {...icon} />,
        name: "Customer Records",
        path: "/customers",
        element: (
          <ProtectedRoute allowedRoles={["admin", "cemetery_staff"]}>
            <CustomerRecords />
          </ProtectedRoute>
        ),
      },
      {
        icon: <UserGroupIcon {...icon} />,
        name: "Create Customer Account",
        path: "/create-customer",
        element: (
          <ProtectedRoute allowedRoles={["cemetery_staff"]}>
            <CreateCustomerAccount />
          </ProtectedRoute>
        ),
      },
      {
        icon: <CurrencyDollarIcon {...icon} />,
        name: "Payment Monitoring",
        path: "/payments",
        element: (
          <ProtectedRoute allowedRoles={["admin", "cashier"]}>
            <PaymentMonitoring />
          </ProtectedRoute>
        ),
      },
      {
        icon: <UserGroupIcon {...icon} />,
        name: "Customer Table",
        path: "/cashier-customers",
        element: (
          <ProtectedRoute allowedRoles={["cashier"]}>
            <CashierCustomerTable />
          </ProtectedRoute>
        ),
      },
      {
        icon: <UserGroupIcon {...icon} />,
        name: "Deceased Records",
        path: "/deceased-records",
        element: (
          <ProtectedRoute allowedRoles={["cemetery_staff"]}>
            <DeceasedRecords />
          </ProtectedRoute>
        ),
      },
      {
        icon: <DocumentTextIcon {...icon} />,
        name: "Reports",
        path: "/reports",
        element: (
          <ProtectedRoute allowedRoles={["admin", "cemetery_staff", "cashier"]}>
            <Reports />
          </ProtectedRoute>
        ),
      },
      {
        icon: <MapIcon {...icon} />,
        name: "Lot Management",
        path: "/lot-management",
        element: (
          <ProtectedRoute allowedRoles={["cemetery_staff"]}>
            <LotManagement />
          </ProtectedRoute>
        ),
      },
      {
        icon: <ArrowLeftOnRectangleIcon {...icon} />,
        name: "Logout",
        path: "/logout",
        element: (
          <ProtectedRoute allowedRoles={["admin", "cemetery_staff", "cashier", "customer"]}>
            <CustomerHome />
          </ProtectedRoute>
        ),
      },
      {
        path: "/unauthorized",
        element: <Unauthorized />,
      },
      {
        icon: <HomeIcon {...icon} />,
        name: "Dashboard",
        path: "/customer-dashboard",
        element: (
          <ProtectedRoute allowedRoles={["customer"]}>
            <Home />
          </ProtectedRoute>
        ),
      },
      {
        icon: <MapIcon {...icon} />,
        name: "My Plots",
        path: "/my-plots",
        element: (
          <ProtectedRoute allowedRoles={["customer"]}>
            <MyPlots />
          </ProtectedRoute>
        ),
      },
      {
        icon: <CurrencyDollarIcon {...icon} />,
        name: "Make Payment",
        path: "/make-payment",
        element: (
          <ProtectedRoute allowedRoles={["customer"]}>
            <MakePayment />
          </ProtectedRoute>
        ),
      },
      {
        icon: <UsersIcon {...icon} />,
        name: "Users",
        path: "/users",
        element: (
          <ProtectedRoute allowedRoles={["customer"]}>
            <Users />
          </ProtectedRoute>
        ),
      },
      {
        icon: <DocumentTextIcon {...icon} />,
        name: "View Lot Status",
        path: "/view-lot-status",
        element: (
          <ProtectedRoute allowedRoles={["customer"]}>
            <ViewLotStatus />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    title: "Auth",
    layout: "auth",
    pages: [
      {
        icon: <UserCircleIcon {...icon} />,
        name: "sign in",
        path: "/sign-in",
        element: <SignIn />,
      },
    ],
  },
];

export default routes;
