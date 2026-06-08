import {
  FaHome,
  FaMapMarkedAlt,
  FaCalendarAlt,
  FaUsers,
  FaUser,
  FaCog,
} from "react-icons/fa";

export const navigation = [
  {
    label: "Dashboard",
    path: "/app/dashboard",
    icon: FaHome,
  },
  {
    label: "Explore Venues",
    path: "/app/venues",
    icon: FaMapMarkedAlt,
  },
  {
    label: "My Bookings",
    path: "/app/bookings",
    icon: FaCalendarAlt,
  },
  {
    label: "Community",
    path: "/app/community",
    icon: FaUsers,
  },
  {
    label: "Profile",
    path: "/app/profile",
    icon: FaUser,
  },
  {
    label: "Settings",
    path: "/app/settings",
    icon: FaCog,
  },
];