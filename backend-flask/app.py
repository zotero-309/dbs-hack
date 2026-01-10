from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
import uuid
from decimal import Decimal
from models.Models import GroupExpense

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URL"] = ""
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


@app.post("/api/expense")


def create_expense():
    data = request.json

    members = data["memberIds"]
    amount = Decimal(str(data["amount"]))
                    

    #divide equally, round off to 2 dp
    split = round(amount / len(members), 2)

    expense = GroupExpense(
        expenseid=str(uuid.uuid4()),
        groupid=data["groupId"],
        createdby=data["createdBy"],  # receiver
        expensename=data["expenseName"],
        amount=amount,
    )

    db.session.add(expense)
    db.session.commit()

    return jsonify({
        "expenseId": expense.expenseid,
        "receiver": data["createdBy"],
        "individualExpense": {
            member_id: float(split) for member_id in members
        } #split the expense equally among the members
    }), 201


def get_expenses(groupid):
    expenses = GroupExpense.query.filter_by(groupid=groupid).all()

    return jsonify([
        {
            "expenseid": e.expenseid,
            "expenseName": e.expenseName,
            "amount": e.amount,
            "description": e.description,
            "catagory": e.catagory,
        }
        for e in expenses
    ])

def update_expense(expenseid):
    data = request.json
    expense = GroupExpense.query.get_or_404(expenseid)

    expense.expenseName = data.get("expenseName", expense.expenseName)
    expense.amount = data.get("amount", expense.amount)
    expense.description = data.get("description", expense.description)
    expense.catagory = data.get("catagory", expense.catagory)

    db.session.commit()
    return jsonify({"message": "Expense updated"})


def delete_expense():
    expense = GroupExpense(             
    expenseid=str(uuid.uuid4()),   #search by expenseid and delete
    )

    db.session.delete(expense)
    db.session.commit()
    return jsonify({"message": "Expense deleted"})




if __name__ == "__main__":
    app.run(debug=True)