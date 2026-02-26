import smtplib
from email.message import EmailMessage
from celery import shared_task
import logging
import os

logger = logging.getLogger(__name__)

@shared_task(name="send_booking_confirmation_email")
def send_booking_confirmation_email(email_to: str, event_title: str, seat_number: str):
    """
    Sends a real booking confirmation email via SMTP.
    """
    smtp_host = os.getenv("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", "465"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")

    if not smtp_user or not smtp_pass:
        logger.warning("SMTP credentials not set. Falling back to simulation.")
        logger.info(f"SIMULATION: Email to {email_to} for {event_title} seat {seat_number}")
        return "Simulated"

    try:
        msg = EmailMessage()
        msg.set_content(f"""
        Congratulations!
        
        Your booking for '{event_title}' is confirmed.
        Seat Reserved: {seat_number}
        
        Thank you for choosing LuxeTickets!
        """)
        
        msg['Subject'] = f'Booking Confirmed: {event_title}'
        msg['From'] = f"LuxeTickets <{smtp_user}>"
        msg['To'] = email_to

        with smtplib.SMTP_SSL(smtp_host, smtp_port) as server:
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)
            
        logger.info(f"Real email sent successfully to {email_to}")
        return "Success"
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        return "Failed"
