import { NextResponse } from "next/server";
import { getResend } from "@/lib/resend";

interface ContactBody {
  name: string;
  email: string;
  url: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactBody = await request.json();

    const { name, email, url } = body;

    // Server-side validation
    if (!name?.trim() || !email?.trim() || !url?.trim()) {
      return NextResponse.json(
        { error: "Všechna pole jsou povinná." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Neplatná e-mailová adresa." },
        { status: 400 }
      );
    }

    const contactEmail = process.env.CONTACT_EMAIL || "info@jtmarketing.cz";

    const resend = getResend();
    await resend.emails.send({
      from: "JT Marketing <noreply@jtmarketing.cz>",
      to: [contactEmail],
      replyTo: email,
      subject: `Nová žádost o audit: ${name}`,
      html: `
        <h2>Nová žádost o audit e-shopu</h2>
        <p><strong>Jméno:</strong> ${name}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>URL e-shopu:</strong> <a href="${url}">${url}</a></p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Odeslání se nezdařilo. Zkuste to prosím znovu." },
      { status: 500 }
    );
  }
}
