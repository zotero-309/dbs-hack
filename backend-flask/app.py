from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
import uuid
from decimal import Decimal
from models import GroupExpense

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



if __name__ == "__main__":
    app.run(debug=True)