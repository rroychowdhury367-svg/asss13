import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import StudentManagement from "./components/StudentManagement";
import MarkAttendance from "./components/MarkAttendance";
import AttendanceReports from "./components/AttendanceReports";
import Analytics from "./components/Analytics";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "Students":
        return <StudentManagement />;

      case "Attendance":
        return <MarkAttendance />;

      case "Reports":
        return <AttendanceReports />;

      case "Analytics":
        return <Analytics />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Navbar activePage={activePage} />

        <div className="page-content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;