import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Camera, MessageCircle, MapPin, Clock, Check } from 'lucide-react';
import { SectionHeading } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

const details = [
  { icon: MapPin, label: 'Address', value: '24 Church Street, Bengaluru 560001' },
  { icon: Clock, label: 'Hours', value: 'Mon–Fri 7:30am–10pm · Sat–Sun 8am–11pm' },
  { icon: Phone, label: 'Phone', value: '+91 98450 12345' },
  { icon: Mail, label: 'Email', value: 'hello@neighbourhood.cafe' },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading eyebrow="Say hello" title="Get in Touch" align="center" description="Questions, catering requests, or just want to tell us about your order — we read everything." />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-card shadow-soft">
              <iframe
                title="Neighbourhood location map"
                src="https://www.google.com/maps?q=Church+Street,Bengaluru&output=embed"
                className="h-72 w-full grayscale transition-all hover:grayscale-0"
                loading="lazy"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3 rounded-2xl bg-cream p-4 shadow-soft dark:bg-espresso-soft">
                  <Icon size={18} className="mt-0.5 shrink-0 text-clay" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-ink-soft/60 dark:text-cream/40">{label}</p>
                    <p className="text-sm text-ink dark:text-cream">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" icon={<Camera size={16} />} className="flex-1 justify-center">Instagram</Button>
              <Button variant="secondary" icon={<MessageCircle size={16} />} className="flex-1 justify-center">WhatsApp</Button>
            </div>
          </div>

          <form onSubmit={submit} className="relative space-y-5 rounded-card bg-cream p-8 shadow-soft dark:bg-espresso-soft">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-ink dark:text-cream">Name</span>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-ink dark:text-cream">Email</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-ink dark:text-cream">Message</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="resize-none rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
              />
            </label>
            <Button type="submit" size="lg" className="w-full justify-center">Send Message</Button>

            {sent && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-xl bg-sage/15 px-4 py-3 text-sm text-sage"
              >
                <Check size={16} /> Message sent — we'll reply within a day.
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
