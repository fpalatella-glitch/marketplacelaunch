import React from 'react';
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ProducerApplicationEmail } from '@/components/emails/ProducerApplicationEmail';

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('Missing RESEND_API_KEY environment variable');
      return NextResponse.json(
        { error: 'Servizio email non configurato.' },
        { status: 500 }
      );
    }

    const body = await req.json();
    const {
      companyName,
      vatNumber,
      fullName,
      email,
      phone,
      location,
      certifications,
      message,
    } = body;

    if (!companyName || !vatNumber || !fullName || !email || !phone || !location) {
      return NextResponse.json(
        { error: 'Compila tutti i campi obbligatori.' },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);
    const recipients = ['sellers@evoomade.com', 'info@evoomade.com'];
    if (process.env.ADMIN_EMAIL && !recipients.includes(process.env.ADMIN_EMAIL)) {
      recipients.push(process.env.ADMIN_EMAIL);
    }

    const { data, error } = await resend.emails.send({
      from: 'EvooMade Sellers <sellers@evoomade.com>',
      to: recipients,
      replyTo: String(email).trim(),
      subject: `Nuova Candidatura Produttore: ${String(companyName).trim()}`,
      react: React.createElement(ProducerApplicationEmail, {
        companyName: String(companyName).trim(),
        vatNumber: String(vatNumber).trim(),
        fullName: String(fullName).trim(),
        email: String(email).trim(),
        phone: String(phone).trim(),
        location: String(location).trim(),
        certifications: certifications ? String(certifications).trim() : '',
        message: message ? String(message).trim() : '',
      }),
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json(
      { error: 'Errore interno del server.' },
      { status: 500 }
    );
  }
}
