from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import DateTime
from sqlalchemy.sql import func

from .database import Base


class Ticket(Base):
    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)

    ticket_id = Column(String(20), unique=True)

    customer_name = Column(String(100))

    customer_email = Column(String(100))

    subject = Column(String(255))

    description = Column(Text)

    status = Column(String(20), default="Open")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )


class Note(Base):
    __tablename__ = "notes"

    id = Column(Integer, primary_key=True)

    ticket_id = Column(String(20))

    note_text = Column(Text)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )