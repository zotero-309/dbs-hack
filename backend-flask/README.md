# Flask Backend

This is the Flask version of the backend. You can choose to use either Express or Flask during the hackathon.

## Quick Start

```
cd backend-flask
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your Supabase credentials
python server.py
```

## Setup (Detailed)

Create a virtual environment:

Install dependencies:

Copy the environment file:

Update `.env` with your Supabase credentials.

## Running the Server

### Development

```
python server.py
```

Or with auto-reload:

```
flask --app server run --reload --port 3001
```

### Production

```
gunicorn -w 4 -b 0.0.0.0:3001 server:app
```

## API Endpoints

*   `GET /api/health` - Health check
*   `POST /api/auth/signup` - User signup
*   `POST /api/auth/signin` - User signin
*   `POST /api/auth/signout` - User signout
*   `GET /api/auth/me` - Get current user

```
cp .env.example .env
```

```
pip install -r requirements.txt
```

```
python3 -m venv venv
source venv/bin/activate  # On macOS/Linux
```