from dotenv import load_dotenv
from flask import Flask, render_template, request, jsonify
from flask_mail import Mail, Message
import requests
import os
import json
import re
import hmac
from functools import wraps
from urllib.parse import quote
from datetime import datetime as dt

load_dotenv()

app = Flask(__name__)

# Email Configuration
app.config['MAIL_SERVER'] = os.environ.get('MAIL_SERVER', 'smtp.gmail.com')
app.config['MAIL_PORT'] = int(os.environ.get('MAIL_PORT', 587))
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USE_SSL'] = False
app.config['MAIL_USERNAME'] = os.environ.get('MAIL_USERNAME', 'your-email@gmail.com')
app.config['MAIL_PASSWORD'] = os.environ.get('MAIL_PASSWORD', 'your-app-password')
app.config['MAIL_DEFAULT_SENDER'] = os.environ.get('MAIL_DEFAULT_SENDER', 'Dental Syndicate <your-email@gmail.com>')

# Initialize Flask-Mail
mail = Mail(app)

# The admin endpoints expose patient details, so they only answer when ADMIN_TOKEN is set
# and the request sends the same value in an X-Admin-Token header. Without it they return 404.
ADMIN_TOKEN = os.environ.get('ADMIN_TOKEN', '')


def admin_only(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        sent = request.headers.get('X-Admin-Token', '')
        if not ADMIN_TOKEN or not hmac.compare_digest(sent, ADMIN_TOKEN):
            return jsonify({'error': 'Not found'}), 404
        return view(*args, **kwargs)
    return wrapper


# Appointment storage file
APPOINTMENTS_FILE = 'appointments.json'

# Helper functions for appointment management
def load_appointments():
    """Load appointments from JSON file"""
    try:
        if os.path.exists(APPOINTMENTS_FILE):
            with open(APPOINTMENTS_FILE, 'r') as f:
                return json.load(f)
        return []
    except Exception as e:
        print(f"Error loading appointments: {e}")
        return []

def save_appointment(appointment_data):
    """Save appointment to JSON file"""
    try:
        appointments = load_appointments()
        appointment_data['id'] = len(appointments) + 1
        appointment_data['created_at'] = dt.now().isoformat()
        appointment_data['source'] = 'calendly'
        appointments.append(appointment_data)
        
        with open(APPOINTMENTS_FILE, 'w') as f:
            json.dump(appointments, f, indent=2)
        return True
    except Exception as e:
        print(f"Error saving appointment: {e}")
        return False

def send_appointment_list_email(recipient_email, appointments):
    """Send appointment list via email"""
    try:
        msg = Message(
            subject='Appointment List - Dental Syndicate',
            recipients=[recipient_email]
        )
        
        # Create HTML email content
        html_content = render_template('email/appointment_list.html', appointments=appointments)
        msg.html = html_content
        
        # Create plain text version
        text_content = f"""Appointment List - Dental Syndicate

Total Appointments: {len(appointments)}

"""
        
        for i, apt in enumerate(appointments, 1):
            text_content += f"""{i}. {apt.get('name', 'N/A')}
   Email: {apt.get('email', 'N/A')}
   Phone: {apt.get('phone', 'N/A')}
   Date: {apt.get('date', 'N/A')}
   Time: {apt.get('time', 'N/A')}
   Service: {apt.get('service', 'N/A')}
   Created: {apt.get('created_at', 'N/A')}

"""
        
        msg.body = text_content
        
        mail.send(msg)
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False

# WhatsApp notifications to reception through CallMeBot (https://www.callmebot.com).
# The reception phone activates CallMeBot once and receives an API key.
CALLMEBOT_API_KEY = os.environ.get('CALLMEBOT_API_KEY', '')
RECEPTION_WHATSAPP = os.environ.get('RECEPTION_WHATSAPP', '+923314864899')
CLINIC_ADDRESS = '131-BWD, Fourth Floor, Commercial Broadway, DHA Phase 8, Lahore'


def whatsapp_number(phone):
    """Turn a Pakistani or international phone number into wa.me digits, e.g. 0300 1234567 -> 923001234567"""
    digits = re.sub(r'\D', '', phone or '')
    if digits.startswith('00'):
        digits = digits[2:]
    elif digits.startswith('0'):
        digits = '92' + digits[1:]
    elif len(digits) == 10 and digits.startswith('3'):
        digits = '92' + digits
    return digits if 10 <= len(digits) <= 15 else ''


def send_whatsapp_to_reception(text):
    """Send a WhatsApp message to the reception phone. Returns whether CallMeBot accepted it."""
    if not CALLMEBOT_API_KEY:
        print('CALLMEBOT_API_KEY is not set, so the booking was not sent to reception')
        return False
    try:
        response = requests.get(
            'https://api.callmebot.com/whatsapp.php',
            params={'phone': RECEPTION_WHATSAPP, 'text': text, 'apikey': CALLMEBOT_API_KEY},
            timeout=15,
        )
        body = response.text
        if response.ok and 'error' not in body.lower():
            return True
        print(f'CallMeBot did not accept the message: HTTP {response.status_code} {body[:300]}')
    except Exception as e:
        print(f'Error sending WhatsApp to reception: {e}')
    return False


@app.route('/api/appointment', methods=['POST'])
def appointment():
    try:
        form = {k: (request.form.get(k) or '').strip() for k in ['name', 'email', 'phone', 'date', 'time', 'service', 'message']}
        if not all(form[k] for k in ['name', 'email', 'phone', 'date', 'time', 'service']):
            return jsonify({'success': False, 'message': 'Please fill in all required fields.'}), 400

        patient_number = whatsapp_number(form['phone'])
        if not patient_number:
            return jsonify({'success': False, 'message': 'Please enter a valid phone number.'}), 400
        try:
            pretty_date = dt.strptime(form['date'], '%Y-%m-%d').strftime('%A, %d %B %Y')
        except ValueError:
            return jsonify({'success': False, 'message': 'Please choose a valid date.'}), 400

        first_name = form['name'].split()[0]
        # The confirmation the receptionist sends with one tap. The date and time are the patient's own choice,
        # written into the link, so the receptionist accepts them as they are.
        confirmation = (
            f"Hello {first_name}, your appointment at Dental Syndicate is confirmed.\n\n"
            f"Date: {pretty_date}\n"
            f"Time: {form['time']}\n"
            f"Service: {form['service']}\n\n"
            f"Address: {CLINIC_ADDRESS}\n"
            f"If you need to change it, please reply to this message."
        )
        accept_link = f"https://wa.me/{patient_number}?text={quote(confirmation)}"

        reception_message = (
            f"*New appointment request*\n\n"
            f"Name: {form['name']}\n"
            f"Phone: {form['phone']}\n"
            f"Email: {form['email']}\n"
            f"Service: {form['service']}\n"
            f"Date: {pretty_date}\n"
            f"Time: {form['time']}\n"
            f"Message: {form['message'] or 'None'}\n\n"
            f"*To accept*, tap this link and press Send. It opens a chat with the patient with the confirmation written:\n"
            f"{accept_link}"
        )

        if not send_whatsapp_to_reception(reception_message):
            return jsonify({'success': False, 'message': 'We could not send your request automatically.'}), 502

        return jsonify({'success': True, 'message': 'Appointment request received. We will confirm on WhatsApp.'})

    except Exception as e:
        print(f"Error processing appointment: {str(e)}")
        return jsonify({'success': False, 'message': 'An error occurred. Please try again.'}), 500

@app.route('/api/calendly-webhook', methods=['POST'])
def calendly_webhook():
    """Handle Calendly webhook for new appointments"""
    try:
        data = request.get_json()
        
        # Extract appointment data from Calendly webhook
        if data and data.get('event') == 'invitee.created':
            payload = data.get('payload', {})
            
            appointment_data = {
                'name': payload.get('name', ''),
                'email': payload.get('email', ''),
                'phone': payload.get('text_reminder_number', ''),
                'date': payload.get('scheduled_event', {}).get('start_time', ''),
                'time': payload.get('scheduled_event', {}).get('start_time', ''),
                'service': payload.get('scheduled_event', {}).get('name', 'Consultation'),
                'calendly_uri': payload.get('uri', ''),
                'status': 'scheduled'
            }
            
            # Save appointment to local storage
            if save_appointment(appointment_data):
                print(f"New Calendly appointment saved: {appointment_data['name']}")
            
        return jsonify({'status': 'success'}), 200
    except Exception as e:
        print(f"Error processing Calendly webhook: {e}")
        return jsonify({'status': 'error', 'message': str(e)}), 400

@app.route('/api/admin/send-appointment-list', methods=['POST'])
@admin_only
def send_appointment_list():
    """Send appointment list via email"""
    try:
        email = request.form.get('email')
        if not email:
            return jsonify({'success': False, 'message': 'Email address is required'})
        
        appointments = load_appointments()
        
        if send_appointment_list_email(email, appointments):
            return jsonify({
                'success': True, 
                'message': f'Appointment list sent successfully to {email}'
            })
        else:
            return jsonify({
                'success': False, 
                'message': 'Failed to send email. Please check email configuration.'
            })
    except Exception as e:
        return jsonify({'success': False, 'message': f'Error: {str(e)}'})

@app.route('/api/appointments')
@admin_only
def api_appointments():
    """API endpoint to get appointments as JSON"""
    appointments = load_appointments()
    return jsonify(appointments)

if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=int(os.environ.get('PORT', 8000)))