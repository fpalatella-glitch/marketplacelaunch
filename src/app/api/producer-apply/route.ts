import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { normalizeItalianVat, validateItalianVatChecksum } from '@/lib/italian-vat';

type ViesStatus = 'verified' | 'not_vies' | 'unavailable';

interface ViesLookupResult {
  status: ViesStatus;
  companyName?: string;
  companyAddress?: string;
}

async function lookupItalianVies(cleanNumber: string): Promise<ViesLookupResult> {
  try {
    const resp = await fetch(
      'https://ec.europa.eu/taxation_customs/vies/rest-api/check-vat-number',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'EvooMade-Launch-VAT-Check',
        },
        body: JSON.stringify({
          countryCode: 'IT',
          vatNumber: cleanNumber,
        }),
        signal: AbortSignal.timeout(4500),
      }
    );

    if (!resp.ok) {
      return { status: 'unavailable' };
    }

    const data = await resp.json();
    if (data?.valid === true) {
      const name =
        typeof data.name === 'string' && data.name.trim() && data.name.trim() !== '---'
          ? data.name.trim()
          : undefined;
      const address =
        typeof data.address === 'string' && data.address.trim() && data.address.trim() !== '---'
          ? data.address.trim().replace(/\n+/g, ', ')
          : undefined;
      return { status: 'verified', companyName: name, companyAddress: address };
    }

    return { status: 'not_vies' };
  } catch (err) {
    console.warn('VIES lookup failed/timed out (non-blocking):', err);
    return { status: 'unavailable' };
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildProducerApplicationHtml(params: {
  companyName: string;
  vatNumber: string;
  vies: ViesLookupResult;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  certifications: string;
  message: string;
}): string {
  const companyName = escapeHtml(params.companyName);
  const vatNumber = escapeHtml(params.vatNumber);
  const fullName = escapeHtml(params.fullName);
  const email = escapeHtml(params.email);
  const phone = escapeHtml(params.phone);
  const location = escapeHtml(params.location);
  const certifications = escapeHtml(params.certifications);
  const message = escapeHtml(params.message).replace(/\n/g, '<br />');

  const viesBadgeHtml =
    params.vies.status === 'verified'
      ? `<div style="margin-top:6px;display:inline-block;padding:4px 10px;border-radius:999px;background-color:#e6f4ea;color:#1e6b3a;font-size:12px;font-weight:700;">
           &#10003; Verificata VIES
         </div>${
           params.vies.companyName || params.vies.companyAddress
             ? `<div style="margin-top:6px;font-size:12px;color:#4b5563;line-height:18px;">
                  ${params.vies.companyName ? `<strong>VIES Ragione Sociale:</strong> ${escapeHtml(params.vies.companyName)}<br />` : ''}
                  ${params.vies.companyAddress ? `<strong>VIES Indirizzo:</strong> ${escapeHtml(params.vies.companyAddress)}` : ''}
                </div>`
             : ''
         }`
      : params.vies.status === 'not_vies'
        ? `<div style="margin-top:6px;display:inline-block;padding:4px 10px;border-radius:999px;background-color:#fef3c7;color:#92400e;font-size:12px;font-weight:700;">
             &#9888; P.IVA italiana valida (non iscritta al VIES)
           </div>`
        : `<div style="margin-top:6px;display:inline-block;padding:4px 10px;border-radius:999px;background-color:#f3f4f6;color:#4b5563;font-size:12px;font-weight:700;">
             &#8505; P.IVA formalmente valida (VIES non raggiungibile)
           </div>`;

  return `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background-color:#fcfaf7;padding:40px 20px;color:#28483B;">
    <div style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 10px 30px rgba(40,72,59,0.05);border:1px solid #ebdabc;">
      <div style="background-color:#ebdabc;padding:30px;text-align:center;">
        <h1 style="margin:0;font-size:20px;font-weight:900;text-transform:uppercase;letter-spacing:2px;color:#28483B;">
          Nuova Candidatura Produttore
        </h1>
      </div>

      <div style="padding:40px;">
        <p style="font-size:16px;line-height:24px;margin-bottom:30px;">
          Hai ricevuto una nuova richiesta di adesione dal programma <strong>Top 50 Produttori</strong>.
        </p>

        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-weight:bold;font-size:14px;width:150px;">Azienda</td>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-size:14px;">${companyName}</td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-weight:bold;font-size:14px;vertical-align:top;">P. IVA</td>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-size:14px;">
              <div><strong>${vatNumber}</strong></div>
              ${viesBadgeHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-weight:bold;font-size:14px;">Referente</td>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-size:14px;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-weight:bold;font-size:14px;">Email</td>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-size:14px;">
              <a href="mailto:${email}" style="color:#C4622D;text-decoration:none;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-weight:bold;font-size:14px;">Telefono</td>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-size:14px;">${phone}</td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-weight:bold;font-size:14px;">Località</td>
            <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;font-size:14px;">${location}</td>
          </tr>
        </table>

        ${
          certifications
            ? `<div style="margin-top:30px;">
                 <p style="font-weight:bold;font-size:14px;margin-bottom:10px;">Certificazioni:</p>
                 <div style="padding:20px;background-color:#fcfaf7;border-radius:12px;font-size:14px;">${certifications}</div>
               </div>`
            : ''
        }

        ${
          message
            ? `<div style="margin-top:30px;">
                 <p style="font-weight:bold;font-size:14px;margin-bottom:10px;">Note Aggiuntive:</p>
                 <div style="padding:20px;background-color:#fcfaf7;border-radius:12px;font-size:14px;line-height:20px;font-style:italic;color:#555;">${message}</div>
               </div>`
            : ''
        }

        <div style="margin-top:40px;text-align:center;">
          <p style="font-size:12px;color:#999;text-transform:uppercase;letter-spacing:1px;">
            Inviato via EvooMade Launch Page (evoomade.it)
          </p>
        </div>
      </div>
    </div>
  </div>`;
}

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
    const companyName = String(body.companyName || '').trim();
    const vatNumber = String(body.vatNumber || '').trim();
    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const location = String(body.location || '').trim();
    const certifications = String(body.certifications || '').trim();
    const message = String(body.message || '').trim();

    if (!companyName || !vatNumber || !fullName || !email || !phone || !location) {
      return NextResponse.json(
        { error: 'Compila tutti i campi obbligatori.' },
        { status: 400 }
      );
    }

    if (!validateItalianVatChecksum(vatNumber)) {
      return NextResponse.json(
        {
          error:
            'La Partita IVA inserita non è valida. Inserisci una P.IVA italiana di 11 cifre (es. IT01234567890).',
        },
        { status: 400 }
      );
    }

    const { cleanNumber, normalizedId } = normalizeItalianVat(vatNumber);
    const vies = await lookupItalianVies(cleanNumber);

    const resend = new Resend(apiKey);
    const recipients = ['sellers@evoomade.com', 'info@evoomade.com'];
    if (process.env.ADMIN_EMAIL && !recipients.includes(process.env.ADMIN_EMAIL)) {
      recipients.push(process.env.ADMIN_EMAIL);
    }

    const html = buildProducerApplicationHtml({
      companyName,
      vatNumber: normalizedId,
      vies,
      fullName,
      email,
      phone,
      location,
      certifications,
      message,
    });

    const viesTextLine =
      vies.status === 'verified'
        ? `Stato VIES: Verificata VIES${vies.companyName ? ` (${vies.companyName})` : ''}${vies.companyAddress ? ` — ${vies.companyAddress}` : ''}`
        : vies.status === 'not_vies'
          ? 'Stato VIES: P.IVA italiana valida ma non iscritta al VIES'
          : 'Stato VIES: P.IVA formalmente valida (servizio VIES temporaneamente non raggiungibile)';

    const text = [
      'Nuova Candidatura Produttore — EvooMade',
      `Azienda: ${companyName}`,
      `P. IVA: ${normalizedId}`,
      viesTextLine,
      `Referente: ${fullName}`,
      `Email: ${email}`,
      `Telefono: ${phone}`,
      `Località: ${location}`,
      certifications ? `Certificazioni: ${certifications}` : '',
      message ? `Note: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const { data, error } = await resend.emails.send({
      from: 'EvooMade Sellers <sellers@evoomade.com>',
      to: recipients,
      replyTo: email,
      subject: `Nuova Candidatura Produttore: ${companyName}`,
      html,
      text,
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
