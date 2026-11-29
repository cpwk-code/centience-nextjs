import { Resend } from 'resend';

/**
 * Resend segment that the biweekly Centience Insights newsletter is sent to.
 * Override with RESEND_NEWSLETTER_SEGMENT_ID if the segment is ever replaced.
 */
const DEFAULT_SEGMENT_ID = '000fcc2d-3214-48e6-9754-624cd404a9e7';

function segmentId(): string {
  return process.env.RESEND_NEWSLETTER_SEGMENT_ID || DEFAULT_SEGMENT_ID;
}

function splitFirstLast(name: string): { firstName?: string; lastName?: string } {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return {};
  const [first, ...rest] = parts;
  return {
    firstName: first.slice(0, 100),
    lastName: rest.length ? rest.join(' ').slice(0, 100) : undefined,
  };
}

/**
 * Add a website newsletter signup straight to the Resend newsletter segment, so
 * a subscriber is on the list for the next send even if the HubSpot sync fails.
 *
 * The person has just opted in on our own form, so an existing contact who had
 * unsubscribed is re-subscribed. Never throws; returns false and logs on failure.
 */
export async function addToNewsletterList(email: string, name: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('[newsletter] RESEND_API_KEY not set; subscriber not added to the newsletter list');
    return false;
  }
  const resend = new Resend(key);
  const id = segmentId();
  const { firstName, lastName } = splitFirstLast(name);

  try {
    const created = await resend.contacts.create({
      email,
      firstName,
      lastName,
      unsubscribed: false,
      segments: [{ id }],
    });
    if (!created.error) return true;

    // Most likely the contact already exists (for example a client imported
    // earlier). Opt them back in and make sure they are in the segment.
    const updated = await resend.contacts.update({ email, unsubscribed: false });
    if (updated.error) {
      console.error('[newsletter] Resend contact create/update failed:', created.error, updated.error);
      return false;
    }
    const added = await resend.contacts.segments.add({ email, segmentId: id });
    if (added.error && !/already/i.test(added.error.message || '')) {
      console.error('[newsletter] Resend add-to-segment failed:', added.error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('[newsletter] Resend exception (non-fatal):', err);
    return false;
  }
}
