import React, { useState } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Input,
  Button,
  IconButton,
  Tooltip,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Chip,
  Select,
  Option,
  Avatar,
  Alert,
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  EyeIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  UserIcon,
  XMarkIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

// Enhanced dummy data for Cashier Customer Table
const customerTableData = [
  {
    id: 1,
    fullName: "Juan Dela Cruz",
    email: "juan.delacruz@example.com",
    contact: "+63 912 345 6789",
    section: "Section A",
    lotNumber: "A-101",
    status: "Active",
    registrationDate: "2023-01-15",
    lastPayment: "2024-05-01",
    totalLots: 2,
    monthlyPayment: 5000,
    outstandingBalance: 0,
    paymentHistory: [
      { month: "January 2024", amount: 5000, status: "Paid", date: "2024-01-15" },
      { month: "February 2024", amount: 5000, status: "Paid", date: "2024-02-15" },
      { month: "March 2024", amount: 5000, status: "Paid", date: "2024-03-15" },
      { month: "April 2024", amount: 5000, status: "Paid", date: "2024-04-15" },
      { month: "May 2024", amount: 5000, status: "Paid", date: "2024-05-01" },
      { month: "June 2024", amount: 5000, status: "Pending", date: "" },
    ],
  },
  {
    id: 2,
    fullName: "Maria Santos",
    email: "maria.santos@example.com",
    contact: "+63 923 456 7890",
    section: "Section B",
    lotNumber: "B-205",
    status: "Active",
    registrationDate: "2023-02-20",
    lastPayment: "2024-04-15",
    totalLots: 1,
    monthlyPayment: 3500,
    outstandingBalance: 3500,
    paymentHistory: [
      { month: "January 2024", amount: 3500, status: "Paid", date: "2024-01-20" },
      { month: "February 2024", amount: 3500, status: "Paid", date: "2024-02-20" },
      { month: "March 2024", amount: 3500, status: "Paid", date: "2024-03-20" },
      { month: "April 2024", amount: 3500, status: "Paid", date: "2024-04-15" },
      { month: "May 2024", amount: 3500, status: "Pending", date: "" },
      { month: "June 2024", amount: 3500, status: "Pending", date: "" },
    ],
  },
  {
    id: 3,
    fullName: "Ana Rodriguez",
    email: "ana.rodriguez@example.com",
    contact: "+63 934 567 8901",
    section: "Section C",
    lotNumber: "C-312",
    status: "Active",
    registrationDate: "2023-03-10",
    lastPayment: "2024-03-20",
    totalLots: 1,
    monthlyPayment: 4000,
    outstandingBalance: 8000,
    paymentHistory: [
      { month: "January 2024", amount: 4000, status: "Paid", date: "2024-01-10" },
      { month: "February 2024", amount: 4000, status: "Paid", date: "2024-02-10" },
      { month: "March 2024", amount: 4000, status: "Paid", date: "2024-03-20" },
      { month: "April 2024", amount: 4000, status: "Overdue", date: "" },
      { month: "May 2024", amount: 4000, status: "Overdue", date: "" },
      { month: "June 2024", amount: 4000, status: "Pending", date: "" },
    ],
  },
  {
    id: 4,
    fullName: "Pedro Martinez",
    email: "pedro.martinez@example.com",
    contact: "+63 945 678 9012",
    section: "Section D",
    lotNumber: "D-108",
    status: "Active",
    registrationDate: "2023-04-05",
    lastPayment: "2024-05-10",
    totalLots: 3,
    monthlyPayment: 7500,
    outstandingBalance: 0,
    paymentHistory: [
      { month: "January 2024", amount: 7500, status: "Paid", date: "2024-01-05" },
      { month: "February 2024", amount: 7500, status: "Paid", date: "2024-02-05" },
      { month: "March 2024", amount: 7500, status: "Paid", date: "2024-03-05" },
      { month: "April 2024", amount: 7500, status: "Paid", date: "2024-04-05" },
      { month: "May 2024", amount: 7500, status: "Paid", date: "2024-05-10" },
      { month: "June 2024", amount: 7500, status: "Pending", date: "" },
    ],
  },
  {
    id: 5,
    fullName: "Carmen Garcia",
    email: "carmen.garcia@example.com",
    contact: "+63 956 789 0123",
    section: "Section E",
    lotNumber: "E-401",
    status: "Active",
    registrationDate: "2023-05-12",
    lastPayment: "2024-05-05",
    totalLots: 1,
    monthlyPayment: 4500,
    outstandingBalance: 0,
    paymentHistory: [
      { month: "January 2024", amount: 4500, status: "Paid", date: "2024-01-12" },
      { month: "February 2024", amount: 4500, status: "Paid", date: "2024-02-12" },
      { month: "March 2024", amount: 4500, status: "Paid", date: "2024-03-12" },
      { month: "April 2024", amount: 4500, status: "Paid", date: "2024-04-12" },
      { month: "May 2024", amount: 4500, status: "Paid", date: "2024-05-05" },
      { month: "June 2024", amount: 4500, status: "Pending", date: "" },
    ],
  },
];



export function CashierCustomerTable() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isPaymentHistoryDialogOpen, setIsPaymentHistoryDialogOpen] = useState(false);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentForm, setPaymentForm] = useState({
    amount: "",
    paymentMethod: "Cash",
    notes: "",
  });
  const [successMessage, setSuccessMessage] = useState("");

  const openPaymentHistory = (customer) => {
    setSelectedCustomer(customer);
    setIsPaymentHistoryDialogOpen(true);
  };

  const closePaymentHistory = () => {
    setSelectedCustomer(null);
    setIsPaymentHistoryDialogOpen(false);
  };

  const openPaymentDialog = (customer) => {
    setSelectedCustomer(customer);
    setPaymentForm({
      amount: customer.outstandingBalance > 0 ? customer.outstandingBalance.toString() : customer.monthlyPayment.toString(),
      paymentMethod: "Cash",
      notes: "",
    });
    setIsPaymentDialogOpen(true);
  };

  const closePaymentDialog = () => {
    setSelectedCustomer(null);
    setPaymentForm({
      amount: "",
      paymentMethod: "Cash",
      notes: "",
    });
    setIsPaymentDialogOpen(false);
  };

  const closeSuccessDialog = () => {
    setIsSuccessDialogOpen(false);
    setSuccessMessage("");
  };

  const handleFormChange = (field, value) => {
    setPaymentForm((prev) => ({ ...prev, [field]: value }));
  };

  const processPayment = () => {
    // TODO: API call to process payment
    console.log('Processing payment:', {
      customer: selectedCustomer,
      payment: paymentForm,
      date: new Date().toISOString().split('T')[0],
    });

    // Update customer's payment history (in real app, this would be done via API)
    const updatedCustomer = { ...selectedCustomer };
    const currentDate = new Date().toISOString().split('T')[0];
    
    // Find the most recent pending payment and mark it as paid
    const pendingPayment = updatedCustomer.paymentHistory.find(payment => 
      payment.status === "Pending" || payment.status === "Overdue"
    );
    
    if (pendingPayment) {
      pendingPayment.status = "Paid";
      pendingPayment.date = currentDate;
      pendingPayment.amount = parseFloat(paymentForm.amount);
    }

    // Update last payment date
    updatedCustomer.lastPayment = currentDate;
    updatedCustomer.outstandingBalance = Math.max(0, updatedCustomer.outstandingBalance - parseFloat(paymentForm.amount));

    setSuccessMessage(`Payment of ${formatCurrency(paymentForm.amount)} processed successfully for ${selectedCustomer.fullName}`);
    closePaymentDialog();
    setIsSuccessDialogOpen(true);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'green';
      case 'inactive':
        return 'red';
      case 'pending':
        return 'yellow';
      default:
        return 'gray';
    }
  };

  const getPaymentStatusColor = (status) => {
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

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getOutstandingMonths = (customer) => {
    return customer.paymentHistory.filter(payment => 
      payment.status === "Pending" || payment.status === "Overdue"
    ).length;
  };

  const filteredCustomers = customerTableData.filter(customer => {
    const matchesSearch = customer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.lotNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || customer.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="mt-12">
      {/* Header */}
      <div className="mb-8">
        <Typography variant="h4" color="blue-gray" className="font-bold mb-2">
          Customer Management
        </Typography>
        <Typography variant="small" color="blue-gray" className="opacity-70">
          View customer information and check monthly payment history
        </Typography>
      </div>

      {/* Main Content */}
      <Card className="overflow-hidden">
        <CardHeader
          floated={false}
          shadow={false}
          color="transparent"
          className="m-0 flex items-center justify-between p-6"
        >
          <Typography variant="h5" color="blue-gray" className="mb-1">
            Customer Information
          </Typography>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input
                label="Search customers..."
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-48">
              <Select
                label="Filter by Status"
                value={statusFilter}
                onChange={(value) => setStatusFilter(value)}
              >
                <Option value="all">All Status</Option>
                <Option value="active">Active</Option>
                <Option value="inactive">Inactive</Option>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] table-auto">
              <thead>
                <tr>
                  {["Customer", "Contact Info", "Lot Details", "Status", "Registration", "Last Payment", "Monthly Payment", "Outstanding Balance", "Actions"].map((el) => (
                    <th
                      key={el}
                      className="border-b border-blue-gray-50 py-3 px-6 text-left"
                    >
                      <Typography
                        variant="small"
                        className="text-[11px] font-medium uppercase text-blue-gray-400"
                      >
                        {el}
                      </Typography>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map(
                  ({ id, fullName, email, contact, section, lotNumber, status, registrationDate, lastPayment, totalLots, monthlyPayment, outstandingBalance }, key) => {
                    const className = `py-3 px-6 ${
                      key === filteredCustomers.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                    }`;
                    return (
                      <tr key={id}>
                        <td className={className}>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-gray-100 flex items-center justify-center">
                              <Typography
                                variant="small"
                                color="blue-gray"
                                className="font-semibold text-xs"
                              >
                                {getInitials(fullName)}
                              </Typography>
                            </div>
                            <div>
                              <Typography
                                variant="small"
                                color="blue-gray"
                                className="font-semibold"
                              >
                                {fullName}
                              </Typography>
                              <Typography
                                variant="small"
                                color="blue-gray"
                                className="font-normal opacity-70"
                              >
                                {email}
                              </Typography>
                            </div>
                          </div>
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {contact}
                          </Typography>
                        </td>
                        <td className={className}>
                          <div>
                            <Typography
                              variant="small"
                              color="blue-gray"
                              className="font-semibold"
                            >
                              {lotNumber}
                            </Typography>
                            <Typography
                              variant="small"
                              color="blue-gray"
                              className="font-normal opacity-70"
                            >
                              {section} • {totalLots} lot{totalLots > 1 ? 's' : ''}
                            </Typography>
                          </div>
                        </td>
                        <td className={className}>
                          <Chip
                            variant="ghost"
                            color={getStatusColor(status)}
                            value={status}
                            className="text-center font-medium w-fit"
                          />
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {registrationDate}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {lastPayment}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-semibold"
                          >
                            {formatCurrency(monthlyPayment)}
                          </Typography>
                        </td>
                        <td className={className}>
                          <div className="flex items-center gap-2">
                            <Typography
                              variant="small"
                              color={outstandingBalance > 0 ? "red" : "green"}
                              className="font-semibold"
                            >
                              {formatCurrency(outstandingBalance)}
                            </Typography>
                            {outstandingBalance > 0 && (
                              <Chip
                                variant="ghost"
                                color="red"
                                value={`${getOutstandingMonths(customerTableData.find(c => c.id === id))} month(s) overdue`}
                                className="text-center font-medium w-fit text-xs"
                              />
                            )}
                          </div>
                        </td>
                        <td className={className}>
                          <div className="flex gap-2">
                            <Tooltip content="View Payment History">
                              <Button
                                size="sm"
                                variant="outlined"
                                color="blue"
                                className="flex items-center gap-2"
                                onClick={() => openPaymentHistory({ id, fullName, email, contact, section, lotNumber, status, registrationDate, lastPayment, totalLots, monthlyPayment, outstandingBalance })}
                              >
                                <CalendarIcon className="h-4 w-4" />
                                History
                              </Button>
                            </Tooltip>
                            <Tooltip content="Process Payment">
                              <Button
                                size="sm"
                                color="green"
                                className="flex items-center gap-2"
                                onClick={() => openPaymentDialog(customerTableData.find(c => c.id === id))}
                              >
                                <CurrencyDollarIcon className="h-4 w-4" />
                                Pay
                              </Button>
                            </Tooltip>
                          </div>
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {/* Payment History Dialog */}
      <Dialog
        open={isPaymentHistoryDialogOpen}
        handler={closePaymentHistory}
        size="lg"
        className="min-w-[800px]"
      >
        <DialogHeader className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-gray-100 flex items-center justify-center">
            <Typography
              variant="small"
              color="blue-gray"
              className="font-semibold text-sm"
            >
              {selectedCustomer ? getInitials(selectedCustomer.fullName) : ''}
            </Typography>
          </div>
          <div>
            <Typography variant="h5" color="blue-gray">
              Payment History
            </Typography>
            <Typography variant="small" color="blue-gray" className="opacity-70">
              {selectedCustomer?.fullName} - {selectedCustomer?.lotNumber}
            </Typography>
          </div>
        </DialogHeader>
        <DialogBody className="p-6">
          {selectedCustomer && (
            <div>
              {/* Customer Info Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card className="border border-blue-gray-100">
                  <CardBody className="p-4">
                    <Typography variant="small" color="blue-gray" className="font-medium">
                      Monthly Payment
                    </Typography>
                    <Typography variant="h5" color="blue-gray" className="font-bold">
                      {formatCurrency(selectedCustomer.monthlyPayment)}
                    </Typography>
                  </CardBody>
                </Card>
                <Card className="border border-blue-gray-100">
                  <CardBody className="p-4">
                    <Typography variant="small" color="blue-gray" className="font-medium">
                      Last Payment
                    </Typography>
                    <Typography variant="h5" color="blue-gray" className="font-bold">
                      {selectedCustomer.lastPayment}
                    </Typography>
                  </CardBody>
                </Card>
                <Card className="border border-blue-gray-100">
                  <CardBody className="p-4">
                    <Typography variant="small" color="blue-gray" className="font-medium">
                      Status
                    </Typography>
                    <Chip
                      variant="ghost"
                      color={getStatusColor(selectedCustomer.status)}
                      value={selectedCustomer.status}
                      className="text-center font-medium w-fit"
                    />
                  </CardBody>
                </Card>
              </div>

              {/* Payment History Table */}
              <Typography variant="h6" color="blue-gray" className="mb-4">
                Monthly Payment History
              </Typography>
              <div className="overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr>
                      {["Month", "Amount", "Status", "Payment Date"].map((el) => (
                        <th
                          key={el}
                          className="border-b border-blue-gray-50 py-3 px-6 text-left"
                        >
                          <Typography
                            variant="small"
                            className="text-[11px] font-medium uppercase text-blue-gray-400"
                          >
                            {el}
                          </Typography>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {selectedCustomer.paymentHistory?.map((payment, index) => (
                      <tr key={index}>
                        <td className="py-3 px-6">
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-medium"
                          >
                            {payment.month}
                          </Typography>
                        </td>
                        <td className="py-3 px-6">
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-medium"
                          >
                            {formatCurrency(payment.amount)}
                          </Typography>
                        </td>
                        <td className="py-3 px-6">
                          <Chip
                            variant="ghost"
                            color={getPaymentStatusColor(payment.status)}
                            value={payment.status}
                            className="text-center font-medium w-fit"
                          />
                        </td>
                        <td className="py-3 px-6">
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-medium"
                          >
                            {payment.date || "Not paid"}
                          </Typography>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closePaymentHistory}>
            Close
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Payment Processing Dialog */}
      <Dialog
        open={isPaymentDialogOpen}
        handler={closePaymentDialog}
        size="lg"
        className="min-w-[600px]"
      >
        <DialogHeader className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-gray-100 flex items-center justify-center">
            <Typography
              variant="small"
              color="blue-gray"
              className="font-semibold text-sm"
            >
              {selectedCustomer ? getInitials(selectedCustomer.fullName) : ''}
            </Typography>
          </div>
          <div>
            <Typography variant="h5" color="blue-gray">
              Process Payment
            </Typography>
            <Typography variant="small" color="blue-gray" className="opacity-70">
              {selectedCustomer?.fullName} - {selectedCustomer?.lotNumber}
            </Typography>
          </div>
        </DialogHeader>
        <DialogBody className="p-6">
          {selectedCustomer && (
            <div className="space-y-6">
              {/* Customer Info Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border border-blue-gray-100">
                  <CardBody className="p-4">
                    <Typography variant="small" color="blue-gray" className="font-medium">
                      Monthly Payment
                    </Typography>
                    <Typography variant="h5" color="blue-gray" className="font-bold">
                      {formatCurrency(selectedCustomer.monthlyPayment)}
                    </Typography>
                  </CardBody>
                </Card>
                <Card className="border border-blue-gray-100">
                  <CardBody className="p-4">
                    <Typography variant="small" color="blue-gray" className="font-medium">
                      Outstanding Balance
                    </Typography>
                    <Typography variant="h5" color={selectedCustomer.outstandingBalance > 0 ? "red" : "green"} className="font-bold">
                      {formatCurrency(selectedCustomer.outstandingBalance)}
                    </Typography>
                  </CardBody>
                </Card>
                <Card className="border border-blue-gray-100">
                  <CardBody className="p-4">
                    <Typography variant="small" color="blue-gray" className="font-medium">
                      Last Payment
                    </Typography>
                    <Typography variant="h5" color="blue-gray" className="font-bold">
                      {selectedCustomer.lastPayment}
                    </Typography>
                  </CardBody>
                </Card>
              </div>

              {/* Payment Form */}
              <div className="space-y-4">
                <Typography variant="h6" color="blue-gray">
                  Payment Details
                </Typography>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Payment Amount"
                    type="number"
                    value={paymentForm.amount}
                    onChange={(e) => handleFormChange('amount', e.target.value)}
                    icon={<CurrencyDollarIcon className="h-5 w-5" />}
                  />
                  <Select
                    label="Payment Method"
                    value={paymentForm.paymentMethod}
                    onChange={(value) => handleFormChange('paymentMethod', value)}
                  >
                    <Option value="Cash">Cash</Option>
                    <Option value="Bank Transfer">Bank Transfer</Option>
                    <Option value="Online Payment">Online Payment</Option>
                    <Option value="Check">Check</Option>
                  </Select>
                </div>

                <Input
                  label="Notes (Optional)"
                  value={paymentForm.notes}
                  onChange={(e) => handleFormChange('notes', e.target.value)}
                  placeholder="Add any additional notes..."
                />

                {selectedCustomer.outstandingBalance > 0 && (
                  <Alert color="yellow" className="flex items-center gap-2">
                    <Typography variant="small" className="font-medium">
                      This customer has an outstanding balance of {formatCurrency(selectedCustomer.outstandingBalance)}.
                      Consider collecting the full outstanding amount.
                    </Typography>
                  </Alert>
                )}
              </div>
            </div>
          )}
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closePaymentDialog}>
            Cancel
          </Button>
          <Button 
            color="blue" 
            onClick={processPayment}
            disabled={!paymentForm.amount || parseFloat(paymentForm.amount) <= 0}
            className="flex items-center gap-2"
          >
            <CheckCircleIcon className="h-4 w-4" />
            Process Payment
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Success Dialog */}
      <Dialog
        open={isSuccessDialogOpen}
        handler={closeSuccessDialog}
        size="sm"
      >
        <DialogHeader className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircleIcon className="h-6 w-6 text-green-600" />
          </div>
          <Typography variant="h5" color="blue-gray">
            Payment Successful
          </Typography>
        </DialogHeader>
        <DialogBody className="p-6">
          <Typography variant="paragraph" color="blue-gray">
            {successMessage}
          </Typography>
          <Typography variant="small" color="blue-gray" className="opacity-70 mt-2">
            The customer's payment history has been updated. You can view the updated records in the customer table.
          </Typography>
        </DialogBody>
        <DialogFooter>
          <Button color="blue" onClick={closeSuccessDialog}>
            Continue
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
} 