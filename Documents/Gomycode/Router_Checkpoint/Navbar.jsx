import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#111", color: "#fff" }}>
      <h2>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
          Movie App
        </Link>
      </h2>
    </nav>
  );
}
