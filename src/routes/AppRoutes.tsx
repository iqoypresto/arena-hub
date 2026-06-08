import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import Home from "../pages/Public/Home";
import About from "../pages/Public/About";
import Services from "../pages/Public/Services";
import Teams from "../pages/Public/Teams";
import Community from "../pages/Public/Community";
import Login from "../pages/Public/Login";
import CreatePost from "../pages/App/CreatePost";
import PublicLayout from "../layouts/PublicLayout";
import ProtectedRoute from "./ProtectedRoutes";
import ScrollToTop from "../components/behaviors/ScrollToTop";
import Register from "../pages/Public/Register";
import Dashboard from "../pages/App/Dashboard";
import ExploreVenues from "../pages/App/ExploreVenues";
import AppLayout from "../layouts/AppLayout";
import VenueDetail from "../pages/App/VenueDetail";
import Booking from "../pages/App/Booking";
import PrivateCommunity from "../pages/App/Community";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route path="/teams" element={<Teams />} />

          <Route path="/community" element={<Community />} />
        </Route>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* <ProtectedRoute> */}
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="venues" element={<ExploreVenues />} />
          <Route path="venues/:id" element={<VenueDetail />} />
          <Route path="community" element={<PrivateCommunity />} />
          <Route path="community/create-post" element={<CreatePost />} />
        </Route>
        {/* </ProtectedRoute> */}
        <Route path="/checkout">
          <Route path="booking" element={<Booking />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
