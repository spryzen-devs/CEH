import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import AdminHome from "../admin/AdminHome";
import AdminEvents from "../admin/AdminEvents";
import AdminCreateEvent from "../admin/AdminCreateEvent";

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<AdminHome />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="create" element={<AdminCreateEvent />} />
      </Routes>
    </DashboardLayout>
  );
}