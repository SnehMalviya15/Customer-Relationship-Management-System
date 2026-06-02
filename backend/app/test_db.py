from sqlalchemy import create_engine

engine = create_engine(
    "mysql+pymysql://root:1234@localhost/support_crm"
)

connection = engine.connect()

print("Database Connected Successfully")

connection.close()