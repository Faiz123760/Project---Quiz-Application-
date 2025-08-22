import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { userContext } from "../context/globalContext";

function EditUser() {
  const { header } = useContext(userContext);
  const params = useParams();

  const [data, setData] = useState({
    unm: "",
    pwd: "",
    mailId: "",
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchUserDataByID() {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:8000/api/admin/editAll/${params.uid}`,
        header
      );
      const user = res.data.user;
      setData({
        unm: user.userName || "",
        pwd: user.userPwd || "",
        mailId: user.userEmail || "",
      });
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUserDataByID();
  }, []);

  function formData(event) {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  async function formHandler(event) {
    event.preventDefault();
    setMsg("");
    try {
      setLoading(true);
      const upddata = {
        pwd: data.pwd,
        mailId: data.mailId,
      };
      const res = await axios.put(
        `http://localhost:8000/api/admin/editAll/${params.uid}`,
        upddata,
        header
      );
      setMsg(res.data.message);
    } catch (err) {
      console.error(err);
      setMsg("Failed to update user.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container my-5">
      <div className="card shadow-sm mx-auto" style={{ maxWidth: "480px" }}>
        <div className="card-header bg-primary text-white text-center fs-4 fw-bold">
          Edit User Data
        </div>
        <div className="card-body">
          <form onSubmit={formHandler} noValidate>
            {/* Username (disabled) */}
            <div className="mb-3">
              <label htmlFor="unm" className="form-label">
                Username
              </label>
              <input
                type="text"
                id="unm"
                name="unm"
                className="form-control"
                value={data.unm}
                disabled
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label htmlFor="pwd" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="pwd"
                name="pwd"
                className="form-control"
                value={data.pwd}
                onChange={formData}
                minLength={6}
                required
                disabled={loading}
              />
              <div className="form-text">Minimum 6 characters required</div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label htmlFor="mailId" className="form-label">
                Email address
              </label>
              <input
                type="email"
                id="mailId"
                name="mailId"
                className="form-control"
                value={data.mailId}
                onChange={formData}
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 fw-semibold"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Updating...
                </>
              ) : (
                "Update User"
              )}
            </button>
          </form>

          {msg && (
            <div
              className={`alert mt-4 text-center ${
                msg.toLowerCase().includes("success")
                  ? "alert-success"
                  : "alert-danger"
              } animate__animated animate__fadeIn`}
              role="alert"
            >
              {msg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EditUser;
