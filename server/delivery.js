// Delivers an enquiry to the studio. Channels are optional and configured purely by env vars:
//   Email via Resend:  RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM
//   Webhook (Slack, Discord, Make, Zapier…):  ENQUIRY_WEBHOOK_URL
// With nothing configured the enquiry is still stored on disk and deliver() returns false.

export function formatEnquiryText(e) {
  const budget = e.budget ? `${e.budget.currency} ${e.budget.amount}` : 'Not provided';
  return [
    `New website enquiry ${e.reference}`,
    `Received: ${e.receivedAt}`,
    '',
    `Name: ${e.name}`,
    `Company: ${e.company || 'Not provided'}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    `Country: ${e.countryName}`,
    `Website type: ${e.websiteType}`,
    `Budget: ${budget}`,
    '',
    'Project requirements:',
    e.requirements,
    '',
    'Additional information:',
    e.additional || 'None',
  ].join('\n');
}

export function createDeliverer(env, fetchImpl = fetch) {
  const channels = [];

  if (env.RESEND_API_KEY && env.ENQUIRY_TO && env.ENQUIRY_FROM) {
    channels.push(async (e) => {
      const res = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          from: env.ENQUIRY_FROM,
          to: [env.ENQUIRY_TO],
          reply_to: e.email,
          subject: `New website enquiry ${e.reference}: ${e.websiteType} from ${e.name}`.replace(/[\r\n]+/g, ' '),
          text: formatEnquiryText(e),
        }),
      });
      if (!res.ok) throw new Error(`resend responded ${res.status}`);
    });
  }

  if (env.ENQUIRY_WEBHOOK_URL) {
    channels.push(async (e) => {
      const text = formatEnquiryText(e);
      const res = await fetchImpl(env.ENQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text, content: text, enquiry: e }),
      });
      if (!res.ok) throw new Error(`webhook responded ${res.status}`);
    });
  }

  return async function deliver(entry) {
    if (!channels.length) return false;
    const results = await Promise.allSettled(channels.map((send) => send(entry)));
    const failures = results.filter((r) => r.status === 'rejected');
    failures.forEach((f) => console.error('[delivery]', f.reason?.message));
    if (failures.length === results.length) throw new Error('Delivery failed on every configured channel');
    return true;
  };
}
