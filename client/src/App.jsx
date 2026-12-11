import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import CreateIncidentPage from "./pages/CreateIncidentPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import EditIncidentPage from "./pages/EditIncidentPage.jsx";
import IncidentsPage from "./pages/IncidentsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import MainLayout from "./layouts/MainLayout.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="incidents" element={<IncidentsPage />} />
          <Route path="incidents/new" element={<CreateIncidentPage />} />
          <Route path="incidents/:id/edit" element={<EditIncidentPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Toaster position="top-right" />
    </>
  );
}

export default App;
