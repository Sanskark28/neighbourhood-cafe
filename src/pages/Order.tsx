import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { SectionHeading, PriceTag } from '@/components/ui/Primitives';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { CheckoutForm, type CheckoutValues } from '@/components/order/CheckoutForm';
import { OrderTracking } from '@/components/order/OrderTracking';
import { Button } from '@/components/ui/Button';

export default function Order() {
  const { items, updateQuantity, removeItem, subtotal, discount, deliveryFee, total, clearCart } = useCart();
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const navigate = useNavigate();

  const handlePlaceOrder = (_values: CheckoutValues) => {
    const id = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setPlacedOrderId(id);
    clearCart();
  };

  if (placedOrderId) {
    return (
      <div className="mx-auto max-w-xl px-6 pb-24 pt-32 sm:px-10">
        <SectionHeading eyebrow="Thank you" title="Your order is on its way" align="center" />
        <div className="mt-10">
          <OrderTracking orderId={placedOrderId} />
        </div>
        <Button variant="outline" className="mt-8 w-full justify-center" onClick={() => navigate('/menu')}>
          Order Something Else
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 pt-24 text-center">
        <ShoppingBag size={40} className="text-ink/20 dark:text-cream/20" />
        <h2 className="font-display text-2xl font-semibold text-ink dark:text-cream">Your cart is empty</h2>
        <p className="text-sm text-ink-soft dark:text-cream/50">Add something from the menu to get started.</p>
        <Button onClick={() => navigate('/menu')}>Browse Menu</Button>
      </div>
    );
  }

  return (
    <div className="pt-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading eyebrow="Almost there" title="Order Online" />

        <div className="mt-10 grid grid-cols-1 gap-8 pb-24 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-4">
            {items.map(({ item, quantity }) => (
              <div key={item.id} className="flex gap-4 rounded-card bg-cream p-4 shadow-soft dark:bg-espresso-soft">
                <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-ink dark:text-cream">{item.name}</h4>
                    <button onClick={() => removeItem(item.id)} className="text-xs text-ink/40 hover:text-clay">Remove</button>
                  </div>
                  <div className="flex items-center justify-between">
                    <QuantitySelector
                      quantity={quantity}
                      onIncrease={() => updateQuantity(item.id, quantity + 1)}
                      onDecrease={() => updateQuantity(item.id, quantity - 1)}
                    />
                    <PriceTag value={item.price * quantity} />
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-card bg-paper-dim/60 p-5 text-sm dark:bg-espresso-soft/50">
              <div className="flex justify-between text-ink-soft dark:text-cream/60"><span>Subtotal</span><PriceTag value={subtotal} /></div>
              {discount > 0 && <div className="mt-1.5 flex justify-between text-sage"><span>Discount</span><span className="font-mono">-₹{discount}</span></div>}
              <div className="mt-1.5 flex justify-between text-ink-soft dark:text-cream/60"><span>Delivery</span><span className="font-mono">{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span></div>
              <div className="mt-3 flex justify-between border-t border-ink/8 pt-3 text-base font-semibold text-ink dark:border-cream/10 dark:text-cream">
                <span>Total</span><PriceTag value={total} />
              </div>
            </div>
          </div>

          <CheckoutForm onPlaceOrder={handlePlaceOrder} />
        </div>
      </div>
    </div>
  );
}
