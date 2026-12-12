import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface ContactPayload {
  source?: "contact-page" | "growth-audit";
  name?: string;
  email?: string;
  website?: string;
  channels?: string[];
  budget?: string;
  bottleneck?: string;
  message?: string;
  bookingDay?: string;
  bookingSlot?: string;
  referenceSubject?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const website = (body.website ?? "").trim();
    const message = (body.message ?? "").trim();
    const budget = (body.budget ?? "").trim();
    const bottleneck = (body.bottleneck ?? "").trim();
    const channels = Array.isArray(body.channels) ? body.channels : [];
    const source = body.source ?? "contact-page";

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid name and work email address." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPassRaw = process.env.SMTP_PASS?.trim();
    const smtpPass = smtpPassRaw ? smtpPassRaw.replace(/\s+/g, "") : "";
    const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || "465");
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;

    if (
      !smtpUser ||
      !smtpPass ||
      smtpUser === "your-gmail@gmail.com" ||
      smtpPass === "paste-your-16-digit-app-password-here"
    ) {
      return NextResponse.json(
        {
          error:
            "Gmail SMTP is not configured yet. Add your Gmail address and 16-digit App Password to .env.local (and Vercel Environment Variables), then restart.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const isAudit = source === "growth-audit";
    const subjectLine = isAudit
      ? `[Digitize Studio Audit] ${name} — ${budget || "New Call Booking"}`
      : `[Digitize Studio Brief] ${name} — ${budget || "New Inquiry"}`;

    const refId = `DST-${Math.floor(1000 + Math.random() * 9000)}`;

    const plainLines = [
      `DIGITIZE STUDIO — ${isAudit ? "GROWTH AUDIT BOOKING" : "CONTACT BRIEF"} (${refId})`,
      `======================================================`,
      `Name: ${name}`,
      `Email (Hit Reply to respond directly): ${email}`,
      website ? `Website: ${website}` : null,
      budget ? `Monthly Ad Spend / Budget: ${budget}` : null,
      channels.length > 0 ? `Channels: ${channels.join(", ")}` : null,
      bottleneck ? `Primary Bottleneck: ${bottleneck}` : null,
      body.bookingDay ? `Requested Call Day: ${body.bookingDay}` : null,
      body.bookingSlot ? `Requested Call Slot: ${body.bookingSlot}` : null,
      body.referenceSubject ? `Reference Context: ${body.referenceSubject}` : null,
      message ? `\nMessage / Notes:\n${message}` : null,
    ].filter(Boolean);

    const rowsHtml = [
      ["Reference", refId],
      ["Name", name],
      ["Reply Email", email],
      website ? ["Website URL", website] : null,
      budget ? ["Monthly Budget", budget] : null,
      channels.length > 0 ? ["Channels", channels.join(" · ")] : null,
      bottleneck ? ["Bottleneck", bottleneck] : null,
      body.bookingDay ? ["Booked Day", body.bookingDay] : null,
      body.bookingSlot ? ["Booked Slot", body.bookingSlot] : null,
      body.referenceSubject ? ["Context", body.referenceSubject] : null,
    ]
      .filter((r): r is [string, string] => r !== null)
      .map(
        ([k, v]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e5e5;font-family:monospace;font-size:12px;color:#666;text-transform:uppercase;width:160px;">${escapeHtml(k)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e5e5;font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;color:#000;font-weight:600;">${escapeHtml(v)}</td>
        </tr>`
      )
      .join("");

    const html = `
      <div style="background:#f6f6f6;padding:24px;font-family:Helvetica Neue,Arial,sans-serif;color:#111;">
        <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #dcdcdc;border-radius:8px;overflow:hidden;">
          <div style="background:#000000;color:#ffffff;padding:20px 24px;">
            <div style="font-family:monospace;font-size:11px;letter-spacing:0.08em;color:#afff00;text-transform:uppercase;">
              DIGITIZE STUDIO · ${isAudit ? "NEW AUDIT CALL" : "NEW CONTACT BRIEF"}
            </div>
            <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;color:#ffffff;">
              ${escapeHtml(name)} (${escapeHtml(email)})
            </h1>
          </div>
          <div style="padding:20px 24px;">
            <table style="width:100%;border-collapse:collapse;">
              ${rowsHtml}
            </table>
            ${
              message
                ? `<div style="margin-top:20px;padding:16px;background:#f6f6f6;border-radius:6px;border:1px solid #e5e5e5;">
                    <div style="font-family:monospace;font-size:11px;color:#666;text-transform:uppercase;margin-bottom:8px;">NOTES / CHALLENGE</div>
                    <div style="font-size:14px;line-height:1.6;color:#111;white-space:pre-wrap;">${escapeHtml(message)}</div>
                  </div>`
                : ""
            }
            <p style="margin-top:20px;font-family:monospace;font-size:11px;color:#666;">
              TIP: Click Reply directly in Gmail to respond to ${escapeHtml(email)}.
            </p>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Digitize Studio" <${smtpUser}>`,
      to: toEmail,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: subjectLine,
      text: plainLines.join("\n"),
      html,
    });

    // Send automatic confirmation email directly to the client via Gmail SMTP
    const clientSubject = isAudit
      ? `Confirmed: Your Digitize Studio Growth Audit (${refId})`
      : `Received: Your Digitize Studio Growth Brief (${refId})`;

    const clientPlainLines = [
      `Hi ${name},`,
      ``,
      isAudit
        ? `Your 20-minute Growth Audit with Digitize Studio is logged (${refId}).`
        : `We have received your growth brief at Digitize Studio (${refId}).`,
      ``,
      `SUMMARY`,
      website ? `Website: ${website}` : null,
      budget ? `Monthly Budget: ${budget}` : null,
      channels.length > 0 ? `Channels: ${channels.join(", ")}` : null,
      bottleneck ? `Primary Focus: ${bottleneck}` : null,
      body.bookingDay && body.bookingSlot
        ? `Requested Call Slot: ${body.bookingDay} · ${body.bookingSlot}`
        : null,
      ``,
      `What happens next:`,
      `Our senior media buyer and attribution lead will review your funnel and reply within 1 business day (24 hours) with concrete teardown notes and calendar details.`,
      ``,
      `— Digitize Studio`,
      `digitizestudios@gmail.com`,
    ].filter(Boolean);

    const clientRowsHtml = [
      ["Reference", refId],
      website ? ["Website", website] : null,
      budget ? ["Monthly Budget", budget] : null,
      channels.length > 0 ? ["Channels", channels.join(" · ")] : null,
      bottleneck ? ["Primary Focus", bottleneck] : null,
      body.bookingDay && body.bookingSlot
        ? ["Requested Slot", `${body.bookingDay} · ${body.bookingSlot}`]
        : null,
    ]
      .filter((r): r is [string, string] => r !== null)
      .map(
        ([k, v]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e5e5;font-family:monospace;font-size:12px;color:#666;text-transform:uppercase;width:160px;">${escapeHtml(k)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e5e5;font-family:Helvetica Neue,Arial,sans-serif;font-size:14px;color:#000;font-weight:600;">${escapeHtml(v)}</td>
        </tr>`
      )
      .join("");

    const clientHtml = `
      <div style="background:#f6f6f6;padding:24px;font-family:Helvetica Neue,Arial,sans-serif;color:#111;">
        <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #dcdcdc;border-radius:8px;overflow:hidden;">
          <div style="background:#000000;color:#ffffff;padding:22px 24px;">
            <div style="font-family:monospace;font-size:11px;letter-spacing:0.08em;color:#afff00;text-transform:uppercase;">
              DIGITIZE STUDIO · CONFIRMATION (${refId})
            </div>
            <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;color:#ffffff;">
              ${isAudit ? "Your 20-Min Growth Audit Is Queued" : "We Received Your Growth Brief"}
            </h1>
          </div>
          <div style="padding:24px;">
            <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#222;">
              Hi ${escapeHtml(name)}, thanks for reaching out to Digitize Studio. Our senior growth lead is reviewing ${website ? escapeHtml(website) : "your inquiry"} and will reply within 24 hours.
            </p>
            <table style="width:100%;border-collapse:collapse;margin-top:8px;">
              ${clientRowsHtml}
            </table>
            <p style="margin:20px 0 0;font-family:monospace;font-size:11px;color:#666;">
              Need to add context? Reply directly to this email.
            </p>
          </div>
        </div>
      </div>
    `;

    let clientConfirmationSent = false;
    try {
      await transporter.sendMail({
        from: `"Digitize Studio" <${smtpUser}>`,
        to: `"${name.replace(/"/g, "")}" <${email}>`,
        replyTo: toEmail,
        subject: clientSubject,
        text: clientPlainLines.join("\n"),
        html: clientHtml,
      });
      clientConfirmationSent = true;
    } catch (autoReplyErr) {
      console.warn("Client auto-reply warning:", autoReplyErr);
    }

    return NextResponse.json({ ok: true, refId, clientConfirmationSent });
  } catch (err) {
    console.error("Contact email send error:", err);
    return NextResponse.json(
      {
        error:
          "Failed to send email via Gmail SMTP. Double-check your SMTP_USER and 16-digit App Password in .env.local.",
      },
      { status: 500 }
    );
  }
}
