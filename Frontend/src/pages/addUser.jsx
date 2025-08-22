import axios from "axios";
import { useContext, useState } from "react";
import { userContext } from "../context/globalContext";

function AddUser() {
  const { header } = useContext(userContext);
  const [data, setData] = useState({ unm: "", pwd: "", mailId: "" });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  function formDataHandler(event) {
    setData({ ...data, [event.target.name]: event.target.value });
  }

  function fileHandler(event) {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  }

  async function formHandler(event) {
    event.preventDefault();
    setMsg("");
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("unm", data.unm);
    formData.append("pwd", data.pwd);
    formData.append("mailId", data.mailId);
    if (file) formData.append("profilePic", file);

    try {
      const res = await axios.post(
        "http://localhost:8000/api/admin/addUser",
        formData,
        header
      );
      if (res.data.success) {
        setMsg(res.data.msg || "User added successfully!");
        setData({ unm: "", pwd: "", mailId: "" });
        setFile(null);
        setPreview(null);
      } else {
        setError(res.data.msg || "Failed to add user.");
      }
    } catch (err) {
      setError("Error adding user.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Add this line to your index.html inside <head> to enable animate.css
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
        />
      */}

      <style>{`
        body, html {
          height: 100%;
          margin: 0;
          background: #f5f7fa; /* light gray-blue */
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .card {
          border-radius: 1rem;
          box-shadow: 0 10px 20px rgba(0,0,0,0.08);
          background-color: #ffffff;
          transition: transform 0.3s ease;
        }
        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 14px 28px rgba(0,0,0,0.12);
        }
        .btn-submit {
          background: #5a9bf6;
          border: none;
          transition: background-color 0.3s ease, box-shadow 0.3s ease;
        }
        .btn-submit:hover {
          background-color: #3b7dde;
          box-shadow: 0 0 12px #3b7dde;
        }
        .img-thumbnail {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
          border-radius: 0.5rem;
        }
        .img-thumbnail:hover {
          transform: scale(1.07);
          box-shadow: 0 0 18px rgba(0,0,0,0.2);
        }
        .alert {
          transition: opacity 0.5s ease;
        }
      `}</style>

      <div className="container d-flex justify-content-center align-items-center vh-100 px-3">
        <div
          className="card p-4 w-100 animate__animated animate__fadeInUp"
          style={{ maxWidth: "480px" }}
        >
          <h3 className="text-center mb-4 text-primary fw-bold">Add New User</h3>

          <form onSubmit={formHandler} encType="multipart/form-data" noValidate>
            <div className="form-floating mb-3">
              <input
                type="text"
                name="unm"
                id="unm"
                className="form-control"
                placeholder="Username"
                onChange={formDataHandler}
                value={data.unm}
                required
                minLength={3}
                disabled={loading}
              />
              <label htmlFor="unm" className="text-muted">Username</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="password"
                name="pwd"
                id="pwd"
                className="form-control"
                placeholder="Password"
                onChange={formDataHandler}
                value={data.pwd}
                required
                minLength={6}
                disabled={loading}
              />
              <label htmlFor="pwd" className="text-muted">Password</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                name="mailId"
                id="mailId"
                className="form-control"
                placeholder="Email"
                onChange={formDataHandler}
                value={data.mailId}
                required
                disabled={loading}
              />
              <label htmlFor="mailId" className="text-muted">Email</label>
            </div>

            <div className="mb-3">
              <label htmlFor="profilePic" className="form-label fw-semibold text-primary">
                Profile Picture
              </label>
              <input
                type="file"
                name="profilePic"
                id="profilePic"
                className="form-control"
                accept="image/*"
                onChange={fileHandler}
                disabled={loading}
              />
            </div>

            {preview && (
              <div className="mb-3 text-center">
                <img
                  src={preview}
                  alt="Profile Preview"
                  className="img-thumbnail rounded"
                  style={{ maxHeight: "160px", objectFit: "cover" }}
                />
              </div>
            )}

            <div className="d-grid">
              <button
                type="submit"
                className="btn btn-submit fw-semibold text-white"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    Submitting...
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </form>

          {msg && (
            <div
              className="alert alert-success mt-4 text-center fw-semibold animate__animated animate__fadeIn"
              role="alert"
            >
              {msg}
            </div>
          )}

          {error && (
            <div
              className="alert alert-danger mt-4 text-center fw-semibold animate__animated animate__fadeIn"
              role="alert"
            >
              {error}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default AddUser;
