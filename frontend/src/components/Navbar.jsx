import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="header">
      <h1>Support CRM Dashboard</h1>

      <Link to="/create">
        <button className="create-btn">
          Create Ticket
        </button>
      </Link>
    </div>
  );
}

export default Navbar;