import {
  BanknotesIcon,
  UserPlusIcon,
  UsersIcon,
  ChartBarIcon,
  MapIcon,
  HomeIcon,
} from "@heroicons/react/24/solid";

export const statisticsCardsData = [
  {
    color: "blue",
    icon: MapIcon,
    title: "Total Lots",
    value: "14,250",
    footer: {
      color: "text-green-500",
      value: "+12",
      label: "new lots added",
    },
  },
  {
    color: "green",
    icon: HomeIcon,
    title: "Available Lots",
    value: "2,847",
    footer: {
      color: "text-blue-500",
      value: "20%",
      label: "of total capacity",
    },
  },
  {
    color: "orange",
    icon: UsersIcon,
    title: "Total Customers",
    value: "11,403",
    footer: {
      color: "text-green-500",
      value: "+23",
      label: "new customers",
    },
  },
  {
    color: "purple",
    icon: BanknotesIcon,
    title: "Monthly Revenue",
    value: "₱2,450,000",
    footer: {
      color: "text-green-500",
      value: "+8%",
      label: "than last month",
    },
  },
];

export default statisticsCardsData;
