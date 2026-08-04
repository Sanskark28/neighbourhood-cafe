import { useState } from 'react';
import { Calendar, Clock, Users, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface ReservationFormValues {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  request: string;
}

const timeSlots = ['11:00', '12:30', '14:00', '17:30', '19:00', '20:30'];

export function ReservationForm({ onSubmit }: { onSubmit: (values: ReservationFormValues) => void }) {
  const [values, setValues] = useState<ReservationFormValues>({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 2,
    request: '',
  });

  const update = <K extends keyof ReservationFormValues>(key: K, val: ReservationFormValues[K]) =>
    setValues((v) => ({ ...v, [key]: val }));

  const isValid = values.name && values.email && values.date && values.time;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (isValid) onSubmit(values);
      }}
      className="space-y-6 rounded-card bg-cream p-8 shadow-soft dark:bg-espresso-soft"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink dark:text-cream">Name</span>
          <input
            required
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Your full name"
            className="rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink dark:text-cream">Email</span>
          <input
            required
            type="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="you@email.com"
            className="rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="flex items-center gap-1.5 font-medium text-ink dark:text-cream"><Calendar size={14} /> Date</span>
          <input
            required
            type="date"
            value={values.date}
            onChange={(e) => update('date', e.target.value)}
            className="rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="flex items-center gap-1.5 font-medium text-ink dark:text-cream"><Users size={14} /> Guests</span>
          <select
            value={values.guests}
            onChange={(e) => update('guests', Number(e.target.value))}
            className="rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
          </select>
        </label>
      </div>

      <div>
        <span className="flex items-center gap-1.5 text-sm font-medium text-ink dark:text-cream"><Clock size={14} /> Time</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {timeSlots.map((slot) => (
            <button
              type="button"
              key={slot}
              onClick={() => update('time', slot)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                values.time === slot
                  ? 'border-clay bg-clay text-white'
                  : 'border-ink/10 text-ink-soft hover:border-clay dark:border-cream/15 dark:text-cream/70'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="flex items-center gap-1.5 font-medium text-ink dark:text-cream"><MessageSquare size={14} /> Special Request</span>
        <textarea
          value={values.request}
          onChange={(e) => update('request', e.target.value)}
          rows={3}
          placeholder="Window seat, birthday cake, allergy notes…"
          className="resize-none rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
        />
      </label>

      <Button type="submit" disabled={!isValid} className="w-full justify-center" size="lg">
        Confirm Reservation
      </Button>
    </form>
  );
}
