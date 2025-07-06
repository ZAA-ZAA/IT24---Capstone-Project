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
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  PlusCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

// Enhanced dummy data for Ownership Management
const ownershipTableData = [
  {
    id: 1,
    lotNumber: "A-101",
    ownerName: "Maria Santos",
    contact: "+63 912 345 6789",
    email: "maria.santos@example.com",
    purchaseDate: "2023-03-15",
    status: "Active",
    section: "Section A",
    lotType: "Standard",
  },
  {
    id: 2,
    lotNumber: "B-205",
    ownerName: "Juan Dela Cruz",
    contact: "+63 923 456 7890",
    email: "juan.delacruz@example.com",
    purchaseDate: "2023-05-20",
    status: "Active",
    section: "Section B",
    lotType: "Premium",
  },
  {
    id: 3,
    lotNumber: "C-312",
    ownerName: "Ana Rodriguez",
    contact: "+63 934 567 8901",
    email: "ana.rodriguez@example.com",
    purchaseDate: "2023-07-10",
    status: "Transferred",
    section: "Section C",
    lotType: "Standard",
  },
  {
    id: 4,
    lotNumber: "D-108",
    ownerName: "Pedro Martinez",
    contact: "+63 945 678 9012",
    email: "pedro.martinez@example.com",
    purchaseDate: "2023-09-05",
    status: "Active",
    section: "Section D",
    lotType: "Premium",
  },
  {
    id: 5,
    lotNumber: "E-401",
    ownerName: "Carmen Garcia",
    contact: "+63 956 789 0123",
    email: "carmen.garcia@example.com",
    purchaseDate: "2023-11-12",
    status: "Active",
    section: "Section E",
    lotType: "Standard",
  },
];

export function OwnershipManagement() {
  const [editingOwnership, setEditingOwnership] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [ownershipToDelete, setOwnershipToDelete] = useState(null);
  const [ownershipForm, setOwnershipForm] = useState({
    lotNumber: '',
    ownerName: '',
    contact: '',
    email: '',
    purchaseDate: '',
    status: 'Active',
    section: '',
    lotType: 'Standard',
  });

  const openEditOwnership = (ownership) => {
    setEditingOwnership(ownership);
    setOwnershipForm(ownership);
    setIsEditDialogOpen(true);
  };

  const closeEditOwnership = () => {
    setEditingOwnership(null);
    setOwnershipForm({
      lotNumber: '',
      ownerName: '',
      contact: '',
      email: '',
      purchaseDate: '',
      status: 'Active',
      section: '',
      lotType: 'Standard',
    });
    setIsEditDialogOpen(false);
  };

  const openAddOwnership = () => {
    setOwnershipForm({
      lotNumber: '',
      ownerName: '',
      contact: '',
      email: '',
      purchaseDate: '',
      status: 'Active',
      section: '',
      lotType: 'Standard',
    });
    setIsAddDialogOpen(true);
  };

  const closeAddOwnership = () => {
    setOwnershipForm({
      lotNumber: '',
      ownerName: '',
      contact: '',
      email: '',
      purchaseDate: '',
      status: 'Active',
      section: '',
      lotType: 'Standard',
    });
    setIsAddDialogOpen(false);
  };

  const openDeleteOwnership = (ownership) => {
    setOwnershipToDelete(ownership);
    setIsDeleteDialogOpen(true);
  };

  const closeDeleteOwnership = () => {
    setOwnershipToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  const handleFormChange = (field, value) => {
    setOwnershipForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveOwnership = () => {
    // TODO: API call to save ownership
    console.log('Saving ownership:', ownershipForm);
    if (editingOwnership) {
      closeEditOwnership();
    } else {
      closeAddOwnership();
    }
  };

  const deleteOwnership = () => {
    // TODO: API call to delete ownership
    console.log('Deleting ownership:', ownershipToDelete);
    closeDeleteOwnership();
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'green';
      case 'transferred':
        return 'blue';
      case 'inactive':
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
          Ownership Management
        </Typography>
        <Typography variant="small" color="blue-gray" className="opacity-70">
          Manage lot ownership records and customer information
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
            Lot Ownership Records
          </Typography>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input
                label="Search ownership records..."
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
              />
            </div>
            <Button 
              className="flex items-center gap-3" 
              color="blue" 
              onClick={openAddOwnership}
            >
              <PlusCircleIcon strokeWidth={2} className="h-4 w-4" /> 
              Add Ownership
            </Button>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] table-auto">
              <thead>
                <tr>
                  {["Lot Number", "Owner Name", "Contact", "Email", "Purchase Date", "Section", "Status", "Actions"].map((el) => (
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
                {ownershipTableData.map(
                  ({ id, lotNumber, ownerName, contact, email, purchaseDate, section, status }, key) => {
                    const className = `py-3 px-6 ${
                      key === ownershipTableData.length - 1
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
                            {email}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {purchaseDate}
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
                          <Chip
                            variant="ghost"
                            color={getStatusColor(status)}
                            value={status}
                            className="text-center font-medium w-fit"
                          />
                        </td>
                        <td className={className}>
                          <div className="flex gap-2">
                            <Tooltip content="Edit Ownership">
                              <IconButton 
                                variant="text" 
                                color="blue-gray"
                                onClick={() => openEditOwnership({ id, lotNumber, ownerName, contact, email, purchaseDate, section, status })}
                              >
                                <PencilIcon className="h-4 w-4" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip content="Delete Ownership">
                              <IconButton 
                                variant="text" 
                                color="red"
                                onClick={() => openDeleteOwnership({ id, lotNumber, ownerName })}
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

      {/* Add Ownership Dialog */}
      <Dialog open={isAddDialogOpen} handler={closeAddOwnership} size="lg">
        <DialogHeader>Add New Ownership Record</DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Lot Number"
              value={ownershipForm.lotNumber}
              onChange={(e) => handleFormChange('lotNumber', e.target.value)}
            />
            <Input
              label="Owner Name"
              value={ownershipForm.ownerName}
              onChange={(e) => handleFormChange('ownerName', e.target.value)}
            />
            <Input
              label="Contact Number"
              value={ownershipForm.contact}
              onChange={(e) => handleFormChange('contact', e.target.value)}
            />
            <Input
              label="Email Address"
              type="email"
              value={ownershipForm.email}
              onChange={(e) => handleFormChange('email', e.target.value)}
            />
            <Input
              label="Purchase Date"
              type="date"
              value={ownershipForm.purchaseDate}
              onChange={(e) => handleFormChange('purchaseDate', e.target.value)}
            />
            <Select
              label="Section"
              value={ownershipForm.section}
              onChange={(value) => handleFormChange('section', value)}
            >
              <Option value="Section A">Section A</Option>
              <Option value="Section B">Section B</Option>
              <Option value="Section C">Section C</Option>
              <Option value="Section D">Section D</Option>
              <Option value="Section E">Section E</Option>
            </Select>
            <Select
              label="Lot Type"
              value={ownershipForm.lotType}
              onChange={(value) => handleFormChange('lotType', value)}
            >
              <Option value="Standard">Standard</Option>
              <Option value="Premium">Premium</Option>
              <Option value="VIP">VIP</Option>
            </Select>
            <Select
              label="Status"
              value={ownershipForm.status}
              onChange={(value) => handleFormChange('status', value)}
            >
              <Option value="Active">Active</Option>
              <Option value="Transferred">Transferred</Option>
              <Option value="Inactive">Inactive</Option>
            </Select>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeAddOwnership}>
            Cancel
          </Button>
          <Button onClick={saveOwnership}>
            Add Ownership
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Edit Ownership Dialog */}
      <Dialog open={isEditDialogOpen} handler={closeEditOwnership} size="lg">
        <DialogHeader>Edit Ownership Record</DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Lot Number"
              value={ownershipForm.lotNumber}
              onChange={(e) => handleFormChange('lotNumber', e.target.value)}
              readOnly
            />
            <Input
              label="Owner Name"
              value={ownershipForm.ownerName}
              onChange={(e) => handleFormChange('ownerName', e.target.value)}
            />
            <Input
              label="Contact Number"
              value={ownershipForm.contact}
              onChange={(e) => handleFormChange('contact', e.target.value)}
            />
            <Input
              label="Email Address"
              type="email"
              value={ownershipForm.email}
              onChange={(e) => handleFormChange('email', e.target.value)}
            />
            <Input
              label="Purchase Date"
              type="date"
              value={ownershipForm.purchaseDate}
              onChange={(e) => handleFormChange('purchaseDate', e.target.value)}
            />
            <Select
              label="Section"
              value={ownershipForm.section}
              onChange={(value) => handleFormChange('section', value)}
            >
              <Option value="Section A">Section A</Option>
              <Option value="Section B">Section B</Option>
              <Option value="Section C">Section C</Option>
              <Option value="Section D">Section D</Option>
              <Option value="Section E">Section E</Option>
            </Select>
            <Select
              label="Lot Type"
              value={ownershipForm.lotType}
              onChange={(value) => handleFormChange('lotType', value)}
            >
              <Option value="Standard">Standard</Option>
              <Option value="Premium">Premium</Option>
              <Option value="VIP">VIP</Option>
            </Select>
            <Select
              label="Status"
              value={ownershipForm.status}
              onChange={(value) => handleFormChange('status', value)}
            >
              <Option value="Active">Active</Option>
              <Option value="Transferred">Transferred</Option>
              <Option value="Inactive">Inactive</Option>
            </Select>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeEditOwnership}>
            Cancel
          </Button>
          <Button onClick={saveOwnership}>
            Save Changes
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} handler={closeDeleteOwnership} size="sm">
        <DialogHeader>Delete Ownership Record</DialogHeader>
        <DialogBody>
          <Typography variant="small" color="blue-gray" className="font-normal">
            Are you sure you want to delete the ownership record for{" "}
            <strong>{ownershipToDelete?.ownerName}</strong> (Lot {ownershipToDelete?.lotNumber})?
            This action cannot be undone.
          </Typography>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeDeleteOwnership}>
            Cancel
          </Button>
          <Button color="red" onClick={deleteOwnership}>
            Delete
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}

export default OwnershipManagement; 