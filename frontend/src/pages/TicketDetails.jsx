import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api";

function TicketDetails() {
  const { id } = useParams();

  const [ticket, setTicket] =
    useState(null);

  const [status, setStatus] =
    useState("");

  const [note, setNote] =
    useState("");

  useEffect(() => {
    loadTicket();
  }, []);

  const loadTicket = async () => {
    const res = await API.get(
      `/tickets/${id}`
    );

    setTicket(res.data.ticket);
    setStatus(
      res.data.ticket.status
    );
  };

  const updateTicket = async () => {
    await API.put(`/tickets/${id}`, {
      status,
      note,
    });

    alert("Updated");
  };

  if (!ticket) return <h1>Loading...</h1>;

  return (
    <div className="dashboard">
      <Navbar />

      <div className="card-container">
        <Link className="back-link" to="/">
          ← Back to Tickets
        </Link>

        <div className="detail-card">
          <h2>{ticket.subject}</h2>

          <div className="detail-row">
            <strong>Customer:</strong> {ticket.customer_name}
          </div>

          <div className="detail-row">
            <strong>Email:</strong> {ticket.customer_email || "Not provided"}
          </div>

          <div className="detail-row">
            <strong>Description:</strong>
            <p>{ticket.description}</p>
          </div>

          <select
            className="crm-input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Closed</option>
          </select>

          <textarea
            className="crm-textarea"
            placeholder="Internal Note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <button className="submit-btn" onClick={updateTicket}>
            Update Ticket
          </button>
        </div>
      </div>
    </div>
  );
}

export default TicketDetails;