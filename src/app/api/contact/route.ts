import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const RECIPIENT_EMAIL = "traceorizon@gmail.com";
const MAX_REQUESTS_PER_WINDOW = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const LENGTH_LIMITS = {
  name: 100,
  email: 254,
  organisation: 120,
  subject: 150,
  message: 3000,
} as const;

function sanitizeText(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many enquiries submitted from this address. Please try again in 15 minutes.",
        },
        { status: 429 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    // Honeypot spam check: if hidden field is populated, silently accept without sending
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { message: "Enquiry received." },
        { status: 200 }
      );
    }

    const name = sanitizeText(body.name, LENGTH_LIMITS.name);
    const email = sanitizeText(body.email, LENGTH_LIMITS.email);
    const organisation = sanitizeText(
      body.organisation,
      LENGTH_LIMITS.organisation
    );
    const subject = sanitizeText(body.subject, LENGTH_LIMITS.subject);
    const message = sanitizeText(body.message, LENGTH_LIMITS.message);

    const fieldErrors: Record<string, string> = {};

    if (!name) {
      fieldErrors.name = "Name is required.";
    }
    if (!email) {
      fieldErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = "Please provide a valid email address.";
    }
    if (!subject) {
      fieldErrors.subject = "Subject is required.";
    }
    if (!message || message.length < 10) {
      fieldErrors.message = "Message must be at least 10 characters.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: "Validation failed.", fieldErrors },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured. Please set RESEND_API_KEY on the server.",
        },
        { status: 503 }
      );
    }

    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "TRACEORIZON Website <onboarding@resend.dev>";

    const resend = new Resend(apiKey);

    const { error: sendError } = await resend.emails.send({
      from: fromEmail,
      to: [RECIPIENT_EMAIL],
      replyTo: email,
      subject: `New Website Enquiry — TRACEORIZON: ${subject}`,
      text: [
        "New Website Enquiry — TRACEORIZON",
        "============================",
        `Name: ${name}`,
        `Email: ${email}`,
        `Organisation: ${organisation || "Not provided"}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #292326; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #FFF9F0; border: 1px solid #D8BBAA; border-radius: 8px;">
          <h2 style="color: #710D28; margin-top: 0;">New Website Enquiry — TRACEORIZON</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 130px;">Name:</td>
              <td style="padding: 6px 0;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Email:</td>
              <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #710D28;">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Organisation:</td>
              <td style="padding: 6px 0;">${escapeHtml(organisation || "Not provided")}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Subject:</td>
              <td style="padding: 6px 0;">${escapeHtml(subject)}</td>
            </tr>
          </table>
          <div style="padding: 16px; background-color: #F5EBDD; border-radius: 6px; border: 1px solid #D8BBAA;">
            <p style="margin: 0 0 8px 0; font-weight: bold; color: #710D28;">Message:</p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    });

    if (sendError) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your enquiry right now. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { message: "Thank you. Your enquiry has been sent to TRACEORIZON." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your enquiry." },
      { status: 500 }
    );
  }
}
