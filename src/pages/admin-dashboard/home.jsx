import React, { useEffect } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  IconButton,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Avatar,
  Tooltip,
  Progress,
  Button,
} from "@material-tailwind/react";
import {
  EllipsisVerticalIcon,
  ArrowUpIcon,
  BanknotesIcon,
  UserPlusIcon,
  UsersIcon,
  ChartBarIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { StatisticsCard } from "@/widgets/cards";
import {
  statisticsCardsData,
  statisticsChartsData,
  projectsTableData,
  ordersOverviewData,
} from "@/data";

const summary = [
  { label: "Total Lots", value: "14,000", border: "border-l-4 border-blue-500" },
  { label: "Available Lots", value: "5,000", border: "border-l-4 border-green-500" },
  { label: "Sold Lots", value: "7,000", border: "border-l-4 border-yellow-400" },
  { label: "Occupied Lots", value: "2,000", border: "border-l-4 border-red-500" },
];

const activity = [
  { date: "2025-06-28", action: "Updated Lot Status", lot: "Lot-A102", by: "Staff-01" },
  { date: "2025-06-27", action: "Added Deceased Record", lot: "Lot-B205", by: "Staff-02" },
  { date: "2025-06-27", action: "Assigned New Owner", lot: "Lot-C310", by: "Staff-01" },
];

export function Home() {
  const newStatisticsCardsData = [
    {
      icon: <Squares2X2Icon className="w-6 h-6 text-white" />,
      title: "Total Lots",
      value: "23,000",
      color: "blue-gray",
    },
    {
      icon: <BanknotesIcon className="w-6 h-6 text-white" />,
      title: "Available Lots",
      value: "11,964",
      color: "purple",
    },
    {
      icon: <UsersIcon className="w-6 h-6 text-white" />,
      title: "Sold Lots",
      value: "5,325",
      color: "green",
    },
    {
      icon: <ChartBarIcon className="w-6 h-6 text-white" />,
      title: "Missed Payment",
      value: "3",
      color: "red",
    },
  ];

  const recentActivityLogs = [
    "Payment updated for Lot #B-21",
    "Ownership record updated for Lot #D-14",
    "New customer registered by staff",
  ];

  useEffect(() => {
    // Load the Google Maps API script
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY_HERE&callback=initHomeMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    window.initHomeMap = () => {
      const map = new window.google.maps.Map(document.getElementById("home-map"), {
        center: { lat: 14.5995, lng: 120.9842 }, // Example coordinates (Manila, Philippines)
        zoom: 15,
      });

      // Add a marker for the center point
      new window.google.maps.Marker({
        position: { lat: 14.5995, lng: 120.9842 },
        map: map,
        title: "Lot Location",
      });
    };

    return () => {
      // Clean up the script when the component unmounts
      document.head.removeChild(script);
      delete window.initHomeMap;
    };
  }, []);

  return (
    <div className="mt-8 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {summary.map((item) => (
          <Card key={item.label} className={`p-6 shadow-none ${item.border} bg-white`}>
            <Typography className="text-gray-600 text-lg font-medium mb-2">{item.label}</Typography>
            <Typography className="text-3xl font-bold">{item.value}</Typography>
          </Card>
        ))}
      </div>
      <Typography variant="h5" className="font-bold mb-4">Recent Activity</Typography>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="bg-gray-100">
              {["Date", "Action", "Lot ID", "Performed By"].map((h) => (
                <th key={h} className="py-3 px-6 text-left font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activity.map((row, i) => (
              <tr key={i} className="border-b last:border-0">
                <td className="py-3 px-6">{row.date}</td>
                <td className="py-3 px-6">{row.action}</td>
                <td className="py-3 px-6">{row.lot}</td>
                <td className="py-3 px-6">{row.by}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;
