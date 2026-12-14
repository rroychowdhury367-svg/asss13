import {
  FaHome,
  FaUsers,
  FaClipboardCheck,
  FaChartBar,
  FaFileAlt,
} from "react-icons/fa";

function Sidebar({ activePage, setActivePage }) {
  const menu = [
    { name: "Dashboard", icon: <FaHome /> },
    { name: "Students", icon: <FaUsers /> },
    { name: "Attendance", icon: <FaClipboardCheck /> },
    { name: "Reports", icon: <FaFileAlt /> },
    { name: "Analytics", icon: <FaChartBar /> },
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">AttendPro</h2>

      <p className="sidebar-label">MAIN MENU</p>

      {menu.map((item) => (
        <button
          key={item.name}
          className={
            activePage === item.name
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() => setActivePage(item.name)}
        >
          {item.icon}
          <span>{item.name}</span>
        </button>
      ))}

      <div className="sidebar-footer">
        <p>Student Attendance System</p>
        <small>Powered by Redux Toolkit</small>
      </div>
    </aside>
  );
}

export default Sidebar;