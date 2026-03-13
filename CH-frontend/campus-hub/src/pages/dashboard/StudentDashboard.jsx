import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";

import StudentHome from "../student/StudentHome";
import StudentEvents from "../student/StudentEvents";
import StudentMyEvents from "../student/StudentMyEvents";
import StudentCreateMiniEvent from "../student/StudentCreateMiniEvent";



export default function StudentDashboard() {
  return (
    <DashboardLayout>
      <Routes>

        <Route path="/" element={<StudentHome />} />

        <Route path="events" element={<StudentEvents />} />

        <Route path="my-events" element={<StudentMyEvents />} />

        <Route path="create-mini" element={<StudentCreateMiniEvent />} />


      </Routes>
    </DashboardLayout>
  );
}