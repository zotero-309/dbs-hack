from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
import uuid
from decimal import Decimal
from models.Models import GroupExpense

app = Flask(__name__)

# IMPORTANT: use SQLALCHEMY_DATABASE_URI (not _URL)
app.config["SQLALCHEMY_DATABASE_URI"] = "YOUR_DB_URL_HERE"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# ---------- CREATE ----------
@app.post("/api/expense")
def create_expense():
    data = request.get_json() or {}

    members = data.get("memberIds", [])
    if not members:
        return jsonify({"error": "memberIds cannot be empty"}), 400

    amount = Decimal(str(data.get("amount", 0)))
    split = round(amount / len(members), 2)

    expense = GroupExpense(
        expenseid=str(uuid.uuid4()),
        groupid=data.get("groupId"),
        createdby=data.get("createdBy"),
        expensename=data.get("expenseName"),
        amount=amount,
    )

    db.session.add(expense)
    db.session.commit()

    return jsonify(
        {
            "expenseId": expense.expenseid,
            "receiver": expense.createdby,
            "individualExpense": {m: float(split) for m in members},
        }
    ), 201

# ---------- READ (by group) ----------
@app.get("/api/expense/<string:groupid>")
def get_expenses(groupid):
    expenses = GroupExpense.query.filter_by(groupid=groupid).all()
    return jsonify(
        [
            {
                "expenseid": e.expenseid,
                "groupid": e.groupid,
                "createdby": e.createdby,
                "expensename": e.expensename,
                "amount": float(e.amount) if e.amount is not None else None,
            }
            for e in expenses
        ]
    ), 200

# ---------- UPDATE (by expenseid) ----------
@app.put("/api/expense/<string:expenseid>/update")
def update_expense(expenseid):
    data = request.get_json() or {}
    expense = GroupExpense.query.get_or_404(expenseid)

    if "expenseName" in data:
        expense.expensename = data["expenseName"]
    if "amount" in data:
        expense.amount = Decimal(str(data["amount"]))

    db.session.commit()
    return jsonify({"message": "Expense updated"}), 200

# ---------- DELETE (by expenseid) ----------
@app.delete("/api/expense/<string:expenseid>")
def delete_expense(expenseid):
    expense = GroupExpense.query.get_or_404(expenseid)
    db.session.delete(expense)
    db.session.commit()
    return jsonify({"message": "Expense deleted"}), 200

if __name__ == "__main__":
    app.run(debug=True)
