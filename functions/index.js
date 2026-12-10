const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { defineSecret } = require('firebase-functions/params');
const nodemailer = require('nodemailer');

const gmailAppPassword = defineSecret('GMAIL_APP_PASSWORD');
const RECIPIENT_EMAIL = 'abarri.ilyas@gmail.com';

function createTransporter(password) {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: RECIPIENT_EMAIL,
      pass: password,
    },
  });
}

exports.notifyOnNewLead = onDocumentCreated(
  { document: 'leads/{leadId}', secrets: [gmailAppPassword] },
  async (event) => {
    const data = event.data?.data();
    if (!data) return;

    const transporter = createTransporter(gmailAppPassword.value());
    await transporter.sendMail({
      from: `"ABARRI WEB TECH" <${RECIPIENT_EMAIL}>`,
      to: RECIPIENT_EMAIL,
      replyTo: data.email || undefined,
      subject: `[New Lead] ${data.name} — ${data.goal}`,
      html: `
        <h2>New Website Inquiry</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email / Contact:</strong> ${data.email || 'Not provided'}</p>
        <p><strong>Website:</strong> ${data.websiteUrl}</p>
        <p><strong>Goal:</strong> ${data.goal}</p>
        <p><strong>Region / Locale:</strong> ${data.region || 'intl'} / ${data.locale || 'en'}</p>
      `,
    });
  }
);

exports.notifyOnNewBooking = onDocumentCreated(
  { document: 'bookings/{bookingId}', secrets: [gmailAppPassword] },
  async (event) => {
    const data = event.data?.data();
    if (!data) return;

    const transporter = createTransporter(gmailAppPassword.value());
    await transporter.sendMail({
      from: `"ABARRI WEB TECH" <${RECIPIENT_EMAIL}>`,
      to: RECIPIENT_EMAIL,
      replyTo: data.email,
      subject: `[15-Min Call Booked] ${data.day} ${data.date} at ${data.time} — ${data.name}`,
      html: `
        <h2>New 15-Minute Discovery Call Booked</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Website:</strong> ${data.websiteUrl || 'Not provided'}</p>
        <p><strong>Slot:</strong> ${data.day}, ${data.date} at ${data.time} (${data.timezone || 'EST'})</p>
      `,
    });
  }
);
