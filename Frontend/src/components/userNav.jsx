import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../context/globalContext";

function UserNavbar() {
  const { userName, logout } = useContext(userContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          {/* Logo */}
          <Link className="navbar-brand d-flex align-items-center" to="/userDash/home">
            <img
              src="/images/svg.png"
              alt="Logo"
              style={{ width: "35px", marginRight: "10px" }}
            />
            User Panel
          </Link>

          {/* Toggler for mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Main navigation links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link active" to="/userDash/home">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/userDash/task">Task</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">View</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">About</Link>
              </li>


           



            </ul>
          </div>

          {/* Right side: Welcome + Logout + Search */}
          <div className="d-flex align-items-center ms-auto gap-3">
            <span className="text-white me-2 pr-5">
              Welcome, <strong>{userName}</strong>
            </span>
            <button
  className="btn btn-sm btn-outline-light"
  onClick={() => navigate("/logout")}
>
  Logout
</button>

            <form className="d-flex ms-2" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-light" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
}

export default UserNavbar;
