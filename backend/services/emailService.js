const nodemailer = require('nodemailer');

// Check if SMTP or Formspree are available
const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER || process.env.SMTP_EMAIL || '';
const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS || process.env.EMAIL_PASSWORD || process.env.SMTP_PASSWORD || '';
const hasSmtpCredentials = Boolean(smtpUser && smtpPass);
const useFormspree = !!(process.env.FORMSPREE_URL || process.env.FORMSPREE_FORM_ID);

const senderEmail = process.env.EMAIL_FROM || process.env.SENDER_EMAIL || process.env.ADMIN_EMAIL || 'eroots2025@gmail.com';
const senderName = process.env.EMAIL_FROM_NAME || 'Eroots Technology';

// Email configuration for SMTP (fallback for local development)
const emailConfig = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
};

// Create transporter (only if SMTP is configured)
let transporter;
if (hasSmtpCredentials) {
  try {
    transporter = nodemailer.createTransport(emailConfig);
    // Verify connection configuration
    transporter.verify((error) => {
      if (error) {
        console.error('❌ SMTP Email service error:', error.message);
      } else {
        console.log('✅ SMTP Email service ready: Successfully connected to SMTP server');
      }
    });
  } catch (err) {
    console.error('❌ Failed to initialize SMTP:', err.message);
  }
}

const formspreeUrl = process.env.FORMSPREE_URL || (process.env.FORMSPREE_FORM_ID ? `https://formspree.io/f/${process.env.FORMSPREE_FORM_ID}` : null);
if (useFormspree && formspreeUrl) {
  console.log(`✅ Formspree configured for email delivery (URL: ${formspreeUrl})`);
}

// Helper function to send email via SMTP or Formspree with cascading fallbacks
const sendEmail = async (mailOptions) => {
  const errors = [];
  const senderAddr = mailOptions.from ? mailOptions.from.replace(/^".*" <(.*)>$/, '$1') : senderEmail;

  // 1. Try SMTP
  if (hasSmtpCredentials && transporter) {
    try {
      console.log(`📡 Attempting to send email via SMTP to: ${mailOptions.to}`);
      const result = await transporter.sendMail({
        from: mailOptions.from || `"${senderName}" <${senderEmail}>`,
        to: mailOptions.to,
        subject: mailOptions.subject,
        html: mailOptions.html,
      });
      console.log(`✅ Email sent successfully via SMTP. Message ID: ${result.messageId}`);
      return { success: true, provider: 'SMTP', messageId: result.messageId };
    } catch (error) {
      console.error('❌ SMTP delivery failed:', error.message);
      errors.push({ provider: 'SMTP', error: error.message });
    }
  }

  // 2. Try Formspree fallback
  if (useFormspree && formspreeUrl) {
    try {
      console.log(`📡 Attempting to send email via Formspree to: ${mailOptions.to}`);
      const response = await fetch(formspreeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: senderName,
          email: senderAddr,
          _to: mailOptions.to,
          subject: mailOptions.subject,
          message: mailOptions.subject,
          htmlContent: mailOptions.html,
          _replyto: senderAddr,
        }),
      });

      if (response.ok) {
        console.log(`✅ Email sent successfully via Formspree.`);
        return { success: true, provider: 'Formspree' };
      } else {
        const errorText = await response.text();
        console.error('❌ Formspree delivery failed status:', response.status, errorText);
        errors.push({ provider: 'Formspree', error: `Status ${response.status}: ${errorText}` });
      }
    } catch (error) {
      console.error('❌ Formspree delivery failed:', error.message);
      errors.push({ provider: 'Formspree', error: error.message });
    }
  }

  // 3. Console Log Fallback (so the app never loses the email data and doesn't crash)
  console.log('\n========================================================================');
  console.warn('⚠️  ALL CONFIGURED EMAIL PROVIDERS FAILED OR NO PROVIDERS CONFIGURED.');
  console.warn('⚠️  FALLING BACK TO CONSOLE LOGGING TO PRESERVE EMAIL CONTENT.');
  console.log('------------------------------------------------------------------------');
  console.log(`FROM:    ${mailOptions.from || `"${senderName}" <${senderEmail}>`}`);
  console.log(`TO:      ${mailOptions.to}`);
  console.log(`SUBJECT: ${mailOptions.subject}`);
  console.log('------------------------------------------------------------------------');
  // Strip HTML tags for readable console output
  const textPreview = mailOptions.html
    ? mailOptions.html
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, 500) + '...'
    : 'No content';
  console.log(`CONTENT PREVIEW:\n${textPreview}`);
  console.log('========================================================================\n');

  return { 
    success: true, 
    provider: 'ConsoleFallback', 
    skipped: true, 
    reason: 'All configured email delivery methods failed. Logged to console to prevent data loss.',
    errors 
  };
};

// Email logo and assets configuration
const logoUrl = `${process.env.CLIENT_URL || 'https://erootsofficial.vercel.app'}/logo.jpeg`;

// Shared HTML header and styling
const emailStyles = `
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.6;
      color: #334155;
      margin: 0;
      padding: 0;
      background-color: #f8fafc;
      -webkit-font-smoothing: antialiased;
    }
    .container {
      max-width: 600px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 4px 30px rgba(15, 23, 42, 0.03);
      border: 1px solid #e2e8f0;
      overflow: hidden;
    }
    .header {
      text-align: center;
      padding: 35px 24px;
      background-color: #0f172a;
      color: #ffffff;
    }
    .header img {
      height: 44px;
      width: auto;
      max-width: 160px;
      margin: 0 auto 16px auto;
      display: block;
      object-fit: contain;
      border-radius: 4px;
    }
    .header h1 {
      margin: 0;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #f8fafc;
    }
    .content {
      padding: 32px 24px;
    }
    .intro {
      font-size: 16px;
      margin-bottom: 24px;
      color: #334155;
    }
    .card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 24px;
    }
    .card-title {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #2563eb;
      margin-top: 0;
      margin-bottom: 16px;
    }
    .info-row {
      margin-bottom: 12px;
      font-size: 14px;
      display: flex;
      justify-content: space-between;
    }
    .info-row:last-child {
      margin-bottom: 0;
    }
    .info-label {
      color: #64748b;
      font-weight: 500;
    }
    .info-value {
      color: #0f172a;
      font-weight: 600;
      text-align: right;
    }
    .quote-box {
      font-style: italic;
      color: #475569;
      border-left: 4px solid #cbd5e1;
      padding-left: 16px;
      margin: 20px 0;
    }
    .rating-stars {
      color: #eab308;
      font-size: 18px;
    }
    .btn-container {
      text-align: center;
      margin: 32px 0 16px 0;
    }
    .btn {
      display: inline-block;
      padding: 12px 28px;
      background-color: #2563eb;
      color: #ffffff !important;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 14px;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
    }
    .btn-secondary {
      background-color: #0f172a;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.1);
      margin-left: 8px;
    }
    .footer {
      padding: 24px;
      text-align: center;
      font-size: 12px;
      color: #64748b;
      border-top: 1px solid #f1f5f9;
      background-color: #f8fafc;
    }
    .footer p {
      margin: 4px 0;
    }
    .items-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8px;
    }
    .items-table th {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748b;
      padding-bottom: 8px;
      border-bottom: 1px solid #e2e8f0;
      text-align: left;
    }
    .items-table td {
      padding: 12px 0;
      font-size: 14px;
      border-bottom: 1px solid #f1f5f9;
    }
    .total-row td {
      border-bottom: none;
      font-weight: 700;
      font-size: 16px;
      color: #0f172a;
      padding-top: 16px;
    }
  </style>
`;

const getHeaderHtml = (title) => `
  <div class="header">
    <img src="${logoUrl}" alt="Eroots Technology" />
    <h1>${title}</h1>
  </div>
`;

const getFooterHtml = () => `
  <div class="footer">
    <p><strong>Eroots Technology</strong></p>
    <p>Pune, Maharashtra, India | <a href="mailto:eroots2025@gmail.com" style="color: #64748b; text-decoration: underline;">eroots2025@gmail.com</a></p>
    <p style="margin-top: 12px; font-size: 11px; color: #94a3b8;">© ${new Date().getFullYear()} Eroots Technology. All rights reserved.</p>
  </div>
`;

// Email templates
const emailTemplates = {
  adminOrderNotification: (order) => {
    const itemsList = order.items.map(item => 
      `<tr>
        <td style="color: #0f172a; font-weight: 500;">${item.name} <span style="color: #64748b; font-size: 12px;">x${item.quantity}</span></td>
        <td style="text-align: right; color: #0f172a; font-weight: 500;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
      </tr>`
    ).join('');

    return {
      subject: `🛒 New Order Received - ${order.orderId}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Order Notification</title>
          ${emailStyles}
        </head>
        <body>
          <div class="container">
            ${getHeaderHtml('New Order Received')}
            <div class="content">
              <p class="intro">Hello Team,</p>
              <p>A new order has been successfully placed on the Eroots Technology store. Here are the details:</p>
              
              <div class="card">
                <h3 class="card-title">📋 Order Summary</h3>
                <div class="info-row"><span class="info-label">Order ID</span><span class="info-value" style="font-family: monospace;">${order.orderId}</span></div>
                <div class="info-row"><span class="info-label">Date</span><span class="info-value">${new Date(order.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}</span></div>
                <div class="info-row"><span class="info-label">Payment Method</span><span class="info-value">${order.paymentMethod}</span></div>
              </div>

              <div class="card">
                <h3 class="card-title">👤 Customer details</h3>
                <div class="info-row"><span class="info-label">Name</span><span class="info-value">${order.user.name}</span></div>
                <div class="info-row"><span class="info-label">Email</span><span class="info-value">${order.user.email}</span></div>
                <div class="info-row"><span class="info-label">Phone</span><span class="info-value">${order.user.phone}</span></div>
                <div class="info-row">
                  <span class="info-label">Address</span>
                  <span class="info-value" style="font-weight: 500;">
                    ${order.user.address.street}, ${order.user.address.city},<br>
                    ${order.user.address.state} - ${order.user.address.pincode}
                  </span>
                </div>
              </div>

              <div class="card">
                <h3 class="card-title">🛍️ Items Ordered</h3>
                <table class="items-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th style="text-align: right;">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${itemsList}
                    <tr class="total-row">
                      <td>Total Amount</td>
                      <td style="text-align: right;">₹${order.totalAmount.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="btn-container">
                <a href="${process.env.ADMIN_PANEL_URL || 'https://erootsofficial.vercel.app/admin'}" class="btn">View in Admin Panel</a>
              </div>
            </div>
            ${getFooterHtml()}
          </div>
        </body>
        </html>
      `
    };
  },

  customerOrderConfirmation: (order) => {
    const itemsList = order.items.map(item => 
      `<tr>
        <td style="color: #0f172a; font-weight: 500;">${item.name} <span style="color: #64748b; font-size: 12px;">x${item.quantity}</span></td>
        <td style="text-align: right; color: #0f172a; font-weight: 500;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
      </tr>`
    ).join('');

    return {
      subject: `✅ Order Confirmed - Thank you for your purchase!`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Order Confirmation</title>
          ${emailStyles}
        </head>
        <body>
          <div class="container">
            ${getHeaderHtml('Thank You for Your Order!')}
            <div class="content">
              <p class="intro">Hi ${order.user.name.split(' ')[0]},</p>
              <p>Thanks for shopping with us! We have received your order and are getting it ready. You will receive another update as soon as it ships.</p>
              
              <div class="card">
                <h3 class="card-title">📋 Order Details</h3>
                <div class="info-row"><span class="info-label">Order ID</span><span class="info-value" style="font-family: monospace;">${order.orderId}</span></div>
                <div class="info-row"><span class="info-label">Estimated Delivery</span><span class="info-value">${new Date(order.estimatedDelivery).toLocaleDateString('en-IN', { dateStyle: 'long' })}</span></div>
              </div>

              <div class="card">
                <h3 class="card-title">🛍️ Your Items</h3>
                <table class="items-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th style="text-align: right;">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${itemsList}
                    <tr class="total-row">
                      <td>Total Amount</td>
                      <td style="text-align: right;">₹${order.totalAmount.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p style="font-size: 14px; color: #64748b; margin-top: 24px;">
                If you have any questions or need to make changes to your order, feel free to reply directly to this email or reach out at <a href="mailto:eroots2025@gmail.com" style="color: #2563eb;">eroots2025@gmail.com</a>.
              </p>
            </div>
            ${getFooterHtml()}
          </div>
        </body>
        </html>
      `
    };
  },

  accountCredentials: (email, password, orderInfo) => {
    return {
      subject: `🔐 Your Eroots Account is Ready`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Account Credentials</title>
          ${emailStyles}
        </head>
        <body>
          <div class="container">
            ${getHeaderHtml('Welcome to Eroots!')}
            <div class="content">
              <p class="intro">Hi ${orderInfo.user.name.split(' ')[0]},</p>
              <p>To help you track your order **${orderInfo.orderId}** and manage your account, we have automatically set up a profile for you on our platform. Here are your temporary login details:</p>
              
              <div class="card" style="border-left: 4px solid #2563eb;">
                <h3 class="card-title">🔑 Login Credentials</h3>
                <div class="info-row"><span class="info-label">Email Address</span><span class="info-value">${email}</span></div>
                <div class="info-row"><span class="info-label">Temporary Password</span><span class="info-value" style="font-family: monospace; background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 15px;">${password}</span></div>
              </div>

              <div style="background: #fffbeb; border: 1px solid #fef3c7; border-radius: 8px; padding: 16px; margin-bottom: 24px; font-size: 13px; color: #b45309;">
                <strong>⚠️ Security recommendation:</strong> Please change this temporary password immediately after logging in for the first time to keep your account secure.
              </div>

              <div class="btn-container">
                <a href="${process.env.CLIENT_URL || 'https://erootsofficial.vercel.app'}/my-orders" class="btn">Log In and Track Order</a>
              </div>
            </div>
            ${getFooterHtml()}
          </div>
        </body>
        </html>
      `
    };
  },

  orderStatusUpdate: (order, oldStatus, newStatus) => {
    const statusEmojis = {
      pending: '⏳',
      confirmed: '✅',
      processing: '📦',
      shipped: '🚚',
      delivered: '🎉',
      cancelled: '❌'
    };

    const friendlyStatusMessages = {
      confirmed: 'Your order has been confirmed and our team is preparing it.',
      processing: 'We are currently assembling and testing your items.',
      shipped: 'Great news! Your package has been shipped and is on its way to you.',
      delivered: 'Your order has been delivered! We hope you love your new hardware.',
      cancelled: 'Your order has been cancelled. Please reach out to support if you have questions.'
    };

    return {
      subject: `${statusEmojis[newStatus] || '📦'} Order Update: Status is now ${newStatus.toUpperCase()}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Order Status Update</title>
          ${emailStyles}
        </head>
        <body>
          <div class="container">
            ${getHeaderHtml('Order Status Update')}
            <div class="content">
              <p class="intro">Hi ${order.user.name.split(' ')[0]},</p>
              <p>We wanted to let you know that the status of your order **${order.orderId}** has changed:</p>
              
              <div class="card" style="text-align: center; padding: 30px 20px;">
                <div style="font-size: 13px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">Current Status</div>
                <div style="font-size: 24px; font-weight: 800; color: #2563eb; display: inline-flex; align-items: center; gap: 8px; justify-content: center;">
                  <span>${statusEmojis[newStatus] || '📦'}</span>
                  <span>${newStatus.toUpperCase()}</span>
                </div>
                <p style="margin: 16px 0 0 0; font-size: 15px; color: #475569;">
                  ${friendlyStatusMessages[newStatus] || 'Your order status has been successfully updated.'}
                </p>
              </div>

              <div class="card">
                <h3 class="card-title">📋 Order Information</h3>
                <div class="info-row"><span class="info-label">Order ID</span><span class="info-value" style="font-family: monospace;">${order.orderId}</span></div>
                ${order.trackingNumber ? `<div class="info-row"><span class="info-label">Tracking Number</span><span class="info-value" style="font-family: monospace; color: #2563eb; font-weight: 700;">${order.trackingNumber}</span></div>` : ''}
                ${order.estimatedDelivery ? `<div class="info-row"><span class="info-label">Estimated Delivery</span><span class="info-value">${new Date(order.estimatedDelivery).toLocaleDateString('en-IN', { dateStyle: 'long' })}</span></div>` : ''}
              </div>

              <div class="btn-container">
                <a href="${process.env.CLIENT_URL || 'https://erootsofficial.vercel.app'}/my-orders" class="btn">View Order Details</a>
              </div>
            </div>
            ${getFooterHtml()}
          </div>
        </body>
        </html>
      `
    };
  },

  adminFeedbackNotification: (feedback) => {
    return {
      subject: `💬 New Feedback Submitted for Review - Rating: ${feedback.rating}/5`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Feedback Submitted</title>
          ${emailStyles}
        </head>
        <body>
          <div class="container">
            ${getHeaderHtml('New Feedback Submitted')}
            <div class="content">
              <p class="intro">Hello Admin,</p>
              <p>A new client testimonial/feedback submission is pending your approval before appearing on the website:</p>
              
              <div class="card">
                <h3 class="card-title">👤 Client Details</h3>
                <div class="info-row"><span class="info-label">Name</span><span class="info-value">${feedback.name}</span></div>
                <div class="info-row"><span class="info-label">Email</span><span class="info-value">${feedback.email}</span></div>
                ${feedback.company ? `<div class="info-row"><span class="info-label">Company</span><span class="info-value">${feedback.company}</span></div>` : ''}
                <div class="info-row"><span class="info-label">Rating</span><span class="info-value"><span class="rating-stars">${'★'.repeat(feedback.rating)}${'☆'.repeat(5 - feedback.rating)}</span> (${feedback.rating}/5)</span></div>
              </div>

              <div class="card">
                <h3 class="card-title">💬 Submitted Comment</h3>
                <div class="quote-box">
                  "${feedback.content}"
                </div>
              </div>

              <div class="btn-container">
                <a href="${process.env.ADMIN_PANEL_URL || 'https://erootsofficial.vercel.app/admin'}" class="btn">Manage Testimonials</a>
              </div>
            </div>
            ${getFooterHtml()}
          </div>
        </body>
        </html>
      `
    };
  },

  customerFeedbackAcknowledgment: (feedback) => {
    return {
      subject: `❤️ Thank you for your feedback! - Eroots Technology`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Thank You for Your Feedback</title>
          ${emailStyles}
        </head>
        <body>
          <div class="container">
            ${getHeaderHtml('Thank You!')}
            <div class="content">
              <p class="intro">Hi ${feedback.name.split(' ')[0]},</p>
              <p>We really appreciate you taking the time to share your feedback with us. Reviews from creators and clients like you help us refine our engineering services and hardware builds.</p>
              
              <div class="card" style="text-align: center; padding: 24px;">
                <div style="font-size: 14px; font-weight: 700; color: #64748b; margin-bottom: 8px;">Your Rating</div>
                <div class="rating-stars" style="font-size: 24px; margin-bottom: 12px;">
                  ${'★'.repeat(feedback.rating)}${'☆'.repeat(5 - feedback.rating)}
                </div>
                <div class="quote-box" style="margin: 0; display: inline-block; text-align: left;">
                  "${feedback.content}"
                </div>
              </div>

              <p style="font-size: 14px; color: #475569;">
                Our team reviews all testimonials, and yours will be updated on our showcase soon. Thank you for being a valued part of the Eroots Technology family.
              </p>
            </div>
            ${getFooterHtml()}
          </div>
        </body>
        </html>
      `
    };
  }
};

// Email service functions
const emailService = {
  // Send admin notification for new order
  sendAdminOrderNotification: async (order) => {
    try {
      const adminEmail = process.env.ADMIN_EMAIL || 'eroots2025@gmail.com';
      const template = emailTemplates.adminOrderNotification(order);
      
      const mailOptions = {
        from: `"${senderName}" <${senderEmail}>`,
        to: adminEmail,
        subject: template.subject,
        html: template.html,
      };

      const result = await sendEmail(mailOptions);
      if (result.skipped) {
        console.warn('Admin notification email skipped:', result.reason);
        return result;
      }

      console.log('✅ Admin notification email processed successfully:', result.messageId || 'Console Fallback');
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('❌ Error sending admin notification email:', error);
      return { success: false, error: error.message };
    }
  },

  // Send customer order confirmation
  sendCustomerOrderConfirmation: async (order) => {
    try {
      const template = emailTemplates.customerOrderConfirmation(order);
      
      const mailOptions = {
        from: `"${senderName}" <${senderEmail}>`,
        to: order.user.email,
        subject: template.subject,
        html: template.html,
      };

      const result = await sendEmail(mailOptions);
      if (result.skipped) {
        console.warn('Customer confirmation email skipped:', result.reason);
        return result;
      }

      console.log('✅ Customer confirmation email processed successfully:', result.messageId || 'Console Fallback');
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('❌ Error sending customer confirmation email:', error);
      return { success: false, error: error.message };
    }
  },

  // Send account credentials email
  sendAccountCredentials: async (email, password, orderInfo) => {
    try {
      const template = emailTemplates.accountCredentials(email, password, orderInfo);
      
      const mailOptions = {
        from: `"${senderName}" <${senderEmail}>`,
        to: email,
        subject: template.subject,
        html: template.html,
      };

      const result = await sendEmail(mailOptions);
      if (result.skipped) {
        console.warn('Account credentials email skipped:', result.reason);
        return result;
      }

      console.log('✅ Account credentials email processed successfully:', result.messageId || 'Console Fallback');
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('❌ Error sending account credentials email:', error);
      return { success: false, error: error.message };
    }
  },

  // Send both admin notification and customer confirmation
  sendOrderEmails: async (order, temporaryPassword = null) => {
    try {
      const emailPromises = [
        emailService.sendAdminOrderNotification(order),
        emailService.sendCustomerOrderConfirmation(order)
      ];

      // If a temporary password is provided (new account), send credentials email
      if (temporaryPassword) {
        emailPromises.push(emailService.sendAccountCredentials(order.user.email, temporaryPassword, order));
      }

      const results = await Promise.allSettled(emailPromises);

      return {
        adminEmail: results[0].status === 'fulfilled' ? results[0].value : { success: false, error: results[0].reason },
        customerEmail: results[1].status === 'fulfilled' ? results[1].value : { success: false, error: results[1].reason },
        credentialsEmail: temporaryPassword && results[2] ? 
          (results[2].status === 'fulfilled' ? results[2].value : { success: false, error: results[2].reason }) : 
          null
      };
    } catch (error) {
      console.error('❌ Error sending order emails:', error);
      return {
        adminEmail: { success: false, error: error.message },
        customerEmail: { success: false, error: error.message },
        credentialsEmail: null
      };
    }
  },

  // Send order status update notification
  sendOrderStatusUpdate: async (order, oldStatus, newStatus) => {
    try {
      const template = emailTemplates.orderStatusUpdate(order, oldStatus, newStatus);
      
      const mailOptions = {
        from: `"${senderName}" <${senderEmail}>`,
        to: order.user.email,
        subject: template.subject,
        html: template.html,
      };

      const result = await sendEmail(mailOptions);
      if (result.skipped) {
        console.warn('Order status update email skipped:', result.reason);
        return result;
      }

      console.log('✅ Order status update email processed successfully:', result.messageId || 'Console Fallback');
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('❌ Error sending order status update email:', error);
      return { success: false, error: error.message };
    }
  },

  // Send both admin notification and customer feedback acknowledgment
  sendFeedbackEmails: async (feedback) => {
    try {
      const adminEmail = process.env.ADMIN_EMAIL || 'eroots2025@gmail.com';
      
      const adminTemplate = emailTemplates.adminFeedbackNotification(feedback);
      const customerTemplate = emailTemplates.customerFeedbackAcknowledgment(feedback);

      const emailPromises = [
        sendEmail({
          from: `"${senderName}" <${senderEmail}>`,
          to: adminEmail,
          subject: adminTemplate.subject,
          html: adminTemplate.html,
        }),
        sendEmail({
          from: `"${senderName}" <${senderEmail}>`,
          to: feedback.email,
          subject: customerTemplate.subject,
          html: customerTemplate.html,
        })
      ];

      const results = await Promise.allSettled(emailPromises);
      console.log(`✅ Feedback email process completed for admin and ${feedback.email}`);
      
      return {
        adminEmail: results[0].status === 'fulfilled' ? results[0].value : { success: false, error: results[0].reason },
        customerEmail: results[1].status === 'fulfilled' ? results[1].value : { success: false, error: results[1].reason }
      };
    } catch (error) {
      console.error('❌ Error sending feedback emails:', error);
      return {
        adminEmail: { success: false, error: error.message },
        customerEmail: { success: false, error: error.message }
      };
    }
  },

  // Test email configuration
  testEmailConfig: async () => {
    try {
      const providers = [];
      if (hasSmtpCredentials) providers.push('SMTP');
      if (useFormspree) providers.push('Formspree');

      if (providers.length === 0) {
        return { success: false, skipped: true, error: 'No email delivery providers are configured in environment.' };
      }

      // Send a test email using the cascading helper
      const result = await sendEmail({
        from: `"${senderName}" <${senderEmail}>`,
        to: process.env.ADMIN_EMAIL || senderEmail,
        subject: 'Test Email - Eroots Backend Configuration',
        html: '<p>This is a test email verifying the Eroots backend email notification setup.</p>'
      });

      return { 
        success: result.success, 
        message: result.skipped ? 'Test email logged to console (fallback)' : `Test email sent via ${result.provider}`,
        result 
      };
    } catch (error) {
      console.error('❌ Email configuration test failed:', error);
      return { success: false, error: error.message };
    }
  }
};

// Email templates for contact/project requests
const contactRequestTemplates = {
  adminNotification: (request) => ({
    subject: `🔔 New Project Request: ${request.name} - ${request.serviceType}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Project Request</title>
        ${emailStyles}
      </head>
      <body>
        <div class="container">
          ${getHeaderHtml('New Project Request')}
          <div class="content">
            <p class="intro">Hello Team,</p>
            <p>A potential client has submitted a project request on the Eroots website. Here are the details:</p>
            
            <div class="card">
              <h3 class="card-title">👤 Contact Information</h3>
              <div class="info-row"><span class="info-label">Name</span><span class="info-value">${request.name}</span></div>
              <div class="info-row"><span class="info-label">Email</span><span class="info-value">${request.email}</span></div>
              ${request.phone ? `<div class="info-row"><span class="info-label">Phone</span><span class="info-value">${request.phone}</span></div>` : ''}
              <div class="info-row"><span class="info-label">Service Requested</span><span class="info-value" style="color: #2563eb; font-weight: 700;">${request.serviceType}</span></div>
            </div>

            <div class="card">
              <h3 class="card-title">📝 Project Overview</h3>
              <div class="quote-box" style="font-style: normal; color: #334155; border-left-color: #2563eb;">
                ${request.description.replace(/\n/g, '<br>')}
              </div>
            </div>

            <div class="btn-container">
              <a href="mailto:${request.email}" class="btn">Reply to Client</a>
              ${request.phone ? `<a href="tel:${request.phone}" class="btn btn-secondary">Call Client</a>` : ''}
            </div>
          </div>
          ${getFooterHtml()}
        </div>
      </body>
      </html>
    `
  }),

  customerConfirmation: (request) => ({
    subject: `👋 We've received your project request! - Eroots Technology`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Project Request Received</title>
        ${emailStyles}
      </head>
      <body>
        <div class="container">
          ${getHeaderHtml('Project Request Received')}
          <div class="content">
            <p class="intro">Hi ${request.name.split(' ')[0]},</p>
            <p>Thanks for reaching out to Eroots Technology! We have successfully received your inquiry regarding **${request.serviceType}** and our engineering team is excited to review it.</p>
            
            <div class="card">
              <h3 class="card-title">📋 Summary of Your Request</h3>
              <div class="info-row"><span class="info-label">Service Type</span><span class="info-value">${request.serviceType}</span></div>
              <div class="info-row"><span class="info-label">Submitted On</span><span class="info-value">${new Date(request.createdAt || Date.now()).toLocaleDateString('en-IN', { dateStyle: 'long' })}</span></div>
            </div>

            <div class="card" style="background: #f8fafc; border-left: 4px solid #0f172a; padding: 18px;">
              <h4 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 700; color: #0f172a;">🚀 What happens next?</h4>
              <ul style="margin: 0; padding-left: 20px; font-size: 13px; color: #475569; line-height: 1.5;">
                <li style="margin-bottom: 6px;"><strong>Technical Review</strong>: Our engineers will analyze your requirements.</li>
                <li style="margin-bottom: 6px;"><strong>Consultation Call</strong>: We will reach back within 24 business hours to discuss timeline and costs.</li>
                <li><strong>Proposal Delivery</strong>: We will send over a formal project proposal.</li>
              </ul>
            </div>

            <p style="font-size: 14px; color: #64748b; margin-top: 24px; text-align: center;">
              If your request is urgent, feel free to call us directly at <a href="tel:+917350059825" style="color: #2563eb; font-weight: 600; text-decoration: none;">+91 7350059825</a>.
            </p>
          </div>
          ${getFooterHtml()}
        </div>
      </body>
      </html>
    `
  })
};

// Send contact/project request emails
emailService.sendContactRequestEmails = async (request) => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'eroots2025@gmail.com';
    
    // Send notification to admin
    const adminTemplate = contactRequestTemplates.adminNotification(request);
    const adminResult = await sendEmail({
      from: `"${senderName}" <${senderEmail}>`,
      to: adminEmail,
      subject: adminTemplate.subject,
      html: adminTemplate.html
    });

    // Send confirmation to customer
    const customerTemplate = contactRequestTemplates.customerConfirmation(request);
    const customerResult = await sendEmail({
      from: `"${senderName}" <${senderEmail}>`,
      to: request.email,
      subject: customerTemplate.subject,
      html: customerTemplate.html
    });

    console.log(`✅ Contact request email process completed for admin and ${request.email}`);
    return { 
      success: true,
      adminResult,
      customerResult
    };
  } catch (error) {
    console.error('❌ Error sending contact request emails:', error);
    throw error; // Re-throw to be caught by route handler
  }
};

module.exports = emailService;
