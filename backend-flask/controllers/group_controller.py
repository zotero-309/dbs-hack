from flask import request, jsonify
from models import db, Group, Group_Member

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


def manage_members():
    data = request.get_json()
    group_id = data.get('groupid')
    user_id = data.get('userid')
    action = data.get('action')

    try:
        if action == 'add':
            exists = Group_Member.query.filter_by(groupid=group_id, userid=user_id).first()
            if exists:
                return jsonify({"error": "User already in group"}), 400

            new_member = Group_Member(
                groupid=group_id,
                userid=user_id,
                individualAmount=0.0
            )
            db.session.add(new_member)
            db.session.commit()
            return jsonify({"message": "User added to group successfully"}), 200
            
        elif action == 'remove':
            member = Group_Member.query.filter_by(groupid=group_id, userid=user_id).first()
            if not member:
                return jsonify({"error": "Member not found in this group"}), 404
            
            db.session.delete(member)
            db.session.commit()
            return jsonify({"message": "User removed from group successfully"}), 200

        return jsonify({"error": "Invalid action. Use 'add' or 'remove'"}), 400

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 400