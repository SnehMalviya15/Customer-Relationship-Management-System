# Customer-Relationship-Management-System

A full-stack Customer Support CRM System built using FastAPI, React, and SQLite. The application allows users to create, manage, search, filter, and update customer support tickets through a clean and responsive web interface.

---

## 🚀 Features

### Ticket Management
- Create support tickets with customer details
- Auto-generated Ticket IDs
- Store issue title and description
- Track ticket creation timestamps

### Search & Filtering
- Search tickets by:
  - Customer Name
  - Email Address
  - Ticket ID
  - Subject
  - Description
- Filter tickets by status:
  - Open
  - In Progress
  - Closed

### Ticket Updates
- View complete ticket details
- Update ticket status
- Add notes/comments
- Track last updated time

### User Interface
- Responsive design
- Clean dashboard
- Easy navigation
- Real-time ticket management

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend
- FastAPI
- SQLAlchemy
- Pydantic

### Database
- SQLite

### Deployment
- Frontend: Vercel
- Backend: Railway / Render

---

## 📂 Project Structure

```text
Customer-Relationship-Management-System/

├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── crud.py
│   ├── requirements.txt
│   └── support_crm.db
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── README.md
├── .gitignore
└── .env.example
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/your-username/Customer-Relationship-Management-System.git

cd Customer-Relationship-Management-System
```

---

## Backend Setup

### Navigate to Backend

```bash
cd backend
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Environment

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / Mac

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Run Backend

```bash
uvicorn main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

Swagger API Documentation:

```text
http://localhost:8000/docs
```

---

## Frontend Setup

### Navigate to Frontend

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🗄️ Database Schema

### Tickets Table

| Column | Type |
|----------|--------|
| id | Integer |
| ticket_id | String |
| customer_name | String |
| customer_email | String |
| subject | String |
| description | Text |
| status | String |
| notes | Text |
| created_at | DateTime |
| updated_at | DateTime |

---

## 🔗 API Endpoints

### Create Ticket

```http
POST /api/tickets
```

Request:

```json
{
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "subject": "Login Issue",
  "description": "Unable to login to account"
}
```

---

### Get All Tickets

```http
GET /api/tickets
```

Optional Query Parameters:

```http
/api/tickets?status=Open

/api/tickets?search=john
```

---

### Get Ticket By ID

```http
GET /api/tickets/{ticket_id}
```

Example:

```http
GET /api/tickets/TKT-001
```

---

### Update Ticket

```http
PUT /api/tickets/{ticket_id}
```

Request:

```json
{
  "status": "Closed",
  "notes": "Issue resolved successfully"
}
```

---

## 📸 Screenshots

### Home Dashboard

Add screenshot here:

```text
assets/homepage.png
```

### Create Ticket Page

Add screenshot here:

```text
assets/create-ticket.png
```

### Ticket Details Page

Add screenshot here:

```text
assets/ticket-details.png
```

---

## 🎥 Demo Video

Demo Video Link:

```text
https://your-video-link.com
```

---

## 🌐 Live Deployment

Frontend:

```text
https://your-vercel-link.vercel.app
```

Backend:

```text
https://your-backend-link.up.railway.app
```

---

## 🔮 Future Enhancements

- User Authentication
- Role-Based Access Control
- Ticket Assignment to Agents
- Email Notifications
- Analytics Dashboard
- Priority Levels (Low, Medium, High)
- CSV Export
- Dark Mode
- PostgreSQL Integration

---

## 📈 Learning Outcomes

This project demonstrates:

- Full-Stack Development
- REST API Development
- Database Design
- Frontend & Backend Integration
- CRUD Operations
- Deployment & Version Control
- Software Architecture Design

---

## 👨‍💻 Author

### Sneh Malviya

Computer Science Engineering (Data Science)

GitHub:
https://github.com/SnehMalviya15



---

## 📄 License

This project is licensed under the MIT License.