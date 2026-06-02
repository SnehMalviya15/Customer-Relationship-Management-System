import random

from .models import Ticket
from .models import Note


def generate_ticket_id():
    return f"TKT-{random.randint(1000,9999)}"


def create_ticket(db, data):

    ticket = Ticket(
        ticket_id=generate_ticket_id(),
        customer_name=data.customer_name,
        customer_email=data.customer_email,
        subject=data.subject,
        description=data.description,
        status="Open"
    )

    db.add(ticket)
    db.commit()
    db.refresh(ticket)

    return ticket


def get_all_tickets(db, search="", status=""):

    query = db.query(Ticket)

    if search:
        query = query.filter(
            Ticket.customer_name.contains(search)
        )

    if status:
        query = query.filter(
            Ticket.status == status
        )

    return query.all()


def get_ticket(db, ticket_id):

    return db.query(Ticket).filter(
        Ticket.ticket_id == ticket_id
    ).first()


def update_ticket(db, ticket_id, status, note):

    ticket = db.query(Ticket).filter(
        Ticket.ticket_id == ticket_id
    ).first()

    if not ticket:
        return None

    ticket.status = status

    if note:
        db.add(
            Note(
                ticket_id=ticket_id,
                note_text=note
            )
        )

    db.commit()

    return ticket


def get_notes(db, ticket_id):

    return db.query(Note).filter(
        Note.ticket_id == ticket_id
    ).all()