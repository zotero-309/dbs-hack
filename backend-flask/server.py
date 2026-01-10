import os
import sys
from config import db, DATABASE_URL, SECRET_KEY

from dotenv import load_dotenv
from flask import Flask, jsonify
from flask_cors import CORS
# from supabase import create_client, Client
import mysql.connector

from authentication.authentication import signup, signin, signout, get_current_user

# Load environment variables
load_dotenv()

# ==================== Configuration ====================
app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL

PORT = int(os.getenv('PORT', 3001))
CORS_ORIGIN = os.getenv('CORS_ORIGIN', 'http://localhost:5173')

# ==================== Middleware ====================
CORS(app, origins=[CORS_ORIGIN], supports_credentials=True)

# ==================== Supabase Setup ====================
#supabase_url = os.getenv('VITE_SUPABASE_URL')
#supabase_anon_key = os.getenv('VITE_SUPABASE_ANON_KEY')
#if not supabase_url or not supabase_anon_key:
#    print('Missing Supabase environment variables')
#    sys.exit(1)
#supabase: Client = create_client(supabase_url, supabase_anon_key)
#app.config['supabase'] = supabase

# # TEST DB CONNECTION
# def get_db_connection():
#     cnx = mysql.connector.connect(
#             host="localhost",
#             user="root",
#             password="root",
#             database="dbs_db"
#         )    
#     return cnx

# cnx = get_db_connection()


# cur = cnx.cursor()
# cur.execute("SELECT * FROM user_table")
# row = cur.fetchone()
# print("Current date is: {0}".format(row[0]))
# cnx.close()
db.init_app(app)

def get_db_connection():
    try:
        connection = mysql.connector.connect(
            host="localhost",
            user="root",
            password="root",
            database="dbs_db"
        )
        if connection.is_connected():
            db_info = connection.get_server_info()
            print(f"Connected to MySQL database version {db_info}")
            return connection
    except mysql.connector.Error as e:
        print(f"Error connecting to MySQL database: {e}")
        return None

# ==================== Routes ====================
@app.route('/api/groups', methods=['GET'])
def get_groups():
    cnx = get_db_connection()
    cur = cnx.cursor()
    cur.execute("SELECT * FROM group_table;")
    row = cur.fetchall()
    print("Groups are: {0}".format(row))
    cnx.close()
    return jsonify({'results': row})


@app.route('/api/users', methods=['GET'])
def get_users():
    cnx = get_db_connection()
    cur = cnx.cursor()
    cur.execute("SELECT * FROM user_table;")
    row = cur.fetchall()
    print("Current date is: {0}".format(row[0]))
    cnx.close()
    return jsonify({'results': row})

# Health check
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok'})

# Authentication routes
@app.route('/api/auth/signup', methods=['POST'])
def auth_signup():
    return signup()

@app.route('/api/auth/signin', methods=['POST'])
def auth_signin():
    return signin()

@app.route('/api/auth/signout', methods=['POST'])
def auth_signout():
    return signout()

@app.route('/api/auth/me', methods=['GET'])
def auth_me():
    return get_current_user()

# ==================== Error Handling ====================
@app.errorhandler(Exception)
def handle_exception(e):
    print(e)
    return jsonify({'error': 'Internal server error'}), 500

# ==================== Server Start ====================
if __name__ == '__main__':
    conn = get_db_connection()
    if conn:
        print("Database connection successful in server.py.")
        conn.close()
    else:
        print("Failed to establish a database connection.")

    print(f'Backend server running at http://localhost:{PORT}')
    print(f'CORS enabled for: {CORS_ORIGIN}')
    app.run(host='0.0.0.0', port=PORT, debug=os.getenv('FLASK_ENV') == 'development')
