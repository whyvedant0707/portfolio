import { NextResponse } from 'next/server';
import { profile } from '@/data/profile';

export const runtime = 'edge';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function validateContactForm(data: unknown): {
  success: boolean;
  data?: ContactFormData;
  isBot?: boolean;
  error?: { code: string; message: string; details?: Record<string, string[]> };
} {
  if (typeof data !== 'object' || data === null) {
    return {
      success: false,
      error: { code: 'VALIDATION_ERROR', message: 'Invalid request payload.' },
    };
  }

  const obj = data as Record<string, unknown>;

  // Honeypot field filled => silent drop for bots
  if (typeof obj.website === 'string' && obj.website.trim().length > 0) {
    return { success: true, isBot: true };
  }

  const name = typeof obj.name === 'string' ? obj.name.trim() : '';
  const email = typeof obj.email === 'string' ? obj.email.trim() : '';
  const subject = typeof obj.subject === 'string' ? obj.subject.trim() : '';
  const message = typeof obj.message === 'string' ? obj.message.trim() : '';

  const details: Record<string, string[]> = {};

  if (name.length < 2 || name.length > 100) {
    details.name = ['Name must be between 2 and 100 characters.'];
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    details.email = ['Please provide a valid email address.'];
  }
  if (subject.length < 2 || subject.length > 120) {
    details.subject = ['Subject must be between 2 and 120 characters.'];
  }
  if (message.length < 10 || message.length > 2000) {
    details.message = ['Message must be between 10 and 2000 characters.'];
  }

  if (Object.keys(details).length > 0) {
    return {
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Please check the form fields and try again.',
        details,
      },
    };
  }

  return { success: true, data: { name, email, subject, message } };
}

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'INVALID_JSON', message: 'Invalid JSON request body.' },
        },
        { status: 400 }
      );
    }

    const result = validateContactForm(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }

    if (result.isBot || !result.data) {
      return NextResponse.json({
        success: true,
        message: 'Message received successfully.',
      });
    }

    // Optional live email delivery via Resend when configured in environment
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL || profile.email;

    if (resendApiKey) {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
          to: [contactToEmail],
          reply_to: result.data.email,
          subject: `[Portfolio] ${result.data.subject}`,
          text: `From: ${result.data.name} <${result.data.email}>\n\n${result.data.message}`,
        }),
      });

      if (!emailRes.ok) {
        console.error('Resend API delivery failed:', emailRes.status);
        return NextResponse.json(
          {
            success: false,
            error: {
              code: 'DELIVERY_ERROR',
              message: `Could not deliver email right now. Please email ${profile.email} directly.`,
            },
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Thanks for reaching out! Your message has been delivered — I'll reply within 24 hours.",
      });
    }

    // Fallback when email provider is not configured (e.g., local VS Code dev)
    console.info('Contact submission received (no RESEND_API_KEY set):', {
      name: result.data.name,
      email: result.data.email,
      subject: result.data.subject,
    });

    return NextResponse.json({
      success: true,
      message:
        'Message received in demo mode. For immediate response, you can also email directly.',
    });
  } catch (error) {
    console.error('Contact form server error:', error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: 'Failed to process your request. Please try again later.',
        },
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    status: 'ok',
    emailConfigured: Boolean(process.env.RESEND_API_KEY),
  });
}
