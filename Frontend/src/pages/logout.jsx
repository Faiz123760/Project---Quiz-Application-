import { Link } from "react-router-dom";

function Logout() {
  return (
    <div className="d-flex vh-100 align-items-center justify-content-center bg-light">
      <div className="text-center p-5 bg-white rounded shadow" style={{ maxWidth: "400px", width: "100%" }}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mb-4 text-danger"
          width="72"
          height="72"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M6 8a.5.5 0 0 1 .5-.5h5.793l-2.147-2.146a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L12.293 8.5H6.5A.5.5 0 0 1 6 8z" />
          <path d="M13.5 14A1.5 1.5 0 0 1 12 15.5H4a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 4 0.5h8A1.5 1.5 0 0 1 13.5 2v12zM4 1a.5.5 0 0 0-.5.5v13a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5v-13a.5.5 0 0 0-.5-.5H4z" />
        </svg>

        <h1 className="mb-3">You have logged out</h1>
        <p className="mb-4 text-muted">Thank you for visiting. Come back soon!</p>

        <Link to="/" className="btn btn-primary btn-lg">
          Go to Login
        </Link>
      </div>
    </div>
  );
}

export default Logout;
