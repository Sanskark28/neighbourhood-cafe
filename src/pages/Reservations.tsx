import { useState } from 'react';
import { SectionHeading } from '@/components/ui/Primitives';
import { ReservationForm, type ReservationFormValues } from '@/components/reservation/ReservationForm';
import { ReservationConfirmation } from '@/components/reservation/ReservationConfirmation';
import { MapRouteDivider } from '@/components/ui/SignatureArt';

export default function Reservations() {
  const [confirmed, setConfirmed] = useState<ReservationFormValues | null>(null);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-2xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Tables fill up by 6pm"
          title="Reserve a Table"
          align="center"
          description="A booking takes thirty seconds. We'll hold your table for fifteen minutes past the reserved time."
        />
        <MapRouteDivider className="mx-auto my-10 h-10 w-full text-ink/30 dark:text-cream/25" />
        <ReservationForm onSubmit={setConfirmed} />
      </div>
      <ReservationConfirmation values={confirmed} onClose={() => setConfirmed(null)} />
    </div>
  );
}
