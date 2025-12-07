import nodemailer from 'nodemailer';

// Create transporter
const createTransporter = () => {
  // Nodemailer is the default export, use it directly
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // Use TLS
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
  return transporter;
};

// Send OTP email
const sendOTPEmail = async (email, otp, firstName = '') => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Your OTP for LUXE Furniture Registration',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              background-color: #f4f4f4;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #ffffff;
              padding: 30px;
              border-radius: 10px;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .header {
              text-align: center;
              padding-bottom: 20px;
              border-bottom: 2px solid #c9a962;
            }
            .header h1 {
              color: #c9a962;
              margin: 0;
              font-size: 28px;
            }
            .content {
              padding: 30px 0;
            }
            .otp-box {
              background: linear-gradient(135deg, #c9a962 0%, #b8935a 100%);
              color: white;
              font-size: 32px;
              font-weight: bold;
              text-align: center;
              padding: 20px;
              border-radius: 8px;
              letter-spacing: 8px;
              margin: 20px 0;
            }
            .footer {
              text-align: center;
              padding-top: 20px;
              border-top: 1px solid #eee;
              color: #777;
              font-size: 12px;
            }
            .warning {
              background-color: #fff3cd;
              border-left: 4px solid #ffc107;
              padding: 12px;
              margin: 20px 0;
              border-radius: 4px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>LUXE Furniture</h1>
              <p style="color: #666; margin-top: 10px;">Premium Furniture Store</p>
            </div>
            
            <div class="content">
              <h2 style="color: #333;">Welcome${firstName ? ` ${firstName}` : ''}!</h2>
              <p>Thank you for registering with LUXE Furniture. To complete your registration, please use the following One-Time Password (OTP):</p>
              
              <div class="otp-box">
                ${otp}
              </div>
              
              <div class="warning">
                <strong>⏰ Important:</strong> This OTP is valid for 10 minutes only. Please do not share this code with anyone.
              </div>
              
              <p style="margin-top: 20px;">If you didn't request this code, please ignore this email or contact our support team.</p>
            </div>
            
            <div class="footer">
              <p>© ${new Date().getFullYear()} LUXE Furniture. All rights reserved.</p>
              <p>This is an automated message, please do not reply to this email.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ OTP Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending OTP email:', error);
    throw new Error('Failed to send OTP email');
  }
};

// Send welcome email after verification
const sendWelcomeEmail = async (email, firstName, role) => {
  try {
    const transporter = createTransporter();

    const roleDescriptions = {
      admin: 'You have full administrative access to manage the platform.',
      staff: 'You can manage products and inventory.',
      user: 'You can browse and purchase our premium furniture.',
      wholesaler: 'You have access to wholesale pricing and bulk ordering.',
    };

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Welcome to LUXE Furniture!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              background-color: #f4f4f4;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #ffffff;
              padding: 30px;
              border-radius: 10px;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .header {
              text-align: center;
              padding-bottom: 20px;
              border-bottom: 2px solid #c9a962;
            }
            .header h1 {
              color: #c9a962;
              margin: 0;
              font-size: 28px;
            }
            .content {
              padding: 30px 0;
            }
            .button {
              display: inline-block;
              background: linear-gradient(135deg, #c9a962 0%, #b8935a 100%);
              color: white;
              text-decoration: none;
              padding: 12px 30px;
              border-radius: 5px;
              margin-top: 20px;
            }
            .footer {
              text-align: center;
              padding-top: 20px;
              border-top: 1px solid #eee;
              color: #777;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>LUXE Furniture</h1>
            </div>
            
            <div class="content">
              <h2 style="color: #333;">Welcome, ${firstName}! 🎉</h2>
              <p>Your account has been successfully verified and activated.</p>
              
              <p><strong>Account Type:</strong> ${role.charAt(0).toUpperCase() + role.slice(1)}</p>
              <p>${roleDescriptions[role]}</p>
              
              <p>You can now log in and start exploring our premium furniture collection.</p>
              
              <a href="${process.env.FRONTEND_URL}/login" class="button">Login to Your Account</a>
            </div>
            
            <div class="footer">
              <p>© ${new Date().getFullYear()} LUXE Furniture. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Welcome Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending welcome email:', error);
    // Don't throw error here as welcome email is not critical
    return { success: false, error: error.message };
  }
};

export {
  sendOTPEmail,
  sendWelcomeEmail,
};


