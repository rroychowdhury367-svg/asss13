import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar({ activePage }) {
  return (
    <header className="navbar">
      <div>
        <h2>{activePage}</h2>
        <p>Welcome to Student Attendance Management System</p>
      </div>

      <div className="navbar-right">
        <FaBell className="nav-icon" />

        <div className="profile">
          <FaUserCircle className="profile-icon" />

          <div>
            <strong>Administrator</strong>
            <small>Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;