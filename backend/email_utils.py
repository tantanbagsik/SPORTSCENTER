import smtplib
import ssl
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from config import (
    SMTP_HOST, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD,
    NOTIFICATION_EMAIL, SITE_NAME, SITE_URL
)


def send_reservation_email(reservation_data):
    subject = f"New Reservation #{reservation_data['id']} - {reservation_data['sport']}"

    body = f"""
New Reservation Received!
━━━━━━━━━━━━━━━━━━━━━━━━━

Reservation ID: #{reservation_data['id']}
Status: {reservation_data['status']}
Date: {reservation_data['date']}
Time: {reservation_data['start_time']} - {reservation_data['end_time']}
Duration: {reservation_data['duration_hours']} hour(s)

Sport: {reservation_data['sport']}
Court: {reservation_data.get('court', 'Not assigned')}
Total Price: ₱{reservation_data['total_price']}

Customer: {reservation_data['customer_name']}
Email: {reservation_data['customer_email']}
Phone: {reservation_data.get('customer_phone', 'N/A')}
Notes: {reservation_data.get('notes', 'None')}

━━━━━━━━━━━━━━━━━━━━━━━━━
{SITE_NAME} | {SITE_URL}
    """.strip()

    to_emails = [NOTIFICATION_EMAIL]
    if reservation_data.get("customer_email"):
        to_emails.append(reservation_data["customer_email"])

    return _send_email(subject, body, to_emails)


def send_walkin_email(guest_data):
    subject = f"Walk-in Guest: {guest_data['guest_name']} - {guest_data['sport']}"

    body = f"""
New Walk-in Guest!
━━━━━━━━━━━━━━━━━━━━━━━━━

Guest Name: {guest_data['guest_name']}
Phone: {guest_data.get('phone', 'N/A')}
Sport: {guest_data['sport']}
Court: {guest_data.get('court', 'Not assigned')}
Price per Hour: ₱{guest_data['price_per_hour']}
Duration: {guest_data['duration_hours']} hour(s)
Total: ₱{guest_data['total_price']}
Checked In: {guest_data['checked_in_at']}

━━━━━━━━━━━━━━━━━━━━━━━━━
{SITE_NAME} | {SITE_URL}
    """.strip()

    return _send_email(subject, body, [NOTIFICATION_EMAIL])


def send_checkout_email(guest_data):
    subject = f"Check-out: {guest_data['guest_name']} - {guest_data['sport']}"

    body = f"""
Guest Checked Out!
━━━━━━━━━━━━━━━━━━━━━━━━━

Guest Name: {guest_data['guest_name']}
Sport: {guest_data['sport']}
Checked In: {guest_data['checked_in_at']}
Checked Out: {guest_data['checked_out_at']}
Duration: {guest_data['duration_hours']} hour(s)
Total Paid: ₱{guest_data['total_price']}

━━━━━━━━━━━━━━━━━━━━━━━━━
{SITE_NAME} | {SITE_URL}
    """.strip()

    return _send_email(subject, body, [NOTIFICATION_EMAIL])


def _send_email(subject, body, to_emails):
    if not SMTP_USERNAME or not SMTP_PASSWORD:
        print("Email not configured. Set SMTP_USERNAME and SMTP_PASSWORD.")
        return False

    try:
        msg = MIMEMultipart("alternative")
        msg["From"] = SMTP_USERNAME
        msg["To"] = ", ".join(to_emails)
        msg["Subject"] = f"{SITE_NAME} - {subject}"

        html_body = body.replace("\n", "<br>")
        html = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #1a3c6e; padding: 20px; border-radius: 10px 10px 0 0; text-align: center;">
                <h1 style="color: #e63946; margin: 0;">3D&S Sports Center</h1>
            </div>
            <div style="background: #f9fafb; padding: 20px; border-radius: 0 0 10px 10px; border: 1px solid #e5e7eb;">
                <pre style="font-family: monospace; white-space: pre-wrap; color: #374151; line-height: 1.6;">{body}</pre>
            </div>
            <div style="text-align: center; padding: 10px; color: #9ca3af; font-size: 12px;">
                <p>{SITE_NAME} | <a href="{SITE_URL}" style="color: #1a3c6e;">{SITE_URL}</a></p>
            </div>
        </div>
        """

        part1 = MIMEText(body, "plain")
        part2 = MIMEText(html, "html")
        msg.attach(part1)
        msg.attach(part2)

        context = ssl.create_default_context()
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls(context=context)
            server.login(SMTP_USERNAME, SMTP_PASSWORD)
            server.sendmail(SMTP_USERNAME, to_emails, msg.as_string())

        print(f"Email sent to: {', '.join(to_emails)}")
        return True

    except Exception as e:
        print(f"Failed to send email: {e}")
        return False
