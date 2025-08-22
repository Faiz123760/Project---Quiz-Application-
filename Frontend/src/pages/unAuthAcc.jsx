import { Link } from "react-router-dom";

function UnAuth() {
  return (
    <div className="d-flex vh-100 align-items-center justify-content-center bg-light">
      <div className="text-center p-5 bg-white rounded shadow" style={{ maxWidth: "450px", width: "100%" }}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mb-4 text-warning"
          width="72"
          height="72"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M8.982 1.566a1 1 0 0 0-1.964 0L5.93 6.542 1.1 6.99a1 1 0 0 0-.592 1.706l3.75 3.954-1.004 4.08a1 1 0 0 0 1.45 1.107l3.982-2.25 3.982 2.25a1 1 0 0 0 1.45-1.107l-1.004-4.08 3.75-3.954a1 1 0 0 0-.592-1.706l-4.83-.448-1.088-4.976z"/>
        </svg>

        <h1 className="mb-3 text-danger">Unauthorized Access</h1>
        <p className="mb-4 text-muted">
          You do not have permission to view this page. Please login with the appropriate credentials.
        </p>

        <Link to="/login" className="btn btn-warning btn-lg">
          Go to Login
        </Link>
      </div>
    </div>
  );
}

export default UnAuth;
