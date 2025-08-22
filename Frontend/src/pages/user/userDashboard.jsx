import { Link, Outlet, useLocation } from "react-router-dom";
// import Navbar from "../../components/myNav";
import { motion, AnimatePresence } from "framer-motion";
import UserNavbar from "../../components/userNav";
const menuItems = [
  { to: "/userDash/home", label: "Home", icon: "bi bi-house-door-fill" },
  { to: "/userDash/Task", label: "Task", icon: "bi bi-person-plus-fill" },
  { to: "/userDash/view", label: "View Users", icon: "bi bi-table" },
  { to: "/userDash/about", label: "About", icon: "bi bi-info-circle-fill" },
];

const sidebarVariants = {
  hidden: { x: "-100%", opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
};

const linkVariants = {
  hover: { scale: 1.1, color: "#0d6efd" },
  tap: { scale: 0.95 },
};

function UserDashboard() {
  const location = useLocation();

  return (
    <>
      <UserNavbar />

      <div className="container-fluid">
        <div className="row vh-100">
          {/* Sidebar */}
          <motion.nav
            id="sidebarMenu"
            className="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse"
            style={{ minHeight: "100vh" }}
            initial="hidden"
            animate="visible"
            variants={sidebarVariants}
          >
            <div className="position-sticky pt-3">
              <ul className="nav flex-column">
                {menuItems.map(({ to, label, icon }) => (
                  <motion.li
                    key={to}
                    className="nav-item mb-2"
                    whileHover="hover"
                    whileTap="tap"
                    variants={linkVariants}
                  >
                    <Link
                      className={`nav-link ${
                        location.pathname === to ? "active" : ""
                      }`}
                      to={to}
                    >
                      <i className={`${icon} me-2`}></i>
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.nav>

          {/* Main content */}
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4">
            <h1 className="h2 mb-4">User Dashboard</h1>
            <div className="bg-white rounded shadow-sm p-4">
              {/* Animate nested routes */}
              <AnimatePresence exitBeforeEnter>
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Outlet />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default UserDashboard;
