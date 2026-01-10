from flask_sqlalchemy import SQLAlchemy

db=SQLAlchemy()

class User(db.Model):
    userid = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    passwordHash = db.Column(db.String(128), nullable=False)

    def __repr__(self):
        return f'<User {self.userid}>'

class Group(db.Model):
    groupid = db.Column(db.Integer, primary_key=True)
    groupName = db.Column(db.String(100), nullable=False)
    createBy = db.Column(db.Integer, db.ForeignKey('user.userid'), nullable=False)
    totalExpense = db.Column(db.Float, nullable=False)
    description = db.Column(db.String(255), nullable=True)

    def __repr__(self):
        return f'<Group {self.groupid} - {self.groupName}>'


class Group_Member(db.Model):
    groupid = db.Column(db.Integer, primary_key=True)
    userid = db.Column(db.Integer, db.ForeignKey('user.userid'), primary_key=True)
    individualAmount = db.Column(db.Float, nullable=False)

    def __repr__(self):
        return f'<Group_Member {self.groupid} - {self.userid}>'

class Group_Expense(db.Model):
    expenseid = db.Column(db.Integer, primary_key=True)
    groupid = db.Column(db.Integer, db.ForeignKey('group.groupid'), nullable=False)
    createdBy = db.Column(db.Integer, db.ForeignKey('user.userid'), nullable=False)
    expenseName = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    description = db.Column(db.String(255), nullable=True)
    catagory = db.Column(db.String(100), nullable=True)
    createdAt = db.Column(db.DateTime(), nullable=False, default=db.func.current_timestamp())
    UpdatedAt = db.Column(db.DateTime(), nullable=False, default=db.func.current_timestamp())

    def __repr__(self):
        return f'<Group_Expense {self.expenseid} - Group {self.groupid}>'