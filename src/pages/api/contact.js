export const prerender = false;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const redirect = (url, requestUrl) =>
  Response.redirect(new URL(url, requestUrl), 303);

export async function POST({ request }) {
  const form = await request.formData();
  const honeypot = String(form.get('website') ?? '').trim();

  if (honeypot) {
    return redirect('/thanks', request.url);
  }

  const name = String(form.get('name') ?? '').trim();
  const email = String(form.get('email') ?? '').trim();
  const month = String(form.get('month') ?? '').trim();
  const message = String(form.get('message') ?? '').trim();

  if (
    name.length < 2 ||
    name.length > 80 ||
    !emailPattern.test(email) ||
    email.length > 254 ||
    message.length < 10 ||
    message.length > 1500
  ) {
    return redirect('/error?reason=validation', request.url);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    console.error('Contact endpoint is missing required Resend environment variables.');
    return redirect('/error?reason=configuration', request.url);
  }

  const { Resend } = await import('resend');
  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject: `Guimaras visitor inquiry from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Preferred month: ${month || 'Not specified'}`,
      '',
      message
    ].join('\n')
  });

  if (result.error) {
    console.error('Resend delivery failed.', result.error);
    return redirect('/error?reason=delivery', request.url);
  }

  return redirect('/thanks', request.url);
}
