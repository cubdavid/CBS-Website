import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  role?: string;
  school?: string;
  email?: string;
  phone?: string;
  preferredDates?: string;
  challenges?: string;
  website?: string; // honeypot field
}

const NOTIFY_EMAIL = "info@alpengloweducation.com";

function buildEmailHtml(body: ContactPayload): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f8fafc;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:580px;margin:32px auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
    <div style="background:#36454F;padding:28px 32px;">
      <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#97B8EE;">
        New Inquiry
      </p>
      <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;color:#ffffff;">
        Classroom Behavior Systems
      </h1>
    </div>
    <div style="padding:32px;">
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;width:38%;">
            <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Name</span>
          </td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:14px;color:#36454F;font-weight:600;">${body.name}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Role</span>
          </td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:14px;color:#36454F;">${body.role}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">School / District</span>
          </td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:14px;color:#36454F;">${body.school}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Email</span>
          </td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <a href="mailto:${body.email}" style="font-size:14px;color:#6495ED;">${body.email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Phone</span>
          </td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:14px;color:#36454F;">${body.phone || "—"}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Preferred Dates</span>
          </td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <span style="font-size:14px;color:#36454F;">${body.preferredDates || "—"}</span>
          </td>
        </tr>
      </table>

      ${
        body.challenges
          ? `<div style="margin-top:24px;">
        <p style="margin:0 0 8px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Biggest Challenges</p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;">
          <p style="margin:0;font-size:14px;color:#36454F;line-height:1.65;white-space:pre-wrap;">${body.challenges}</p>
        </div>
      </div>`
          : ""
      }

      <div style="margin-top:28px;padding:16px;background:#EEF3FC;border-radius:8px;text-align:center;">
        <a href="mailto:${body.email}" style="display:inline-block;padding:10px 24px;background:#6495ED;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;border-radius:8px;">
          Reply to ${body.name?.split(" ")[0]}
        </a>
      </div>
    </div>
    <div style="padding:16px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;">
      <p style="margin:0;font-size:11px;color:#94a3b8;">
        Submitted ${new Date().toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" })} · Classroom Behavior Systems contact form
      </p>
    </div>
  </div>
</body>
</html>`;
}

function buildEmailText(body: ContactPayload): string {
  return [
    "NEW CONTACT FORM SUBMISSION — Classroom Behavior Systems",
    "=".repeat(55),
    `Name:             ${body.name}`,
    `Role:             ${body.role}`,
    `School/District:  ${body.school}`,
    `Email:            ${body.email}`,
    `Phone:            ${body.phone || "—"}`,
    `Preferred Dates:  ${body.preferredDates || "—"}`,
    "",
    "Biggest Challenges:",
    body.challenges || "—",
    "",
    `Submitted: ${new Date().toISOString()}`,
  ].join("\n");
}

async function sendEmail(body: ContactPayload): Promise<void> {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "465");

  if (!smtpUser || !smtpPass) {
    // SMTP not configured — fall back to console log
    console.log("\n========== NEW CONTACT FORM SUBMISSION ==========");
    console.log(buildEmailText(body));
    console.log("=================================================\n");
    console.warn(
      "[contact] SMTP_USER / SMTP_PASS not set. Add them to .env.local to enable email delivery."
    );
    return;
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
  });

  await transporter.sendMail({
    from: `"Classroom Behavior Systems" <${smtpUser}>`,
    to: NOTIFY_EMAIL,
    replyTo: body.email,
    subject: `New inquiry from ${body.name} — ${body.school}`,
    text: buildEmailText(body),
    html: buildEmailHtml(body),
  });

  console.log(`[contact] Email sent to ${NOTIFY_EMAIL} for ${body.email}`);
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactPayload = await request.json();

    // Honeypot check – bots fill this, real users never see it
    if (body.website) {
      return NextResponse.json({ success: true }); // silent reject
    }

    // Required field validation
    const required: (keyof ContactPayload)[] = ["name", "role", "school", "email"];
    for (const field of required) {
      if (!body[field]?.trim()) {
        return NextResponse.json(
          { success: false, error: `${field} is required` },
          { status: 400 }
        );
      }
    }

    // Email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email!)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    await sendEmail(body);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[/api/contact] Error:", err);
    return NextResponse.json(
      { success: false, error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
