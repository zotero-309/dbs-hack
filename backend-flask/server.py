import os
import sys
from dotenv import load_dotenv
from flask import Flask, jsonify
from flask_cors import CORS
import mysql.connector

from authentication.authentication import signup, signin, signout, get_current_user

# Load environment variables
load_dotenv()

# ==================== Configuration ====================
app = Flask(__name__)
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
def get_db_connection():
    try:
        cnx = mysql.connector.connect(
            host="localhost",
            user="root",
            password="root",
            database="dbs_db"
        )
        return cnx
    except mysql.connector.Error as err:
        print(f"Error: {err}")
        sys.exit(1)

cnx = get_db_connection()


cur = cnx.cursor()
cur.execute("SELECT * FROM user_table")
row = cur.fetchone()
print("Current date is: {0}".format(row[0]))
cnx.close()

# ==================== Routes ====================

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
    print(f'Backend server running at http://localhost:{PORT}')
    print(f'CORS enabled for: {CORS_ORIGIN}')
    app.run(host='0.0.0.0', port=PORT, debug=os.getenv('FLASK_ENV') == 'development')
