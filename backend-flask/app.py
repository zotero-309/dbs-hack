from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import uuid
from decimal import Decimal
from models.Models import GroupExpense, Group

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URL"] = ""
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

@app.post("/")
def create_group():
    data = request.get_json()
    try:
        new_group = Group(
            groupName=data['groupName'],
            createBy=data['createBy'],
            description=data.get('description', ''),
            totalExpense=0.0 
        )
        
        db.session.add(new_group)
        db.session.flush() 

        first_member = Group_Member(
            groupid=new_group.groupid,
            userid=data['createBy'],
            individualAmount=0.0 
        )

        db.session.add(first_member)
        db.session.commit()

        return jsonify({
            "message": "Group created and member list initialised",
            "groupid": new_group.groupid
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 400


@app.post("/api/expense")
def create_expense():
    data = request.json

    members = data["memberIds"]
    amount = Decimal(str(data["amount"]))

    split = round(amount / len(members), 2)

    expense = GroupExpense(
        expenseid=str(uuid.uuid4()),
        groupid=data["groupId"],
        createdby=data["createdBy"],  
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
        }
    }), 201

def create_app():
    app = Flask(__name__)
    CORS(app)

    DB_USER = "root"
    DB_PASS = "abc"
    DB_HOST = "localhost"
    DB_NAME = "dbs_db"
    
    app.config['SQLALCHEMY_DATABASE_URI'] = f'mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)

    with app.app_context():
        db.create_all()
    app.register_blueprint(group_bp, url_prefix='/')

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(port=3001, debug=True)