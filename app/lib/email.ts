import type { BaseLocale } from "@/locales/base-locale";
import { RENTAL_RESUME_DAYS } from "@/lib/wspay-resume";

export type ReservationEmailPayload = {
  carName: string;
  pickupSummary: string;
  dropoffSummary: string;
  days: number;
  carPrice: number;
  totalPrice: number;
  originalTotalPrice?: number;
  promoCode?: string;
  promoDiscountPercent?: number;
  promoDiscountAmount?: number;
  carDeposit: number;
  depositDiscount: number;
  depositDue: number;
  extrasDescriptions: string[];
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  wsPayOrderId?: string;
  approvalCode?: string;
  baseUrl?: string;
  emailType?: "completed" | "deposit_pending";
};

export type LongTermInquiryPayload = {
  type: "business" | "individual";
  companyName?: string;
  taxId?: string;
  fullName?: string;
  email: string;
  phone?: string;
  message?: string;
};

const BREVO_URL = "https://api.brevo.com/v3/smtp/email";
const DEFAULT_PUBLIC_ORIGIN = "https://viastro.rs";
const OFFICE_EMAIL = "office@viastro.rs";

function emailLogoUrl(baseUrl?: string): string {
  const origin = (baseUrl || DEFAULT_PUBLIC_ORIGIN).replace(/\/$/, "");
  return `${origin}/logo_white.png`;
}

export async function sendReservationEmail(payload: ReservationEmailPayload) {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

  const extrasHtml =
    payload.extrasDescriptions.length > 0
      ? payload.extrasDescriptions
          .map(
            (extra) =>
              `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${extra}</td></tr>`
          )
          .join("")
      : `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Nema dodatnih stavki</td></tr>`;

  const isDepositPending = payload.emailType === "deposit_pending";
  const hasPromo =
    Boolean(payload.promoCode) && (payload.promoDiscountPercent ?? 0) > 0;
  const promoCodeLabel = payload.promoCode
    ? payload.promoCode.toUpperCase()
    : "";
  const emailTitle = isDepositPending
    ? "Depozit preautorizovan"
    : "Nova rezervacija";
  const emailSubject = isDepositPending
    ? `Depozit uplaćen — čeka se uplata najma - ${payload.carName}`
    : hasPromo
      ? `Nova rezervacija - promo code ${promoCodeLabel} - ${payload.carName}`
      : `Nova rezervacija - ${payload.carName}`;

  const pendingNoticeHtml = isDepositPending
    ? `
    <div style="margin-bottom: 30px; padding: 20px; background-color: #fef2f2; border-left: 4px solid #ef4444; border-radius: 4px;">
      <h3 style="margin-top: 0; margin-bottom: 10px; color: #991b1b; font-size: 16px;">⚠️ Nedovršena rezervacija</h3>
      <p style="margin: 0; color: #991b1b; font-size: 14px; line-height: 1.6;">
        Korisnik je uspešno preautorizovao depozit, ali <strong>nije završio uplatu najma</strong>.
        Kontaktirajte klijenta da proverite da li želi da nastavi rezervaciju ili da oslobodite depozit u WSPay admin panelu.
      </p>
    </div>
    `
    : "";

  const paymentInfoHtml =
    payload.wsPayOrderId || payload.approvalCode
      ? `
    <div style="margin-top: 30px; padding: 20px; background-color: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px;">
      <h3 style="margin-top: 0; margin-bottom: 15px; color: #92400e; font-size: 16px;">💰 Informacije o preautorizaciji depozita</h3>
      <table style="width: 100%; border-collapse: collapse;">
        ${payload.wsPayOrderId ? `<tr><td style="padding: 6px 0; font-weight: 600; color: #374151; width: 200px;">WSPay Order ID:</td><td style="padding: 6px 0; color: #1f2937; font-family: monospace; font-size: 13px;">${payload.wsPayOrderId}</td></tr>` : ""}
        ${payload.approvalCode ? `<tr><td style="padding: 6px 0; font-weight: 600; color: #374151; width: 200px;">Approval Code:</td><td style="padding: 6px 0; color: #1f2937; font-family: monospace; font-size: 13px;">${payload.approvalCode}</td></tr>` : ""}
      </table>
      <p style="margin-top: 15px; margin-bottom: 0; color: #92400e; font-size: 13px; line-height: 1.6;">
        <strong>Napomena:</strong> Depozit je preautorizovan. Možete izvršiti <strong>capture</strong> (naplatu) ili <strong>release</strong> (otpuštanje) preautorizacije depozita preko 
        <a href="https://administration.wspay.biz/HR/Transaction/BrowseAuthorized" style="color: #d97706; text-decoration: underline;">WSPay admin panela</a>.
      </p>
    </div>
    `
      : "";

  const originalRentalTotal =
    payload.originalTotalPrice ?? payload.totalPrice;
  const promoBlockHtml = hasPromo
    ? `
          <div style="margin-bottom: 20px; padding: 16px; background-color: #ecfdf5; border-left: 4px solid #059669; border-radius: 8px;">
            <p style="margin: 0 0 12px 0; color: #047857; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">Promo code</p>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: #065f46; font-size: 14px;">Kod:</td>
                <td style="padding: 6px 0; text-align: right; color: #064e3b; font-weight: 700; font-size: 15px; font-family: monospace;">${promoCodeLabel}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #065f46; font-size: 14px;">Popust:</td>
                <td style="padding: 6px 0; text-align: right; color: #059669; font-weight: 700; font-size: 15px;">-${payload.promoDiscountPercent}%</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #065f46; font-size: 14px;">Originalna cena najma:</td>
                <td style="padding: 6px 0; text-align: right; color: #6b7280; font-size: 14px; text-decoration: line-through;">${originalRentalTotal.toFixed(2)}€</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #065f46; font-weight: 600; font-size: 14px;">Cena sa popustom:</td>
                <td style="padding: 6px 0; text-align: right; color: #064e3b; font-weight: 700; font-size: 16px;">${payload.totalPrice.toFixed(2)}€</td>
              </tr>
            </table>
          </div>
    `
      : "";

  const logoUrl = emailLogoUrl(payload.baseUrl);

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="color-scheme" content="light only">
      <meta name="supported-color-schemes" content="light">
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
      <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f3f4f6;">
        <tr>
          <td style="padding: 0;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 0;">
              <div style="background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); padding: 30px 40px; text-align: center;">
                <img 
                  src="${logoUrl}" 
                  alt="Viastro Logo" 
                  width="160" 
                  height="160"
                  style="max-width: 160px; width: 160px; height: auto; margin: 0 auto; display: block; border: 0; outline: none; text-decoration: none; background-color: #FF9B17;" 
                />
                <h1 style="margin: 15px 0 0 0; color: #ffffff; font-size: 24px; font-weight: 600;">${emailTitle}</h1>
              </div>
              <div style="padding: 40px;">
              ${pendingNoticeHtml}
          <div style="margin-bottom: 30px;">
            <h2 style="margin: 0 0 20px 0; color: #111827; font-size: 18px; font-weight: 600; border-bottom: 2px solid #FF9B17; padding-bottom: 10px;">Detalji rezervacije</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151; width: 180px;">Vozilo:</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 15px;">${payload.carName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">Preuzimanje:</td>
                <td style="padding: 10px 0; color: #1f2937;">${payload.pickupSummary}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">Povraćaj:</td>
                <td style="padding: 10px 0; color: #1f2937;">${payload.dropoffSummary}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">Broj dana:</td>
                <td style="padding: 10px 0; color: #1f2937;">${payload.days} ${payload.days === 1 ? "dan" : "dana"}</td>
              </tr>
            </table>
          </div>
          <div style="margin-bottom: 30px;">
            <h3 style="margin: 0 0 20px 0; color: #111827; font-size: 16px; font-weight: 600;">💵 Finansijski pregled</h3>
            <div style="margin-bottom: 16px; background-color: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
              <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Cena najma vozila</p>
              <p style="margin: 0; color: #1f2937; font-size: 20px; font-weight: 700;">${payload.carPrice.toFixed(2)}€</p>
              <p style="margin: 8px 0 0 0; color: #6b7280; font-size: 12px;">Ukupna cena za ${payload.days} ${payload.days === 1 ? "dan" : "dana"} najma</p>
            </div>

            <div style="background-color: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
              <p style="margin: 0 0 12px 0; color: #6b7280; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Depozit</p>
              <table style="width: 100%; border-collapse: collapse;">
                ${
                  payload.depositDiscount > 0
                    ? `
                <tr>
                  <td style="padding: 6px 0; color: #6b7280; font-size: 14px;">Originalni depozit:</td>
                  <td style="padding: 6px 0; text-align: right; color: #6b7280; font-size: 14px; text-decoration: line-through;">${payload.carDeposit.toFixed(2)}€</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #6b7280; font-size: 14px;">Popust:</td>
                  <td style="padding: 6px 0; text-align: right; color: #059669; font-weight: 600; font-size: 14px;">-${payload.depositDiscount.toFixed(2)}€</td>
                </tr>
                <tr style="border-top: 2px solid #e5e7eb; margin-top: 8px;">
                  <td style="padding: 10px 0 0 0; color: #1f2937; font-weight: 600; font-size: 15px;">Depozit za naplatu:</td>
                  <td style="padding: 10px 0 0 0; text-align: right; font-weight: 700; color: #1f2937; font-size: 18px;">${payload.depositDue.toFixed(2)}€</td>
                </tr>
                `
                    : `
                <tr>
                  <td style="padding: 6px 0; color: #1f2937; font-weight: 600; font-size: 15px;">Depozit za naplatu:</td>
                  <td style="padding: 6px 0; text-align: right; font-weight: 700; color: #1f2937; font-size: 18px;">${payload.carDeposit.toFixed(2)}€</td>
                </tr>
                `
                }
              </table>
              <p style="margin: 12px 0 0 0; color: #6b7280; font-size: 12px; font-style: italic;">Depozit je preautorizovan i vraća se po završetku najma</p>
            </div>
          </div>
          <div style="margin-bottom: 30px;">
            <h3 style="margin: 0 0 15px 0; color: #111827; font-size: 16px; font-weight: 600;">🔧 Dodatna oprema</h3>
            <table style="width: 100%; border-collapse: collapse; background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 6px; overflow: hidden;">
              ${extrasHtml}
            </table>
          </div>
          <div style="margin-bottom: 30px;">
            ${promoBlockHtml}
            <div style="margin-bottom: 0; padding: 20px; background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #ffffff; font-size: 14px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px;">Ukupna cena</p>
            <p style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700;">${payload.totalPrice.toFixed(2)}€</p>
          </div>
          </div>
          <div style="margin-bottom: 30px; padding-top: 30px; border-top: 2px solid #e5e7eb;">
            <h3 style="margin: 0 0 20px 0; color: #111827; font-size: 18px; font-weight: 600; border-bottom: 2px solid #FF9B17; padding-bottom: 10px;">👤 Podaci klijenta</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151; width: 120px;">Ime i prezime:</td>
                <td style="padding: 10px 0; color: #1f2937;">${payload.customerName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">Email:</td>
                <td style="padding: 10px 0; color: #1f2937;">
                  <a href="mailto:${payload.customerEmail}" style="color: #FF9B17; text-decoration: none;">${payload.customerEmail}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">Telefon:</td>
                <td style="padding: 10px 0; color: #1f2937;">
                  <a href="tel:${payload.customerPhone}" style="color: #FF9B17; text-decoration: none;">${payload.customerPhone}</a>
                </td>
              </tr>
            </table>
          </div>
              ${paymentInfoHtml}
            </div>
            <div style="background-color: #f9fafb; padding: 20px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0; color: #6b7280; font-size: 12px;">Viastro Rent a Car - Automatski generisan email</p>
            </div>
          </div>
        </td>
      </tr>
    </table>
    </body>
    </html>
  `;

  const response = await fetch(BREVO_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: {
        email: OFFICE_EMAIL,
        name: "Viastro Reservations",
      },
      to: [
        {
          email: OFFICE_EMAIL,
          name: "Viastro Office",
        },
      ],
      replyTo: {
        email: payload.customerEmail,
        name: payload.customerName,
      },
      subject: emailSubject,
      htmlContent,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Brevo API responded with an error.");
  }
}

export async function sendCustomerReservationEmail(
  payload: ReservationEmailPayload,
  lang: BaseLocale,
) {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

  if (!payload.customerEmail) {
    throw new Error("Customer email is missing.");
  }

  const copy = lang.customerReservationEmail;
  const dayWord =
    payload.days === 1 ? copy.daySingular : copy.dayPlural;
  const hasPromo =
    Boolean(payload.promoCode) && (payload.promoDiscountPercent ?? 0) > 0;
  const promoCodeLabel = payload.promoCode
    ? payload.promoCode.toUpperCase()
    : "";
  const originalRentalTotal =
    payload.originalTotalPrice ?? payload.totalPrice;

  const extrasHtml =
    payload.extrasDescriptions.length > 0
      ? payload.extrasDescriptions
          .map(
            (extra) =>
              `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${extra}</td></tr>`,
          )
          .join("")
      : `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${copy.noExtras}</td></tr>`;

  const promoBlockHtml = hasPromo
    ? `
          <div style="margin-bottom: 20px; padding: 16px; background-color: #ecfdf5; border-left: 4px solid #059669; border-radius: 8px;">
            <p style="margin: 0 0 12px 0; color: #047857; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">${copy.promoTitle}</p>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: #065f46; font-size: 14px;">${copy.promoCodeLabel}:</td>
                <td style="padding: 6px 0; text-align: right; color: #064e3b; font-weight: 700; font-size: 15px; font-family: monospace;">${promoCodeLabel}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #065f46; font-size: 14px;">${copy.promoDiscountLabel}:</td>
                <td style="padding: 6px 0; text-align: right; color: #059669; font-weight: 700; font-size: 15px;">-${payload.promoDiscountPercent}%</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #065f46; font-size: 14px;">${copy.originalRentalLabel}:</td>
                <td style="padding: 6px 0; text-align: right; color: #6b7280; font-size: 14px; text-decoration: line-through;">${originalRentalTotal.toFixed(2)}€</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #065f46; font-weight: 600; font-size: 14px;">${copy.discountedRentalLabel}:</td>
                <td style="padding: 6px 0; text-align: right; color: #064e3b; font-weight: 700; font-size: 16px;">${payload.totalPrice.toFixed(2)}€</td>
              </tr>
            </table>
          </div>
    `
    : "";

  const subject = copy.subject.replace("{carName}", payload.carName);
  const greeting = copy.greeting.replace("{name}", payload.customerName);
  const carPriceHint = copy.carPriceHint
    .replace("{days}", String(payload.days))
    .replace("{dayWord}", dayWord);

  const logoUrl = emailLogoUrl(payload.baseUrl);

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="color-scheme" content="light only">
      <meta name="supported-color-schemes" content="light">
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
      <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f3f4f6;">
        <tr>
          <td style="padding: 0;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 0;">
              <div style="background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); padding: 30px 40px; text-align: center;">
                <img 
                  src="${logoUrl}" 
                  alt="Viastro Logo" 
                  width="160" 
                  height="160"
                  style="max-width: 160px; width: 160px; height: auto; margin: 0 auto; display: block; border: 0; outline: none; text-decoration: none; background-color: #FF9B17;" 
                />
                <h1 style="margin: 15px 0 0 0; color: #ffffff; font-size: 24px; font-weight: 600;">${copy.title}</h1>
              </div>
              <div style="padding: 40px;">
          <div style="margin-bottom: 30px;">
            <p style="margin: 0 0 12px 0; color: #111827; font-size: 16px; font-weight: 600;">${greeting}</p>
            <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.6;">${copy.intro}</p>
          </div>
          <div style="margin-bottom: 30px;">
            <h2 style="margin: 0 0 20px 0; color: #111827; font-size: 18px; font-weight: 600; border-bottom: 2px solid #FF9B17; padding-bottom: 10px;">${copy.detailsTitle}</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151; width: 180px;">${copy.vehicleLabel}:</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 15px;">${payload.carName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">${copy.pickupLabel}:</td>
                <td style="padding: 10px 0; color: #1f2937;">${payload.pickupSummary}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">${copy.dropoffLabel}:</td>
                <td style="padding: 10px 0; color: #1f2937;">${payload.dropoffSummary}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">${copy.daysLabel}:</td>
                <td style="padding: 10px 0; color: #1f2937;">${payload.days} ${dayWord}</td>
              </tr>
            </table>
          </div>
          <div style="margin-bottom: 30px;">
            <h3 style="margin: 0 0 20px 0; color: #111827; font-size: 16px; font-weight: 600;">${copy.financialTitle}</h3>
            <div style="margin-bottom: 16px; background-color: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
              <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">${copy.carPriceLabel}</p>
              <p style="margin: 0; color: #1f2937; font-size: 20px; font-weight: 700;">${payload.carPrice.toFixed(2)}€</p>
              <p style="margin: 8px 0 0 0; color: #6b7280; font-size: 12px;">${carPriceHint}</p>
            </div>

            <div style="background-color: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
              <p style="margin: 0 0 12px 0; color: #6b7280; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">${copy.depositLabel}</p>
              <table style="width: 100%; border-collapse: collapse;">
                ${
                  payload.depositDiscount > 0
                    ? `
                <tr>
                  <td style="padding: 6px 0; color: #6b7280; font-size: 14px;">${copy.originalDepositLabel}:</td>
                  <td style="padding: 6px 0; text-align: right; color: #6b7280; font-size: 14px; text-decoration: line-through;">${payload.carDeposit.toFixed(2)}€</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #6b7280; font-size: 14px;">${copy.depositDiscountLabel}:</td>
                  <td style="padding: 6px 0; text-align: right; color: #059669; font-weight: 600; font-size: 14px;">-${payload.depositDiscount.toFixed(2)}€</td>
                </tr>
                <tr style="border-top: 2px solid #e5e7eb; margin-top: 8px;">
                  <td style="padding: 10px 0 0 0; color: #1f2937; font-weight: 600; font-size: 15px;">${copy.depositDueLabel}:</td>
                  <td style="padding: 10px 0 0 0; text-align: right; font-weight: 700; color: #1f2937; font-size: 18px;">${payload.depositDue.toFixed(2)}€</td>
                </tr>
                `
                    : `
                <tr>
                  <td style="padding: 6px 0; color: #1f2937; font-weight: 600; font-size: 15px;">${copy.depositDueLabel}:</td>
                  <td style="padding: 6px 0; text-align: right; font-weight: 700; color: #1f2937; font-size: 18px;">${payload.carDeposit.toFixed(2)}€</td>
                </tr>
                `
                }
              </table>
              <p style="margin: 12px 0 0 0; color: #6b7280; font-size: 12px; font-style: italic;">${copy.depositNote}</p>
            </div>
          </div>
          <div style="margin-bottom: 30px;">
            <h3 style="margin: 0 0 15px 0; color: #111827; font-size: 16px; font-weight: 600;">${copy.extrasTitle}</h3>
            <table style="width: 100%; border-collapse: collapse; background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 6px; overflow: hidden;">
              ${extrasHtml}
            </table>
          </div>
          <div style="margin-bottom: 30px;">
            ${promoBlockHtml}
            <div style="margin-bottom: 0; padding: 20px; background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #ffffff; font-size: 14px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px;">${copy.totalPriceLabel}</p>
            <p style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700;">${payload.totalPrice.toFixed(2)}€</p>
          </div>
          </div>
          <div style="margin-bottom: 0; padding: 20px; background-color: #fff7ed; border-radius: 8px; border: 1px solid #fed7aa;">
            <h3 style="margin: 0 0 10px 0; color: #9a3412; font-size: 16px; font-weight: 600;">${copy.nextStepsTitle}</h3>
            <p style="margin: 0 0 10px 0; color: #7c2d12; font-size: 14px; line-height: 1.6;">${copy.nextSteps}</p>
            <p style="margin: 0; color: #7c2d12; font-size: 14px; line-height: 1.6;">${copy.contactLine}</p>
          </div>
            </div>
            <div style="background-color: #f9fafb; padding: 20px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0; color: #6b7280; font-size: 12px;">${copy.footer}</p>
            </div>
          </div>
        </td>
      </tr>
    </table>
    </body>
    </html>
  `;

  const response = await fetch(BREVO_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: {
        email: OFFICE_EMAIL,
        name: "Viastro",
      },
      to: [
        {
          email: payload.customerEmail,
          name: payload.customerName,
        },
      ],
      replyTo: {
        email: OFFICE_EMAIL,
        name: "Viastro",
      },
      subject,
      htmlContent,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Brevo API responded with an error.");
  }
}

export async function sendCustomerRentalDueEmail(
  payload: ReservationEmailPayload,
  lang: BaseLocale,
  payUrl: string,
) {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

  if (!payload.customerEmail) {
    throw new Error("Customer email is missing.");
  }

  const copy = lang.customerRentalDueEmail;
  const details = lang.customerReservationEmail;
  const dayWord = payload.days === 1 ? details.daySingular : details.dayPlural;
  const subject = copy.subject.replace("{carName}", payload.carName);
  const greeting = details.greeting.replace("{name}", payload.customerName);
  const intro = copy.intro
    .replace("{carName}", payload.carName)
    .replace("{pickup}", payload.pickupSummary)
    .replace("{dropoff}", payload.dropoffSummary);
  const expiryNote = copy.expiryNote.replace(
    "{days}",
    String(RENTAL_RESUME_DAYS),
  );
  const logoUrl = emailLogoUrl(payload.baseUrl);
  const depositAmount =
    payload.depositDue > 0 ? payload.depositDue : payload.carDeposit;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="color-scheme" content="light only">
      <meta name="supported-color-schemes" content="light">
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
      <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f3f4f6;">
        <tr>
          <td style="padding: 0;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 0;">
              <div style="background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); padding: 30px 40px; text-align: center;">
                <img
                  src="${logoUrl}"
                  alt="Viastro Logo"
                  width="160"
                  height="160"
                  style="max-width: 160px; width: 160px; height: auto; margin: 0 auto; display: block; border: 0; outline: none; text-decoration: none; background-color: #FF9B17;"
                />
                <h1 style="margin: 15px 0 0 0; color: #ffffff; font-size: 24px; font-weight: 600;">${copy.title}</h1>
              </div>
              <div style="padding: 40px;">
                <div style="margin-bottom: 30px;">
                  <p style="margin: 0 0 12px 0; color: #111827; font-size: 16px; font-weight: 600;">${greeting}</p>
                  <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.6;">${intro}</p>
                </div>
                <div style="margin-bottom: 30px;">
                  <h2 style="margin: 0 0 20px 0; color: #111827; font-size: 18px; font-weight: 600; border-bottom: 2px solid #FF9B17; padding-bottom: 10px;">${details.detailsTitle}</h2>
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 10px 0; font-weight: 600; color: #374151; width: 180px;">${details.vehicleLabel}:</td>
                      <td style="padding: 10px 0; color: #1f2937; font-size: 15px;">${payload.carName}</td>
                    </tr>
                    <tr>
                      <td style="padding: 10px 0; font-weight: 600; color: #374151;">${details.pickupLabel}:</td>
                      <td style="padding: 10px 0; color: #1f2937;">${payload.pickupSummary}</td>
                    </tr>
                    <tr>
                      <td style="padding: 10px 0; font-weight: 600; color: #374151;">${details.dropoffLabel}:</td>
                      <td style="padding: 10px 0; color: #1f2937;">${payload.dropoffSummary}</td>
                    </tr>
                    <tr>
                      <td style="padding: 10px 0; font-weight: 600; color: #374151;">${details.daysLabel}:</td>
                      <td style="padding: 10px 0; color: #1f2937;">${payload.days} ${dayWord}</td>
                    </tr>
                  </table>
                </div>
                <div style="margin-bottom: 16px; background-color: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
                  <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">${details.depositDueLabel}</p>
                  <p style="margin: 0; color: #1f2937; font-size: 20px; font-weight: 700;">${depositAmount.toFixed(2)}€</p>
                  <p style="margin: 8px 0 0 0; color: #6b7280; font-size: 12px; font-style: italic;">${details.depositNote}</p>
                </div>
                <div style="margin-bottom: 30px; padding: 20px; background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); border-radius: 8px; text-align: center;">
                  <p style="margin: 0; color: #ffffff; font-size: 14px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px;">${copy.amountLabel}</p>
                  <p style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700;">${payload.totalPrice.toFixed(2)}€</p>
                </div>
                <div style="margin-bottom: 24px; text-align: center;">
                  <a href="${payUrl}" style="display: inline-block; padding: 14px 28px; background-color: #111827; color: #ffffff; font-size: 16px; font-weight: 700; text-decoration: none; border-radius: 8px;">${copy.payButton}</a>
                </div>
                <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 13px; line-height: 1.6; word-break: break-all;">
                  <a href="${payUrl}" style="color: #FF9B17; text-decoration: underline;">${payUrl}</a>
                </p>
                <div style="margin-bottom: 0; padding: 20px; background-color: #fff7ed; border-radius: 8px; border: 1px solid #fed7aa;">
                  <p style="margin: 0 0 10px 0; color: #7c2d12; font-size: 14px; line-height: 1.6;">${copy.linkNote}</p>
                  <p style="margin: 0 0 10px 0; color: #7c2d12; font-size: 14px; line-height: 1.6;">${expiryNote}</p>
                  <p style="margin: 0; color: #7c2d12; font-size: 14px; line-height: 1.6;">${details.contactLine}</p>
                </div>
              </div>
              <div style="background-color: #f9fafb; padding: 20px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
                <p style="margin: 0; color: #6b7280; font-size: 12px;">${details.footer}</p>
              </div>
            </div>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  const response = await fetch(BREVO_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: {
        email: OFFICE_EMAIL,
        name: "Viastro",
      },
      to: [
        {
          email: payload.customerEmail,
          name: payload.customerName,
        },
      ],
      replyTo: {
        email: OFFICE_EMAIL,
        name: "Viastro",
      },
      subject,
      htmlContent,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Brevo API responded with an error.");
  }
}

export async function sendLongTermInquiryEmail(
  payload: LongTermInquiryPayload
) {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

  const isBusiness = payload.type === "business";
  const subjectName = isBusiness
    ? payload.companyName || "Firma"
    : payload.fullName || "Klijent";
  const subject = `Upit za dugoročni najam - ${subjectName}`;
  const logoUrl = emailLogoUrl();

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="color-scheme" content="light only">
      <meta name="supported-color-schemes" content="light">
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
      <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f3f4f6;">
        <tr>
          <td style="padding: 0;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 0;">
              <div style="background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); padding: 30px 40px; text-align: center;">
                <img 
                  src="${logoUrl}" 
                  alt="Viastro Logo" 
                  width="160" 
                  height="160"
                  style="max-width: 160px; width: 160px; height: auto; margin: 0 auto; display: block; border: 0; outline: none; text-decoration: none; background-color: #FF9B17;" 
                />
                <h1 style="margin: 15px 0 0 0; color: #ffffff; font-size: 24px; font-weight: 600;">Upit za dugoročni najam</h1>
              </div>
              <div style="padding: 40px;">
          <!-- Tip klijenta -->
          <div style="margin-bottom: 30px; padding: 16px; background-color: ${isBusiness ? "#eff6ff" : "#f0fdf4"}; border-radius: 8px; border-left: 4px solid ${isBusiness ? "#3b82f6" : "#22c55e"};">
            <p style="margin: 0; color: ${isBusiness ? "#1e40af" : "#166534"}; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">
              ${isBusiness ? "🏢 Pravno lice" : "👤 Fizičko lice"}
            </p>
          </div>
          <div style="margin-bottom: 30px;">
            <h2 style="margin: 0 0 20px 0; color: #111827; font-size: 18px; font-weight: 600; border-bottom: 2px solid #FF9B17; padding-bottom: 10px;">📋 Podaci klijenta</h2>
            <table style="width: 100%; border-collapse: collapse;">
              ${
                isBusiness
                  ? `
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151; width: 180px;">Naziv firme:</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 15px;">${payload.companyName || "-"}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">PIB:</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 15px;">${payload.taxId || "-"}</td>
              </tr>
              `
                  : `
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151; width: 180px;">Ime i prezime:</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 15px;">${payload.fullName || "-"}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">Telefon:</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 15px;">
                  ${payload.phone ? `<a href="tel:${payload.phone}" style="color: #FF9B17; text-decoration: none;">${payload.phone}</a>` : "-"}
                </td>
              </tr>
              `
              }
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #374151;">Email:</td>
                <td style="padding: 10px 0; color: #1f2937; font-size: 15px;">
                  <a href="mailto:${payload.email}" style="color: #FF9B17; text-decoration: none;">${payload.email}</a>
                </td>
              </tr>
            </table>
          </div>
          ${
            payload.message
              ? `
          <div style="margin-bottom: 30px; padding-top: 30px; border-top: 2px solid #e5e7eb;">
            <h3 style="margin: 0 0 15px 0; color: #111827; font-size: 16px; font-weight: 600;">💬 Opis zahteva</h3>
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; border: 1px solid #e5e7eb;">
              <p style="margin: 0; color: #1f2937; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${payload.message.replace(/\n/g, "<br/>")}</p>
            </div>
          </div>
          `
              : ""
          }
          <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #ffffff; font-size: 15px; font-weight: 600;">
              Molimo kontaktirajte klijenta i ponudite opcije dugoročnog najma
            </p>
            </div>
            <div style="background-color: #f9fafb; padding: 20px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0; color: #6b7280; font-size: 12px;">Viastro Rent a Car - Automatski generisan email</p>
            </div>
          </div>
        </td>
      </tr>
    </table>
    </body>
    </html>
  `;

  const response = await fetch(BREVO_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: {
        email: OFFICE_EMAIL,
        name: "Viastro",
      },
      to: [
        {
          email: OFFICE_EMAIL,
          name: "Viastro Office",
        },
      ],
      replyTo: {
        email: payload.email,
        name: subjectName,
      },
      subject,
      htmlContent,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Brevo API responded with an error.");
  }
}

export type MissingPricePayload = {
  cars: Array<{ id: string; name: string }>;
  checkedUntil: string;
};

export async function sendMissingPriceEmail(payload: MissingPricePayload) {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

  const names = payload.cars.map((car) => car.name).join(", ");
  const subject = `Vozilo bez cene u manageru - ${names}`;
  const logoUrl = emailLogoUrl();
  const rows = payload.cars
    .map(
      (car) =>
        `<tr><td style="padding: 10px 12px; border-bottom: 1px solid #e5e7eb; color: #111827; font-weight: 600;">${car.name}</td><td style="padding: 10px 12px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">ID ${car.id}</td></tr>`,
    )
    .join("");

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="color-scheme" content="light only">
      <meta name="supported-color-schemes" content="light">
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
      <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f3f4f6;">
        <tr>
          <td style="padding: 0;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
              <div style="background: linear-gradient(135deg, #FF9B17 0%, #E88A00 100%); padding: 30px 40px; text-align: center;">
                <img src="${logoUrl}" alt="Viastro Logo" width="160" height="160" style="max-width: 160px; width: 160px; height: auto; margin: 0 auto; display: block; border: 0; background-color: #FF9B17;" />
              </div>
              <div style="padding: 32px 40px;">
                <h1 style="margin: 0 0 16px; color: #111827; font-size: 22px;">Vozilo na sajtu nema cenu</h1>
                <p style="margin: 0 0 20px; color: #374151; font-size: 15px; line-height: 1.6;">
                  Manager nije vratio cenu za vozila ispod ni u jednom terminu do ${payload.checkedUntil}. Na sajtu kod njih piše "Cena na upit" i ne mogu da se rezervišu online.
                </p>
                <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 20px; border: 1px solid #e5e7eb;">${rows}</table>
                <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.6;">
                  Proverite u manageru da li vozilo ima unet cenovnik i da li je zauzeto za ceo taj period. Kad se cena unese, sajt je prikazuje najkasnije za 30 minuta.
                </p>
              </div>
              <div style="background-color: #f9fafb; padding: 20px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
                <p style="margin: 0; color: #6b7280; font-size: 12px;">Viastro Rent a Car - Automatski generisan email, najviše jednom dnevno po vozilu</p>
              </div>
            </div>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  const response = await fetch(BREVO_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: { email: OFFICE_EMAIL, name: "Viastro sajt" },
      to: [{ email: OFFICE_EMAIL, name: "Viastro Office" }],
      subject,
      htmlContent,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Brevo API responded with an error.");
  }
}
