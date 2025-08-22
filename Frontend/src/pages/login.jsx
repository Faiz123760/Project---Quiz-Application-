import axios from "axios";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../context/globalContext";

function Login() {
  const [data, setData] = useState({ mailId: "", pwd: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(userContext);

  function formData(event) {
    setData({ ...data, [event.target.name]: event.target.value });
  }

  async function formHandler(event) {
    event.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/api/loginform", data);
      console.log(res);

      if (res.data.success) {
        login(res.data.token, res.data.user);
        navigate(res.data.user.userRole === "admin" ? "/dash" : "/userDash");
      } else {
        setMsg(res.data.message);
      }
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data?.message) {
        setMsg(err.response.data.message);
      } else {
        setMsg("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>
        <h3 className="card-title text-center mb-4">Login</h3>
        <form onSubmit={formHandler}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
              type="email"
              name="mailId"
              className="form-control"
              id="email"
              value={data.mailId}
              onChange={formData}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              name="pwd"
              className="form-control"
              id="password"
              value={data.pwd}
              onChange={formData}
              placeholder="Enter your password"
              required
            />
          </div>
          <div className="d-grid">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>
        {msg && (
          <div className="alert alert-warning mt-3 text-center" role="alert">
            {msg}
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
