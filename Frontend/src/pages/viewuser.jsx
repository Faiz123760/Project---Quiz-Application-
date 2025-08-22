import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { userContext } from "../context/globalContext";
import { motion, AnimatePresence } from "framer-motion";

function ViewUser() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const { token, header } = useContext(userContext);

  const imgStyle = {
    height: "40px",
    width: "40px",
    borderRadius: "50%",
    padding: "2px",
    objectFit: "cover",
  };

  async function fetchUserData() {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8000/api/admin/viewAll", header);
      setUserData(res.data.allUsers || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUserData();
  }, []);

  async function deleteUserData(uid) {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (!confirmed) return;

    try {
      setDeletingId(uid);
      const res = await axios.delete(`http://localhost:8000/api/admin/delete/${uid}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(res.data.msg);
      fetchUserData();
    } catch (err) {
      console.error(err);
      alert("Failed to delete user.");
    } finally {
      setDeletingId(null);
    }
  }

  const rowVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center text-primary fw-bold">User Management</h2>

      {loading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: "200px" }}>
          <div className="spinner-border text-primary" role="status" aria-label="Loading"></div>
        </div>
      ) : userData.length === 0 ? (
        <p className="text-center fs-5 text-muted">No users found.</p>
      ) : (
        <div className="table-responsive shadow rounded">
          <table className="table table-hover align-middle mb-0 bg-white">
            <thead className="table-primary text-center">
              <tr>
                <th scope="col">Profile Pic</th>
                <th scope="col">User Name</th>
                <th scope="col">Password</th>
                <th scope="col">Email</th>
                <th scope="col">User Role</th>
                <th scope="col">Status</th>
                <th scope="col" colSpan={2}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {userData.map((user) => (
                  <motion.tr
                    key={user._id}
                    className="text-center align-middle"
                    variants={rowVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    layout
                  >
                    <td>
                      <img
                        src={user.profilePic ? `http://localhost:8000/${user.profilePic}` : "/images/man.png"}
                        alt={`${user.userName} profile`}
                        style={imgStyle}
                      />
                    </td>
                    <td>{user.userName}</td>
                    <td>
                      <code>{user.userPwd}</code>
                    </td>
                    <td>{user.userEmail}</td>
                    <td>{user.userRole}</td>
                    <td>
                      <span className={`badge ${user.isActive ? "bg-success" : "bg-danger"}`}>
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <Link
                        to={`/dash/edit/${user._id}`}
                        className="btn btn-sm btn-outline-info"
                        title={`Edit ${user.userName}`}
                      >
                        Edit
                      </Link>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteUserData(user._id)}
                        disabled={deletingId === user._id}
                        title={`Delete ${user.userName}`}
                      >
                        {deletingId === user._id ? (
                          <span
                            className="spinner-border spinner-border-sm"
                            role="status"
                            aria-hidden="true"
                          ></span>
                        ) : (
                          "Delete"
                        )}
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewUser;
