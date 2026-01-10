from flask import Blueprint
from controllers.group_controller import create_group, manage_members

group_bp = Blueprint('group_bp', __name__)

group_bp.route('/', methods=['POST'])(create_group)

group_bp.route('/members', methods=['POST'])(manage_members)