
import { NavLink } from "react-router-dom";

function Navbar() {
  const links = [
    { name: "Doctors", path: "/" },
    { name: "My Appointments", path: "/appointments" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="logo">
          MediCare
        </NavLink>

        <div className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
