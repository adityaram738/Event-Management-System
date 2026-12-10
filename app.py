import os
from functools import wraps
from flask import Flask, render_template, request, jsonify, session
import mysql.connector
from mysql.connector import Error
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__, template_folder='templates', static_folder='static')
app.secret_key = os.environ.get('FLASK_SECRET_KEY', 'eventhub_dbms_secret_key_2026')

DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',
    'password': os.environ.get('MYSQL_PASSWORD', 'your_mysql_password'),
    'database': 'eventhub_db'
}

def get_db():
    return mysql.connector.connect(**DB_CONFIG)

def seed_default_admin():
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT admin_id FROM Admin LIMIT 1")
        if not cursor.fetchone():
            hashed = generate_password_hash('admin123')
            cursor.execute(
                "INSERT INTO Admin (name, email, password_hash) VALUES (%s, %s, %s)",
                ('EventHub Admin', 'admin@eventhub.edu', hashed)
            )
            conn.commit()
        cursor.close()
        conn.close()
    except Error as e:
        print(f"[DB Warning] Could not seed admin yet: {e}")

def student_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if 'student_id' not in session:
            return jsonify({'success': False, 'message': 'Unauthorized. Please log in.'}), 401
        return f(*args, **kwargs)
    return decorated

def admin_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if 'admin_id' not in session:
            return jsonify({'success': False, 'message': 'Admin access required.'}), 401
        return f(*args, **kwargs)
    return decorated

@app.route('/')
@app.route('/index.html')
def index():
    return render_template('index.html')

@app.route('/login.html')
def login_page():
    return render_template('login.html')

@app.route('/register.html')
def register_page():
    return render_template('register.html')

@app.route('/admin-login.html')
def admin_login_page():
    return render_template('admin-login.html')

@app.route('/explore_events.html')
def explore_events_page():
    return render_template('explore_events.html')

@app.route('/event_details.html')
def event_details_page():
    return render_template('event_details.html')

@app.route('/student_dashboard.html')
def student_dashboard_page():
    return render_template('student_dashboard.html')

@app.route('/my_registrations.html')
def my_registrations_page():
    return render_template('my_registrations.html')

@app.route('/student_profile.html')
def student_profile_page():
    return render_template('student_profile.html')

@app.route('/admin_dashboard.html')
def admin_dashboard_page():
    return render_template('admin_dashboard.html')

@app.route('/create_event.html')
def create_event_page():
    return render_template('create_event.html')

@app.route('/manage_events.html')
def manage_events_page():
    return render_template('manage_events.html')

@app.route('/manage_registrations.html')
def manage_registrations_page():
    return render_template('manage_registrations.html')

@app.route('/reports_analytics.html')
def reports_analytics_page():
    return render_template('reports_analytics.html')

@app.route('/admin_settings.html')
def admin_settings_page():
    return render_template('admin_settings.html')

@app.route('/api/register', methods=['POST'])
def api_register():
    data = request.get_json()
    name = data.get('fullName', '').strip()
    usn = data.get('usn', '').strip().upper()
    department = data.get('department', '').strip()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    if not all([name, usn, department, email, password]):
        return jsonify({'success': False, 'message': 'All fields are required.'}), 400

    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT customer_id FROM Customer WHERE email = %s OR usn = %s", (email, usn))
        if cursor.fetchone():
            return jsonify({'success': False, 'message': 'Email or USN is already registered.'}), 409

        hashed_pw = generate_password_hash(password)
        cursor.execute(
            "INSERT INTO Customer (name, usn, department, email, password_hash) VALUES (%s, %s, %s, %s, %s)",
            (name, usn, department, email, hashed_pw)
        )
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'message': 'Account created successfully! Redirecting to login...'})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.get_json()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM Customer WHERE email = %s", (email,))
        user = cursor.fetchone()
        cursor.close()
        conn.close()

        if user and check_password_hash(user['password_hash'], password):
            session.clear()
            session['student_id'] = user['customer_id']
            session['student_name'] = user['name']
            session['student_email'] = user['email']
            return jsonify({
                'success': True,
                'message': 'Sign-in successful!',
                'user': {
                    'name': user['name'],
                    'usn': user['usn'],
                    'department': user['department'],
                    'email': user['email']
                }
            })
        return jsonify({'success': False, 'message': 'Invalid email or password.'}), 401
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/admin/login', methods=['POST'])
def api_admin_login():
    data = request.get_json()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM Admin WHERE email = %s", (email,))
        admin = cursor.fetchone()
        cursor.close()
        conn.close()

        if admin and check_password_hash(admin['password_hash'], password):
            session.clear()
            session['admin_id'] = admin['admin_id']
            session['admin_name'] = admin['name']
            return jsonify({'success': True, 'message': 'Admin sign-in successful!'})
        return jsonify({'success': False, 'message': 'Invalid admin credentials.'}), 401
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/logout', methods=['POST'])
def api_logout():
    session.clear()
    return jsonify({'success': True})

@app.route('/api/events', methods=['GET'])
def api_get_events():
    include_drafts = request.args.get('all') == 'true' and 'admin_id' in session
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        query = """
            SELECT e.event_id, e.title, e.category, e.description,
                   DATE_FORMAT(e.date, '%Y-%m-%d') AS date,
                   DATE_FORMAT(e.date, '%d %M %Y') AS formatted_date,
                   e.event_time, e.fee, e.status,
                   v.venue_id, IFNULL(v.name, 'Main Auditorium') AS venue_name,
                   IFNULL(v.capacity, 100) AS capacity,
                   (SELECT COUNT(*) FROM Booking b WHERE b.event_id = e.event_id AND b.status != 'Cancelled') AS registered_count
            FROM Event e
            LEFT JOIN Venue v ON e.venue_id = v.venue_id
        """
        if not include_drafts:
            query += " WHERE e.status = 'Published'"
        query += " ORDER BY e.date ASC"
        cursor.execute(query)
        events = cursor.fetchall()
        for ev in events:
            ev['fee'] = float(ev['fee'] or 0)
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'events': events})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/events/<int:event_id>', methods=['GET'])
def api_get_single_event(event_id):
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("""
            SELECT e.event_id, e.title, e.category, e.description,
                   DATE_FORMAT(e.date, '%d %M %Y') AS formatted_date,
                   e.event_time, e.fee, e.status,
                   IFNULL(v.name, 'Main Auditorium') AS venue_name,
                   IFNULL(v.capacity, 100) AS capacity
            FROM Event e
            LEFT JOIN Venue v ON e.venue_id = v.venue_id
            WHERE e.event_id = %s
        """, (event_id,))
        event = cursor.fetchone()
        cursor.close()
        conn.close()
        if not event:
            return jsonify({'success': False, 'message': 'Event not found'}), 404
        event['fee'] = float(event['fee'] or 0)
        return jsonify({'success': True, 'event': event})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/events', methods=['POST'])
@admin_required
def api_create_event():
    data = request.get_json()
    title = data.get('title', '').strip()
    category = data.get('category', 'TECHNOLOGY').strip().upper()
    description = data.get('description', '').strip()
    date = data.get('date')
    event_time = data.get('event_time', '10:00 AM').strip()
    deadline = data.get('registration_deadline') or date
    venue_name = data.get('venue', 'Main Auditorium').strip()
    status = data.get('status', 'Published')
    fee = float(data.get('fee', 0) or 0)

    if not title or not date:
        return jsonify({'success': False, 'message': 'Event title and date are required.'}), 400

    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT venue_id FROM Venue WHERE name = %s", (venue_name,))
        venue = cursor.fetchone()
        if venue:
            venue_id = venue['venue_id']
        else:
            cursor.execute("INSERT INTO Venue (name, location, capacity) VALUES (%s, %s, %s)", (venue_name, 'Campus', 150))
            venue_id = cursor.lastrowid

        cursor.execute("""
            INSERT INTO Event (title, category, description, date, event_time, registration_deadline, venue_id, fee, status)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, (title, category, description, date, event_time, deadline, venue_id, fee, status))
        conn.commit()
        new_id = cursor.lastrowid
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'message': f'Event "{title}" created successfully!', 'event_id': new_id})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/events/<int:event_id>', methods=['PUT'])
@admin_required
def api_update_event(event_id):
    data = request.get_json()
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            UPDATE Event
            SET title = %s, category = %s, date = %s, status = %s
            WHERE event_id = %s
        """, (data.get('title'), data.get('category'), data.get('date'), data.get('status'), event_id))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'message': 'Event updated successfully.'})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/events/<int:event_id>', methods=['DELETE'])
@admin_required
def api_delete_event(event_id):
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM Event WHERE event_id = %s", (event_id,))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'message': 'Event deleted.'})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/bookings', methods=['POST'])
@student_required
def api_book_event():
    data = request.get_json()
    event_id = data.get('event_id')
    student_id = session['student_id']

    try:
        conn = get_db()
        cursor = conn.cursor()
        args = [event_id, student_id, '']
        result_args = cursor.callproc('RegisterStudentForEvent', args)
        outcome = result_args[2]
        conn.commit()
        cursor.close()
        conn.close()

        if outcome == 'SUCCESS':
            return jsonify({'success': True, 'message': 'Successfully registered for the event!'})
        elif outcome == 'ALREADY_REGISTERED':
            return jsonify({'success': False, 'message': 'You are already registered for this event.'}), 409
        elif outcome == 'EVENT_FULL':
            return jsonify({'success': False, 'message': 'Sorry, this event has reached venue capacity.'}), 400
        return jsonify({'success': False, 'message': 'Registration failed.'}), 400
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/student/bookings', methods=['GET'])
@student_required
def api_student_bookings():
    student_id = session['student_id']
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("""
            SELECT b.booking_id, b.status, DATE_FORMAT(b.booking_date, '%d %M %Y') AS booking_date,
                   e.event_id, e.title, e.category, DATE_FORMAT(e.date, '%d %M %Y') AS event_date,
                   e.event_time, IFNULL(v.name, 'Main Auditorium') AS venue_name,
                   IFNULL(p.amount, 0) AS amount_paid
            FROM Booking b
            JOIN Event e ON b.event_id = e.event_id
            LEFT JOIN Venue v ON e.venue_id = v.venue_id
            LEFT JOIN Payment p ON p.booking_id = b.booking_id
            WHERE b.customer_id = %s
            ORDER BY b.booking_id DESC
        """, (student_id,))
        bookings = cursor.fetchall()
        for b in bookings:
            b['amount_paid'] = float(b['amount_paid'])
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'bookings': bookings})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/student/profile', methods=['GET', 'PUT'])
@student_required
def api_student_profile():
    student_id = session['student_id']
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        if request.method == 'GET':
            cursor.execute("SELECT customer_id, name, usn, department, email FROM Customer WHERE customer_id = %s", (student_id,))
            profile = cursor.fetchone()
            cursor.close()
            conn.close()
            return jsonify({'success': True, 'profile': profile})

        data = request.get_json()
        cursor.execute("""
            UPDATE Customer SET name = %s, usn = %s, department = %s, email = %s
            WHERE customer_id = %s
        """, (data.get('fullName'), data.get('usn'), data.get('department'), data.get('email'), student_id))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'message': 'Profile updated in MySQL!'})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/admin/registrations', methods=['GET'])
@admin_required
def api_admin_registrations():
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("""
            SELECT b.booking_id, b.status, DATE_FORMAT(b.booking_date, '%Y-%m-%d') AS booking_date,
                   c.name AS student_name, c.usn, c.email, c.department,
                   e.title AS event_title
            FROM Booking b
            JOIN Customer c ON b.customer_id = c.customer_id
            JOIN Event e ON b.event_id = e.event_id
            ORDER BY b.booking_id DESC
        """)
        rows = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'registrations': rows})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/admin/registrations/<int:booking_id>', methods=['PUT'])
@admin_required
def api_update_registration_status(booking_id):
    data = request.get_json()
    new_status = data.get('status')
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("UPDATE Booking SET status = %s WHERE booking_id = %s", (new_status, booking_id))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'message': 'Registration status updated.'})
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/admin/analytics', methods=['GET'])
@admin_required
def api_admin_analytics():
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT COUNT(*) AS total_registrations FROM Booking WHERE status != 'Cancelled'")
        regs = cursor.fetchone()['total_registrations']
        cursor.execute("SELECT COUNT(*) AS total_events FROM Event")
        events = cursor.fetchone()['total_events']
        cursor.execute("SELECT COUNT(*) AS total_students FROM Customer")
        students = cursor.fetchone()['total_students']
        cursor.execute("SELECT IFNULL(SUM(amount), 0) AS total_revenue FROM Payment WHERE payment_status = 'Completed'")
        revenue = float(cursor.fetchone()['total_revenue'])
        cursor.close()
        conn.close()
        return jsonify({
            'success': True,
            'metrics': {
                'registrations': regs,
                'events': events,
                'students': students,
                'revenue': revenue
            }
        })
    except Error as e:
        return jsonify({'success': False, 'message': str(e)}), 500

if __name__ == '__main__':
    seed_default_admin()
    app.run(debug=True, port=5000)
