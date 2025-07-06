import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  Navbar,
  Typography,
  Button,
  IconButton,
  Breadcrumbs,
  Input,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Avatar,
  Chip,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Input as MTInput,
  Avatar as MTAvatar,
  Card,
  CardBody,
  Menu as MTMenu,
  MenuHandler as MTMenuHandler,
  MenuList as MTMenuList,
  MenuItem as MTMenuItem,
} from "@material-tailwind/react";
import {
  UserCircleIcon,
  BellIcon,
  ClockIcon,
  CreditCardIcon,
  Bars3Icon,
  PowerIcon,
} from "@heroicons/react/24/solid";
import {
  useMaterialTailwindController,
  setOpenConfigurator,
  setOpenSidenav,
} from "@/context";
import { useAuth } from "@/context/AuthContext";
import React, { useState } from "react";

const roleColors = {
  admin: "green",
  cemetery_staff: "blue",
  cashier: "purple",
  customer: "gray",
};

const roleLabels = {
  admin: "Administrator",
  cemetery_staff: "Cemetery Staff",
  cashier: "Cashier",
  customer: "Customer",
};

export function DashboardNavbar() {
  const [controller, dispatch] = useMaterialTailwindController();
  const { fixedNavbar, openSidenav } = controller;
  const { pathname } = useLocation();
  const [layout, page] = pathname.split("/").filter((el) => el !== "");
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  // Notification popover state
  const [notifOpen, setNotifOpen] = useState(false);
  // Dummy notifications - replace with API data
  const notifications = [
    {
      title: "Missed Payment Alert",
      message: "Lot #C-303 has missed a payment. Please review.",
      time: "5 min ago",
    },
    {
      title: "New Customer Registered",
      message: "A new customer account was created by staff.",
      time: "1 hour ago",
    },
  ];

  // Profile edit modal state
  const [profileOpen, setProfileOpen] = useState(false);
  const [profile, setProfile] = useState({
    email: user?.email || "",
    contact: user?.contact || "",
    photo: user?.photo || "",
  });
  const [photoPreview, setPhotoPreview] = useState(user?.photo || "");
  const [profileError, setProfileError] = useState("");

  // Determine the correct page label
  let pageLabel = page;
  if (!page && layout === "dashboard") {
    pageLabel = "Dashboard";
  }

  const handleLogout = () => {
    logout();
    navigate("/auth/sign-in");
  };

  // Handle profile photo upload
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
        setProfile((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle profile save (stub, replace with API call)
  const handleProfileSave = () => {
    if (!profile.email || !profile.contact) {
      setProfileError("Email and contact number are required.");
      return;
    }
    // Update profile in context/localStorage
    updateProfile({
      email: profile.email,
      contact: profile.contact,
      photo: photoPreview,
    });
    setProfileError("");
    setProfileOpen(false);
  };

  return (
    <Navbar
      color={fixedNavbar ? "white" : "transparent"}
      className={`rounded-xl transition-all ${
        fixedNavbar
          ? "sticky top-4 z-40 py-3 shadow-md shadow-blue-gray-500/5"
          : "px-0 py-1"
      }`}
      fullWidth
      blurred={fixedNavbar}
    >
      <div className="flex flex-col-reverse justify-between gap-6 md:flex-row md:items-center">
        <div className="capitalize">
          <Breadcrumbs
            className={`bg-transparent p-0 transition-all ${
              fixedNavbar ? "mt-1" : ""
            }`}
          >
            <Link to={`/${layout}`}>
              <Typography
                variant="small"
                color="blue-gray"
                className="font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100"
              >
                {layout}
              </Typography>
            </Link>
            <Typography
              variant="small"
              color="blue-gray"
              className="font-normal"
            >
              {pageLabel}
            </Typography>
          </Breadcrumbs>
          <Typography variant="h6" color="blue-gray">
            {pageLabel}
          </Typography>
        </div>
        <div className="flex items-center">
          <div className="mr-auto md:mr-4 md:w-56">
            <Input label="Search" />
          </div>
          <div className="mr-4">
            <Chip
              variant="gradient"
              color={roleColors[user?.user_type] || "gray"}
              value={roleLabels[user?.user_type] || "User"}
              className="py-1.5"
            />
          </div>
          <IconButton
            variant="text"
            color="blue-gray"
            className="grid xl:hidden"
            onClick={() => setOpenSidenav(dispatch, !openSidenav)}
          >
            <Bars3Icon strokeWidth={3} className="h-6 w-6 text-blue-gray-500" />
          </IconButton>
          {/* Notification bell triggers popover, not a modal */}
          <MTMenu open={notifOpen} handler={setNotifOpen} placement="bottom-end">
            <MTMenuHandler>
              <IconButton variant="text" color="blue-gray">
                <span className="relative">
                  <BellIcon className="h-5 w-5 text-blue-gray-500" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white"></span>
                  )}
                </span>
              </IconButton>
            </MTMenuHandler>
            <MTMenuList className="w-80 max-w-xs p-0">
              <div className="p-4 border-b border-blue-gray-50 font-bold text-blue-gray-700">Notifications</div>
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-blue-gray-400">No new notifications.</div>
              ) : (
                notifications.map((notif, idx) => (
                  <MTMenuItem key={idx} className="flex flex-col items-start gap-1 py-3 px-4 hover:bg-blue-50">
                    <span className="font-semibold text-blue-gray-700">{notif.title}</span>
                    <span className="text-xs text-blue-gray-500">{notif.message}</span>
                    <span className="text-xs text-blue-gray-400 mt-1">{notif.time}</span>
                  </MTMenuItem>
                ))
              )}
            </MTMenuList>
          </MTMenu>
          {/* User menu with Edit Profile */}
          <Menu>
            <MenuHandler>
              <IconButton variant="text" color="blue-gray" className="w-10 h-10 min-w-[40px] min-h-[40px] max-w-[40px] max-h-[40px] aspect-square rounded-full overflow-hidden flex items-center justify-center">
                {photoPreview ? (
                  <MTAvatar 
                    src={photoPreview} 
                    size="sm" 
                    className="w-10 h-10 min-w-[40px] min-h-[40px] max-w-[40px] max-h-[40px] aspect-square rounded-full object-cover"
                  />
                ) : (
                  <UserCircleIcon className="h-5 w-5 text-blue-gray-500" />
                )}
              </IconButton>
            </MenuHandler>
            <MenuList className="w-max">
              <MenuItem className="flex items-center gap-3">
                {photoPreview ? (
                  <MTAvatar 
                    src={photoPreview} 
                    size="sm" 
                    className="rounded-full object-cover aspect-square"
                  />
                ) : (
                  <UserCircleIcon className="h-5 w-5" />
                )}
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-1 font-normal">
                    <strong>{user?.username || "User"}</strong>
                  </Typography>
                  <Typography
                    variant="small"
                    className="font-normal text-blue-gray-500"
                  >
                    {user?.email || "No email"}
                  </Typography>
                </div>
              </MenuItem>
              <MenuItem onClick={() => setProfileOpen(true)}>
                Edit Profile
              </MenuItem>
              <hr className="my-2 border-blue-gray-50" />
              <MenuItem className="flex items-center gap-2 text-red-500" onClick={handleLogout}>
                <PowerIcon className="h-4 w-4" />
                <Typography variant="small" className="font-normal">
                  Sign Out
                  </Typography>
              </MenuItem>
            </MenuList>
          </Menu>
        </div>
      </div>
      {/* Edit Profile Modal */}
      <Dialog open={profileOpen} handler={() => setProfileOpen(false)} size="sm">
        <DialogHeader>Edit Profile</DialogHeader>
        <DialogBody divider className="flex flex-col gap-4">
          <div className="flex flex-col items-center gap-2">
            <MTAvatar 
              src={photoPreview} 
              size="xl" 
              className="mb-2 rounded-full object-cover aspect-square"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          <MTInput
            label="Email"
            type="email"
            value={profile.email}
            onChange={e => setProfile({ ...profile, email: e.target.value })}
            required
          />
          <MTInput
            label="Contact Number"
            type="text"
            value={profile.contact}
            onChange={e => setProfile({ ...profile, contact: e.target.value })}
            required
          />
          <Typography variant="small" color="red" className="text-center">
            {profileError}
          </Typography>
        </DialogBody>
        <DialogFooter>
          <Button variant="text" color="blue-gray" onClick={() => setProfileOpen(false)}>
            Cancel
          </Button>
          <Button variant="gradient" color="blue" onClick={handleProfileSave}>
            Save
          </Button>
        </DialogFooter>
      </Dialog>
    </Navbar>
  );
}

DashboardNavbar.displayName = "/src/widgets/layout/dashboard-navbar.jsx";

export default DashboardNavbar;
