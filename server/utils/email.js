const nodemailer = require('nodemailer');

/**
 * Create a reusable transporter. Returns null if SMTP is not configured.
 */
const createTransporter = () => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('[Email] SMTP not configured — emails will be skipped.');
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const transporter = createTransporter();

/**
 * Generic email sender with graceful fallback.
 */
const sendEmail = async ({ to, subject, html }) => {
  if (!transporter) {
    console.log(`[Email] Would have sent to ${to}: ${subject}`);
    return;
  }

  try {
    await transporter.sendMail({
      from: `"CampusMart" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`[Email] Sent to ${to}: ${subject}`);
  } catch (err) {
    console.error(`[Email] Failed to send to ${to}:`, err.message);
  }
};

/**
 * Send welcome email on registration.
 */
const sendWelcomeEmail = async (user) => {
  await sendEmail({
    to: user.email,
    subject: 'Welcome to CampusMart! 🎒',
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #1a237e, #283593); padding: 32px; border-radius: 12px 12px 0 0;">
          <h1 style="color: #fff; margin: 0;">Welcome to CampusMart!</h1>
        </div>
        <div style="padding: 24px; background: #f5f5f5; border-radius: 0 0 12px 12px;">
          <p>Hey <strong>${user.name}</strong>,</p>
          <p>Your account has been created successfully. You can now:</p>
          <ul>
            <li>📦 List items you no longer need</li>
            <li>🔍 Browse items from fellow students</li>
            <li>💬 Express interest and connect with sellers</li>
          </ul>
          <p>Happy trading!</p>
          <p style="color: #666;">— The CampusMart Team</p>
        </div>
      </div>
    `,
  });
};

/**
 * Notify seller when a buyer expresses interest.
 */
const sendInterestNotification = async (seller, buyer, listing) => {
  await sendEmail({
    to: seller.email,
    subject: `Someone is interested in your "${listing.title}"! 🎉`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #1a237e, #283593); padding: 32px; border-radius: 12px 12px 0 0;">
          <h1 style="color: #fff; margin: 0;">New Interest!</h1>
        </div>
        <div style="padding: 24px; background: #f5f5f5; border-radius: 0 0 12px 12px;">
          <p>Hey <strong>${seller.name}</strong>,</p>
          <p><strong>${buyer.name}</strong> is interested in your listing:</p>
          <div style="background: #fff; padding: 16px; border-radius: 8px; border-left: 4px solid #ffb300;">
            <strong>${listing.title}</strong><br/>
            <span style="color: #1a237e; font-size: 18px;">₹${listing.price}</span>
          </div>
          <p>Contact them at: <strong>${buyer.phone || 'Not provided'}</strong></p>
          <p style="color: #666;">— CampusMart</p>
        </div>
      </div>
    `,
  });
};

/**
 * Send confirmation to buyer with seller contact.
 */
const sendBuyerConfirmation = async (buyer, seller, listing) => {
  await sendEmail({
    to: buyer.email,
    subject: `You expressed interest in "${listing.title}" 📬`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #1a237e, #283593); padding: 32px; border-radius: 12px 12px 0 0;">
          <h1 style="color: #fff; margin: 0;">Interest Confirmed!</h1>
        </div>
        <div style="padding: 24px; background: #f5f5f5; border-radius: 0 0 12px 12px;">
          <p>Hey <strong>${buyer.name}</strong>,</p>
          <p>You've expressed interest in:</p>
          <div style="background: #fff; padding: 16px; border-radius: 8px; border-left: 4px solid #ffb300;">
            <strong>${listing.title}</strong><br/>
            <span style="color: #1a237e; font-size: 18px;">₹${listing.price}</span>
          </div>
          <p>Seller: <strong>${seller.name}</strong></p>
          <p>Contact: <strong>${seller.phone || 'Not provided'}</strong></p>
          <p>Hostel: <strong>${seller.hostel || 'Not specified'}</strong></p>
          <p style="color: #666;">— CampusMart</p>
        </div>
      </div>
    `,
  });
};

module.exports = {
  sendWelcomeEmail,
  sendInterestNotification,
  sendBuyerConfirmation,
};
