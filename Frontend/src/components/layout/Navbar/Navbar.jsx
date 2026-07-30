import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <h3>Dashboard</h3>

      <div className="navbar-right">
        <span>🔔</span>
        <span>👤 Admin</span>
      </div>
    </header>
  );
}