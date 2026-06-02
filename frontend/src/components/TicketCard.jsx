import { Link } from "react-router-dom";

function TicketCard({ ticket }) {
  return (
    <div className="ticket-card">
      <h3>{ticket.subject}</h3>

      <p>
        Ticket ID: {ticket.ticket_id}
      </p>

      <p>
        Customer: {ticket.customer_name}
      </p>

      <p>
        Status:
        <strong>
          {" "}
          {ticket.status}
        </strong>
      </p>

      <Link to={`/ticket/${ticket.ticket_id}`}>
        <button className="action-btn">
          View Details
        </button>
      </Link>
    </div>
  );
}

export default TicketCard;