import { useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { submitEnquiry } from '@/lib/data';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function EnquiryForm({ sourcePage }: { sourcePage: string }) {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await submitEnquiry({ ...form, source_page: sourcePage });
      setStatus('success');
      setForm({ full_name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const inputClasses =
    'w-full rounded-lg border border-pine-200 bg-white px-3.5 py-2.5 text-sm text-pine-950 placeholder:text-pine-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500';

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-pine-200 bg-pine-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-pine-600" />
        <p className="mt-3 font-display text-lg font-bold text-pine-950">Enquiry received</p>
        <p className="mt-2 text-sm text-pine-600">
          Thank you for reaching out. Our export team will get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-name" className="mb-1.5 block text-sm font-medium text-pine-900">
            Name <span className="text-brand-600">*</span>
          </label>
          <input
            id="qf-name"
            required
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            placeholder="Your full name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="qf-email" className="mb-1.5 block text-sm font-medium text-pine-900">
            Email <span className="text-brand-600">*</span>
          </label>
          <input
            id="qf-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className={inputClasses}
          />
        </div>
      </div>
      <div>
        <label htmlFor="qf-phone" className="mb-1.5 block text-sm font-medium text-pine-900">
          Phone
        </label>
        <input
          id="qf-phone"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="Phone / WhatsApp number"
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="qf-message" className="mb-1.5 block text-sm font-medium text-pine-900">
          Message <span className="text-brand-600">*</span>
        </label>
        <textarea
          id="qf-message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us what you'd like to source, quantities and destination port…"
          className={`${inputClasses} resize-none`}
        />
      </div>
      {status === 'error' && (
        <p className="flex items-center gap-1.5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          Something went wrong while sending. Please try again or email us directly.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-card transition-all hover:bg-brand-700 hover:shadow-lift disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
      </button>
    </form>
  );
}
