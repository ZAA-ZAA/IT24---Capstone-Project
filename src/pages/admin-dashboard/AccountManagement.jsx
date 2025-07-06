import React from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Input,
  Button,
  Chip,
  Tooltip,
  IconButton,
  Select,
  Option,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  PlusCircleIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

// Dummy data for Users Table - will be replaced with API calls
const usersData = [
  {
    id: 1,
    username: "john_doe",
    email: "john.doe@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    username: "jane_smith",
    email: "jane.smith@example.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 3,
    username: "mike_williams",
    email: "mike.w@example.com",
    role: "User",
    status: "Active",
  },
];

// Dummy data for Staff Table - will be replaced with API calls
const staffData = [
  {
    id: 1,
    name: "Alice Wonderland",
    position: "Manager",
    email: "alice.w@example.com",
    status: "Active",
  },
  {
    id: 2,
    name: "Bob Thebuilder",
    position: "Sales",
    email: "bob.b@example.com",
    status: "Active",
  },
  {
    id: 3,
    name: "Charlie Chaplin",
    position: "Support",
    email: "charlie.c@example.com",
    status: "Inactive",
  },
];

export function AccountManagement() {
  // State for modals and form data
  const [editingUser, setEditingUser] = React.useState(null);
  const [editingStaff, setEditingStaff] = React.useState(null);
  const [isAddUserOpen, setIsAddUserOpen] = React.useState(false);
  const [isAddStaffOpen, setIsAddStaffOpen] = React.useState(false);
  const [userForm, setUserForm] = React.useState({ username: '', email: '', role: '', status: '', password: '' });
  const [staffForm, setStaffForm] = React.useState({ name: '', position: '', email: '', status: '', password: '' });

  // Handlers for User
  const openEditUser = (user) => { setEditingUser(user); setUserForm(user); };
  const closeEditUser = () => { setEditingUser(null); setUserForm({ username: '', email: '', role: '', status: '', password: '' }); };
  const openAddUser = () => { setIsAddUserOpen(true); setUserForm({ username: '', email: '', role: '', status: '', password: '' }); };
  const closeAddUser = () => { setIsAddUserOpen(false); setUserForm({ username: '', email: '', role: '', status: '', password: '' }); };
  const handleUserFormChange = (field, value) => setUserForm((prev) => ({ ...prev, [field]: value }));
  const saveUser = () => { /* TODO: API call */ closeEditUser(); };
  const addUser = () => { /* TODO: API call */ closeAddUser(); };

  // Handlers for Staff
  const openEditStaff = (staff) => { setEditingStaff(staff); setStaffForm(staff); };
  const closeEditStaff = () => { setEditingStaff(null); setStaffForm({ name: '', position: '', email: '', status: '', password: '' }); };
  const openAddStaff = () => { setIsAddStaffOpen(true); setStaffForm({ name: '', position: '', email: '', status: '', password: '' }); };
  const closeAddStaff = () => { setIsAddStaffOpen(false); setStaffForm({ name: '', position: '', email: '', status: '', password: '' }); };
  const handleStaffFormChange = (field, value) => setStaffForm((prev) => ({ ...prev, [field]: value }));
  const saveStaff = () => { /* TODO: API call */ closeEditStaff(); };
  const addStaff = () => { /* TODO: API call */ closeAddStaff(); };

  return (
    <div className="mt-12 mb-8 flex flex-col gap-12">
      {/* Users Table */}
      <Card>
        <CardHeader
          floated={false}
          shadow={false}
          color="transparent"
          className="m-0 flex items-center justify-between p-6"
        >
          <Typography variant="h5" color="blue-gray" className="mb-1">
            User Management
          </Typography>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input
                label="Search Users"
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
              />
            </div>
            <Button className="flex items-center gap-3" color="red" onClick={openAddUser}>
              <PlusCircleIcon strokeWidth={2} className="h-4 w-4" /> Add User
            </Button>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] table-auto">
              <thead>
                <tr>
                  {["Username", "Email", "Role", "Status", "Actions"].map((el) => (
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
                {usersData.map(({ id, username, email, role, status }, key) => {
                  const className = `py-3 px-5 ${
                    key === usersData.length - 1 ? "" : "border-b border-blue-gray-50"
                  }`;
                  return (
                    <tr key={id}>
                      <td className={className}>
                        <Typography className="text-xs font-semibold text-blue-gray-600">
                          {username}
                        </Typography>
                      </td>
                      <td className={className}>
                        <Typography className="text-xs font-semibold text-blue-gray-600">
                          {email}
                        </Typography>
                      </td>
                      <td className={className}>
                        <Typography className="text-xs font-semibold text-blue-gray-600">
                          {role}
                        </Typography>
                      </td>
                      <td className={className + " text-center"}>
                        <Chip
                          variant="filled"
                          color={status === "Active" ? "green" : "gray"}
                          value={status}
                          className="w-20 mx-auto text-xs font-semibold shadow-sm border border-blue-gray-100"
                        />
                      </td>
                      <td className={className}>
                        <div className="flex gap-2">
                          <Tooltip content="Edit User">
                            <IconButton variant="text" onClick={() => openEditUser({ id, username, email, role, status })}>
                              <PencilIcon className="h-4 w-4" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip content="Delete User">
                            <IconButton variant="text">
                              <TrashIcon className="h-4 w-4" />
                            </IconButton>
                          </Tooltip>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {/* Staff Table */}
      <Card>
        <CardHeader
          floated={false}
          shadow={false}
          color="transparent"
          className="m-0 flex items-center justify-between p-6"
        >
          <Typography variant="h5" color="blue-gray" className="mb-1">
            Staff Management
          </Typography>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input
                label="Search Staff"
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
              />
            </div>
            <Button className="flex items-center gap-3" color="red" onClick={openAddStaff}>
              <PlusCircleIcon strokeWidth={2} className="h-4 w-4" /> Add Staff
            </Button>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 pb-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] table-auto">
              <thead>
                <tr>
                  {["Name", "Position", "Email", "Status", "Actions"].map((el) => (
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
                {staffData.map(({ id, name, position, email, status }, key) => {
                  const className = `py-3 px-5 ${
                    key === staffData.length - 1 ? "" : "border-b border-blue-gray-50"
                  }`;
                  return (
                    <tr key={id}>
                      <td className={className}>
                        <Typography className="text-xs font-semibold text-blue-gray-600">
                          {name}
                        </Typography>
                      </td>
                      <td className={className}>
                        <Typography className="text-xs font-semibold text-blue-gray-600">
                          {position}
                        </Typography>
                      </td>
                      <td className={className}>
                        <Typography className="text-xs font-semibold text-blue-gray-600">
                          {email}
                        </Typography>
                      </td>
                      <td className={className + " text-center"}>
                        <Chip
                          variant="filled"
                          color={status === "Active" ? "green" : "gray"}
                          value={status}
                          className="w-20 mx-auto text-xs font-semibold shadow-sm border border-blue-gray-100"
                        />
                      </td>
                      <td className={className}>
                        <div className="flex gap-2">
                          <Tooltip content="Edit Staff">
                            <IconButton variant="text" onClick={() => openEditStaff({ id, name, position, email, status })}>
                              <PencilIcon className="h-4 w-4" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip content="Delete Staff">
                            <IconButton variant="text">
                              <TrashIcon className="h-4 w-4" />
                            </IconButton>
                          </Tooltip>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {/* Add/Edit User Modal */}
      <Dialog open={!!editingUser || isAddUserOpen} handler={editingUser ? closeEditUser : closeAddUser} size="sm">
        <form onSubmit={e => { e.preventDefault(); editingUser ? saveUser() : addUser(); }}>
          <DialogHeader>{editingUser ? "Edit User" : "Add User"}</DialogHeader>
          <DialogBody divider className="flex flex-col gap-4">
            <Input label="Username" value={userForm.username} onChange={e => handleUserFormChange('username', e.target.value)} required />
            <Input label="Email" value={userForm.email} onChange={e => handleUserFormChange('email', e.target.value)} required />
            <Select label="Role" value={userForm.role} onChange={value => handleUserFormChange('role', value)} required>
              <Option value="User">User</Option>
              <Option value="Staff">Staff</Option>
              <Option value="Admin">Admin</Option>
            </Select>
            <Select label="Status" value={userForm.status} onChange={value => handleUserFormChange('status', value)} required>
              <Option value="Active">Active</Option>
              <Option value="Inactive">Inactive</Option>
            </Select>
            <Input label="Password" type="password" value={userForm.password} onChange={e => handleUserFormChange('password', e.target.value)} required={!editingUser} />
          </DialogBody>
          <DialogFooter>
            <Button variant="text" color="blue-gray" onClick={editingUser ? closeEditUser : closeAddUser} className="mr-1">Cancel</Button>
            <Button variant="gradient" color="red" type="submit">{editingUser ? "Save Changes" : "Add User"}</Button>
          </DialogFooter>
        </form>
      </Dialog>

      {/* Add/Edit Staff Modal */}
      <Dialog open={!!editingStaff || isAddStaffOpen} handler={editingStaff ? closeEditStaff : closeAddStaff} size="sm">
        <form onSubmit={e => { e.preventDefault(); editingStaff ? saveStaff() : addStaff(); }}>
          <DialogHeader>{editingStaff ? "Edit Staff" : "Add Staff"}</DialogHeader>
          <DialogBody divider className="flex flex-col gap-4">
            <Input label="Name" value={staffForm.name} onChange={e => handleStaffFormChange('name', e.target.value)} required />
            <Input label="Position" value={staffForm.position} onChange={e => handleStaffFormChange('position', e.target.value)} required />
            <Input label="Email" value={staffForm.email} onChange={e => handleStaffFormChange('email', e.target.value)} required />
            <Select label="Status" value={staffForm.status} onChange={value => handleStaffFormChange('status', value)} required>
              <Option value="Active">Active</Option>
              <Option value="Inactive">Inactive</Option>
            </Select>
            <Input label="Password" type="password" value={staffForm.password} onChange={e => handleStaffFormChange('password', e.target.value)} required={!editingStaff} />
          </DialogBody>
          <DialogFooter>
            <Button variant="text" color="blue-gray" onClick={editingStaff ? closeEditStaff : closeAddStaff} className="mr-1">Cancel</Button>
            <Button variant="gradient" color="red" type="submit">{editingStaff ? "Save Changes" : "Add Staff"}</Button>
          </DialogFooter>
        </form>
      </Dialog>
    </div>
  );
}

export default AccountManagement; 