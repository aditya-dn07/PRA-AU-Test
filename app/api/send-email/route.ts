import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { after } from "next/server";
import { saveSubmission } from "@/lib/forms/saveSubmission";
import { AU_GENERAL_ENQUIRY_EMAIL } from "@/lib/link-url";
import { isValidEnquiryPhone } from "@/lib/forms/phone";

// Lazy initialization - only create Resend instance when needed
function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Resend(apiKey);
}

type FormType =
  | "contact"
  | "contact-us"
  | "newsletter"
  | "sell-your-land"
  | "become-contractor"
  | "download-brochure"
  | "book-visit";

interface BaseFormData {
  formType: FormType;
  email: string;
}

interface ContactFormData extends BaseFormData {
  formType: "contact";
  firstName: string;
  lastName: string;
  phone: string;
  propertyTitle?: string;
  purpose?: "property-enquiry" | "register-interest";
  residenceType?: string;
  buyerType?: string;
  message?: string;
}

interface ContactUsFormData extends BaseFormData {
  formType: "contact-us";
  name: string;
  phone: string;
  message?: string;
}

interface NewsletterFormData extends BaseFormData {
  formType: "newsletter";
}

interface SellYourLandFormData extends BaseFormData {
  formType: "sell-your-land";
  name: string;
  phone: string;
  message?: string;
}

interface BecomeContractorFormData extends BaseFormData {
  formType: "become-contractor";
  companyName: string;
  trade: string;
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  teamSize: string;
  yearsTrading?: string;
  healthSafetyPolicy?: string;
  additionalNotes?: string;
}

interface DownloadBrochureFormData extends BaseFormData {
  formType: "download-brochure";
  name: string;
  phone: string;
  propertyTitle?: string;
  unitName?: string;
}

interface BookVisitFormData extends BaseFormData {
  formType: "book-visit";
  name: string;
  phone: string;
  date: string;
  time: string;
  preference1?: string;
  preference2?: string;
  propertyTitle?: string;
  unitName?: string;
}

type FormData =
  | ContactFormData
  | ContactUsFormData
  | NewsletterFormData
  | SellYourLandFormData
  | BecomeContractorFormData
  | DownloadBrochureFormData
  | BookVisitFormData;

// Helper function to escape HTML
function escapeHtml(text: string | undefined): string {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Helper function to create email template wrapper
function createEmailWrapper(title: string, content: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #ffcb05 0%, #ffd700 100%); padding: 30px 40px; text-align: center;">
              <h1 style="margin: 0; color: #1a1a1a; font-size: 28px; font-weight: bold; letter-spacing: 0.05em;">
                ${escapeHtml(title)}
              </h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              ${content}
              
              <!-- Footer -->
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
                <tr>
                  <td style="text-align: center; padding: 20px 0;">
                    <p style="margin: 0; color: #999999; font-size: 12px;">
                      This email was sent from your website contact form.<br>
                      Submitted on ${new Date().toLocaleString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

// Helper function to create info row
function createInfoRow(label: string, value: string, isLink = false): string {
  let valueHtml = escapeHtml(value);
  if (isLink) {
    const href = label === "Email:" ? `mailto:${value}` : `tel:${value}`;
    valueHtml = `<a href="${href}" style="color: #0066cc; text-decoration: none;">${escapeHtml(value)}</a>`;
  }

  return `
    <tr>
      <td style="padding: 8px 0; color: #666666; font-size: 14px; font-weight: 600; width: 140px;">${escapeHtml(label)}</td>
      <td style="padding: 8px 0; color: #1a1a1a; font-size: 14px;">${valueHtml}</td>
    </tr>
  `;
}

// Helper function to create section
function createSection(title: string, content: string): string {
  return `
    <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
      <tr>
        <td style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
          <h2 style="margin: 0 0 20px 0; color: #1a1a1a; font-size: 20px; font-weight: bold; border-bottom: 2px solid #ffcb05; padding-bottom: 10px;">
            ${escapeHtml(title)}
          </h2>
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            ${content}
          </table>
        </td>
      </tr>
    </table>
  `;
}

// Generate notification email HTML based on form type
function generateNotificationEmailHtml(formData: FormData): string {
  let content = "";

  switch (formData.formType) {
    case "contact": {
      const data = formData as ContactFormData;
      const contactInfo = `
        ${createInfoRow("Name:", `${data.firstName} ${data.lastName}`)}
        ${createInfoRow("Email:", data.email, true)}
        ${createInfoRow("Phone:", data.phone, true)}
      `;
      content += createSection("Contact Information", contactInfo);

      if (data.propertyTitle || data.residenceType || data.buyerType) {
        const preferences = `
          ${data.propertyTitle ? createInfoRow("Property:", data.propertyTitle) : ""}
          ${data.purpose === "register-interest" ? createInfoRow("Request:", "Register Interest") : ""}
          ${data.residenceType ? createInfoRow("Residence Type:", data.residenceType) : ""}
          ${data.buyerType ? createInfoRow("Buyer Type:", data.buyerType) : ""}
        `;
        content += createSection("Property Preferences", preferences);
      }

      if (data.message) {
        content += `
          <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <tr>
              <td style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
                <h2 style="margin: 0 0 15px 0; color: #1a1a1a; font-size: 20px; font-weight: bold; border-bottom: 2px solid #ffcb05; padding-bottom: 10px;">
                  Message
                </h2>
                <p style="margin: 0; color: #1a1a1a; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
              </td>
            </tr>
          </table>
        `;
      }
      break;
    }

    case "contact-us": {
      const data = formData as ContactUsFormData;
      const contactInfo = `
        ${createInfoRow("Name:", data.name)}
        ${createInfoRow("Email:", data.email, true)}
        ${createInfoRow("Phone:", data.phone, true)}
      `;
      content += createSection("Contact Information", contactInfo);

      if (data.message) {
        content += `
          <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <tr>
              <td style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
                <h2 style="margin: 0 0 15px 0; color: #1a1a1a; font-size: 20px; font-weight: bold; border-bottom: 2px solid #ffcb05; padding-bottom: 10px;">
                  Message
                </h2>
                <p style="margin: 0; color: #1a1a1a; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
              </td>
            </tr>
          </table>
        `;
      }
      break;
    }

    case "newsletter": {
      const data = formData as NewsletterFormData;
      content = createSection("Signup details", createInfoRow("Email:", data.email, true));
      break;
    }

    case "sell-your-land": {
      const data = formData as SellYourLandFormData;
      const contactInfo = `
        ${createInfoRow("Name:", data.name)}
        ${createInfoRow("Email:", data.email, true)}
        ${createInfoRow("Phone:", data.phone, true)}
      `;
      content += createSection("Contact Information", contactInfo);

      if (data.message) {
        content += `
          <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <tr>
              <td style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
                <h2 style="margin: 0 0 15px 0; color: #1a1a1a; font-size: 20px; font-weight: bold; border-bottom: 2px solid #ffcb05; padding-bottom: 10px;">
                  Message
                </h2>
                <p style="margin: 0; color: #1a1a1a; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
              </td>
            </tr>
          </table>
        `;
      }
      break;
    }

    case "become-contractor": {
      const data = formData as BecomeContractorFormData;
      const companyInfo = `
        ${createInfoRow("Company Name:", data.companyName)}
        ${createInfoRow("Trade:", data.trade)}
        ${createInfoRow("City:", data.city)}
        ${createInfoRow("Team Size:", data.teamSize)}
        ${data.yearsTrading ? createInfoRow("Years Trading:", data.yearsTrading) : ""}
        ${data.healthSafetyPolicy ? createInfoRow("Health & Safety Policy:", data.healthSafetyPolicy) : ""}
      `;
      content += createSection("Company Information", companyInfo);

      const contactInfo = `
        ${createInfoRow("Contact Name:", `${data.firstName} ${data.lastName}`)}
        ${createInfoRow("Email:", data.email, true)}
        ${createInfoRow("Phone:", data.phone, true)}
      `;
      content += createSection("Contact Information", contactInfo);

      if (data.additionalNotes) {
        content += `
          <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <tr>
              <td style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
                <h2 style="margin: 0 0 15px 0; color: #1a1a1a; font-size: 20px; font-weight: bold; border-bottom: 2px solid #ffcb05; padding-bottom: 10px;">
                  Additional Notes
                </h2>
                <p style="margin: 0; color: #1a1a1a; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(data.additionalNotes)}</p>
              </td>
            </tr>
          </table>
        `;
      }
      break;
    }

    case "download-brochure": {
      const data = formData as DownloadBrochureFormData;
      const contactInfo = `
        ${createInfoRow("Name:", data.name)}
        ${createInfoRow("Email:", data.email, true)}
        ${createInfoRow("Phone:", data.phone, true)}
        ${data.propertyTitle ? createInfoRow("Property:", data.propertyTitle) : ""}
        ${data.unitName ? createInfoRow("Unit:", data.unitName) : ""}
      `;
      content += createSection("Contact Information", contactInfo);
      break;
    }

    case "book-visit": {
      const data = formData as BookVisitFormData;
      const contactInfo = `
        ${createInfoRow("Name:", data.name)}
        ${createInfoRow("Email:", data.email, true)}
        ${createInfoRow("Phone:", data.phone, true)}
        ${data.propertyTitle ? createInfoRow("Property:", data.propertyTitle) : ""}
        ${data.unitName ? createInfoRow("Unit:", data.unitName) : ""}
      `;
      const visitDetails = `
        ${createInfoRow("Preferred Date:", data.date)}
        ${createInfoRow("Preferred Time:", data.time)}
        ${data.preference1 ? createInfoRow("Preference 1:", data.preference1) : ""}
        ${data.preference2 ? createInfoRow("Preference 2:", data.preference2) : ""}
      `;
      content += createSection("Contact Information", contactInfo);
      content += createSection("Visit Details", visitDetails);
      break;
    }
  }

  const introText =
    formData.formType === "newsletter"
      ? "You have received a newsletter signup request."
      : "You have received a new inquiry from your website contact form.";

  return createEmailWrapper(
    getFormTitle(formData.formType),
    `<p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">${introText}</p>${content}`
  );
}

// Generate confirmation email HTML
function generateConfirmationEmailHtml(formData: FormData): string {
  let greeting = "";
  let message = "";
  let subject = "";

  switch (formData.formType) {
    case "contact":
    case "contact-us": {
      const name =
        formData.formType === "contact"
          ? (formData as ContactFormData).firstName
          : (formData as ContactUsFormData).name?.split(" ")[0] ||
            "Valued Customer";
      greeting = `Dear ${name},`;
      message = `
        <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          Thank you for reaching out to PRA Developments. We have received your inquiry and our team will get back to you shortly.
        </p>
        <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          We appreciate your interest in our properties and look forward to helping you find your dream home.
        </p>
      `;
      subject = "Thank you for contacting PRA Developments";
      break;
    }

    case "newsletter": {
      greeting = "Hello,";
      message = `
        <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          Thank you for your interest in the PRA Developments newsletter. We have received your signup request.
        </p>
      `;
      subject = getConfirmationSubject(formData);
      break;
    }

    case "sell-your-land": {
      const name =
        (formData as SellYourLandFormData).name?.split(" ")[0] ||
        "Valued Customer";
      greeting = `Dear ${name},`;
      message = `
        <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          Thank you for your interest in selling your land to PRA Developments. We have received your inquiry and our team will review your submission shortly.
        </p>
        <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          We'll be in touch soon to discuss how we can work together.
        </p>
      `;
      subject = "Thank you for your land sale inquiry - PRA Developments";
      break;
    }

    case "become-contractor": {
      const firstName = (formData as BecomeContractorFormData).firstName;
      greeting = `Dear ${firstName},`;
      message = `
        <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          Thank you for your interest in becoming a contractor with PRA Developments. We have received your application and our team will review it shortly.
        </p>
        <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          We appreciate your commitment to excellence and quality, and we look forward to the possibility of working together.
        </p>
      `;
      subject = "Thank you for your contractor application - PRA Developments";
      break;
    }

    case "download-brochure": {
      const name =
        (formData as DownloadBrochureFormData).name?.split(" ")[0] ||
        "Valued Customer";
      greeting = `Dear ${name},`;
      message = `
        <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          Thank you for your interest in our property. We have received your request for the brochure and our team will get back to you shortly.
        </p>
        <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          We appreciate your interest in our properties and look forward to helping you find your dream home.
        </p>
      `;
      subject = "Thank you for your brochure request - PRA Developments";
      break;
    }

    case "book-visit": {
      const name =
        (formData as BookVisitFormData).name?.split(" ")[0] ||
        "Valued Customer";
      greeting = `Dear ${name},`;
      message = `
        <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          Thank you for booking a visit with PRA Developments. We have received your preferred date and time and our team will confirm your appointment shortly.
        </p>
        <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
          We look forward to showing you around and answering any questions you may have about the property.
        </p>
      `;
      subject = "Thank you for booking a visit - PRA Developments";
      break;
    }
  }

  return createEmailWrapper(
    "Thank You!",
    `
      <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
        ${greeting}
      </p>
      ${message}
      <p style="margin: 0; color: #333333; font-size: 16px; line-height: 1.6;">
        Best regards,<br>
        <strong>The PRA Developments Team</strong>
      </p>
    `
  );
}

function getFormTitle(formType: FormType): string {
  const titles: Record<FormType, string> = {
    contact: "NEW CONTACT FORM SUBMISSION",
    "contact-us": "NEW CONTACT US FORM SUBMISSION",
    newsletter: "NEW NEWSLETTER SIGNUP REQUEST",
    "sell-your-land": "NEW LAND SALE INQUIRY",
    "become-contractor": "NEW CONTRACTOR APPLICATION",
    "download-brochure": "NEW BROCHURE DOWNLOAD REQUEST",
    "book-visit": "NEW BOOK A VISIT REQUEST",
  };
  return titles[formType];
}

function getEmailSubject(formData: FormData): string {
  switch (formData.formType) {
    case "contact": {
      const data = formData as ContactFormData;
      return `New Contact Form Submission from ${data.firstName} ${data.lastName}`;
    }
    case "contact-us": {
      const data = formData as ContactUsFormData;
      return `New Contact Us Form Submission from ${data.name}`;
    }
    case "newsletter": {
      return "New Newsletter Signup Request";
    }
    case "sell-your-land": {
      const data = formData as SellYourLandFormData;
      return `New Land Sale Inquiry from ${data.name}`;
    }
    case "become-contractor": {
      const data = formData as BecomeContractorFormData;
      return `New Contractor Application from ${data.companyName}`;
    }
    case "download-brochure": {
      const data = formData as DownloadBrochureFormData;
      return `New Brochure Download Request from ${data.name}`;
    }
    case "book-visit": {
      const data = formData as BookVisitFormData;
      return `New Book A Visit Request from ${data.name}`;
    }
    default:
      return "New Form Submission";
  }
}

function validateFormData(formData: any): { valid: boolean; error?: string } {
  if (!formData || typeof formData !== "object" || Array.isArray(formData)) {
    return { valid: false, error: "Invalid form data" };
  }

  if (typeof formData.formType !== "string" || !formData.formType) {
    return { valid: false, error: "Form type is required" };
  }

  if (typeof formData.email !== "string" || !formData.email) {
    return { valid: false, error: "Email is required" };
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    return { valid: false, error: "Invalid email format" };
  }

  if ((formData.propertyTitle !== undefined && typeof formData.propertyTitle !== "string") ||
      (formData.unitName !== undefined && typeof formData.unitName !== "string")) {
    return { valid: false, error: "Invalid property details" };
  }
  if (formData.formType === "contact" && formData.purpose !== undefined &&
      formData.purpose !== "register-interest" && formData.purpose !== "property-enquiry") {
    return { valid: false, error: "Invalid enquiry purpose" };
  }

  switch (formData.formType) {
    case "contact": {
      if (!formData.firstName || !formData.lastName || !formData.phone) {
        return {
          valid: false,
          error: "Missing required fields: firstName, lastName, phone",
        };
      }
      break;
    }
    case "contact-us":
    case "sell-your-land": {
      if (!formData.name || !formData.phone) {
        return { valid: false, error: "Missing required fields: name, phone" };
      }
      break;
    }
    case "newsletter": {
      // Only email is required, already validated
      break;
    }
    case "become-contractor": {
      if (
        !formData.companyName ||
        !formData.trade ||
        !formData.firstName ||
        !formData.lastName ||
        !formData.phone ||
        !formData.city ||
        !formData.teamSize
      ) {
        return {
          valid: false,
          error:
            "Missing required fields: companyName, trade, firstName, lastName, phone, city, teamSize",
        };
      }
      break;
    }
    case "download-brochure": {
      if (!formData.name || !formData.phone) {
        return { valid: false, error: "Missing required fields: name, phone" };
      }
      break;
    }
    case "book-visit": {
      if (
        !formData.name ||
        !formData.phone ||
        !formData.date ||
        !formData.time
      ) {
        return {
          valid: false,
          error: "Missing required fields: name, phone, date, time",
        };
      }
      break;
    }
    default:
      return { valid: false, error: "Invalid form type" };
  }

  if (formData.formType !== "newsletter" && !isValidEnquiryPhone(formData.phone)) {
    return { valid: false, error: "Enter a valid phone number." };
  }

  return { valid: true };
}

export async function POST(request: NextRequest) {
  try {
    let formData: any;
    try {
      formData = await request.json();
    } catch (jsonError) {
      console.error("Error parsing request JSON:", jsonError);
      return NextResponse.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    // Validate form data
    const validation = validateFormData(formData);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const submissionData = { ...formData };
    const sourcePage = request.headers.get("referer");
    after(async () => {
      try {
        await saveSubmission({ ...submissionData, sourcePage });
      } catch {
        console.error("[forms] save failed");
      }
    });

    // Get email configuration from environment variables
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "PRA Developments <no-reply@pradevelopments.com.au>";
    const notificationEmail = AU_GENERAL_ENQUIRY_EMAIL;

    // Check if we're using test mode (onboarding@resend.dev)
    const isTestMode =
      fromEmail === "onboarding@resend.dev" ||
      fromEmail.includes("onboarding@resend.dev");

    // Check if Resend is configured
    const resend = getResendClient();
    if (!resend) {
      console.warn("Resend API key not configured. Email functionality disabled.");
      // Never report success when no email can be delivered.
      return NextResponse.json(
        {
          error: "Email service is temporarily unavailable. Please try again later.",
        },
        { status: 503 }
      );
    }

    // Generate notification email HTML
    const notificationHtml = generateNotificationEmailHtml(formData);
    const emailSubject = formData.formType === "contact" && formData.purpose === "register-interest"
      ? "Register Interest | PRA Developments Australia"
      : getEmailSubject(formData);

    // Send notification email to your team first (this should always work)
    const { data: notificationData, error: notificationError } =
      await resend.emails.send({
        from: fromEmail,
        to: [notificationEmail],
        subject: emailSubject,
        html: notificationHtml,
        replyTo: formData.email, // So you can reply directly to the customer
      });

    // If notification email fails, return error
    if (notificationError) {
      console.error("Resend error (notification email):", notificationError);
      return NextResponse.json(
        { error: "Failed to send notification email" },
        { status: 500 }
      );
    }

    // Only send confirmation email if:
    // 1. We're not in test mode (have verified domain), OR
    // 2. The user's email matches the notification email (verified email in test mode)
    let confirmationSent = false;
    if (
      !isTestMode ||
      formData.email.toLowerCase() === notificationEmail.toLowerCase()
    ) {
      try {
        const confirmationHtml = generateConfirmationEmailHtml(formData);
        const confirmationSubject = getConfirmationSubject(formData);

        const { data, error } = await resend.emails.send({
          from: fromEmail,
          to: [formData.email],
          subject: confirmationSubject,
          html: confirmationHtml,
        });

        if (error) {
          console.warn("Resend warning (confirmation email):", error);
          // Don't fail the request if confirmation email fails, notification was sent successfully
        } else {
          confirmationSent = true;
        }
      } catch (error) {
        console.warn("Error sending confirmation email:", error);
        // Don't fail the request if confirmation email fails
      }
    } else {
      console.log(
        "Skipping confirmation email - test mode and recipient is not verified email"
      );
    }

    return NextResponse.json(
      {
        message: "Email sent successfully",
        data: notificationData,
        confirmationSent,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function getConfirmationSubject(formData: FormData): string {
  switch (formData.formType) {
    case "contact":
    case "contact-us":
      return "Thank you for contacting PRA Developments";
    case "newsletter":
      return "PRA Developments newsletter signup request received";
    case "sell-your-land":
      return "Thank you for your land sale inquiry - PRA Developments";
    case "become-contractor":
      return "Thank you for your contractor application - PRA Developments";
    case "download-brochure":
      return "Thank you for your brochure request - PRA Developments";
    case "book-visit":
      return "Thank you for booking a visit - PRA Developments";
    default:
      return "Thank you for contacting PRA Developments";
  }
}
