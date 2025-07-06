import React, { useState } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Button,
  Input,
  Select,
  Option,
  IconButton,
  Tooltip,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Tabs,
  TabsHeader,
  Tab,
  TabsBody,
  TabPanel,
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  DocumentArrowDownIcon,
  EyeIcon,
  CalendarIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  MapIcon,
  FunnelIcon,
  PrinterIcon,
} from "@heroicons/react/24/outline";

// Dummy data for reports - replace with API calls
const financialData = [
  {
    month: "January 2024",
    revenue: 125000,
    expenses: 45000,
    profit: 80000,
    payments: 45,
    overdue: 3,
  },
  {
    month: "February 2024",
    revenue: 138000,
    expenses: 48000,
    profit: 90000,
    payments: 52,
    overdue: 1,
  },
  {
    month: "March 2024",
    revenue: 142000,
    expenses: 52000,
    profit: 90000,
    payments: 48,
    overdue: 2,
  },
  {
    month: "April 2024",
    revenue: 156000,
    expenses: 55000,
    profit: 101000,
    payments: 61,
    overdue: 0,
  },
  {
    month: "May 2024",
    revenue: 168000,
    expenses: 58000,
    profit: 110000,
    payments: 67,
    overdue: 1,
  },
  {
    month: "June 2024",
    revenue: 175000,
    expenses: 62000,
    profit: 113000,
    payments: 70,
    overdue: 2,
  },
];

const occupancyData = [
  {
    section: "Section A",
    totalLots: 2500,
    soldLots: 2100,
    availableLots: 400,
    occupancyRate: 84,
    revenue: 4200000,
  },
  {
    section: "Section B",
    totalLots: 3000,
    soldLots: 2450,
    availableLots: 550,
    occupancyRate: 81.7,
    revenue: 4900000,
  },
  {
    section: "Section C",
    totalLots: 2800,
    soldLots: 2200,
    availableLots: 600,
    occupancyRate: 78.6,
    revenue: 4400000,
  },
  {
    section: "Section D",
    totalLots: 3200,
    soldLots: 2800,
    availableLots: 400,
    occupancyRate: 87.5,
    revenue: 5600000,
  },
  {
    section: "Section E",
    totalLots: 2500,
    soldLots: 1800,
    availableLots: 700,
    occupancyRate: 72,
    revenue: 3600000,
  },
];

const paymentReportData = [
  {
    customerName: "Maria Santos",
    lotId: "A-101",
    paymentAmount: 50000,
    paymentDate: "2024-06-01",
    paymentMethod: "Online",
    status: "Paid",
  },
  {
    customerName: "Juan Dela Cruz",
    lotId: "B-205",
    paymentAmount: 75000,
    paymentDate: "2024-06-02",
    paymentMethod: "Cash",
    status: "Paid",
  },
  {
    customerName: "Ana Rodriguez",
    lotId: "C-312",
    paymentAmount: 60000,
    paymentDate: "2024-06-03",
    paymentMethod: "Bank Transfer",
    status: "Paid",
  },
  {
    customerName: "Pedro Martinez",
    lotId: "D-108",
    paymentAmount: 45000,
    paymentDate: "2024-06-04",
    paymentMethod: "Online",
    status: "Pending",
  },
  {
    customerName: "Carmen Garcia",
    lotId: "E-401",
    paymentAmount: 80000,
    paymentDate: "2024-06-05",
    paymentMethod: "Cash",
    status: "Paid",
  },
];

const customerAnalyticsData = [
  {
    category: "New Customers",
    count: 45,
    percentage: 15,
    trend: "+12%",
    color: "green",
  },
  {
    category: "Returning Customers",
    count: 128,
    percentage: 42,
    trend: "+8%",
    color: "blue",
  },
  {
    category: "Inactive Customers",
    count: 23,
    percentage: 8,
    trend: "-3%",
    color: "red",
  },
  {
    category: "Premium Customers",
    count: 67,
    percentage: 22,
    trend: "+18%",
    color: "purple",
  },
  {
    category: "Standard Customers",
    count: 42,
    percentage: 14,
    trend: "+5%",
    color: "orange",
  },
];

export function Reports() {
  const [selectedReport, setSelectedReport] = useState("financial");
  const [dateRange, setDateRange] = useState("last6months");
  const [section, setSection] = useState("all");
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");

  const TABS = [
    {
      label: "Financial Reports",
      value: "financial",
      icon: <CurrencyDollarIcon className="w-5 h-5" />,
    },
    {
      label: "Occupancy Reports",
      value: "occupancy",
      icon: <MapIcon className="w-5 h-5" />,
    },
    {
      label: "Payment Reports",
      value: "payments",
      icon: <ChartBarIcon className="w-5 h-5" />,
    },
    {
      label: "Customer Analytics",
      value: "customers",
      icon: <UserGroupIcon className="w-5 h-5" />,
    },
  ];

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log(`Exporting ${selectedReport} report as ${exportFormat}`);
    setExportDialogOpen(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'green';
      case 'pending':
        return 'yellow';
      case 'overdue':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <div className="mt-12">
      {/* Header */}
      <div className="mb-8">
        <Typography variant="h4" color="blue-gray" className="font-bold mb-2">
          Reports & Analytics
        </Typography>
        <Typography variant="small" color="blue-gray" className="opacity-70">
          Generate comprehensive reports for Divine Life Memorial Park operations
        </Typography>
      </div>

      {/* Filters and Export */}
      <Card className="mb-6">
        <CardBody className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="w-full sm:w-48">
                <Select
                  label="Date Range"
                  value={dateRange}
                  onChange={(value) => setDateRange(value)}
                >
                  <Option value="last30days">Last 30 Days</Option>
                  <Option value="last3months">Last 3 Months</Option>
                  <Option value="last6months">Last 6 Months</Option>
                  <Option value="lastyear">Last Year</Option>
                  <Option value="custom">Custom Range</Option>
                </Select>
              </div>
              <div className="w-full sm:w-48">
                <Select
                  label="Section"
                  value={section}
                  onChange={(value) => setSection(value)}
                >
                  <Option value="all">All Sections</Option>
                  <Option value="section-a">Section A</Option>
                  <Option value="section-b">Section B</Option>
                  <Option value="section-c">Section C</Option>
                  <Option value="section-d">Section D</Option>
                  <Option value="section-e">Section E</Option>
                </Select>
              </div>
            </div>
            <div className="flex gap-2 w-full lg:w-auto">
              <Button
                variant="outlined"
                color="blue-gray"
                className="flex items-center gap-2"
                onClick={() => setExportDialogOpen(true)}
              >
                <DocumentArrowDownIcon className="w-4 h-4" />
                Export
              </Button>
              <Button
                variant="outlined"
                color="blue-gray"
                className="flex items-center gap-2"
              >
                <PrinterIcon className="w-4 h-4" />
                Print
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Report Tabs */}
      <Card>
        <CardBody className="p-0">
          <Tabs value={selectedReport} onChange={setSelectedReport}>
            <TabsHeader className="rounded-none border-b border-blue-gray-50 bg-transparent p-0">
              {TABS.map(({ label, value, icon }) => (
                <Tab
                  key={value}
                  value={value}
                  className="flex items-center gap-2"
                >
                  {icon}
                  {label}
                </Tab>
              ))}
            </TabsHeader>
            <TabsBody>
              {/* Financial Reports */}
              <TabPanel value="financial" className="p-6">
                <div className="mb-6">
                  <Typography variant="h5" color="blue-gray" className="mb-4">
                    Financial Performance Overview
                  </Typography>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Total Revenue
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          {formatCurrency(900000)}
                        </Typography>
                        <Typography variant="small" color="green" className="font-medium">
                          +12.5% vs last period
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Total Expenses
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          {formatCurrency(320000)}
                        </Typography>
                        <Typography variant="small" color="red" className="font-medium">
                          +8.2% vs last period
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Net Profit
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          {formatCurrency(580000)}
                        </Typography>
                        <Typography variant="small" color="green" className="font-medium">
                          +15.3% vs last period
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Overdue Payments
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          {formatCurrency(45000)}
                        </Typography>
                        <Typography variant="small" color="red" className="font-medium">
                          -5.2% vs last period
                        </Typography>
                      </CardBody>
                    </Card>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px] table-auto">
                      <thead>
                        <tr>
                          {["Month", "Revenue", "Expenses", "Profit", "Payments", "Overdue"].map((el) => (
                            <th key={el} className="border-b border-blue-gray-50 py-3 px-6 text-left">
                              <Typography variant="small" className="text-[11px] font-medium uppercase text-blue-gray-400">
                                {el}
                              </Typography>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {financialData.map((row, index) => (
                          <tr key={index}>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.month}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {formatCurrency(row.revenue)}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {formatCurrency(row.expenses)}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {formatCurrency(row.profit)}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.payments}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.overdue}
                              </Typography>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabPanel>

              {/* Occupancy Reports */}
              <TabPanel value="occupancy" className="p-6">
                <div className="mb-6">
                  <Typography variant="h5" color="blue-gray" className="mb-4">
                    Lot Occupancy Analysis
                  </Typography>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Total Lots
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          14,000
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Sold Lots
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          11,350
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Available Lots
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          2,650
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Occupancy Rate
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          81.1%
                        </Typography>
                      </CardBody>
                    </Card>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px] table-auto">
                      <thead>
                        <tr>
                          {["Section", "Total Lots", "Sold Lots", "Available", "Occupancy Rate", "Revenue"].map((el) => (
                            <th key={el} className="border-b border-blue-gray-50 py-3 px-6 text-left">
                              <Typography variant="small" className="text-[11px] font-medium uppercase text-blue-gray-400">
                                {el}
                              </Typography>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {occupancyData.map((row, index) => (
                          <tr key={index}>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.section}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.totalLots.toLocaleString()}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.soldLots.toLocaleString()}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.availableLots.toLocaleString()}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.occupancyRate}%
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {formatCurrency(row.revenue)}
                              </Typography>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabPanel>

              {/* Payment Reports */}
              <TabPanel value="payments" className="p-6">
                <div className="mb-6">
                  <Typography variant="h5" color="blue-gray" className="mb-4">
                    Payment Transaction Report
                  </Typography>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Total Payments
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          343
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Total Amount
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          {formatCurrency(280000)}
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Average Payment
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          {formatCurrency(81633)}
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Pending Payments
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          12
                        </Typography>
                      </CardBody>
                    </Card>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px] table-auto">
                      <thead>
                        <tr>
                          {["Customer", "Lot ID", "Amount", "Date", "Method", "Status"].map((el) => (
                            <th key={el} className="border-b border-blue-gray-50 py-3 px-6 text-left">
                              <Typography variant="small" className="text-[11px] font-medium uppercase text-blue-gray-400">
                                {el}
                              </Typography>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {paymentReportData.map((row, index) => (
                          <tr key={index}>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.customerName}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.lotId}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {formatCurrency(row.paymentAmount)}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.paymentDate}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.paymentMethod}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography
                                variant="small"
                                color={getStatusColor(row.status)}
                                className="font-medium"
                              >
                                {row.status}
                              </Typography>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabPanel>

              {/* Customer Analytics */}
              <TabPanel value="customers" className="p-6">
                <div className="mb-6">
                  <Typography variant="h5" color="blue-gray" className="mb-4">
                    Customer Demographics & Behavior
                  </Typography>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Total Customers
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          305
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Active Customers
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          240
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          New This Month
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-bold">
                          45
                        </Typography>
                      </CardBody>
                    </Card>
                    <Card className="border border-blue-gray-100">
                      <CardBody className="p-4">
                        <Typography variant="small" color="blue-gray" className="font-medium">
                          Retention Rate
                        </Typography>
                        <Typography variant="h4" color="blue-gray" className="font-medium">
                          78.7%
                        </Typography>
                      </CardBody>
                    </Card>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px] table-auto">
                      <thead>
                        <tr>
                          {["Category", "Count", "Percentage", "Trend", "Growth"].map((el) => (
                            <th key={el} className="border-b border-blue-gray-50 py-3 px-6 text-left">
                              <Typography variant="small" className="text-[11px] font-medium uppercase text-blue-gray-400">
                                {el}
                              </Typography>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {customerAnalyticsData.map((row, index) => (
                          <tr key={index}>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.category}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.count}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.percentage}%
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography variant="small" color="blue-gray" className="font-medium">
                                {row.trend}
                              </Typography>
                            </td>
                            <td className="py-3 px-6">
                              <Typography
                                variant="small"
                                color={row.color}
                                className="font-medium"
                              >
                                {row.trend}
                              </Typography>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabPanel>
            </TabsBody>
          </Tabs>
        </CardBody>
      </Card>

      {/* Export Dialog */}
      <Dialog open={exportDialogOpen} handler={() => setExportDialogOpen(false)} size="sm">
        <DialogHeader>Export Report</DialogHeader>
        <DialogBody>
          <div className="space-y-4">
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                Report Type
              </Typography>
              <Typography variant="small" color="blue-gray">
                {TABS.find(tab => tab.value === selectedReport)?.label}
              </Typography>
            </div>
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                Export Format
              </Typography>
              <Select
                value={exportFormat}
                onChange={(value) => setExportFormat(value)}
              >
                <Option value="pdf">PDF Document</Option>
                <Option value="excel">Excel Spreadsheet</Option>
                <Option value="csv">CSV File</Option>
                <Option value="print">Print Format</Option>
              </Select>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={() => setExportDialogOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleExport}>
            Export Report
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}

export default Reports; 