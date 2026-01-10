from flask import Flask, request, jsonify
from decimal import Decimal
from config import db, DATABASE_URL
from models.Models import Group_Expense

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

#CREATE 
@app.post("/api/expense")
def create_expense():
    data = request.get_json() or {}

    members = data.get("memberIds", [])
    if not members:
        return jsonify({"error": "memberIds cannot be empty"}), 400

    amount = Decimal(str(data.get("amount", 0)))
    split = round(amount / len(members), 2)

    expense = Group_Expense(
        groupid=data.get("groupId"),
        createdBy=data.get("createdBy"),
        expenseName=data.get("expenseName"),
        amount=float(amount),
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

# READ (by group)
@app.get("/api/expense/<int:groupid>")
def get_expenses(groupid):
    expenses = Group_Expense.query.filter_by(groupid=groupid).all()
    return jsonify(
        [
            {
                "expenseid": e.expenseid,
                "groupid": e.groupid,
                "createdBy": e.createdBy,
                "expenseName": e.expenseName,
                "amount": float(e.amount) if e.amount is not None else None,
            }
            for e in expenses
        ]
    ), 200

# UPDATE (by expenseid)
@app.put("/api/expense/<int:expenseid>/update")
def update_expense(expenseid):
    data = request.get_json() or {}
    expense = Group_Expense.query.get_or_404(expenseid)

    if "expenseName" in data:
        expense.expenseName = data["expenseName"]
    if "amount" in data:
        expense.amount = float(data["amount"])

    db.session.commit()
    return jsonify({"message": "Expense updated"}), 200

# DELETE (by expenseid)
@app.delete("/api/expense/<int:expenseid>")
def delete_expense(expenseid):
    expense = Group_Expense.query.get_or_404(expenseid)
    db.session.delete(expense)
    db.session.commit()
    return jsonify({"message": "Expense deleted"}), 200

if __name__ == "__main__":
    app.run(debug=True)
