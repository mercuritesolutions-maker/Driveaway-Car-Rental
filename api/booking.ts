import { Resend } from 'resend';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, phone, pickupDate, returnDate, vehicle, withDriver, message } = req.body;

    // Validate required fields
    if (!name || !phone || !pickupDate || !vehicle) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const htmlContent = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #111827;">
        <h2 style="color: #2563eb; border-bottom: 2px solid #F8FAFC; padding-bottom: 10px;">New Booking Request</h2>
        <p>You have received a new booking request from your website.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Name:</strong></td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${name}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Phone:</strong></td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${phone}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Vehicle:</strong></td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${vehicle}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Pickup Date & Time:</strong></td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${pickupDate}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Return Date & Time:</strong></td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${returnDate || 'Not specified'}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>With Driver:</strong></td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${withDriver}</td></tr>
          <tr><td style="padding: 10px;"><strong>Special Requests:</strong></td><td style="padding: 10px;">${message || 'None'}</td></tr>
        </table>
      </div>
    `;

    const data = await resend.emails.send({
      from: 'Driveaway Car Rental <onboarding@resend.dev>', // Keep onboarding@resend.dev unless user verifies domain in Resend
      to: 'le.advena08@gmail.com', // Target email
      subject: `New Booking Request: ${name} - ${vehicle}`,
      html: htmlContent,
    });

    if (data.error) {
      console.error("Resend API Error:", data.error);
      return res.status(500).json({ error: data.error.message });
    }

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Server Error processing booking:", error);
    return res.status(500).json({ error: 'Failed to process booking' });
  }
}
