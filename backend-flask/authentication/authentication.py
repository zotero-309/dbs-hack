from flask import request, jsonify, current_app


def signup():
    """Handle user signup"""
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({'error': 'Email and password are required'}), 400

        supabase = current_app.config['supabase']
        response = supabase.auth.sign_up({
            'email': email,
            'password': password
        })

        if response.user:
            return jsonify({
                'message': 'Signup successful',
                'user': {
                    'id': response.user.id,
                    'email': response.user.email
                }
            }), 201
        else:
            return jsonify({'error': 'Signup failed'}), 400

    except Exception as e:
        return jsonify({'error': str(e)}), 500


def signin():
    """Handle user signin"""
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({'error': 'Email and password are required'}), 400

        supabase = current_app.config['supabase']
        response = supabase.auth.sign_in_with_password({
            'email': email,
            'password': password
        })

        if response.user:
            return jsonify({
                'message': 'Signin successful',
                'user': {
                    'id': response.user.id,
                    'email': response.user.email
                },
                'session': {
                    'access_token': response.session.access_token,
                    'refresh_token': response.session.refresh_token
                }
            }), 200
        else:
            return jsonify({'error': 'Signin failed'}), 401

    except Exception as e:
        return jsonify({'error': str(e)}), 500


def signout():
    """Handle user signout"""
    try:
        supabase = current_app.config['supabase']
        supabase.auth.sign_out()
        return jsonify({'message': 'Signout successful'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500


def get_current_user():
    """Get current authenticated user"""
    try:
        auth_header = request.headers.get('Authorization')
        
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'No authorization token provided'}), 401

        token = auth_header.split(' ')[1]
        supabase = current_app.config['supabase']
        
        response = supabase.auth.get_user(token)

        if response.user:
            return jsonify({
                'user': {
                    'id': response.user.id,
                    'email': response.user.email
                }
            }), 200
        else:
            return jsonify({'error': 'User not found'}), 401

    except Exception as e:
        return jsonify({'error': str(e)}), 500
