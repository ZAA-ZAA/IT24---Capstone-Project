import React, { useState } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Input,
  Button,
  Select,
  Option,
  Chip,
} from "@material-tailwind/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const mockLots = [
  {
    lotId: "A102",
    status: "Available",
    owner: "-",
    deceased: "-",
  },
  {
    lotId: "B205",
    status: "Sold",
    owner: "Maria Reyes",
    deceased: "Pedro Santos",
  },
];

const statusColors = {
  Available: "green",
  Sold: "red",
};

const LotSearch = () => {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filteredLots = mockLots.filter(lot => {
    const matchesQuery =
      lot.lotId.toLowerCase().includes(query.toLowerCase()) ||
      lot.owner.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter ? lot.status === statusFilter : true;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="mt-12">
      {/* Header */}
      <div className="mb-8">
        <Typography variant="h4" color="blue-gray" className="font-bold mb-2">
          Lot Search
        </Typography>
        <Typography variant="small" color="blue-gray" className="opacity-70">
          Search and view lot information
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
            Lot Search Results
          </Typography>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input
                label="Enter Owner Name or Lot ID"
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="!border !border-blue-gray-200 !rounded-md !bg-white"
                labelProps={{ className: "!text-blue-gray-400" }}
              />
            </div>
            <div className="w-full md:w-56 flex items-center">
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="block w-full h-12 px-3 py-2 border border-blue-gray-200 rounded-md bg-white text-blue-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                <option value="">All</option>
                <option value="Available">Available</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] table-auto">
              <thead>
                <tr>
                  {["Lot ID", "Status", "Owner", "Deceased", "View"].map((el) => (
                    <th
                      key={el}
                      className="border-b border-blue-gray-50 py-3 px-6 text-left bg-gray-50"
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
                {filteredLots.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6 text-gray-500">
                      No results found.
                    </td>
                  </tr>
                ) : (
                  filteredLots.map((lot, key) => {
                    const className = `py-3 px-6 ${
                      key === filteredLots.length - 1 ? "" : "border-b border-blue-gray-50"
                    }`;
                    return (
                      <tr key={key} className="hover:bg-blue-50 transition-colors">
                        <td className={className}>
                          <Typography variant="small" color="blue-gray" className="font-semibold">
                            {lot.lotId}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Chip
                            variant="ghost"
                            color={statusColors[lot.status]}
                            value={lot.status}
                            className="text-center font-medium w-fit"
                          />
                        </td>
                        <td className={className}>
                          <Typography variant="small" color="blue-gray" className="font-normal">
                            {lot.owner}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Typography variant="small" color="blue-gray" className="font-normal">
                            {lot.deceased}
                          </Typography>
                        </td>
                        <td className={className}>
                          <Button color="blue" size="sm" className="font-bold">VIEW ON MAP</Button>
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
    </div>
  );
};

export default LotSearch; 