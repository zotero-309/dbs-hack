from server import db

class User(db.Model):
    userid = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    passwordHash = db.Column(db.String(128), nullable=False)

    def __repr__(self):
        return f'<User {self.userid}>'
    
    def to_dict(self):
        return {
            'userid': self.userid,
            'email': self.email,
        }
    
    def get_by_user_id(cls, userid):
        return cls.query.filter_by(userid=userid).first()
    
    def get_by_email(cls, email):
        return cls.query.filter_by(email=email).first()

class Group(db.Model):
    groupid = db.Column(db.Integer, primary_key=True)
    groupName = db.Column(db.String(100), nullable=False)
    createBy = db.Column(db.Integer, db.ForeignKey('user.userid'), nullable=False)
    totalExpense = db.Column(db.Float, nullable=False)
    description = db.Column(db.String(255), nullable=True)

    def __repr__(self):
        return f'<Group {self.groupid} - {self.groupName}>'

    def to_dict(self):
        return {
            'groupid': self.groupid,
            'groupName': self.groupName,
            'createBy': self.createBy,
            'totalExpense': self.totalExpense,
            'description': self.description
        }
    
    def get_by_group_id(cls, groupid):
        return cls.query.filter_by(groupid=groupid).first()

class Group_Member(db.Model):
    groupid = db.Column(db.Integer, primary_key=True)
    userid = db.Column(db.Integer, db.ForeignKey('user.userid'), primary_key=True)
    individualAmount = db.Column(db.Float, nullable=False)

    def __repr__(self):
        return f'<Group_Member {self.groupid} - {self.userid}>'
    
    def to_dict(self):
        return {
            'groupid': self.groupid,
            'userid': self.userid,
            'individualAmount': self.individualAmount
        }
    
    def get_by_group_and_user(cls, groupid, userid):
        return cls.query.filter_by(groupid=groupid, userid=userid).first()
    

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
    
    def to_dict(self):  
        return {
            'expenseid': self.expenseid,
            'groupid': self.groupid,
            'createdBy': self.createdBy,
            'expenseName': self.expenseName,
            'amount': self.amount,
            'description': self.description,
            'catagory': self.catagory,
            'createdAt': self.createdAt,
            'UpdatedAt': self.UpdatedAt
        }
    
    def get_by_expense_id(cls, expenseid):
        return cls.query.filter_by(expenseid=expenseid).first()