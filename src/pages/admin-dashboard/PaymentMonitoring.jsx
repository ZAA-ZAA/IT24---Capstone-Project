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
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  PlusCircleIcon,
  XMarkIcon,
  CurrencyDollarIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

// Enhanced dummy data for Payment Monitoring
const paymentsData = [
  {
    id: 1,
    lotNumber: "A-101",
    ownerName: "Maria Santos",
    contact: "+63 912 345 6789",
    section: "Section A",
    paymentAmount: 50000,
    paymentMethod: "Online",
    paymentDue: "2024-06-20",
    lastPayment: "2024-05-20",
    status: "Paid",
    paymentDate: "2024-05-20",
  },
  {
    id: 2,
    lotNumber: "B-205",
    ownerName: "Juan Dela Cruz",
    contact: "+63 923 456 7890",
    section: "Section B",
    paymentAmount: 75000,
    paymentMethod: "Cash",
    paymentDue: "2024-06-23",
    lastPayment: "2024-05-23",
    status: "Paid",
    paymentDate: "2024-05-23",
  },
  {
    id: 3,
    lotNumber: "C-312",
    ownerName: "Ana Rodriguez",
    contact: "+63 934 567 8901",
    section: "Section C",
    paymentAmount: 60000,
    paymentMethod: "Bank Transfer",
    paymentDue: "2024-06-15",
    lastPayment: "2024-05-15",
    status: "Pending",
    paymentDate: "",
  },
  {
    id: 4,
    lotNumber: "D-108",
    ownerName: "Pedro Martinez",
    contact: "+63 945 678 9012",
    section: "Section D",
    paymentAmount: 45000,
    paymentMethod: "Online",
    paymentDue: "2024-06-10",
    lastPayment: "2024-05-10",
    status: "Overdue",
    paymentDate: "",
  },
  {
    id: 5,
    lotNumber: "E-401",
    ownerName: "Carmen Garcia",
    contact: "+63 956 789 0123",
    section: "Section E",
    paymentAmount: 80000,
    paymentMethod: "Cash",
    paymentDue: "2024-06-25",
    lastPayment: "2024-05-25",
    status: "Paid",
    paymentDate: "2024-05-25",
  },
];

export function PaymentMonitoring() {
  const [editingPayment, setEditingPayment] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [paymentToDelete, setPaymentToDelete] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    lotNumber: '',
    ownerName: '',
    contact: '',
    section: '',
    paymentAmount: '',
    paymentMethod: 'Online',
    paymentDue: '',
    lastPayment: '',
    status: 'Pending',
    paymentDate: '',
  });

  const openEditPayment = (payment) => {
    setEditingPayment(payment);
    setPaymentForm(payment);
    setIsEditDialogOpen(true);
  };

  const closeEditPayment = () => {
    setEditingPayment(null);
    setPaymentForm({
      lotNumber: '',
      ownerName: '',
      contact: '',
      section: '',
      paymentAmount: '',
      paymentMethod: 'Online',
      paymentDue: '',
      lastPayment: '',
      status: 'Pending',
      paymentDate: '',
    });
    setIsEditDialogOpen(false);
  };

  const openAddPayment = () => {
    setPaymentForm({
      lotNumber: '',
      ownerName: '',
      contact: '',
      section: '',
      paymentAmount: '',
      paymentMethod: 'Online',
      paymentDue: '',
      lastPayment: '',
      status: 'Pending',
      paymentDate: '',
    });
    setIsAddDialogOpen(true);
  };

  const closeAddPayment = () => {
    setPaymentForm({
      lotNumber: '',
      ownerName: '',
      contact: '',
      section: '',
      paymentAmount: '',
      paymentMethod: 'Online',
      paymentDue: '',
      lastPayment: '',
      status: 'Pending',
      paymentDate: '',
    });
    setIsAddDialogOpen(false);
  };

  const openDeletePayment = (payment) => {
    setPaymentToDelete(payment);
    setIsDeleteDialogOpen(true);
  };

  const closeDeletePayment = () => {
    setPaymentToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  const handleFormChange = (field, value) => {
    setPaymentForm((prev) => ({ ...prev, [field]: value }));
  };

  const savePayment = () => {
    // TODO: API call to save payment
    console.log('Saving payment:', paymentForm);
    if (editingPayment) {
      closeEditPayment();
    } else {
      closeAddPayment();
    }
  };

  const deletePayment = () => {
    // TODO: API call to delete payment
    console.log('Deleting payment:', paymentToDelete);
    closeDeletePayment();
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

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="mt-12">
      {/* Header */}
      <div className="mb-8">
        <Typography variant="h4" color="blue-gray" className="font-bold mb-2">
          Payment Monitoring
        </Typography>
        <Typography variant="small" color="blue-gray" className="opacity-70">
          Track payment transactions and manage payment schedules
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
            Payment Records
          </Typography>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input
                label="Search payments..."
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
              />
            </div>
            <Button 
              className="flex items-center gap-3" 
              color="blue" 
              onClick={openAddPayment}
            >
              <PlusCircleIcon strokeWidth={2} className="h-4 w-4" /> 
              Add Payment
            </Button>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] table-auto">
              <thead>
                <tr>
                  {["Lot Number", "Owner Name", "Contact", "Section", "Payment Amount", "Payment Method", "Payment Due", "Last Payment", "Status", "Payment Date", "Actions"].map((el) => (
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
                {paymentsData.map(
                  ({ id, lotNumber, ownerName, contact, section, paymentAmount, paymentMethod, paymentDue, lastPayment, status, paymentDate }, key) => {
                    const className = `py-3 px-6 ${
                      key === paymentsData.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                    }`;
                    return (
                      <tr key={id}>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-semibold"
                          >
                            {lotNumber}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {ownerName}
                          </Typography>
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
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {section}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {formatCurrency(paymentAmount)}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {paymentMethod}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {paymentDue}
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
                            {paymentDate}
                          </Typography>
                        </td>
                        <td className={className}>
                          <div className="flex gap-2">
                            <Tooltip content="Edit Payment">
                              <IconButton 
                                variant="text" 
                                color="blue-gray"
                                onClick={() => openEditPayment({ id, lotNumber, ownerName, contact, section, paymentAmount, paymentMethod, paymentDue, lastPayment, status, paymentDate })}
                              >
                                <PencilIcon className="h-4 w-4" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip content="Delete Payment">
                              <IconButton 
                                variant="text" 
                                color="red"
                                onClick={() => openDeletePayment({ id, lotNumber, ownerName })}
                              >
                                <TrashIcon className="h-4 w-4" />
                              </IconButton>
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

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-2">
          <Button
            variant="outlined"
            color="blue-gray"
            size="sm"
            className="flex items-center justify-center"
          >
            &lt;
          </Button>
          <Button
            variant="filled"
            color="blue"
            size="sm"
            className="flex items-center justify-center"
          >
            1
          </Button>
          <Button
            variant="outlined"
            color="blue-gray"
            size="sm"
            className="flex items-center justify-center"
          >
            2
          </Button>
          <Button
            variant="outlined"
            color="blue-gray"
            size="sm"
            className="flex items-center justify-center"
          >
            3
          </Button>
          <Button
            variant="outlined"
            color="blue-gray"
            size="sm"
            className="flex items-center justify-center"
          >
            &gt;
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Typography variant="small" color="blue-gray" className="font-normal">
            Page 1 of 5
          </Typography>
          <Typography variant="small" color="blue-gray" className="font-normal">
            Rows per page:
          </Typography>
          <Input
            type="number"
            value={10}
            className="w-16"
            onChange={() => {}}
          />
        </div>
      </div>

      {/* Add Payment Dialog */}
      <Dialog open={isAddDialogOpen} handler={closeAddPayment} size="lg">
        <DialogHeader>Add New Payment</DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Lot Number"
              value={paymentForm.lotNumber}
              onChange={(e) => handleFormChange('lotNumber', e.target.value)}
            />
            <Input
              label="Owner Name"
              value={paymentForm.ownerName}
              onChange={(e) => handleFormChange('ownerName', e.target.value)}
            />
            <Input
              label="Contact Number"
              value={paymentForm.contact}
              onChange={(e) => handleFormChange('contact', e.target.value)}
            />
            <Input
              label="Section"
              value={paymentForm.section}
              onChange={(e) => handleFormChange('section', e.target.value)}
            />
            <Input
              label="Payment Amount"
              value={paymentForm.paymentAmount}
              onChange={(e) => handleFormChange('paymentAmount', e.target.value)}
            />
            <Select
              label="Payment Method"
              value={paymentForm.paymentMethod}
              onChange={(value) => handleFormChange('paymentMethod', value)}
            >
              <Option value="Online">Online</Option>
              <Option value="Cash">Cash</Option>
              <Option value="Bank Transfer">Bank Transfer</Option>
            </Select>
            <Input
              label="Payment Due"
              type="date"
              value={paymentForm.paymentDue}
              onChange={(e) => handleFormChange('paymentDue', e.target.value)}
            />
            <Input
              label="Last Payment"
              value={paymentForm.lastPayment}
              onChange={(e) => handleFormChange('lastPayment', e.target.value)}
            />
            <Select
              label="Status"
              value={paymentForm.status}
              onChange={(value) => handleFormChange('status', value)}
            >
              <Option value="Pending">Pending</Option>
              <Option value="Paid">Paid</Option>
              <Option value="Overdue">Overdue</Option>
            </Select>
            <Input
              label="Payment Date"
              type="date"
              value={paymentForm.paymentDate}
              onChange={(e) => handleFormChange('paymentDate', e.target.value)}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeAddPayment}>
            Cancel
          </Button>
          <Button onClick={savePayment}>
            Add Payment
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Edit Payment Dialog */}
      <Dialog open={isEditDialogOpen} handler={closeEditPayment} size="lg">
        <DialogHeader>Edit Payment</DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Lot Number"
              value={paymentForm.lotNumber}
              onChange={(e) => handleFormChange('lotNumber', e.target.value)}
              readOnly
            />
            <Input
              label="Owner Name"
              value={paymentForm.ownerName}
              onChange={(e) => handleFormChange('ownerName', e.target.value)}
            />
            <Input
              label="Contact Number"
              value={paymentForm.contact}
              onChange={(e) => handleFormChange('contact', e.target.value)}
            />
            <Input
              label="Section"
              value={paymentForm.section}
              onChange={(e) => handleFormChange('section', e.target.value)}
            />
            <Input
              label="Payment Amount"
              value={paymentForm.paymentAmount}
              onChange={(e) => handleFormChange('paymentAmount', e.target.value)}
            />
            <Select
              label="Payment Method"
              value={paymentForm.paymentMethod}
              onChange={(value) => handleFormChange('paymentMethod', value)}
            >
              <Option value="Online">Online</Option>
              <Option value="Cash">Cash</Option>
              <Option value="Bank Transfer">Bank Transfer</Option>
            </Select>
            <Input
              label="Payment Due"
              type="date"
              value={paymentForm.paymentDue}
              onChange={(e) => handleFormChange('paymentDue', e.target.value)}
            />
            <Input
              label="Last Payment"
              value={paymentForm.lastPayment}
              onChange={(e) => handleFormChange('lastPayment', e.target.value)}
            />
            <Select
              label="Status"
              value={paymentForm.status}
              onChange={(value) => handleFormChange('status', value)}
            >
              <Option value="Pending">Pending</Option>
              <Option value="Paid">Paid</Option>
              <Option value="Overdue">Overdue</Option>
            </Select>
            <Input
              label="Payment Date"
              type="date"
              value={paymentForm.paymentDate}
              onChange={(e) => handleFormChange('paymentDate', e.target.value)}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeEditPayment}>
            Cancel
          </Button>
          <Button onClick={savePayment}>
            Save Changes
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} handler={closeDeletePayment} size="sm">
        <DialogHeader>Delete Payment</DialogHeader>
        <DialogBody>
          <Typography variant="small" color="blue-gray" className="font-normal">
            Are you sure you want to delete the payment for{" "}
            <strong>{paymentToDelete?.ownerName}</strong> (Lot {paymentToDelete?.lotNumber})?
            This action cannot be undone.
          </Typography>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeDeletePayment}>
            Cancel
          </Button>
          <Button color="red" onClick={deletePayment}>
            Delete
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}

export default PaymentMonitoring; 