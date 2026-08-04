import { useState } from 'react';
import { MapPin, CreditCard, Smartphone, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface CheckoutValues {
  type: 'delivery' | 'pickup';
  address: string;
  payment: 'card' | 'upi' | 'cod';
}

const paymentOptions: { id: CheckoutValues['payment']; label: string; icon: typeof CreditCard }[] = [
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'cod', label: 'Cash on Delivery', icon: Wallet },
];

export function CheckoutForm({ onPlaceOrder }: { onPlaceOrder: (values: CheckoutValues) => void }) {
  const [type, setType] = useState<CheckoutValues['type']>('delivery');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<CheckoutValues['payment']>('upi');

  const isValid = type === 'pickup' || address.trim().length > 4;

  return (
    <div className="space-y-6 rounded-card bg-cream p-6 shadow-soft dark:bg-espresso-soft sm:p-8">
      <div>
        <span className="text-sm font-medium text-ink dark:text-cream">Order Type</span>
        <div className="mt-2 flex gap-2">
          {(['delivery', 'pickup'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium capitalize transition-colors ${
                type === t ? 'border-clay bg-clay text-white' : 'border-ink/10 text-ink-soft dark:border-cream/15 dark:text-cream/70'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {type === 'delivery' && (
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="flex items-center gap-1.5 font-medium text-ink dark:text-cream"><MapPin size={14} /> Delivery Address</span>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={2}
            placeholder="Flat, street, landmark, city"
            className="resize-none rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
          />
        </label>
      )}

      <div>
        <span className="text-sm font-medium text-ink dark:text-cream">Payment Method</span>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {paymentOptions.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setPayment(id)}
              className={`flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-xs font-medium transition-colors ${
                payment === id ? 'border-clay bg-clay/10 text-clay-deep dark:text-clay-soft' : 'border-ink/10 text-ink-soft dark:border-cream/15 dark:text-cream/70'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-ink-soft/70 dark:text-cream/40">
          Card and UPI are processed securely via Razorpay at checkout.
        </p>
      </div>

      <Button disabled={!isValid} className="w-full justify-center" size="lg" onClick={() => onPlaceOrder({ type, address, payment })}>
        Place Order
      </Button>
    </div>
  );
}
