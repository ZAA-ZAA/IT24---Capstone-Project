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
  UserIcon,
} from "@heroicons/react/24/outline";

// Enhanced dummy data for Customer Records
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
  },
  {
    id: 3,
    fullName: "Ana Rodriguez",
    email: "ana.rodriguez@example.com",
    contact: "+63 934 567 8901",
    section: "Section C",
    lotNumber: "C-312",
    status: "Inactive",
    registrationDate: "2023-03-10",
    lastPayment: "2024-03-20",
    totalLots: 1,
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
  },
];

export function CustomerRecords() {
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [customerForm, setCustomerForm] = useState({
    fullName: '',
    email: '',
    contact: '',
    section: '',
    lotNumber: '',
    status: 'Active',
    registrationDate: '',
    lastPayment: '',
  });

  const openEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setCustomerForm(customer);
    setIsEditDialogOpen(true);
  };

  const closeEditCustomer = () => {
    setEditingCustomer(null);
    setCustomerForm({
      fullName: '',
      email: '',
      contact: '',
      section: '',
      lotNumber: '',
      status: 'Active',
      registrationDate: '',
      lastPayment: '',
    });
    setIsEditDialogOpen(false);
  };

  const openAddCustomer = () => {
    setCustomerForm({
      fullName: '',
      email: '',
      contact: '',
      section: '',
      lotNumber: '',
      status: 'Active',
      registrationDate: '',
      lastPayment: '',
    });
    setIsAddDialogOpen(true);
  };

  const closeAddCustomer = () => {
    setCustomerForm({
      fullName: '',
      email: '',
      contact: '',
      section: '',
      lotNumber: '',
      status: 'Active',
      registrationDate: '',
      lastPayment: '',
    });
    setIsAddDialogOpen(false);
  };

  const openDeleteCustomer = (customer) => {
    setCustomerToDelete(customer);
    setIsDeleteDialogOpen(true);
  };

  const closeDeleteCustomer = () => {
    setCustomerToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  const handleFormChange = (field, value) => {
    setCustomerForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveCustomer = () => {
    // TODO: API call to save customer
    console.log('Saving customer:', customerForm);
    if (editingCustomer) {
      closeEditCustomer();
    } else {
      closeAddCustomer();
    }
  };

  const deleteCustomer = () => {
    // TODO: API call to delete customer
    console.log('Deleting customer:', customerToDelete);
    closeDeleteCustomer();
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
          Customer Records
        </Typography>
        <Typography variant="small" color="blue-gray" className="opacity-70">
          Manage customer information and lot ownership details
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
              />
            </div>
            <Button 
              className="flex items-center gap-3" 
              color="blue" 
              onClick={openAddCustomer}
            >
              <PlusCircleIcon strokeWidth={2} className="h-4 w-4" /> 
              Add Customer
            </Button>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] table-auto">
              <thead>
                <tr>
                  {["Customer", "Contact Info", "Lot Details", "Status", "Registration", "Last Payment", "Actions"].map((el) => (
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
                {customerTableData.map(
                  ({ id, fullName, email, contact, section, lotNumber, status, registrationDate, lastPayment, totalLots }, key) => {
                    const className = `py-3 px-6 ${
                      key === customerTableData.length - 1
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
                          <div>
                            <Typography
                              variant="small"
                              color="blue-gray"
                              className="font-normal"
                            >
                              {contact}
                            </Typography>
                            <Typography
                              variant="small"
                              color="blue-gray"
                              className="font-normal opacity-70"
                            >
                              {email}
                            </Typography>
                          </div>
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
                          <div className="flex gap-2">
                            <Tooltip content="Edit Customer">
                              <IconButton 
                                variant="text" 
                                color="blue-gray"
                                onClick={() => openEditCustomer({ id, fullName, email, contact, section, lotNumber, status, registrationDate, lastPayment })}
                              >
                                <PencilIcon className="h-4 w-4" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip content="Delete Customer">
                              <IconButton 
                                variant="text" 
                                color="red"
                                onClick={() => openDeleteCustomer({ id, fullName })}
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
            Page 1 of 3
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

      {/* Add Customer Dialog */}
      <Dialog open={isAddDialogOpen} handler={closeAddCustomer} size="lg">
        <DialogHeader>Add New Customer</DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={customerForm.fullName}
              onChange={(e) => handleFormChange('fullName', e.target.value)}
            />
            <Input
              label="Email Address"
              type="email"
              value={customerForm.email}
              onChange={(e) => handleFormChange('email', e.target.value)}
            />
            <Input
              label="Contact Number"
              value={customerForm.contact}
              onChange={(e) => handleFormChange('contact', e.target.value)}
            />
            <Select
              label="Section"
              value={customerForm.section}
              onChange={(value) => handleFormChange('section', value)}
            >
              <Option value="Section A">Section A</Option>
              <Option value="Section B">Section B</Option>
              <Option value="Section C">Section C</Option>
              <Option value="Section D">Section D</Option>
              <Option value="Section E">Section E</Option>
            </Select>
            <Input
              label="Lot Number"
              value={customerForm.lotNumber}
              onChange={(e) => handleFormChange('lotNumber', e.target.value)}
            />
            <Select
              label="Status"
              value={customerForm.status}
              onChange={(value) => handleFormChange('status', value)}
            >
              <Option value="Active">Active</Option>
              <Option value="Inactive">Inactive</Option>
              <Option value="Pending">Pending</Option>
            </Select>
            <Input
              label="Registration Date"
              type="date"
              value={customerForm.registrationDate}
              onChange={(e) => handleFormChange('registrationDate', e.target.value)}
            />
            <Input
              label="Last Payment Date"
              type="date"
              value={customerForm.lastPayment}
              onChange={(e) => handleFormChange('lastPayment', e.target.value)}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeAddCustomer}>
            Cancel
          </Button>
          <Button onClick={saveCustomer}>
            Add Customer
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Edit Customer Dialog */}
      <Dialog open={isEditDialogOpen} handler={closeEditCustomer} size="lg">
        <DialogHeader>Edit Customer Information</DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={customerForm.fullName}
              onChange={(e) => handleFormChange('fullName', e.target.value)}
            />
            <Input
              label="Email Address"
              type="email"
              value={customerForm.email}
              onChange={(e) => handleFormChange('email', e.target.value)}
            />
            <Input
              label="Contact Number"
              value={customerForm.contact}
              onChange={(e) => handleFormChange('contact', e.target.value)}
            />
            <Select
              label="Section"
              value={customerForm.section}
              onChange={(value) => handleFormChange('section', value)}
            >
              <Option value="Section A">Section A</Option>
              <Option value="Section B">Section B</Option>
              <Option value="Section C">Section C</Option>
              <Option value="Section D">Section D</Option>
              <Option value="Section E">Section E</Option>
            </Select>
            <Input
              label="Lot Number"
              value={customerForm.lotNumber}
              onChange={(e) => handleFormChange('lotNumber', e.target.value)}
            />
            <Select
              label="Status"
              value={customerForm.status}
              onChange={(value) => handleFormChange('status', value)}
            >
              <Option value="Active">Active</Option>
              <Option value="Inactive">Inactive</Option>
              <Option value="Pending">Pending</Option>
            </Select>
            <Input
              label="Registration Date"
              type="date"
              value={customerForm.registrationDate}
              onChange={(e) => handleFormChange('registrationDate', e.target.value)}
            />
            <Input
              label="Last Payment Date"
              type="date"
              value={customerForm.lastPayment}
              onChange={(e) => handleFormChange('lastPayment', e.target.value)}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeEditCustomer}>
            Cancel
          </Button>
          <Button onClick={saveCustomer}>
            Save Changes
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} handler={closeDeleteCustomer} size="sm">
        <DialogHeader>Delete Customer</DialogHeader>
        <DialogBody>
          <Typography variant="small" color="blue-gray" className="font-normal">
            Are you sure you want to delete the customer{" "}
            <strong>{customerToDelete?.fullName}</strong>? This action cannot be undone.
          </Typography>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeDeleteCustomer}>
            Cancel
          </Button>
          <Button color="red" onClick={deleteCustomer}>
            Delete
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}

export default CustomerRecords;
