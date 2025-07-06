import { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Input,
  Select,
  Option,
} from "@material-tailwind/react";
import { UserPlusIcon } from "@heroicons/react/24/solid";

export function Users(props) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    user_type: "customer",
    full_name: "",
    email: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  const handleOpen = () => setOpen(!open);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost/MyProject/Project1/api/create_user.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          creator: JSON.stringify(currentUser)
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(data.message);
        setFormData({
          username: "",
          password: "",
          user_type: "customer",
          full_name: "",
          email: "",
        });
        handleOpen();
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to connect to the server. Please try again.");
    }
  };

  return (
    <div className="mt-12 mb-8 flex flex-col gap-12">
      <Card>
        <CardHeader variant="gradient" color="blue" className="mb-8 p-6">
          <div className="flex items-center justify-between">
            <Typography variant="h6" color="white">
              User Management
            </Typography>
            <Button
              className="flex items-center gap-3"
              color="white"
              size="sm"
              onClick={handleOpen}
            >
              <UserPlusIcon strokeWidth={2} className="h-4 w-4" /> Add New User
            </Button>
          </div>
        </CardHeader>
        <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
          {/* User list will be added here */}
        </CardBody>
      </Card>

      <Dialog open={open} handler={handleOpen} size="sm">
        <form onSubmit={handleSubmit}>
          <DialogHeader>Add New User</DialogHeader>
          <DialogBody divider className="flex flex-col gap-4">
            {error && (
              <Typography color="red" className="text-center">
                {error}
              </Typography>
            )}
            <Input
              label="Full Name"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              required
            />
            <Input
              label="Username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
            <Input
              type="password"
              label="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            <Input
              type="email"
              label="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            {currentUser.user_type === "admin" && (
              <Select
                label="User Type"
                value={formData.user_type}
                onChange={(value) => setFormData({ ...formData, user_type: value })}
              >
                <Option value="admin">Admin</Option>
                <Option value="cemetery_staff">Cemetery Staff</Option>
                <Option value="cashier">Cashier</Option>
                <Option value="customer">Customer</Option>
              </Select>
            )}
          </DialogBody>
          <DialogFooter>
            <Button
              variant="text"
              color="red"
              onClick={handleOpen}
              className="mr-1"
            >
              Cancel
            </Button>
            <Button variant="gradient" color="blue" type="submit">
              Create User
            </Button>
          </DialogFooter>
        </form>
      </Dialog>
    </div>
  );
} 