from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from ..dependencies import get_db
from .. import crud
from .. import schemas

router = APIRouter()


@router.post("/tickets")
def create_ticket(
    ticket: schemas.TicketCreate,
    db: Session = Depends(get_db)
):
    return crud.create_ticket(
        db,
        ticket
    )


@router.get("/tickets")
def get_tickets(
    search: str = "",
    status: str = "",
    db: Session = Depends(get_db)
):
    return crud.get_all_tickets(
        db,
        search,
        status
    )


@router.get("/tickets/{ticket_id}")
def get_ticket(
    ticket_id: str,
    db: Session = Depends(get_db)
):

    ticket = crud.get_ticket(
        db,
        ticket_id
    )

    if not ticket:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found"
        )

    notes = crud.get_notes(
        db,
        ticket_id
    )

    return {
        "ticket": ticket,
        "notes": notes
    }


@router.put("/tickets/{ticket_id}")
def update_ticket(
    ticket_id: str,
    data: schemas.TicketUpdate,
    db: Session = Depends(get_db)
):

    ticket = crud.update_ticket(
        db,
        ticket_id,
        data.status,
        data.note
    )

    if not ticket:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found"
        )

    return {
        "success": True
    }