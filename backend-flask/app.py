import os
from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from models import Models
from routes.group_routes import group_bp

# Initialize SQLAlchemy
db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    CORS(app)

    DB_USER = "root"
    DB_PASS = "your_password"
    DB_HOST = "localhost"
    DB_NAME = "your_database_name"
    
    app.config['SQLALCHEMY_DATABASE_URI'] = f'mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # Initialize the database
    db.init_app(app)

    with app.app_context():
        db.create_all()
    app.register_blueprint(group_bp, url_prefix='/api/groups')

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(port=3001, debug=True)