import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  residenceType: string;
  buyerType: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const formData: FormData = await request.json();

    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create email HTML template
    const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission</title>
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
                NEW CONTACT FORM SUBMISSION
              </h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                You have received a new inquiry from your website contact form.
              </p>
              
              <!-- Contact Information Section -->
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
                    <h2 style="margin: 0 0 20px 0; color: #1a1a1a; font-size: 20px; font-weight: bold; border-bottom: 2px solid #ffcb05; padding-bottom: 10px;">
                      Contact Information
                    </h2>
                    <table role="presentation" style="width: 100%; border-collapse: collapse;">
                      <tr>
                        <td style="padding: 8px 0; color: #666666; font-size: 14px; font-weight: 600; width: 140px;">Name:</td>
                        <td style="padding: 8px 0; color: #1a1a1a; font-size: 14px;">${formData.firstName} ${formData.lastName}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #666666; font-size: 14px; font-weight: 600;">Email:</td>
                        <td style="padding: 8px 0; color: #1a1a1a; font-size: 14px;">
                          <a href="mailto:${formData.email}" style="color: #0066cc; text-decoration: none;">${formData.email}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #666666; font-size: 14px; font-weight: 600;">Phone:</td>
                        <td style="padding: 8px 0; color: #1a1a1a; font-size: 14px;">
                          <a href="tel:${formData.phone}" style="color: #0066cc; text-decoration: none;">${formData.phone}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <!-- Property Preferences Section -->
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
                    <h2 style="margin: 0 0 20px 0; color: #1a1a1a; font-size: 20px; font-weight: bold; border-bottom: 2px solid #ffcb05; padding-bottom: 10px;">
                      Property Preferences
                    </h2>
                    <table role="presentation" style="width: 100%; border-collapse: collapse;">
                      <tr>
                        <td style="padding: 8px 0; color: #666666; font-size: 14px; font-weight: 600; width: 180px;">Residence Type:</td>
                        <td style="padding: 8px 0; color: #1a1a1a; font-size: 14px;">${formData.residenceType || "Not specified"}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #666666; font-size: 14px; font-weight: 600;">Buyer Type:</td>
                        <td style="padding: 8px 0; color: #1a1a1a; font-size: 14px;">${formData.buyerType || "Not specified"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <!-- Message Section -->
              ${formData.message ? `
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
                    <h2 style="margin: 0 0 15px 0; color: #1a1a1a; font-size: 20px; font-weight: bold; border-bottom: 2px solid #ffcb05; padding-bottom: 10px;">
                      Message
                    </h2>
                    <p style="margin: 0; color: #1a1a1a; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${formData.message}</p>
                  </td>
                </tr>
              </table>
              ` : ""}
              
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
                        minute: "2-digit"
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

    // Get email configuration from environment variables
    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    const notificationEmail = process.env.RESEND_NOTIFICATION_EMAIL || "pradevelopmentsnz@gmail.com";
    
    // Check if we're using test mode (onboarding@resend.dev)
    const isTestMode = fromEmail === "onboarding@resend.dev" || fromEmail.includes("onboarding@resend.dev");

    // Send notification email to your team first (this should always work)
    const { data: notificationData, error: notificationError } = await resend.emails.send({
      from: fromEmail,
      to: [notificationEmail],
      subject: `New Contact Form Submission from ${formData.firstName} ${formData.lastName}`,
      html: emailHtml,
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
    if (!isTestMode || formData.email.toLowerCase() === notificationEmail.toLowerCase()) {
      try {
        const { data, error } = await resend.emails.send({
          from: fromEmail,
          to: [formData.email],
          subject: "Thank you for contacting PRA Developments",
          html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Your Inquiry</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <tr>
            <td style="background: linear-gradient(135deg, #ffcb05 0%, #ffd700 100%); padding: 40px; text-align: center;">
              <h1 style="margin: 0; color: #1a1a1a; font-size: 32px; font-weight: bold; letter-spacing: 0.05em;">
                Thank You!
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Dear ${formData.firstName},
              </p>
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Thank you for reaching out to PRA Developments. We have received your inquiry and our team will get back to you shortly.
              </p>
              <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                We appreciate your interest in our properties and look forward to helping you find your dream home.
              </p>
              <p style="margin: 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Best regards,<br>
                <strong>The PRA Developments Team</strong>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
          `,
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
      console.log("Skipping confirmation email - test mode and recipient is not verified email");
    }

    return NextResponse.json(
      { 
        message: "Email sent successfully", 
        data: notificationData,
        confirmationSent 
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

