import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  // Server-side validation
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Name is required.' });
  }
  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    return res.status(400).json({ error: 'A valid email is required.' });
  }
  if (!message || message.trim().length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters.' });
  }

  // Read credentials from environment variables (set in Vercel dashboard)
  const smtpEmail = process.env.SMTP_EMAIL;
  const rawSmtpPassword = process.env.SMTP_APP_PASSWORD;

  if (!smtpEmail || !rawSmtpPassword) {
    console.error('SMTP credentials are not configured.');
    return res.status(500).json({ error: 'Server email configuration error.' });
  }

  // Clean the app password by removing any spaces Google might have shown
  const smtpPassword = rawSmtpPassword.replace(/\s+/g, '');

  // Create transporter with explicit host & port (more reliable than 'service: gmail' on Vercel)
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: smtpEmail,
      pass: smtpPassword,
    },
  });

  // Email content
  const mailOptions = {
    from: `"Portfolio Contact" <${smtpEmail}>`,
    to: smtpEmail,
    replyTo: email,
    subject: `Portfolio Contact: ${name}`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0f; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b;">
        <div style="background: linear-gradient(135deg, #06b6d4, #6366f1); padding: 28px 32px;">
          <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 700;">New Portfolio Message</h1>
        </div>
        <div style="padding: 28px 32px;">
          <div style="margin-bottom: 20px;">
            <p style="color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 4px;">From</p>
            <p style="color: #f1f5f9; font-size: 16px; margin: 0; font-weight: 600;">${name}</p>
          </div>
          <div style="margin-bottom: 20px;">
            <p style="color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 4px;">Email</p>
            <p style="color: #38bdf8; font-size: 16px; margin: 0;"><a href="mailto:${email}" style="color: #38bdf8; text-decoration: none;">${email}</a></p>
          </div>
          <div style="margin-bottom: 8px;">
            <p style="color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 8px;">Message</p>
            <div style="background: #111827; border-radius: 8px; padding: 16px; border: 1px solid #1e293b;">
              <p style="color: #e2e8f0; font-size: 15px; margin: 0; line-height: 1.7; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        </div>
        <div style="padding: 16px 32px; border-top: 1px solid #1e293b;">
          <p style="color: #475569; font-size: 12px; margin: 0;">Sent from your portfolio contact form</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Email send error:', error);
    return res.status(500).json({ error: 'Failed to send email. Please try again later.' });
  }
}
