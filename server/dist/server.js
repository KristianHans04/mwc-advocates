"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/services/email.service.mailhog.ts
var email_service_mailhog_exports = {};
__export(email_service_mailhog_exports, {
  MailHogEmailService: () => MailHogEmailService,
  default: () => email_service_mailhog_default
});
var import_nodemailer, MailHogEmailService, email_service_mailhog_default;
var init_email_service_mailhog = __esm({
  "src/services/email.service.mailhog.ts"() {
    "use strict";
    import_nodemailer = __toESM(require("nodemailer"));
    MailHogEmailService = class {
      constructor() {
        this.fromEmail = process.env.EMAIL_FROM || "MWC Advocates <noreply@mwc-advocates.local>";
        this.adminEmail = process.env.ADMIN_EMAIL || "admin@mwc-advocates.local";
        console.log("\u{1F527} Initializing MailHog Email Service (Development)...");
        console.log("\u{1F4E7} MailHog Configuration:");
        console.log("   SMTP Host: localhost");
        console.log("   SMTP Port: 1025");
        console.log("   Web UI: http://localhost:8025");
        console.log("   From Email:", this.fromEmail);
        console.log("   Admin Email:", this.adminEmail);
        this.transporter = import_nodemailer.default.createTransport({
          host: "localhost",
          port: 1025,
          secure: false,
          // No authentication required for MailHog
          tls: {
            rejectUnauthorized: false
          }
        });
        this.verifyConnection();
      }
      async verifyConnection() {
        try {
          await this.transporter.verify();
          console.log("\u2705 MailHog connection verified successfully");
          console.log("\u{1F4E7} View emails at: http://localhost:8025");
        } catch (error) {
          console.error("\u274C MailHog connection failed:", error);
          console.warn("\u{1F527} Make sure MailHog is running: docker run -p 1025:1025 -p 8025:8025 mailhog/mailhog");
        }
      }
      async sendContactFormEmails(contactData) {
        console.log("\u{1F4E7} Sending contact form emails via MailHog (Development)...");
        console.log("Contact data:", {
          name: contactData.name,
          email: contactData.email,
          subject: contactData.subject || "General Inquiry"
        });
        const results = {
          adminSent: false,
          clientSent: false,
          adminError: void 0,
          clientError: void 0
        };
        try {
          const adminEmailContent = this.generateAdminEmail(contactData);
          await this.transporter.sendMail({
            from: this.fromEmail,
            to: this.adminEmail,
            subject: `New Contact Form Submission - ${contactData.subject || "General Inquiry"}`,
            html: adminEmailContent.htmlContent,
            text: adminEmailContent.textContent
          });
          results.adminSent = true;
          console.log("\u2705 Admin notification email sent to MailHog");
        } catch (error) {
          results.adminError = error instanceof Error ? error.message : "Unknown error";
          console.error("\u274C Failed to send admin email:", error);
        }
        try {
          const clientEmailContent = this.generateClientEmail(contactData);
          await this.transporter.sendMail({
            from: this.fromEmail,
            to: contactData.email,
            subject: "Thank you for contacting MWC Advocates",
            html: clientEmailContent.htmlContent,
            text: clientEmailContent.textContent
          });
          results.clientSent = true;
          console.log("\u2705 Client confirmation email sent to MailHog");
        } catch (error) {
          results.clientError = error instanceof Error ? error.message : "Unknown error";
          console.error("\u274C Failed to send client email:", error);
        }
        console.log("\u{1F4E7} Check MailHog at http://localhost:8025 to view sent emails");
        return results;
      }
      generateAdminEmail(contactData) {
        const html = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb;">
        <div style="background: linear-gradient(135deg, #14532d 0%, #166534 100%); color: white; padding: 30px; text-align: center;">
          <img src="https://mwc-advocates-frontend.onrender.com/img/MWC_WHITE.png" alt="MWC Advocates Logo" style="height: 60px; margin-bottom: 15px;" />
          <h1 style="margin: 0; font-size: 28px; font-weight: 600; letter-spacing: -0.5px;">MASINDE WANYONYI & COMPANY ADVOCATES</h1>
          <p style="margin: 8px 0 0 0; font-size: 14px; opacity: 0.95;">Commissioners for Oaths and Notary Public</p>
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2);">
            <h2 style="margin: 0; font-size: 20px; font-weight: 400;">New Contact Form Submission</h2>
          </div>
        </div>
        
        <div style="padding: 30px; background-color: #fafafa;">
          <div style="background-color: white; padding: 30px; border-radius: 8px; border: 1px solid #e5e7eb;">
            <h3 style="color: #14532d; margin-top: 0; font-size: 18px; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">Contact Details</h3>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555; width: 120px;">Name:</td>
                <td style="padding: 8px 0;">${contactData.name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
                <td style="padding: 8px 0;">${contactData.email}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Phone:</td>
                <td style="padding: 8px 0;">${contactData.phone || "Not provided"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Subject:</td>
                <td style="padding: 8px 0;">${contactData.subject || "General Inquiry"}</td>
              </tr>
            </table>
            
            <h3 style="color: #14532d; margin-top: 30px; font-size: 18px; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">Message</h3>
            <div style="background-color: #f0fdf4; padding: 20px; border-radius: 6px; border-left: 4px solid #16a34a; margin-top: 15px;">
              <p style="margin: 0; line-height: 1.6; color: #1f2937;">${contactData.message.replace(/\n/g, "<br>")}</p>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background-color: #fef3c7; border-radius: 6px; border: 1px solid #fbbf24;">
              <p style="margin: 0; color: #92400e; font-weight: 600;">Development Mode:</p>
              <p style="margin: 8px 0 0 0; color: #78350f;">This email was sent via MailHog. Check http://localhost:8025</p>
            </div>
          </div>
        </div>
        
        <div style="background-color: #14532d; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0; font-size: 12px; opacity: 0.9;">This email was sent from the MWC Advocates contact form (Development)</p>
          <p style="margin: 8px 0 0 0; font-size: 12px; opacity: 0.9;">Please respond to ${contactData.email} directly</p>
          <p style="margin: 16px 0 0 0; font-size: 11px; opacity: 0.7;">Providing excellence in legal solutions</p>
        </div>
      </div>
    `;
        const text = `
MWC Advocates - New Contact Form Submission (Development)

Contact Details:
Name: ${contactData.name}
Email: ${contactData.email}
Phone: ${contactData.phone || "Not provided"}
Subject: ${contactData.subject || "General Inquiry"}

Message:
${contactData.message}

---
\u26A0\uFE0F Development Mode: This email was sent via MailHog
This email was sent from the MWC Advocates contact form.
Please respond to ${contactData.email} directly.
    `;
        return {
          subject: `New Contact Form Submission - ${contactData.subject || "General Inquiry"}`,
          htmlContent: html,
          textContent: text
        };
      }
      generateClientEmail(contactData) {
        const html = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb;">
        <div style="background: linear-gradient(135deg, #14532d 0%, #166534 100%); color: white; padding: 30px; text-align: center;">
          <img src="https://mwc-advocates-frontend.onrender.com/img/MWC_WHITE.png" alt="MWC Advocates Logo" style="height: 60px; margin-bottom: 15px;" />
          <h1 style="margin: 0; font-size: 28px; font-weight: 600; letter-spacing: -0.5px;">MASINDE WANYONYI & COMPANY ADVOCATES</h1>
          <p style="margin: 8px 0 0 0; font-size: 14px; opacity: 0.95;">Commissioners for Oaths and Notary Public</p>
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2);">
            <h2 style="margin: 0; font-size: 20px; font-weight: 400;">Welcome to MWC Advocates</h2>
          </div>
        </div>
        
        <div style="padding: 30px; background-color: #fafafa;">
          <div style="background-color: white; padding: 30px; border-radius: 8px; border: 1px solid #e5e7eb;">
            <p style="font-size: 16px; line-height: 1.8; margin-top: 0; color: #1f2937;">Dear ${contactData.name},</p>
            
            <p style="font-size: 16px; line-height: 1.8; color: #374151;">
              Welcome to MWC Advocates. We are delighted to receive your inquiry and thank you for considering our firm for your legal needs.
            </p>
            
            <p style="font-size: 16px; line-height: 1.8; color: #374151;">
              We have successfully received your message regarding <strong style="color: #14532d;">"${contactData.subject || "General Inquiry"}"</strong> and our team is already reviewing your request.
            </p>
            
            <div style="background-color: #f0fdf4; padding: 25px; border-radius: 8px; border-left: 4px solid #16a34a; margin: 30px 0;">
              <h3 style="color: #14532d; margin-top: 0; font-size: 18px;">Your Next Steps</h3>
              <ol style="margin: 0; padding-left: 20px; color: #374151; line-height: 1.8;">
                <li style="margin-bottom: 10px;">Your inquiry will be reviewed by our legal team within 24 hours</li>
                <li style="margin-bottom: 10px;">A qualified advocate will contact you directly to discuss your matter</li>
                <li style="margin-bottom: 10px;">We will schedule a consultation at your convenience</li>
                <li style="margin-bottom: 0;">You will receive clear guidance on how we can assist you</li>
              </ol>
            </div>
            
            <div style="background-color: #fff7ed; padding: 25px; border-radius: 8px; margin: 30px 0; border: 1px solid #fed7aa;">
              <h3 style="color: #14532d; margin-top: 0; font-size: 18px;">Why Choose MWC Advocates?</h3>
              <p style="margin: 12px 0 0 0; color: #374151; line-height: 1.8;">
                With years of experience serving clients across Kenya, we combine deep legal expertise with a commitment to personalized service. Our team of qualified advocates, commissioners for oaths, and notary public professionals are dedicated to providing excellence in legal solutions.
              </p>
            </div>
            
            <p style="font-size: 16px; line-height: 1.8; color: #374151;">
              Should you require immediate assistance or have any urgent legal matters, please do not hesitate to contact us directly using the information below.
            </p>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px; text-align: center; margin: 30px 0; border: 1px solid #e5e7eb;">
              <h4 style="margin: 0 0 15px 0; color: #14532d; font-size: 16px;">Contact Information</h4>
              <p style="margin: 8px 0; color: #374151;"><strong>Phone:</strong> +254 702 073 800 / +254 708 792 078</p>
              <p style="margin: 8px 0; color: #374151;"><strong>Email:</strong> masindewanyonyi.co@gmail.com</p>
              <p style="margin: 8px 0; color: #374151;"><strong>Office:</strong> Suite 58 Duplex Suites, Lower Hill Road, Upperhill, Nairobi</p>
              <p style="margin: 8px 0 0 0; color: #374151;"><strong>Hours:</strong> Monday - Friday: 8:00 AM - 6:00 PM</p>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background-color: #fef3c7; border-radius: 6px; border: 1px solid #fbbf24;">
              <p style="margin: 0; color: #92400e; font-weight: 600;">Development Mode:</p>
              <p style="margin: 8px 0 0 0; color: #78350f;">This is a test email sent via MailHog. View at http://localhost:8025</p>
            </div>
            
            <p style="font-size: 16px; line-height: 1.8; color: #374151;">
              We look forward to serving you and building a lasting professional relationship.
            </p>
            
            <p style="font-size: 16px; line-height: 1.8; margin-bottom: 0; color: #1f2937;">
              Warm regards,<br><br>
              <strong style="color: #14532d;">The MWC Advocates Team</strong><br>
              <span style="font-size: 14px; color: #6b7280;">Providing excellence in legal solutions</span>
            </p>
          </div>
        </div>
        
        <div style="background-color: #14532d; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0; font-size: 12px; opacity: 0.9;">\xA9 2025 Masinde Wanyonyi & Company Advocates. All rights reserved.</p>
          <p style="margin: 8px 0 0 0; font-size: 11px; opacity: 0.7;">This is an automated confirmation email (Development). Please do not reply.</p>
          <p style="margin: 8px 0 0 0; font-size: 11px; opacity: 0.7;">Commissioners for Oaths and Notary Public</p>
        </div>
      </div>
    `;
        const text = `
MWC Advocates - Thank You for Contacting Us (Development)

Dear ${contactData.name},

Thank you for reaching out to MWC Advocates. We have received your message regarding "${contactData.subject || "General Inquiry"}" and appreciate you taking the time to contact us.

What happens next?
- We will review your inquiry within 24 hours
- A member of our legal team will contact you directly
- We'll schedule a consultation if needed

\u26A0\uFE0F Development Mode: This is a test email sent via MailHog

---
\xA9 2025 MWC Advocates. All rights reserved.
This is an automated confirmation email.
    `;
        return {
          subject: "Thank you for contacting MWC Advocates",
          htmlContent: html,
          textContent: text
        };
      }
    };
    email_service_mailhog_default = new MailHogEmailService();
  }
});

// src/services/email.service.zoho.ts
var email_service_zoho_exports = {};
__export(email_service_zoho_exports, {
  ZohoEmailService: () => ZohoEmailService,
  default: () => email_service_zoho_default
});
var import_nodemailer2, ZohoEmailService, email_service_zoho_default;
var init_email_service_zoho = __esm({
  "src/services/email.service.zoho.ts"() {
    "use strict";
    import_nodemailer2 = __toESM(require("nodemailer"));
    ZohoEmailService = class {
      constructor() {
        console.log("\u{1F527} Initializing Zoho Email Service...");
        console.log("\u{1F4CA} Environment:", process.env.NODE_ENV);
        this.fromEmail = process.env.EMAIL_FROM || "MWC Advocates <hello@kristianhans.com>";
        this.adminEmail = process.env.ADMIN_EMAIL || "hello@kristianhans.com";
        console.log("\u{1F4E7} Email Configuration:");
        console.log("   From Email:", this.fromEmail);
        console.log("   Admin Email:", this.adminEmail);
        console.log("   SMTP Host:", process.env.ZOHO_SMTP_HOST || "smtp.zoho.com");
        console.log("   SMTP Port:", process.env.ZOHO_SMTP_PORT || "587");
        console.log("   SMTP User exists:", !!process.env.ZOHO_SMTP_USER);
        console.log("   SMTP Pass exists:", !!process.env.ZOHO_SMTP_PASS);
        this.transporter = import_nodemailer2.default.createTransport({
          host: process.env.ZOHO_SMTP_HOST || "smtp.zoho.com",
          port: parseInt(process.env.ZOHO_SMTP_PORT || "587"),
          secure: false,
          // true for 465, false for other ports
          auth: {
            user: process.env.ZOHO_SMTP_USER,
            pass: process.env.ZOHO_SMTP_PASS
          },
          tls: {
            rejectUnauthorized: false
          },
          debug: process.env.NODE_ENV === "production",
          // Enable debug in production
          logger: process.env.NODE_ENV === "production"
          // Enable logger in production
        });
        this.verifyConnection();
      }
      async verifyConnection() {
        try {
          console.log("\u{1F50D} Verifying Zoho SMTP connection...");
          await this.transporter.verify();
          console.log("\u2705 Zoho SMTP connection verified successfully");
        } catch (error) {
          console.error("\u274C Zoho SMTP connection failed:", {
            message: error instanceof Error ? error.message : "Unknown error",
            code: error?.code,
            command: error?.command,
            response: error?.response,
            responseCode: error?.responseCode
          });
          console.warn("\u26A0\uFE0F Please check your Zoho SMTP credentials in .env file");
          console.warn("\u26A0\uFE0F Common issues:");
          console.warn("   - Wrong SMTP credentials");
          console.warn("   - Port blocked by firewall");
          console.warn("   - Two-factor authentication enabled (use app-specific password)");
        }
      }
      async sendContactFormEmails(contactData) {
        console.log("\u{1F4E7} Sending contact form emails via Zoho...");
        console.log("Contact data:", {
          name: contactData.name,
          email: contactData.email,
          subject: contactData.subject || "General Inquiry"
        });
        const results = {
          adminSent: false,
          clientSent: false,
          adminError: void 0,
          clientError: void 0
        };
        try {
          const adminEmailContent = this.generateAdminEmail(contactData);
          await this.transporter.sendMail({
            from: this.fromEmail,
            to: this.adminEmail,
            subject: `New Contact Form Submission - ${contactData.subject || "General Inquiry"}`,
            html: adminEmailContent.htmlContent,
            text: adminEmailContent.textContent
          });
          results.adminSent = true;
          console.log("\u2705 Admin notification email sent successfully");
        } catch (error) {
          results.adminError = error instanceof Error ? error.message : "Unknown error";
          console.error("\u274C Failed to send admin email:", error);
        }
        try {
          const clientEmailContent = this.generateClientEmail(contactData);
          await this.transporter.sendMail({
            from: this.fromEmail,
            to: contactData.email,
            subject: "Thank you for contacting MWC Advocates",
            html: clientEmailContent.htmlContent,
            text: clientEmailContent.textContent
          });
          results.clientSent = true;
          console.log("\u2705 Client confirmation email sent successfully");
        } catch (error) {
          results.clientError = error instanceof Error ? error.message : "Unknown error";
          console.error("\u274C Failed to send client email:", error);
        }
        return results;
      }
      generateAdminEmail(contactData) {
        const html = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb;">
        <div style="background: linear-gradient(135deg, #14532d 0%, #166534 100%); color: white; padding: 30px; text-align: center;">
          <img src="https://mwc-advocates-frontend.onrender.com/img/MWC_WHITE.png" alt="MWC Advocates Logo" style="height: 60px; margin-bottom: 15px;" />
          <h1 style="margin: 0; font-size: 28px; font-weight: 600; letter-spacing: -0.5px;">MASINDE WANYONYI & COMPANY ADVOCATES</h1>
          <p style="margin: 8px 0 0 0; font-size: 14px; opacity: 0.95;">Commissioners for Oaths and Notary Public</p>
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2);">
            <h2 style="margin: 0; font-size: 20px; font-weight: 400;">New Contact Form Submission</h2>
          </div>
        </div>
        
        <div style="padding: 30px; background-color: #fafafa;">
          <div style="background-color: white; padding: 30px; border-radius: 8px; border: 1px solid #e5e7eb;">
            <h3 style="color: #14532d; margin-top: 0; font-size: 18px; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">Contact Details</h3>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555; width: 120px;">Name:</td>
                <td style="padding: 8px 0;">${contactData.name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
                <td style="padding: 8px 0;">${contactData.email}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Phone:</td>
                <td style="padding: 8px 0;">${contactData.phone || "Not provided"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Subject:</td>
                <td style="padding: 8px 0;">${contactData.subject || "General Inquiry"}</td>
              </tr>
            </table>
            
            <h3 style="color: #14532d; margin-top: 30px; font-size: 18px; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">Message</h3>
            <div style="background-color: #f0fdf4; padding: 20px; border-radius: 6px; border-left: 4px solid #16a34a; margin-top: 15px;">
              <p style="margin: 0; line-height: 1.6; color: #1f2937;">${contactData.message.replace(/\n/g, "<br>")}</p>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background-color: #fef3c7; border-radius: 6px; border: 1px solid #fbbf24;">
              <p style="margin: 0; color: #92400e; font-weight: 600;">Action Required:</p>
              <p style="margin: 8px 0 0 0; color: #78350f;">Please respond to this inquiry within 24 hours.</p>
            </div>
          </div>
        </div>
        
        <div style="background-color: #14532d; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0; font-size: 12px; opacity: 0.9;">This email was sent from the MWC Advocates contact form</p>
          <p style="margin: 8px 0 0 0; font-size: 12px; opacity: 0.9;">Please respond to ${contactData.email} directly</p>
          <p style="margin: 16px 0 0 0; font-size: 11px; opacity: 0.7;">Providing excellence in legal solutions</p>
        </div>
      </div>
    `;
        const text = `
MWC Advocates - New Contact Form Submission

Contact Details:
Name: ${contactData.name}
Email: ${contactData.email}
Phone: ${contactData.phone || "Not provided"}
Subject: ${contactData.subject || "General Inquiry"}

Message:
${contactData.message}

---
This email was sent from the MWC Advocates contact form.
Please respond to ${contactData.email} directly.
    `;
        return {
          subject: `New Contact Form Submission - ${contactData.subject || "General Inquiry"}`,
          htmlContent: html,
          textContent: text
        };
      }
      generateClientEmail(contactData) {
        const html = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb;">
        <div style="background: linear-gradient(135deg, #14532d 0%, #166534 100%); color: white; padding: 30px; text-align: center;">
          <img src="https://mwc-advocates-frontend.onrender.com/img/MWC_WHITE.png" alt="MWC Advocates Logo" style="height: 60px; margin-bottom: 15px;" />
          <h1 style="margin: 0; font-size: 28px; font-weight: 600; letter-spacing: -0.5px;">MASINDE WANYONYI & COMPANY ADVOCATES</h1>
          <p style="margin: 8px 0 0 0; font-size: 14px; opacity: 0.95;">Commissioners for Oaths and Notary Public</p>
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2);">
            <h2 style="margin: 0; font-size: 20px; font-weight: 400;">Welcome to MWC Advocates</h2>
          </div>
        </div>
        
        <div style="padding: 30px; background-color: #fafafa;">
          <div style="background-color: white; padding: 30px; border-radius: 8px; border: 1px solid #e5e7eb;">
            <p style="font-size: 16px; line-height: 1.8; margin-top: 0; color: #1f2937;">Dear ${contactData.name},</p>
            
            <p style="font-size: 16px; line-height: 1.8; color: #374151;">
              Welcome to MWC Advocates. We are delighted to receive your inquiry and thank you for considering our firm for your legal needs.
            </p>
            
            <p style="font-size: 16px; line-height: 1.8; color: #374151;">
              We have successfully received your message regarding <strong style="color: #14532d;">"${contactData.subject || "General Inquiry"}"</strong> and our team is already reviewing your request.
            </p>
            
            <div style="background-color: #f0fdf4; padding: 25px; border-radius: 8px; border-left: 4px solid #16a34a; margin: 30px 0;">
              <h3 style="color: #14532d; margin-top: 0; font-size: 18px;">Your Next Steps</h3>
              <ol style="margin: 0; padding-left: 20px; color: #374151; line-height: 1.8;">
                <li style="margin-bottom: 10px;">Your inquiry will be reviewed by our legal team within 24 hours</li>
                <li style="margin-bottom: 10px;">A qualified advocate will contact you directly to discuss your matter</li>
                <li style="margin-bottom: 10px;">We will schedule a consultation at your convenience</li>
                <li style="margin-bottom: 0;">You will receive clear guidance on how we can assist you</li>
              </ol>
            </div>
            
            <div style="background-color: #fff7ed; padding: 25px; border-radius: 8px; margin: 30px 0; border: 1px solid #fed7aa;">
              <h3 style="color: #14532d; margin-top: 0; font-size: 18px;">Why Choose MWC Advocates?</h3>
              <p style="margin: 12px 0 0 0; color: #374151; line-height: 1.8;">
                With years of experience serving clients across Kenya, we combine deep legal expertise with a commitment to personalized service. Our team of qualified advocates, commissioners for oaths, and notary public professionals are dedicated to providing excellence in legal solutions.
              </p>
            </div>
            
            <p style="font-size: 16px; line-height: 1.8; color: #374151;">
              Should you require immediate assistance or have any urgent legal matters, please do not hesitate to contact us directly using the information below.
            </p>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px; text-align: center; margin: 30px 0; border: 1px solid #e5e7eb;">
              <h4 style="margin: 0 0 15px 0; color: #14532d; font-size: 16px;">Contact Information</h4>
              <p style="margin: 8px 0; color: #374151;"><strong>Phone:</strong> +254 702 073 800 / +254 708 792 078</p>
              <p style="margin: 8px 0; color: #374151;"><strong>Email:</strong> masindewanyonyi.co@gmail.com</p>
              <p style="margin: 8px 0; color: #374151;"><strong>Office:</strong> Suite 58 Duplex Suites, Lower Hill Road, Upperhill, Nairobi</p>
              <p style="margin: 8px 0 0 0; color: #374151;"><strong>Hours:</strong> Monday - Friday: 8:00 AM - 6:00 PM</p>
            </div>
            
            <p style="font-size: 16px; line-height: 1.8; color: #374151;">
              We look forward to serving you and building a lasting professional relationship.
            </p>
            
            <p style="font-size: 16px; line-height: 1.8; margin-bottom: 0; color: #1f2937;">
              Warm regards,<br><br>
              <strong style="color: #14532d;">The MWC Advocates Team</strong><br>
              <span style="font-size: 14px; color: #6b7280;">Providing excellence in legal solutions</span>
            </p>
          </div>
        </div>
        
        <div style="background-color: #14532d; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0; font-size: 12px; opacity: 0.9;">\xA9 2025 Masinde Wanyonyi & Company Advocates. All rights reserved.</p>
          <p style="margin: 8px 0 0 0; font-size: 11px; opacity: 0.7;">This is an automated confirmation email. Please do not reply to this email.</p>
          <p style="margin: 8px 0 0 0; font-size: 11px; opacity: 0.7;">Commissioners for Oaths and Notary Public</p>
        </div>
      </div>
    `;
        const text = `
MWC Advocates - Thank You for Contacting Us

Dear ${contactData.name},

Thank you for reaching out to MWC Advocates. We have received your message regarding "${contactData.subject || "General Inquiry"}" and appreciate you taking the time to contact us.

What happens next?
- We will review your inquiry within 24 hours
- A member of our legal team will contact you directly
- We'll schedule a consultation if needed

If you have any urgent legal matters or additional questions, please don't hesitate to call us directly.

Contact Information:
Email: hello@kristianhans.com
Website: www.kristianhans.com

Best regards,
The MWC Advocates Team

---
\xA9 2025 MWC Advocates. All rights reserved.
This is an automated confirmation email.
    `;
        return {
          subject: "Thank you for contacting MWC Advocates",
          htmlContent: html,
          textContent: text
        };
      }
    };
    email_service_zoho_default = new ZohoEmailService();
  }
});

// src/app.ts
var import_express7 = __toESM(require("express"));
var import_cors = __toESM(require("cors"));
var import_helmet = __toESM(require("helmet"));
var import_morgan = __toESM(require("morgan"));
var import_compression = __toESM(require("compression"));
var import_express_rate_limit = __toESM(require("express-rate-limit"));
var import_dotenv = __toESM(require("dotenv"));
var import_path2 = __toESM(require("path"));

// src/routes/services.routes.ts
var import_express = __toESM(require("express"));

// src/services/dataService.ts
var import_fs = __toESM(require("fs"));
var import_path = __toESM(require("path"));
var getDataDir = () => {
  const prodPath = import_path.default.join(__dirname, "../data");
  const devPath = import_path.default.join(__dirname, "../data");
  const altProdPath = import_path.default.join(process.cwd(), "dist/data");
  console.log("\u{1F50D} Checking data directory paths:");
  console.log(`   Production path: ${prodPath}`);
  console.log(`   Alternative path: ${altProdPath}`);
  if (import_fs.default.existsSync(prodPath)) {
    console.log(`\u2705 Using data directory: ${prodPath}`);
    return prodPath;
  } else if (import_fs.default.existsSync(altProdPath)) {
    console.log(`\u2705 Using alternative data directory: ${altProdPath}`);
    return altProdPath;
  } else {
    console.log(`\u274C Data directory not found at either path`);
    console.log(`   Trying: ${prodPath}`);
    console.log(`   Trying: ${altProdPath}`);
    return prodPath;
  }
};
var DATA_DIR = getDataDir();
var DataService = class {
  constructor() {
    this.cache = /* @__PURE__ */ new Map();
  }
  readJsonFile(filename) {
    try {
      if (this.cache.has(filename)) {
        console.log(`\u{1F4CB} Using cached data for ${filename}`);
        return this.cache.get(filename);
      }
      const possiblePaths = [
        import_path.default.join(__dirname, "../data", filename),
        import_path.default.join(__dirname, "../../src/data", filename),
        import_path.default.join(process.cwd(), "src/data", filename),
        import_path.default.join(process.cwd(), "server/src/data", filename)
      ];
      console.log(`\u{1F4C1} Attempting to read ${filename}...`);
      for (const filePath of possiblePaths) {
        try {
          console.log(`\u{1F50D} Checking: ${filePath}`);
          if (import_fs.default.existsSync(filePath)) {
            console.log(`\u2705 Found ${filename} at: ${filePath}`);
            const fileContent = import_fs.default.readFileSync(filePath, "utf-8");
            const data = JSON.parse(fileContent);
            this.cache.set(filename, data);
            console.log(`\u{1F4BE} Cached data for ${filename}`);
            return data;
          }
        } catch (readError) {
          console.log(`\u274C Failed to read ${filePath}: ${readError}`);
          continue;
        }
      }
      console.error(`\u274C Could not find ${filename} in any expected location`);
      return null;
    } catch (error) {
      console.error(`\u274C Error reading ${filename}:`, error);
      return null;
    }
  }
  /**
   * Clear cache (useful for development)
   */
  clearCache() {
    this.cache.clear();
  }
  /**
   * Get all services
   */
  getServices() {
    const data = this.readJsonFile("services.json");
    return data?.services || [];
  }
  /**
   * Get featured services only
   */
  getFeaturedServices() {
    return this.getServices().filter((service) => service.featured);
  }
  /**
   * Get service by ID
   */
  getServiceById(id) {
    const services = this.getServices();
    return services.find((service) => service.id === id) || null;
  }
  /**
   * Get all testimonials
   */
  getTestimonials() {
    const data = this.readJsonFile("testimonials.json");
    return data?.testimonials || [];
  }
  /**
   * Get recent testimonials (last 3)
   */
  getRecentTestimonials() {
    const testimonials = this.getTestimonials();
    return testimonials.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 3);
  }
  /**
   * Get testimonials by service
   */
  getTestimonialsByService(service) {
    return this.getTestimonials().filter((t) => t.service === service);
  }
  /**
   * Get all team members
   */
  getTeamMembers() {
    const data = this.readJsonFile("team.json");
    return data?.team || [];
  }
  /**
   * Get team member by ID
   */
  getTeamMemberById(id) {
    const team = this.getTeamMembers();
    return team.find((member) => member.id === id) || null;
  }
  /**
   * Get firm information
   */
  getFirmInfo() {
    const data = this.readJsonFile("firm.json");
    return data?.firm || null;
  }
  /**
   * Search content across all data
   */
  searchContent(query) {
    const searchTerm = query.toLowerCase();
    const services = this.getServices().filter(
      (service) => service.title.toLowerCase().includes(searchTerm) || service.description.toLowerCase().includes(searchTerm) || service.features.some((feature) => feature.toLowerCase().includes(searchTerm))
    );
    const testimonials = this.getTestimonials().filter(
      (testimonial) => testimonial.name.toLowerCase().includes(searchTerm) || testimonial.company.toLowerCase().includes(searchTerm) || testimonial.content.toLowerCase().includes(searchTerm) || testimonial.service.toLowerCase().includes(searchTerm)
    );
    const team = this.getTeamMembers().filter(
      (member) => member.name.toLowerCase().includes(searchTerm) || member.title.toLowerCase().includes(searchTerm) || member.specialization.toLowerCase().includes(searchTerm) || member.bio.toLowerCase().includes(searchTerm)
    );
    return { services, testimonials, team };
  }
};
var dataService_default = new DataService();

// src/routes/services.routes.ts
var router = import_express.default.Router();
router.get("/", async (req, res) => {
  try {
    console.log("\u{1F50D} Fetching services from JSON...");
    const services = dataService_default.getServices();
    console.log(`\u2705 Found ${services.length} services`);
    return res.json({
      success: true,
      data: services,
      source: "json",
      count: services.length
    });
  } catch (error) {
    console.error("\u274C Error fetching services:", error);
    return res.status(500).json({
      success: false,
      message: "Error loading services",
      data: []
    });
  }
});
router.get("/featured", async (req, res) => {
  try {
    const services = dataService_default.getFeaturedServices();
    console.log(`\u2705 Found ${services.length} featured services`);
    return res.json({
      success: true,
      data: services,
      source: "json",
      count: services.length
    });
  } catch (error) {
    console.error("\u274C Error fetching featured services:", error);
    return res.status(500).json({
      success: false,
      message: "Error loading featured services",
      data: []
    });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Service ID is required"
      });
    }
    const service = dataService_default.getServiceById(id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }
    return res.json({
      success: true,
      data: service,
      source: "json"
    });
  } catch (error) {
    console.error("\u274C Error fetching service:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});
var services_routes_default = router;

// src/routes/testimonials.routes.ts
var import_express2 = __toESM(require("express"));
var router2 = import_express2.default.Router();
router2.get("/", async (req, res) => {
  try {
    console.log("\u{1F50D} Fetching testimonials from JSON...");
    const testimonials = dataService_default.getTestimonials();
    console.log(`\u2705 Found ${testimonials.length} testimonials`);
    return res.json({
      success: true,
      data: testimonials,
      source: "json",
      count: testimonials.length
    });
  } catch (error) {
    console.error("\u274C Error fetching testimonials:", error);
    return res.status(500).json({
      success: false,
      message: "Error loading testimonials",
      data: []
    });
  }
});
router2.get("/recent", async (req, res) => {
  try {
    const testimonials = dataService_default.getRecentTestimonials();
    console.log(`\u2705 Found ${testimonials.length} recent testimonials`);
    return res.json({
      success: true,
      data: testimonials,
      source: "json",
      count: testimonials.length
    });
  } catch (error) {
    console.error("\u274C Error fetching recent testimonials:", error);
    return res.status(500).json({
      success: false,
      message: "Error loading recent testimonials",
      data: []
    });
  }
});
router2.get("/service/:service", async (req, res) => {
  try {
    const { service } = req.params;
    if (!service) {
      return res.status(400).json({
        success: false,
        message: "Service parameter is required"
      });
    }
    const testimonials = dataService_default.getTestimonialsByService(service);
    return res.json({
      success: true,
      data: testimonials,
      source: "json",
      count: testimonials.length
    });
  } catch (error) {
    console.error("\u274C Error fetching testimonials by service:", error);
    return res.status(500).json({
      success: false,
      message: "Error loading testimonials by service",
      data: []
    });
  }
});
var testimonials_routes_default = router2;

// src/routes/contact.routes.ts
var import_express3 = __toESM(require("express"));
var import_express_validator = require("express-validator");

// src/services/database.service.ts
var import_client = require("@prisma/client");

// src/services/googleSheets.service.ts
var import_googleapis = require("googleapis");
var GoogleSheetsService = class {
  constructor() {
    this.isInitialized = false;
    this.spreadsheetId = process.env.GOOGLE_SHEET_ID || "";
    this.auth = new import_googleapis.google.auth.JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"]
    });
    this.sheets = import_googleapis.google.sheets({ version: "v4", auth: this.auth });
  }
  /**
   * Initialize connection and verify access
   */
  async initialize() {
    try {
      if (!this.spreadsheetId || !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
        console.warn("\u26A0\uFE0F Google Sheets credentials not configured");
        return false;
      }
      await this.sheets.spreadsheets.get({
        spreadsheetId: this.spreadsheetId
      });
      this.isInitialized = true;
      console.log("\u2705 Google Sheets connected successfully");
      return true;
    } catch (error) {
      console.error("\u274C Failed to connect to Google Sheets:", error);
      this.isInitialized = false;
      return false;
    }
  }
  /**
   * Get all rows from a specific sheet
   */
  async getRows(sheetName) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A:Z`
        // Get all columns A to Z
      });
      const rows = response.data.values || [];
      if (rows.length === 0) return [];
      const headers = rows[0];
      const data = rows.slice(1);
      return data.map((row) => {
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = row[index] || "";
        });
        return obj;
      });
    } catch (error) {
      console.error(`Error reading ${sheetName}:`, error);
      return [];
    }
  }
  /**
   * Append a new row to a sheet
   */
  async appendRow(sheetName, data) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }
      const headersResponse = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!1:1`
      });
      const headers = headersResponse.data.values?.[0] || [];
      const rowData = headers.map((header) => {
        if (header === "id" && !data.id) {
          return Date.now().toString();
        }
        if (header === "created_at" && !data.created_at) {
          return (/* @__PURE__ */ new Date()).toISOString();
        }
        return data[header] || "";
      });
      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A:Z`,
        valueInputOption: "USER_ENTERED",
        resource: {
          values: [rowData]
        }
      });
      return true;
    } catch (error) {
      console.error(`Error appending to ${sheetName}:`, error);
      return false;
    }
  }
  /**
   * Update a specific row
   */
  async updateRow(sheetName, rowIndex, data) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }
      const headersResponse = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!1:1`
      });
      const headers = headersResponse.data.values?.[0] || [];
      const rowData = headers.map((header) => data[header] || "");
      await this.sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A${rowIndex + 2}:Z${rowIndex + 2}`,
        // +2 because row 1 is headers, and sheets are 1-indexed
        valueInputOption: "USER_ENTERED",
        resource: {
          values: [rowData]
        }
      });
      return true;
    } catch (error) {
      console.error(`Error updating ${sheetName}:`, error);
      return false;
    }
  }
  /**
   * Delete a row (actually just marks it as inactive)
   */
  async deleteRow(sheetName, rowIndex) {
    try {
      const rows = await this.getRows(sheetName);
      if (rowIndex >= rows.length) return false;
      const row = rows[rowIndex];
      if (!row) return false;
      row.active = "false";
      row.deleted_at = (/* @__PURE__ */ new Date()).toISOString();
      return await this.updateRow(sheetName, rowIndex, row);
    } catch (error) {
      console.error(`Error deleting from ${sheetName}:`, error);
      return false;
    }
  }
  /**
   * Service-specific methods
   */
  async getServices() {
    const rows = await this.getRows("services");
    return rows.filter((row) => row.active !== "false").map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      icon: row.icon,
      features: row.features ? row.features.split(",").map((f) => f.trim()) : []
    }));
  }
  async getTestimonials() {
    const rows = await this.getRows("testimonials");
    return rows.filter((row) => row.active !== "false").map((row) => ({
      id: row.id,
      client_name: row.client_name,
      position: row.position,
      company: row.company,
      content: row.content,
      rating: parseInt(row.rating) || 5
    }));
  }
  async saveContactSubmission(data) {
    return await this.appendRow("contact_submissions", {
      ...data,
      id: Date.now().toString(),
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  async getTeamMembers() {
    const rows = await this.getRows("team_members");
    return rows.filter((row) => row.active !== "false").map((row) => ({
      id: row.id,
      name: row.name,
      position: row.position,
      bio: row.bio,
      image_url: row.image_url,
      email: row.email
    }));
  }
  async getFAQs() {
    const rows = await this.getRows("faqs");
    return rows.filter((row) => row.active !== "false").sort((a, b) => (parseInt(a.order) || 0) - (parseInt(b.order) || 0)).map((row) => ({
      id: row.id,
      question: row.question,
      answer: row.answer,
      category: row.category
    }));
  }
  /**
   * Check if service is available
   */
  isAvailable() {
    return this.isInitialized;
  }
};
var googleSheets_service_default = new GoogleSheetsService();

// src/services/database.service.ts
var DatabaseService = class _DatabaseService {
  constructor() {
    this.useGoogleSheets = false;
    console.log("\u{1F527} Initializing DatabaseService...");
    console.log("\u{1F4CA} Environment:", process.env.NODE_ENV);
    console.log("\u{1F517} DATABASE_URL exists:", !!process.env.DATABASE_URL);
    if (process.env.DATABASE_URL) {
      const dbUrl = process.env.DATABASE_URL;
      console.log("\u{1F517} Database URL pattern:", dbUrl.substring(0, 20) + "...");
      if (dbUrl.includes("supabase")) {
        console.log("\u{1F4E6} Detected Supabase database");
      }
    }
    this.prisma = new import_client.PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error", "warn", "info"],
      datasources: {
        db: {
          url: process.env.DATABASE_URL
        }
      }
    });
    this.prisma.$connect().then(() => {
      console.log("\u2705 Prisma connected successfully to database");
    }).catch(async (error) => {
      console.error("\u274C Prisma connection failed with error:", {
        message: error.message,
        code: error.code,
        meta: error.meta
      });
      console.log("\u{1F504} Attempting to use Google Sheets as fallback...");
      const sheetsInitialized = await googleSheets_service_default.initialize();
      if (sheetsInitialized) {
        this.useGoogleSheets = true;
        console.log("\u2705 Using Google Sheets as database");
      } else {
        console.log("\u26A0\uFE0F Both database connections failed - using local data only");
      }
    });
  }
  /**
   * Get singleton instance of DatabaseService
   */
  static getInstance() {
    if (!_DatabaseService.instance) {
      _DatabaseService.instance = new _DatabaseService();
    }
    return _DatabaseService.instance;
  }
  /**
   * Connect to database
   */
  async connect() {
    try {
      await this.prisma.$connect();
      console.log("\u{1F4E6} Database connected successfully");
    } catch (error) {
      console.error("\u274C Database connection failed:", error);
      throw error;
    }
  }
  /**
   * Disconnect from database
   */
  async disconnect() {
    try {
      await this.prisma.$disconnect();
      console.log("\u{1F4E6} Database disconnected");
    } catch (error) {
      console.error("\u274C Database disconnection failed:", error);
      throw error;
    }
  }
  /**
   * Health check for database
   */
  async healthCheck() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      console.error("\u274C Database health check failed:", error);
      return false;
    }
  }
  /**
   * Check if database is connected
   */
  async isConnected() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      if (googleSheets_service_default.isAvailable()) {
        this.useGoogleSheets = true;
        return true;
      }
      return false;
    }
  }
  /**
   * Check if using Google Sheets
   */
  isUsingGoogleSheets() {
    return this.useGoogleSheets;
  }
  /**
   * Get Google Sheets service
   */
  getGoogleSheetsService() {
    return googleSheets_service_default;
  }
};
var database_service_default = DatabaseService;

// src/services/unifiedData.service.ts
var UnifiedDataService = class _UnifiedDataService {
  constructor() {
    this.dbService = database_service_default.getInstance();
    this.prisma = this.dbService.prisma;
  }
  static getInstance() {
    if (!_UnifiedDataService.instance) {
      _UnifiedDataService.instance = new _UnifiedDataService();
    }
    return _UnifiedDataService.instance;
  }
  /**
   * Get current database status
   */
  async getDatabaseStatus() {
    const supabaseHealthy = await this.dbService.healthCheck();
    const googleSheetsAvailable = googleSheets_service_default.isAvailable();
    return {
      primary: {
        type: "supabase",
        status: supabaseHealthy ? "healthy" : "unhealthy",
        connected: supabaseHealthy
      },
      fallback: {
        type: "google_sheets",
        status: googleSheetsAvailable ? "available" : "unavailable",
        connected: googleSheetsAvailable
      },
      currentlyUsing: this.dbService.isUsingGoogleSheets() ? "google_sheets" : "supabase"
    };
  }
  /**
   * Get services with automatic fallback
   */
  async getServices() {
    try {
      if (!this.dbService.isUsingGoogleSheets()) {
        try {
          const services = await this.prisma.service.findMany({
            orderBy: { createdAt: "desc" }
          });
          return services.map((service) => ({
            id: service.id,
            title: service.title,
            description: service.description,
            icon: service.icon || void 0,
            features: service.features || []
          }));
        } catch (error) {
          console.log("\u26A0\uFE0F Supabase query failed, falling back to Google Sheets:", error);
        }
      }
      const sheetsInitialized = await googleSheets_service_default.initialize();
      if (sheetsInitialized) {
        return await googleSheets_service_default.getServices();
      }
      console.error("\u274C Both databases unavailable for services");
      return [];
    } catch (error) {
      console.error("Error in getServices:", error);
      return [];
    }
  }
  /**
   * Get testimonials with automatic fallback
   */
  async getTestimonials() {
    try {
      if (!this.dbService.isUsingGoogleSheets()) {
        try {
          const testimonials = await this.prisma.testimonial.findMany({
            where: { isActive: true },
            orderBy: { createdAt: "desc" }
          });
          return testimonials.map((testimonial) => ({
            id: testimonial.id,
            client_name: testimonial.name,
            position: testimonial.position || void 0,
            company: testimonial.company || void 0,
            content: testimonial.content,
            rating: testimonial.rating,
            initials: testimonial.initials
          }));
        } catch (error) {
          console.log("\u26A0\uFE0F Supabase query failed, falling back to Google Sheets:", error);
        }
      }
      const sheetsInitialized = await googleSheets_service_default.initialize();
      if (sheetsInitialized) {
        return await googleSheets_service_default.getTestimonials();
      }
      console.error("\u274C Both databases unavailable for testimonials");
      return [];
    } catch (error) {
      console.error("Error in getTestimonials:", error);
      return [];
    }
  }
  /**
   * Save contact submission with automatic fallback
   */
  async saveContactSubmission(data) {
    try {
      if (!this.dbService.isUsingGoogleSheets()) {
        try {
          await this.prisma.contactSubmission.create({
            data: {
              name: data.name,
              email: data.email,
              phone: data.phone,
              subject: data.subject,
              message: data.message
            }
          });
          console.log("\u2705 Contact saved to Supabase");
          return true;
        } catch (error) {
          console.log("\u26A0\uFE0F Supabase save failed, falling back to Google Sheets:", error);
        }
      }
      const sheetsInitialized = await googleSheets_service_default.initialize();
      if (sheetsInitialized) {
        const success = await googleSheets_service_default.saveContactSubmission(data);
        if (success) {
          console.log("\u2705 Contact saved to Google Sheets");
        }
        return success;
      }
      console.error("\u274C Both databases unavailable for saving contact");
      return false;
    } catch (error) {
      console.error("Error in saveContactSubmission:", error);
      return false;
    }
  }
  /**
   * Get team members with automatic fallback
   */
  async getTeamMembers() {
    try {
      if (!this.dbService.isUsingGoogleSheets()) {
        try {
          return [];
        } catch (error) {
          console.log("\u26A0\uFE0F Supabase query failed, falling back to Google Sheets:", error);
        }
      }
      const sheetsInitialized = await googleSheets_service_default.initialize();
      if (sheetsInitialized) {
        return await googleSheets_service_default.getTeamMembers();
      }
      return [];
    } catch (error) {
      console.error("Error in getTeamMembers:", error);
      return [];
    }
  }
  /**
   * Get FAQs with automatic fallback
   */
  async getFAQs() {
    try {
      if (!this.dbService.isUsingGoogleSheets()) {
        try {
          const faqs = await this.prisma.fAQ.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" }
          });
          return faqs.map((faq) => ({
            id: faq.id,
            question: faq.question,
            answer: faq.answer,
            category: faq.category || void 0
          }));
        } catch (error) {
          console.log("\u26A0\uFE0F Supabase query failed, falling back to Google Sheets:", error);
        }
      }
      const sheetsInitialized = await googleSheets_service_default.initialize();
      if (sheetsInitialized) {
        return await googleSheets_service_default.getFAQs();
      }
      return [];
    } catch (error) {
      console.error("Error in getFAQs:", error);
      return [];
    }
  }
  /**
   * Force switch to Google Sheets (useful for testing)
   */
  async forceGoogleSheets() {
    const initialized = await googleSheets_service_default.initialize();
    if (initialized) {
      console.log("\u{1F504} Forced switch to Google Sheets");
    }
    return initialized;
  }
  /**
   * Sync data from Google Sheets to Supabase (one-way sync)
   */
  async syncFromSheetsToSupabase() {
    try {
      const supabaseHealthy = await this.dbService.healthCheck();
      if (!supabaseHealthy) {
        return { success: false, message: "Supabase is not available" };
      }
      const sheetsInitialized = await googleSheets_service_default.initialize();
      if (!sheetsInitialized) {
        return { success: false, message: "Google Sheets is not available" };
      }
      const services = await googleSheets_service_default.getServices();
      for (const service of services) {
        await this.prisma.service.upsert({
          where: { id: service.id },
          update: {
            title: service.title,
            description: service.description,
            icon: service.icon,
            features: service.features || []
          },
          create: {
            id: service.id,
            title: service.title,
            description: service.description,
            icon: service.icon,
            features: service.features || []
          }
        });
      }
      const testimonials = await googleSheets_service_default.getTestimonials();
      for (const testimonial of testimonials) {
        await this.prisma.testimonial.upsert({
          where: { id: testimonial.id },
          update: {
            name: testimonial.client_name,
            position: testimonial.position,
            company: testimonial.company,
            content: testimonial.content,
            rating: testimonial.rating,
            initials: testimonial.client_name ? testimonial.client_name.split(" ").map((n) => n[0]).join("").toUpperCase() : "NA"
          },
          create: {
            id: testimonial.id,
            name: testimonial.client_name,
            position: testimonial.position,
            company: testimonial.company,
            content: testimonial.content,
            rating: testimonial.rating,
            initials: testimonial.client_name ? testimonial.client_name.split(" ").map((n) => n[0]).join("").toUpperCase() : "NA"
          }
        });
      }
      return { success: true, message: "Data synced successfully from Google Sheets to Supabase" };
    } catch (error) {
      console.error("Sync error:", error);
      return { success: false, message: `Sync failed: ${error}` };
    }
  }
};
var unifiedData_service_default = UnifiedDataService;

// src/routes/contact.routes.ts
var emailService = process.env.NODE_ENV === "development" ? (init_email_service_mailhog(), __toCommonJS(email_service_mailhog_exports)).default : (init_email_service_zoho(), __toCommonJS(email_service_zoho_exports)).default;
var router3 = import_express3.default.Router();
var dataService = unifiedData_service_default.getInstance();
router3.post(
  "/",
  [
    (0, import_express_validator.body)("name").isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
    (0, import_express_validator.body)("email").isEmail().withMessage("Please provide a valid email address"),
    (0, import_express_validator.body)("message").isLength({ min: 10 }).withMessage("Message must be at least 10 characters"),
    (0, import_express_validator.body)("phone").optional().custom((value) => {
      if (!value) return true;
      const phoneRegex = /^[\+]?[\d\s\-\(\)\.]{7,20}$/;
      if (!phoneRegex.test(value)) {
        throw new Error("Please provide a valid phone number");
      }
      return true;
    })
  ],
  async (req, res) => {
    console.log("========================================");
    console.log("\u{1F4E8} NEW CONTACT FORM SUBMISSION");
    console.log("========================================");
    console.log("\u23F0 Timestamp:", (/* @__PURE__ */ new Date()).toISOString());
    console.log("\u{1F4CA} Environment:", process.env.NODE_ENV);
    try {
      console.log("\n[STEP 1] Validating form input...");
      const errors = (0, import_express_validator.validationResult)(req);
      if (!errors.isEmpty()) {
        console.log("\u274C Validation failed:", errors.array());
        res.status(400).json({
          success: false,
          errors: errors.array()
        });
        return;
      }
      console.log("\u2705 Form validation passed");
      const { name, email, phone, subject, message } = req.body;
      console.log("\u{1F4DD} Form data:", { name, email, phone: phone || "Not provided", subject: subject || "General Inquiry" });
      console.log("\n[STEP 2] Sending email notifications...");
      let emailResult = {
        adminSent: false,
        clientSent: false,
        adminError: void 0,
        clientError: void 0
      };
      try {
        console.log("\u{1F504} Initializing Zoho Mail service...");
        emailResult = await emailService.sendContactFormEmails({
          name,
          email,
          phone,
          subject,
          message
        });
        console.log("\u{1F4E7} Email Results:", {
          adminSent: emailResult.adminSent,
          clientSent: emailResult.clientSent,
          adminError: emailResult.adminError,
          clientError: emailResult.clientError
        });
        if (emailResult.adminSent) {
          console.log("\u2705 Admin notification email sent successfully");
        } else {
          console.log("\u274C Admin email failed:", emailResult.adminError);
        }
        if (emailResult.clientSent) {
          console.log("\u2705 Client confirmation email sent successfully");
        } else {
          console.log("\u274C Client email failed:", emailResult.clientError);
        }
        if (!emailResult.adminSent && !emailResult.clientSent) {
          console.warn("\u26A0\uFE0F WARNING: Both emails failed to send");
        }
      } catch (emailError) {
        console.error("\u274C CRITICAL: Email service error:", {
          message: emailError instanceof Error ? emailError.message : "Unknown error",
          stack: emailError instanceof Error ? emailError.stack : void 0
        });
      }
      console.log("\n[STEP 3] Saving to database...");
      let contactSubmission;
      const saved = await dataService.saveContactSubmission({
        name,
        email,
        phone,
        subject,
        message
      });
      const status = await dataService.getDatabaseStatus();
      if (saved) {
        contactSubmission = {
          id: Date.now().toString(),
          name,
          email,
          subject,
          message
        };
        console.log(`\u2705 Contact submission saved to ${status.currentlyUsing}`);
      } else {
        console.warn("\u26A0\uFE0F Failed to save to any database");
        contactSubmission = {
          id: `temp_${Date.now()}`,
          name,
          email,
          subject,
          message
        };
        console.log("\u{1F4DD} Created temporary submission ID:", contactSubmission.id);
      }
      console.log("\n[STEP 4] Sending response to client...");
      const responseData = {
        success: true,
        message: "Thank you for your message. We will get back to you soon.",
        data: {
          id: contactSubmission.id,
          emailsSent: {
            admin: emailResult.adminSent,
            client: emailResult.clientSent
          }
        }
      };
      console.log("\u2705 SUCCESS: Contact form processed");
      console.log("\u{1F4CA} Summary:", {
        submissionId: contactSubmission.id,
        emailsSent: `Admin: ${emailResult.adminSent}, Client: ${emailResult.clientSent}`,
        databaseSaved: !contactSubmission.id.startsWith("temp_")
      });
      console.log("========================================\n");
      res.status(201).json(responseData);
    } catch (error) {
      console.error("\u274C CRITICAL ERROR in contact form submission:", {
        message: error instanceof Error ? error.message : "Unknown error",
        stack: error instanceof Error ? error.stack : void 0
      });
      console.log("========================================\n");
      res.status(500).json({
        success: false,
        error: "Failed to submit contact form"
      });
    }
  }
);
router3.get("/submissions", async (req, res) => {
  try {
    console.warn("Contact submissions endpoint not fully implemented for unified service");
    res.json({
      success: true,
      data: [],
      message: "This endpoint needs implementation for unified data service"
    });
  } catch (error) {
    console.error("Error fetching contact submissions:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch contact submissions"
    });
  }
});
var contact_routes_default = router3;

// src/routes/faq.routes.ts
var import_express4 = __toESM(require("express"));
var import_express_validator2 = require("express-validator");
var router4 = import_express4.default.Router();
var db = database_service_default.getInstance();
router4.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const whereClause = { isActive: true };
    if (category) {
      whereClause.category = category;
    }
    const faqs = await db.prisma.fAQ.findMany({
      where: whereClause,
      orderBy: [{ order: "asc" }, { createdAt: "asc" }]
    });
    res.json({
      success: true,
      data: faqs
    });
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch FAQs"
    });
  }
});
router4.post(
  "/",
  [
    (0, import_express_validator2.body)("question").isLength({ min: 5 }).withMessage("Question must be at least 5 characters"),
    (0, import_express_validator2.body)("answer").isLength({ min: 10 }).withMessage("Answer must be at least 10 characters"),
    (0, import_express_validator2.body)("category").notEmpty().withMessage("Category is required"),
    (0, import_express_validator2.body)("order").optional().isInt().withMessage("Order must be a number")
  ],
  async (req, res) => {
    try {
      const errors = (0, import_express_validator2.validationResult)(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          errors: errors.array()
        });
        return;
      }
      const { question, answer, category, order = 0 } = req.body;
      const faq = await db.prisma.fAQ.create({
        data: {
          question,
          answer,
          category,
          order
        }
      });
      res.status(201).json({
        success: true,
        data: faq
      });
    } catch (error) {
      console.error("Error creating FAQ:", error);
      res.status(500).json({
        success: false,
        error: "Failed to create FAQ"
      });
    }
  }
);
var faq_routes_default = router4;

// src/routes/health.routes.ts
var import_express5 = __toESM(require("express"));
var router5 = import_express5.default.Router();
var dataService2 = unifiedData_service_default.getInstance();
var dbService = database_service_default.getInstance();
router5.get("/", async (_req, res) => {
  res.json({
    status: "healthy",
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    service: "MWC Advocates API"
  });
});
router5.get("/databases", async (_req, res) => {
  try {
    const status = await dataService2.getDatabaseStatus();
    res.json({
      status: "operational",
      databases: status,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  } catch (error) {
    console.error("Health check error:", error);
    res.status(500).json({
      status: "error",
      error: "Failed to check database status",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
});
router5.get("/supabase", async (_req, res) => {
  try {
    const healthy = await dbService.healthCheck();
    res.json({
      status: healthy ? "healthy" : "unhealthy",
      database: "supabase",
      connected: healthy,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  } catch (error) {
    console.error("Supabase health check error:", error);
    res.status(500).json({
      status: "error",
      database: "supabase",
      error: "Failed to check Supabase connection",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
});
router5.get("/google-sheets", async (_req, res) => {
  try {
    const googleSheetsService = dbService.getGoogleSheetsService();
    const available = googleSheetsService.isAvailable();
    if (!available) {
      await googleSheetsService.initialize();
    }
    const finalStatus = googleSheetsService.isAvailable();
    res.json({
      status: finalStatus ? "available" : "unavailable",
      database: "google_sheets",
      connected: finalStatus,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  } catch (error) {
    console.error("Google Sheets health check error:", error);
    res.status(500).json({
      status: "error",
      database: "google_sheets",
      error: "Failed to check Google Sheets connection",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
});
router5.post("/sync", async (_req, res) => {
  try {
    const result = await dataService2.syncFromSheetsToSupabase();
    if (result.success) {
      res.json({
        status: "success",
        message: result.message,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
    } else {
      res.status(400).json({
        status: "failed",
        message: result.message,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
  } catch (error) {
    console.error("Sync error:", error);
    res.status(500).json({
      status: "error",
      error: "Failed to sync data",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
});
router5.post("/force-google-sheets", async (_req, res) => {
  try {
    const success = await dataService2.forceGoogleSheets();
    res.json({
      status: success ? "switched" : "failed",
      message: success ? "Forced switch to Google Sheets" : "Failed to switch to Google Sheets",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  } catch (error) {
    console.error("Force switch error:", error);
    res.status(500).json({
      status: "error",
      error: "Failed to force switch",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
});
var health_routes_default = router5;

// src/routes/wake.routes.ts
var import_express6 = __toESM(require("express"));
var router6 = import_express6.default.Router();
router6.get("/", (_req, res) => {
  res.json({
    status: "awake",
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
var wake_routes_default = router6;

// src/app.ts
import_dotenv.default.config();
var App = class {
  constructor() {
    this.app = (0, import_express7.default)();
    this.configureMiddleware();
    this.configureRoutes();
    this.configureErrorHandling();
  }
  /**
   * Configure middleware for security, logging, and request processing
   */
  configureMiddleware() {
    this.app.use((req, res, next) => {
      console.log(`\u{1F4E1} ${req.method} ${req.path} from origin: ${req.headers.origin || "NO ORIGIN"}`);
      next();
    });
    const frameSources = [
      "'self'",
      "https://www.google.com",
      "https://maps.google.com",
      "https://www.google.co.ke"
    ];
    this.app.use((0, import_helmet.default)({
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "frame-src": frameSources,
          "child-src": frameSources
        }
      },
      crossOriginEmbedderPolicy: false
    }));
    const allowedOrigins = [
      process.env.FRONTEND_URL || "http://localhost:5173",
      "https://mwc-advocates-frontend.onrender.com",
      "https://mwc-advocates-1.onrender.com",
      // Your new frontend service
      "https://mwc-advocates-web.onrender.com",
      // Alternative name
      "http://localhost:5173",
      "http://localhost:3000",
      "https://mwc-advocates.onrender.com",
      "https://site--mwc-advocates--tkzbdsdh56l7.code.run/",
      // Add common variations
      "https://mwc-advocates-frontend-*.onrender.com"
    ];
    console.log("\u{1F512} CORS Configuration initialized");
    console.log("   Allowed origins:", allowedOrigins);
    this.app.use((0, import_cors.default)({
      origin: (origin, callback) => {
        console.log(`\u{1F4E1} CORS request from origin: ${origin || "NO ORIGIN"}`);
        if (!origin) {
          console.log("\u2705 Allowing request with no origin");
          return callback(null, true);
        }
        if (allowedOrigins.includes(origin)) {
          console.log(`\u2705 CORS allowed (exact match): ${origin}`);
          return callback(null, true);
        }
        try {
          const hostname = new URL(origin).hostname.toLowerCase();
          if (hostname.endsWith(".onrender.com") && hostname.startsWith("mwc-advocates")) {
            console.log(`\u2705 CORS allowed (Render pattern): ${origin}`);
            return callback(null, true);
          }
        } catch {
        }
        console.log(`\u274C CORS BLOCKED: ${origin}`);
        console.log("   Not in allowed origins:", allowedOrigins);
        const msg = "The CORS policy for this site does not allow access from the specified Origin.";
        return callback(new Error(msg), false);
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
      preflightContinue: false,
      optionsSuccessStatus: 204
    }));
    const limiter = (0, import_express_rate_limit.default)({
      windowMs: 15 * 60 * 1e3,
      // 15 minutes
      max: 100,
      // limit each IP to 100 requests per windowMs
      message: "Too many requests from this IP, please try again later."
    });
    this.app.use("/api/", limiter);
    const contactLimiter = (0, import_express_rate_limit.default)({
      windowMs: 60 * 60 * 1e3,
      // 1 hour
      max: 5,
      // limit each IP to 5 contact form submissions per hour
      message: "Too many contact form submissions, please try again later."
    });
    this.app.use("/api/contact", contactLimiter);
    this.app.use((0, import_morgan.default)("combined"));
    this.app.use((0, import_compression.default)());
    this.app.use(import_express7.default.json({ limit: "10mb" }));
    this.app.use(import_express7.default.urlencoded({ extended: true, limit: "10mb" }));
    this.app.use("/uploads", import_express7.default.static("uploads"));
  }
  /**
   * Configure API routes
   */
  configureRoutes() {
    this.app.get("/health", (req, res) => {
      res.status(200).json({
        status: "OK",
        message: "MWC Advocates API is running",
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
    });
    this.app.use("/api/wake", wake_routes_default);
    this.app.use("/api/services", services_routes_default);
    this.app.use("/api/testimonials", testimonials_routes_default);
    this.app.use("/api/contact", contact_routes_default);
    this.app.use("/api/faq", faq_routes_default);
    this.app.use("/api/health", health_routes_default);
    const staticLimiter = (0, import_express_rate_limit.default)({
      windowMs: 15 * 60 * 1e3,
      max: 500,
      standardHeaders: true,
      legacyHeaders: false
    });
    if (process.env.NODE_ENV === "production") {
      const clientDistPath = import_path2.default.join(__dirname, "../../client/dist");
      console.log(`\u{1F4E6} Serving static files from: ${clientDistPath}`);
      this.app.use(staticLimiter, import_express7.default.static(clientDistPath));
      this.app.get("*", staticLimiter, (req, res) => {
        res.sendFile(import_path2.default.join(clientDistPath, "index.html"));
      });
    } else {
      this.app.use("*", staticLimiter, (req, res) => {
        res.status(404).json({
          error: "Route not found",
          message: `Cannot ${req.method} ${req.originalUrl}`
        });
      });
    }
  }
  /**
   * Configure error handling middleware
   */
  configureErrorHandling() {
    this.app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(err.status || 500).json({
        error: "Internal server error",
        message: process.env.NODE_ENV === "production" ? "Something went wrong!" : err.message
      });
    });
  }
};
var app_default = new App().app;

// src/server.ts
var import_client2 = require("@prisma/client");
var PORT = parseInt(process.env.PORT || "8080", 10);
var prisma = new import_client2.PrismaClient();
async function startServer() {
  try {
    const server = app_default.listen(PORT, "0.0.0.0", () => {
      console.log(`\u{1F680} Server running on port ${PORT}`);
      console.log(`\u{1F3E5} Health check: http://0.0.0.0:${PORT}/health`);
      console.log(`\u{1F4DA} API base URL: http://0.0.0.0:${PORT}/api`);
      if (process.env.NODE_ENV === "production") {
        console.log("\u{1F310} Production server ready for connections");
      }
    });
    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(`\u274C Port ${PORT} is already in use`);
      } else {
        console.error("\u274C Server error:", error);
      }
      process.exit(1);
    });
    console.log("\u{1F50C} Attempting database connection...");
    connectToDatabase().catch((error) => {
      console.log("\u{1F504} Server running without database connection - API will use fallback data");
    });
  } catch (error) {
    console.error("\u274C Failed to start server:", error);
    process.exit(1);
  }
}
async function connectToDatabase(retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await Promise.race([
        prisma.$connect(),
        new Promise(
          (_, reject) => setTimeout(() => reject(new Error("Database connection timeout")), 15e3)
        )
      ]);
      console.log("\u2705 Database connected successfully");
      return;
    } catch (error) {
      console.warn(`\u26A0\uFE0F Database connection attempt ${i + 1}/${retries} failed:`, error instanceof Error ? error.message : error);
      if (i === retries - 1) {
        console.error("\u274C All database connection attempts failed");
        console.log("\u{1F504} Server will continue running without database - some features may be limited");
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 2e3 * (i + 1)));
    }
  }
}
process.on("SIGINT", async () => {
  console.log("\n\u{1F6D1} Shutting down gracefully...");
  await prisma.$disconnect();
  process.exit(0);
});
process.on("SIGTERM", async () => {
  console.log("\n\u{1F6D1} Shutting down gracefully...");
  await prisma.$disconnect();
  process.exit(0);
});
startServer();
//# sourceMappingURL=server.js.map
