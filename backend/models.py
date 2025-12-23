from pydantic import BaseModel

class ExpenseCreate(BaseModel):
    title: str
    amount: float
    category: str
    paid_by: str
    created_at: str

class Expense(ExpenseCreate):
    id: int
