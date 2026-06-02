import { useState } from "react";
import { createTicket } from "../api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function CreateTicket() {
  const navigate = useNavigate();

  const [ticket, setTicket] = useState({
    customer_name: "",
    customer_email: "",
    subject: "",
    description: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTicket(ticket);
    navigate("/");
  };

  return (
    <div className="page-shell">
      <Navbar />
      <div className="form-container">
        <div className="form-card">
          <h2>Create Ticket</h2>

          <form onSubmit={handleSubmit}>
          <input
            placeholder="Customer Name"
            value={ticket.customer_name}
            onChange={(e) =>
              setTicket({
                ...ticket,
                customer_name: e.target.value
              })
            }
          />

          <input
            type="email"
            placeholder="Customer Email"
            value={ticket.customer_email}
            onChange={(e) =>
              setTicket({
                ...ticket,
                customer_email: e.target.value
              })
            }
          />

          <input
            placeholder="Subject"
            value={ticket.subject}
            onChange={(e) =>
              setTicket({
                ...ticket,
                subject: e.target.value
              })
            }
          />

          <textarea
            placeholder="Description"
            value={ticket.description}
            onChange={(e) =>
              setTicket({
                ...ticket,
                description: e.target.value
              })
            }
          />

          <button className="submit-btn" type="submit">
            Create Ticket
          </button>
        </form>
      </div>
    </div>
  </div>
  );
}

