import React, { useState } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Tooltip,
} from "@material-tailwind/react";
import {
  MapIcon,
  UserGroupIcon,
  ExclamationCircleIcon,
  BellIcon,
  UsersIcon,
  DocumentTextIcon,
  CurrencyDollarIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

// Stat card component for dashboard metrics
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
  const { user } = useAuth();
  // Example stats - replace with API data in production
  const statistics = [
    {
      color: "blue",
      icon: <MapIcon className="h-6 w-6 text-blue-500" />,
      title: "Total Lots",
      value: "14,000",
    },
    {
      color: "green",
      icon: <MapIcon className="h-6 w-6 text-green-500" />,
      title: "Available Lots",
      value: "7,500",
    },
    {
      color: "purple",
      icon: <UserGroupIcon className="h-6 w-6 text-purple-500" />,
      title: "Sold Lots",
      value: "6,200",
    },
    {
      color: "red",
      icon: <ExclamationCircleIcon className="h-6 w-6 text-red-500" />,
      title: "Overdue Payments",
      value: "12",
    },
  ];

  // Dummy recent activity - replace with API data
  const recentActivities = [
    {
      time: "2024-06-01 10:30 AM",
      message: "Payment received for Lot #A-101 (Customer: John D.)",
    },
    {
      time: "2024-06-01 09:50 AM",
      message: "Ownership record updated for Lot #B-202 (Staff: Alice W.)",
    },
    {
      time: "2024-05-31 04:15 PM",
      message: "New customer registered: Maria S.",
    },
  ];

  // Notification modal state
  const [notifOpen, setNotifOpen] = useState(false);
  // Dummy notifications - replace with API data
  const notifications = [
    {
      title: "Missed Payment Alert",
      message: "Lot #C-303 has missed a payment. Please review.",
      time: "5 min ago",
    },
    {
      title: "New Customer Registered",
      message: "A new customer account was created by staff.",
      time: "1 hour ago",
    },
  ];

  return (
    <div className="mt-12">
      {/* Header and notification bell */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Typography variant="h4" color="blue-gray" className="font-bold">
            {user?.user_type === "customer" ? "Welcome, Customer" : "Welcome, Admin"}
          </Typography>
          <Typography variant="small" color="blue-gray" className="opacity-70">
            Divine Life Memorial Park - Dashboard
          </Typography>
        </div>
      </div>

      {user?.user_type === "customer" ? (
        <>
          {/* Stat cards */}
          <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
            <StatCard color="blue" icon={<MapIcon className="h-6 w-6 text-blue-500" />} title="My Lots" value="2" />
            <StatCard color="green" icon={<CurrencyDollarIcon className="h-6 w-6 text-green-500" />} title="Payments Due" value="1" />
          </div>
          {/* Main content: Cemetery Map View and Quick Links */}
          <div className="mb-12 grid grid-cols-1 gap-y-12 gap-x-6 lg:grid-cols-2">
            {/* Cemetery Map View */}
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
                <Button color="blue" className="flex items-center gap-3" onClick={() => navigate("/dashboard/my-lot")}>My Lots</Button>
                <Button color="blue" className="flex items-center gap-3" onClick={() => navigate("/dashboard/make-payment")}>Make Payment</Button>
                <Button color="blue" className="flex items-center gap-3" onClick={() => navigate("/dashboard/view-lot-status")}>View Lot Status</Button>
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
                {/* Example static data for recent payments */}
                <div className="flex flex-col md:flex-row md:items-center md:gap-4 border-b border-blue-gray-50 py-2 last:border-b-0">
                  <Typography variant="small" color="blue-gray" className="font-medium w-48">2024-06-01 10:30 AM</Typography>
                  <Typography variant="small" color="blue-gray">Paid PHP 5,000 for Lot #C-14 (TXN-2024-0014)</Typography>
                </div>
                <div className="flex flex-col md:flex-row md:items-center md:gap-4 border-b border-blue-gray-50 py-2 last:border-b-0">
                  <Typography variant="small" color="blue-gray" className="font-medium w-48">2024-05-15 02:15 PM</Typography>
                  <Typography variant="small" color="blue-gray">Paid PHP 5,000 for Lot #C-14 (TXN-2024-0009)</Typography>
                </div>
                <div className="flex flex-col md:flex-row md:items-center md:gap-4 border-b border-blue-gray-50 py-2 last:border-b-0">
                  <Typography variant="small" color="blue-gray" className="font-medium w-48">2024-04-10 09:00 AM</Typography>
                  <Typography variant="small" color="blue-gray">Paid PHP 5,000 for Lot #C-14 (TXN-2024-0005)</Typography>
                </div>
                <Button variant="text" color="blue" className="mt-4 flex items-center gap-2" onClick={() => navigate("/dashboard/make-payment")}>View All Payments</Button>
              </CardBody>
            </Card>
          </div>
        </>
      ) : (
        <>
          {/* Admin/staff dashboard as before */}
          {/* Stat cards */}
          <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
            {statistics.map((props) => (
              <StatCard key={props.title} {...props} />
            ))}
          </div>
          {/* Main content: Map and Quick Links */}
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
                <Button color="blue" className="flex items-center gap-3" onClick={() => navigate("/dashboard/ownership")}> <ClipboardDocumentListIcon className="h-5 w-5" /> Ownership Management </Button>
                <Button color="blue" className="flex items-center gap-3" onClick={() => navigate("/dashboard/accounts")}> <UsersIcon className="h-5 w-5" /> User & Account Management </Button>
                <Button color="blue" className="flex items-center gap-3" onClick={() => navigate("/dashboard/payments")}> <CurrencyDollarIcon className="h-5 w-5" /> Payment Monitoring </Button>
                <Button color="blue" className="flex items-center gap-3" onClick={() => navigate("/dashboard/activity-log")}> <DocumentTextIcon className="h-5 w-5" /> Activity Log </Button>
              </CardBody>
            </Card>
          </div>
          {/* Recent Activity */}
          <div className="mb-12">
            <Card>
              <CardHeader variant="gradient" color="blue" className="mb-8 p-6">
                <Typography variant="h6" color="white">Recent Activity</Typography>
              </CardHeader>
              <CardBody className="px-6 pt-0 flex flex-col gap-4">
                {recentActivities.map((activity, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row md:items-center md:gap-4 border-b border-blue-gray-50 py-2 last:border-b-0">
                    <Typography variant="small" color="blue-gray" className="font-medium w-48">{activity.time}</Typography>
                    <Typography variant="small" color="blue-gray">{activity.message}</Typography>
                  </div>
                ))}
                <Button variant="text" color="blue" className="mt-4 flex items-center gap-2" onClick={() => navigate("/dashboard/activity-log")}>View All Activity Logs</Button>
              </CardBody>
            </Card>
          </div>
        </>
      )}

      {/* Notification Modal */}
      <Dialog open={notifOpen} handler={() => setNotifOpen(false)} size="sm">
        <DialogHeader>Notifications</DialogHeader>
        <DialogBody divider className="flex flex-col gap-4">
          {notifications.length === 0 ? (
            <Typography color="blue-gray" className="text-center">
              No new notifications.
            </Typography>
          ) : (
            notifications.map((notif, idx) => (
              <Card key={idx} className="border border-blue-gray-50">
                <CardBody className="p-4">
                  <Typography variant="h6" color="blue-gray">
                    {notif.title}
                  </Typography>
                  <Typography variant="small" color="blue-gray" className="opacity-80">
                    {notif.message}
                  </Typography>
                  <Typography variant="small" color="blue-gray" className="opacity-60 mt-2">
                    {notif.time}
                  </Typography>
          </CardBody>
        </Card>
            ))
          )}
        </DialogBody>
        <DialogFooter>
          <Button variant="gradient" color="blue" onClick={() => setNotifOpen(false)}>
            Close
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}

export default Home;
