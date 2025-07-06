import React, { useState } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Input,
  Button,
  Chip,
  IconButton,
  Tooltip,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Select,
  Option,
} from "@material-tailwind/react";
import { MagnifyingGlassIcon, PlusCircleIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";

const mockLots = [
  {
    id: 1,
    lotId: "A101",
    section: "Section A",
    type: "Standard",
    status: "Available",
    owner: "-",
  },
  {
    id: 2,
    lotId: "B205",
    section: "Section B",
    type: "Premium",
    status: "Sold",
    owner: "Maria Reyes",
  },
];

const statusColors = {
  Available: "green",
  Sold: "red",
};

const defaultForm = {
  lotId: "",
  section: "",
  type: "Standard",
  status: "Available",
  owner: "",
};

const LotManagement = () => {
  const [query, setQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [form, setForm] = useState(defaultForm);

  const filtered = mockLots.filter(
    l =>
      l.lotId.toLowerCase().includes(query.toLowerCase()) ||
      l.owner.toLowerCase().includes(query.toLowerCase())
  );

  const openAddDialog = () => {
    setForm(defaultForm);
    setIsAddDialogOpen(true);
  };
  const closeAddDialog = () => {
    setIsAddDialogOpen(false);
  };

  return (
    <div className="mt-12">
      <div className="mb-8">
        <Typography variant="h4" color="blue-gray" className="font-bold mb-2">
          Lot Management
        </Typography>
        <Typography variant="small" color="blue-gray" className="opacity-70">
          Manage lot records and assignments
        </Typography>
      </div>
      <Card className="overflow-hidden">
        <CardHeader
          floated={false}
          shadow={false}
          color="transparent"
          className="m-0 flex items-center justify-between p-6"
        >
          <Typography variant="h5" color="blue-gray" className="mb-1">
            Lot Management
          </Typography>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input
                label="Search lots..."
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </div>
            <Button 
              className="flex items-center gap-3" 
              color="blue" 
              onClick={openAddDialog}
            >
              <PlusCircleIcon strokeWidth={2} className="h-4 w-4" /> 
              Add Lot
            </Button>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] table-auto">
              <thead>
                <tr>
                  {["Lot ID", "Section", "Type", "Status", "Owner", "Actions"].map((el) => (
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
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-6 text-gray-500">
                      No results found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((l, key) => {
                    const className = `py-3 px-6 ${
                      key === filtered.length - 1 ? "" : "border-b border-blue-gray-50"
                    }`;
                    return (
                      <tr key={l.id} className="hover:bg-blue-50 transition-colors">
                        <td className={className}>{l.lotId}</td>
                        <td className={className}>{l.section}</td>
                        <td className={className}>{l.type}</td>
                        <td className={className}>
                          <Chip
                            variant="ghost"
                            color={statusColors[l.status]}
                            value={l.status}
                            className="text-center font-medium w-fit"
                          />
                        </td>
                        <td className={className}>{l.owner}</td>
                        <td className={className}>
                          <div className="flex gap-2">
                            <Tooltip content="Edit Lot">
                              <IconButton variant="text" color="blue-gray">
                                <PencilIcon className="h-4 w-4" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip content="Delete Lot">
                              <IconButton variant="text" color="red">
                                <TrashIcon className="h-4 w-4" />
                              </IconButton>
                            </Tooltip>
                          </div>
                        </td>
                      </tr>
                    );
                  })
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
      {/* Add Lot Dialog */}
      <Dialog open={isAddDialogOpen} handler={closeAddDialog} size="lg">
        <DialogHeader>Add New Lot</DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Lot ID"
              value={form.lotId}
              onChange={e => setForm(f => ({ ...f, lotId: e.target.value }))}
            />
            <Input
              label="Section"
              value={form.section}
              onChange={e => setForm(f => ({ ...f, section: e.target.value }))}
            />
            <Select
              label="Type"
              value={form.type}
              onChange={val => setForm(f => ({ ...f, type: val }))}
            >
              <Option value="Standard">Standard</Option>
              <Option value="Premium">Premium</Option>
            </Select>
            <Select
              label="Status"
              value={form.status}
              onChange={val => setForm(f => ({ ...f, status: val }))}
            >
              <Option value="Available">Available</Option>
              <Option value="Sold">Sold</Option>
            </Select>
            <Input
              label="Owner"
              value={form.owner}
              onChange={e => setForm(f => ({ ...f, owner: e.target.value }))}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeAddDialog}>
            Cancel
          </Button>
          <Button onClick={closeAddDialog}>
            Add Lot
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};

export default LotManagement; 