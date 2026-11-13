import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { theme } from "./theme";
import Dashboard from "./pages/dashboard/Dashboard";
import LocationsPage from "./pages/locations/LocationsPage";
import ReservationPage from "./pages/reservations/ReservationPage";
import MyReservationsPage from "./pages/reservations/MyReservationsPage";
import HostDashboard from "./pages/host/HostDashboard";
import HostReservationsPage from "./pages/host/HostReservationsPage";
import EditListing from "./pages/host/EditListing";
import ComingSoon from "./pages/ComingSoon";

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/listing/:id" element={<ReservationPage />} />
          <Route path="/my-reservations" element={<MyReservationsPage />} />

          <Route path="/manage-listings" element={<HostDashboard />} />
          <Route path="/host-reservations" element={<HostReservationsPage />} />
          <Route path="/edit-listing/:id" element={<EditListing />} />

          <Route path="/host-calendar" element={<ComingSoon title="Host Calendar" />} />
          <Route path="/earnings" element={<ComingSoon title="Earnings Dashboard" />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;