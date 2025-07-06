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

const mockDeceased = [
  {
    id: 1,
    name: "Pedro Santos",
    dob: "1945-06-15",
    dod: "2023-01-04",
    burial: "2023-01-10",
    lotId: "B205",
    status: "BURIED",
  },
  {
    id: 2,
    name: "Luisa Ramos",
    dob: "1962-10-03",
    dod: "2022-12-28",
    burial: "2023-01-02",
    lotId: "C310",
    status: "BURIED",
  },
];

const statusColors = {
  BURIED: "green",
};

const defaultForm = {
  name: "",
  dob: "",
  dod: "",
  burial: "",
  lotId: "",
  status: "BURIED",
};

const DeceasedRecords = () => {
  const [query, setQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [form, setForm] = useState(defaultForm);

  const filtered = mockDeceased.filter(
    d =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.lotId.toLowerCase().includes(query.toLowerCase())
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
          Deceased Records
        </Typography>
        <Typography variant="small" color="blue-gray" className="opacity-70">
          Manage deceased records and burial information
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
            Deceased Records
          </Typography>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input
                label="Search deceased records..."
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
              Add Record
            </Button>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] table-auto">
              <thead>
                <tr>
                  {["ID", "Name", "Date of Birth", "Date of Death", "Burial Date", "Lot ID", "Status", "Actions"].map((el) => (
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
                    <td colSpan={8} className="text-center py-6 text-gray-500">
                      No results found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((d, key) => {
                    const className = `py-3 px-6 ${
                      key === filtered.length - 1 ? "" : "border-b border-blue-gray-50"
                    }`;
                    return (
                      <tr key={d.id} className="hover:bg-blue-50 transition-colors">
                        <td className={className}>{d.id}</td>
                        <td className={className}>
                          <Typography variant="small" color="blue-gray" className="font-bold">
                            {d.name}
                          </Typography>
                        </td>
                        <td className={className}>{d.dob}</td>
                        <td className={className}>{d.dod}</td>
                        <td className={className}>{d.burial}</td>
                        <td className={className}>{d.lotId}</td>
                        <td className={className}>
                          <Chip
                            variant="ghost"
                            color={statusColors[d.status]}
                            value={d.status}
                            className="text-center font-medium w-fit"
                          />
                        </td>
                        <td className={className}>
                          <div className="flex gap-2">
                            <Tooltip content="Edit Record">
                              <IconButton variant="text" color="blue-gray">
                                <PencilIcon className="h-4 w-4" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip content="Delete Record">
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
      {/* Add Deceased Dialog */}
      <Dialog open={isAddDialogOpen} handler={closeAddDialog} size="lg">
        <DialogHeader>Add New Deceased Record</DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            />
            <Input
              label="Date of Birth"
              type="date"
              value={form.dob}
              onChange={e => setForm(f => ({ ...f, dob: e.target.value }))}
            />
            <Input
              label="Date of Death"
              type="date"
              value={form.dod}
              onChange={e => setForm(f => ({ ...f, dod: e.target.value }))}
            />
            <Input
              label="Burial Date"
              type="date"
              value={form.burial}
              onChange={e => setForm(f => ({ ...f, burial: e.target.value }))}
            />
            <Input
              label="Lot ID"
              value={form.lotId}
              onChange={e => setForm(f => ({ ...f, lotId: e.target.value }))}
            />
            <Select
              label="Status"
              value={form.status}
              onChange={val => setForm(f => ({ ...f, status: val }))}
            >
              <Option value="BURIED">BURIED</Option>
              {/* Add more status options if needed */}
            </Select>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="red" onClick={closeAddDialog}>
            Cancel
          </Button>
          <Button onClick={closeAddDialog}>
            Add Record
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};

export default DeceasedRecords; 