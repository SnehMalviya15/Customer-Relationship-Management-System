import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const getTickets = () => API.get("/tickets");

export const createTicket = (ticket) => API.post("/tickets", ticket);

export default API;