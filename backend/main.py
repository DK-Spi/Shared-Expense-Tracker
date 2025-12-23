from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import ExpenseCreate
from database import get_connection, init_db

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()

@app.get("/")
def root():
    return {"status": "API running with categories"}

@app.get("/expenses")
def get_expenses():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM expenses ORDER BY created_at DESC")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

@app.post("/expenses")
def add_expense(expense: ExpenseCreate):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO expenses (title, amount, category, paid_by, created_at)
        VALUES (?, ?, ?, ?, ?)
        """,
        (
            expense.title,
            expense.amount,
            expense.category,
            expense.paid_by,
            expense.created_at,
        ),
    )
    conn.commit()
    expense_id = cursor.lastrowid
    conn.close()
    return {"id": expense_id, **expense.dict()}

@app.delete("/expenses/{expense_id}")
def delete_expense(expense_id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM expenses WHERE id = ?", (expense_id,))
    conn.commit()
    conn.close()
    return {"message": "Deleted"}
