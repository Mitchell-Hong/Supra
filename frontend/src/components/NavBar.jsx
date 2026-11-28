//https://getbootstrap.com/docs/5.0/components/navbar/
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }
  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
        <Link className="navbar-brand" to="/">Inventory</Link>
        <div className="navbar-nav">
          <Link className="navbar-brand" to="/">All Items</Link>
          {token ? (
            <>
              <Link className="nav-link" to="/my-inventory">My Inventory</Link>
              <Link className="nav-link" to="/items/new">New Item</Link>
              <button className="btn btn-outline-light btn-sm ms-2" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/login">Login</Link>
              <Link className="nav-link" to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </>
  )

}


