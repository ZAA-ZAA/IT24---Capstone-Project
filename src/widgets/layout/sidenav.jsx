import PropTypes from "prop-types";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  Avatar,
  Button,
  IconButton,
  Typography,
} from "@material-tailwind/react";
import { useMaterialTailwindController, setOpenSidenav } from "@/context";

export function Sidenav({ brandImg, brandName, routes }) {
  const [controller, dispatch] = useMaterialTailwindController();
  const { sidenavColor, sidenavType, openSidenav } = controller;
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const sidenavTypes = {
    dark: "bg-gradient-to-br from-gray-800 to-gray-900",
    white: "bg-white shadow-sm",
    transparent: "bg-transparent",
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/auth/sign-in");
  };

  return (
    <aside
      className={`${sidenavTypes[sidenavType]} ${
        openSidenav ? "translate-x-0" : "-translate-x-80"
      } fixed inset-0 z-50 my-4 ml-4 h-[calc(100vh-32px)] w-72 rounded-xl transition-transform duration-300 xl:translate-x-0 border border-blue-gray-100 flex flex-col`}
    >
      <div className="relative">
        <Link to="/" className="py-6 px-8 text-center flex items-center">
          <div>
            <Typography
              variant="h6"
              color={sidenavType === "dark" ? "white" : "blue-gray"}
              className="text-left text-sm"
            >
              Divine Life
            </Typography>
            <Typography
              variant="small"
              color={sidenavType === "dark" ? "white" : "blue-gray"}
              className="text-left opacity-80 text-xs"
            >
              Memorial Park
            </Typography>
          </div>
        </Link>
        <IconButton
          variant="text"
          color="white"
          size="sm"
          ripple={false}
          className="absolute right-0 top-0 grid rounded-br-none rounded-tl-none xl:hidden"
          onClick={() => setOpenSidenav(dispatch, false)}
        >
          <XMarkIcon strokeWidth={2.5} className="h-5 w-5 text-white" />
        </IconButton>
      </div>
      <div className="m-4 flex-1 overflow-y-auto">
        {routes.map(({ layout, title, pages }, key) => {
          let filteredPages = pages.filter(page => {
            if (!page.element?.props?.allowedRoles) return true;
            const hasAccess = page.element.props.allowedRoles.includes(user.user_type);
            if (user.user_type === "cemetery_staff" && (!page.name || page.name === "Menu")) {
              return false;
            }
            return hasAccess;
          });

          if (user.user_type === "customer") {
            const logoutIdx = filteredPages.findIndex(page => page.path === "/logout");
            const viewLotIdx = filteredPages.findIndex(page => page.name === "View Lot Status");
            if (logoutIdx !== -1 && viewLotIdx !== -1) {
              const [logoutPage] = filteredPages.splice(logoutIdx, 1);
              filteredPages.splice(viewLotIdx + 1, 0, logoutPage);
            }
          }

          if (filteredPages.length === 0) return null;

          return (
          <ul key={title || key} className="mb-4 flex flex-col gap-1">
            {title && (
              <li className="mx-3.5 mt-4 mb-2">
                <Typography
                  variant="small"
                  color={sidenavType === "dark" ? "white" : "blue-gray"}
                  className="font-black uppercase opacity-75"
                >
                  {title}
                </Typography>
              </li>
            )}
              {filteredPages.filter(page => !!page.name).map(({ icon, name, path }, idx) => {
                const itemKey = `${name || idx}-${path || idx}`;
                if (name === "Menu") {
                  return null;
                }
                if (path === "/logout") {
                  return (
                    <li key={itemKey}>
                      <Button
                        variant="text"
                        color="blue-gray"
                        className="flex items-center gap-4 px-4 capitalize"
                        fullWidth
                        onClick={handleLogout}
                      >
                        {icon}
                        <Typography
                          color="inherit"
                          className="font-medium capitalize"
                        >
                          {name}
                        </Typography>
                      </Button>
                    </li>
                  );
                }
                const fullPath = `/${layout}${path}`;
                return (
              <li key={itemKey}>
                    <NavLink
                      to={fullPath}
                      end={path === ""}
                    >
                  {({ isActive }) => (
                    <Button
                      variant={isActive ? "gradient" : "text"}
                      color={
                        isActive
                          ? sidenavColor
                          : sidenavType === "dark"
                          ? "white"
                          : "blue-gray"
                      }
                      className="flex items-center gap-4 px-4 capitalize text-left whitespace-nowrap overflow-hidden text-ellipsis"
                      fullWidth
                    >
                      {icon}
                      <Typography
                        color="inherit"
                        className="font-medium capitalize truncate"
                      >
                        {name}
                      </Typography>
                    </Button>
                  )}
                </NavLink>
              </li>
                );
              })}
          </ul>
          );
        })}
      </div>
    </aside>
  );
}

Sidenav.defaultProps = {
  brandImg: "/img/divine-life-logo.png",
  brandName: "Divine Life Memorial Park",
};

Sidenav.propTypes = {
  brandImg: PropTypes.string,
  brandName: PropTypes.string,
  routes: PropTypes.arrayOf(PropTypes.object).isRequired,
};

Sidenav.displayName = "/src/widgets/layout/sidenav.jsx";

export default Sidenav;
