import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTickets } from "../api";
import Navbar from "../components/Navbar";

export default function Home() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    const res = await getTickets();
    setTickets(res.data);
  };

  const filtered = tickets.filter(
    (t) =>
      t.customer_name?.toLowerCase().includes(search.toLowerCase()) ||
      t.subject?.toLowerCase().includes(search.toLowerCase())
  );

  const open = tickets.filter((t) => t.status === "Open").length;
  const progress = tickets.filter((t) => t.status === "In Progress").length;
  const closed = tickets.filter((t) => t.status === "Closed").length;

  return (
    <div className="dashboard">
      <Navbar />

      <div className="page-intro">
        <p>Manage support tickets across customers, subjects, and status quickly with an organized ticket dashboard.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{tickets.length}</h2>
          <span>Total Tickets</span>
        </div>

        <div className="stat-card open-card">
          <h2>{open}</h2>
          <span>Open</span>
        </div>

        <div className="stat-card progress-card">
          <h2>{progress}</h2>
          <span>In Progress</span>
        </div>

        <div className="stat-card closed-card">
          <h2>{closed}</h2>
          <span>Closed</span>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <h2>Ticket list</h2>
          <input
            className="search-box"
            placeholder="Search customer or subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table className="ticket-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((ticket) => (
              <tr key={ticket.ticket_id}>
                <td>{ticket.ticket_id}</td>
                <td>{ticket.customer_name}</td>
                <td>{ticket.subject}</td>

                <td>
                  <span
                    className={`status ${ticket.status
                      .replace(/\s+/g, "-")
                      .toLowerCase()}`}
                  >
                    {ticket.status}
                  </span>
                </td>

                <td>
                  <Link to={`/ticket/${ticket.ticket_id}`}>
                    <button className="view-btn">
                      View
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}