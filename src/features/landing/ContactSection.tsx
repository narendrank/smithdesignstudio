import type { FormEvent } from 'react';
import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { siteLinks } from '../../mocks/siteLinks';

const fieldClass = 'mt-2 block w-full border border-gray-200 bg-white px-4 py-3 text-xs tracking-normal normal-case focus-visible:outline-2 focus-visible:outline-[#173b72]';
const labelClass = 'block text-[10px] tracking-[.16em] uppercase text-stone-600';

export function ContactSection() {
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setSending(true);
    setNotice('');
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(15_000),
      });
      const result: { ok?: boolean; error?: string } = await response.json();
      if (!response.ok || result.ok !== true) {
        setError(result.error ?? 'We could not send your message. Please contact us on WhatsApp.');
        return;
      }
      form.reset();
      setNotice('Message sent. Thank you for contacting the studio.');
    } catch {
      setError('We could not confirm your message was sent. Please contact us on WhatsApp.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="border-t border-gray-100 bg-stone-100/50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
      <div className="space-y-6">
        <SectionHeading eyebrow="Contact Us" title="Visit Our Studio" />
        <address className="space-y-1 text-sm font-light not-italic text-stone-600">
          <p className="font-normal text-stone-900">Smith Design Studio</p>
          <p>Cholamandal Artists’ Village</p>
          <p>Injambakkam, East Coast Road (ECR)</p>
          <p>Chennai, Tamil Nadu 600115, India</p>
        </address>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
          <span><strong>Hours:</strong> Tue – Sun, 10:30 AM – 6:30 PM</span>
          <span><strong>Phone:</strong> <a href={siteLinks.phone}>+91 {siteLinks.phoneLabel}</a></span>
          <a className="underline underline-offset-4" href={siteLinks.whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp</a>
        </div>
        <div className="relative grid h-64 place-items-center overflow-hidden border border-gray-200 bg-[#173b72]/5">
          <div className="absolute inset-0 bg-[linear-gradient(#001f54_1px,transparent_1px),linear-gradient(90deg,#001f54_1px,transparent_1px)] bg-size-[32px_32px] opacity-20" aria-hidden="true" />
          <div className="relative mx-4 border border-gray-200 bg-white px-6 py-4 text-center shadow-sm">
            <MapPin className="mx-auto mb-1.5 text-[#173b72]" size={20} aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[.16em] text-[#173b72] uppercase">Cholamandal Artists’ Village</p>
            <p className="mt-0.5 text-[11px] text-stone-600">Injambakkam, Chennai • ECR</p>
            <a className="text-button mt-2.5 border-b pb-0.5" href={siteLinks.maps} target="_blank" rel="noreferrer">Open in Google Maps</a>
          </div>
        </div>
      </div>
      <div id="write-to-us" className="border border-gray-200 bg-white p-8 sm:p-10">
      <h3 className="mb-2 text-xl font-light">Write to Us</h3>
      <p className="mb-7 text-xs font-light text-stone-600">For bespoke orders, workshop bookings, studio visits, or collaborations.</p>
      <form className="space-y-5" onSubmit={sendMessage}>
        <label className={labelClass}>Full Name<input name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} /></label>
        <label className={labelClass}>Email Address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={fieldClass} /></label>
        <label className={labelClass}>Topic<select name="topic" className={fieldClass}>
          <option>General Studio Visit</option><option>One-of-a-Kind Shop Order</option><option>Indigo / Weaving / Crochet Workshop</option>
          <option>Collaborate With Us / Share Our Vat</option><option>Returns &amp; Care Support</option>
        </select></label>
        <label className={labelClass}>Message<textarea name="message" required rows={4} placeholder="Share your note with our studio…" className={fieldClass} /></label>
        <button type="submit" disabled={sending} className="w-full bg-[#173b72] py-3.5 text-[11px] tracking-[.16em] text-white uppercase hover:bg-[#0a224e] disabled:opacity-60">
          {sending ? 'Sending…' : 'Send message'}
        </button>
        {notice && <p role="status" className="text-sm">{notice}</p>}
        {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      </form>
      </div>
      </div>
    </section>
  );
}
