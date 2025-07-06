import React from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Button,
} from "@material-tailwind/react";
import {
  MapIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ClipboardDocumentListIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

function StatCard({ color, icon, title, value }) {
  return (
    <Card className="border border-blue-gray-100 shadow-sm">
      <CardBody className="p-4 flex items-center gap-4">
        <div className={`rounded-lg bg-${color}-100 p-3`}>{icon}</div>
        <div>
          <Typography variant="small" color="blue-gray" className="font-medium">
            {title}
          </Typography>
          <Typography variant="h4" color="blue-gray" className="font-bold">
            {value}
          </Typography>
        </div>
      </CardBody>
    </Card>
  );
}

export function Home() {
  const navigate = useNavigate();
  // Example stats for cashier
  const statistics = [
    {
      color: "green",
      icon: <CurrencyDollarIcon className="h-6 w-6 text-green-500" />,
      title: "Total Collected Today",
      value: "₱15,000",
    },
    {
      color: "blue",
      icon: <UserGroupIcon className="h-6 w-6 text-blue-500" />,
      title: "Customers Served",
      value: "8",
    },
    {
      color: "red",
      icon: <ExclamationCircleIcon className="h-6 w-6 text-red-500" />,
      title: "Overdue Payments",
      value: "2",
    },
    {
      color: "purple",
      icon: <ClipboardDocumentListIcon className="h-6 w-6 text-purple-500" />,
      title: "Transactions",
      value: "12",
    },
  ];

  // Example recent payments
  const recentPayments = [
    {
      time: "2024-06-01 10:30 AM",
      message: "Received PHP 5,000 from Juan Dela Cruz (Lot #A-101)",
    },
    {
      time: "2024-06-01 09:50 AM",
      message: "Received PHP 3,500 from Maria Santos (Lot #B-205)",
    },
    {
      time: "2024-05-31 04:15 PM",
      message: "Received PHP 4,000 from Ana Rodriguez (Lot #C-312)",
    },
  ];

  return (
    <div className="mt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Typography variant="h4" color="blue-gray" className="font-bold">
            Welcome, Cashier
          </Typography>
          <Typography variant="small" color="blue-gray" className="opacity-70">
            Divine Life Memorial Park - Cashier Dashboard
          </Typography>
        </div>
      </div>

      {/* Stat cards */}
      <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
        {statistics.map((props) => (
          <StatCard key={props.title} {...props} />
        ))}
      </div>

      {/* Main content: Map View and Quick Links */}
      <div className="mb-12 grid grid-cols-1 gap-y-12 gap-x-6 lg:grid-cols-2">
        {/* Map View */}
        <Card>
          <CardHeader variant="gradient" color="blue" className="mb-8 p-6">
            <Typography variant="h6" color="white">Cemetery Map View</Typography>
          </CardHeader>
          <CardBody className="p-0 px-6 pb-6">
            <div className="relative h-80 w-full overflow-hidden rounded-xl bg-blue-gray-50 flex items-center justify-center">
              <img src="/img/MAP WITH LABEL.png" alt="Cemetery Map" className="h-full w-full object-contain" style={{ maxHeight: 320 }} />
              <div className="absolute bottom-4 left-4">
                <Button color="blue" size="sm" onClick={() => navigate("/dashboard/lot-map")}>Open Full Map View</Button>
              </div>
            </div>
          </CardBody>
        </Card>
        {/* Quick Links */}
        <Card>
          <CardHeader variant="gradient" color="blue" className="mb-8 p-6">
            <Typography variant="h6" color="white">Quick Links</Typography>
          </CardHeader>
          <CardBody className="px-6 pt-0 flex flex-col gap-4">
            <Button color="green" className="flex items-center gap-3" onClick={() => navigate("/dashboard/payments")}>Process Payment</Button>
            <Button color="blue" className="flex items-center gap-3" onClick={() => navigate("/cashier-customers")}>Find Customer</Button>
            <Button color="purple" className="flex items-center gap-3" onClick={() => navigate("/dashboard/reports")}>View Reports</Button>
          </CardBody>
        </Card>
      </div>

      {/* Recent Payments */}
      <div className="mb-12">
        <Card>
          <CardHeader variant="gradient" color="blue" className="mb-8 p-6">
            <Typography variant="h6" color="white">Recent Payments</Typography>
          </CardHeader>
          <CardBody className="px-6 pt-0 flex flex-col gap-4">
            {recentPayments.map((payment, idx) => (
              <div key={idx} className="flex flex-col md:flex-row md:items-center md:gap-4 border-b border-blue-gray-50 py-2 last:border-b-0">
                <Typography variant="small" color="blue-gray" className="font-medium w-48">{payment.time}</Typography>
                <Typography variant="small" color="blue-gray">{payment.message}</Typography>
              </div>
            ))}
            <Button variant="text" color="blue" className="mt-4 flex items-center gap-2" onClick={() => navigate("/dashboard/payments")}>View All Payments</Button>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export default Home;
