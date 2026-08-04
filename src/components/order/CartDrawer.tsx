import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { PriceTag } from '@/components/ui/Primitives';

export function CartDrawer() {
  const {
    items,
    updateQuantity,
    removeItem,
    isCartOpen,
    setCartOpen,
    subtotal,
    discount,
    deliveryFee,
    total,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const [code, setCode] = useState('');
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const navigate = useNavigate();

  const handleApply = () => {
    if (!code.trim()) return;
    const res = applyCoupon(code);
    setMessage({ text: res.message, ok: res.success });
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[60] bg-espresso/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-cream shadow-lift dark:bg-espresso-soft"
          >
            <div className="flex items-center justify-between border-b border-ink/8 px-6 py-5 dark:border-cream/10">
              <h3 className="font-display text-xl font-semibold text-ink dark:text-cream">Your Order</h3>
              <button
                onClick={() => setCartOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink/5 dark:hover:bg-cream/10"
              >
                <X size={18} className="text-ink dark:text-cream" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag size={32} className="text-ink/25 dark:text-cream/25" />
                <p className="text-ink-soft dark:text-cream/60">Nothing here yet — the menu is one tap away.</p>
                <Button size="sm" onClick={() => { setCartOpen(false); navigate('/menu'); }}>
                  Browse Menu
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {items.map(({ item, quantity }) => (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.image} alt={item.name} className="h-16 w-16 rounded-xl object-cover" />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium leading-tight text-ink dark:text-cream">{item.name}</p>
                          <button onClick={() => removeItem(item.id)} className="text-ink/30 hover:text-clay">
                            <X size={14} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <QuantitySelector
                            size="sm"
                            quantity={quantity}
                            onIncrease={() => updateQuantity(item.id, quantity + 1)}
                            onDecrease={() => updateQuantity(item.id, quantity - 1)}
                          />
                          <PriceTag value={item.price * quantity} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 border-t border-ink/8 px-6 py-5 dark:border-cream/10">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between rounded-xl bg-sage/10 px-3 py-2 text-sm text-sage dark:bg-sage/15">
                      <span className="flex items-center gap-1.5"><Tag size={14} /> {appliedCoupon.code} applied</span>
                      <button onClick={removeCoupon} className="text-xs underline">Remove</button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Coupon code"
                        className="flex-1 rounded-full border border-ink/10 bg-transparent px-4 py-2 text-sm outline-none focus:border-clay dark:border-cream/15 dark:text-cream"
                      />
                      <Button size="sm" variant="outline" onClick={handleApply}>Apply</Button>
                    </div>
                  )}
                  {message && (
                    <p className={`text-xs ${message.ok ? 'text-sage' : 'text-clay'}`}>{message.text}</p>
                  )}

                  <div className="space-y-1.5 text-sm text-ink-soft dark:text-cream/70">
                    <div className="flex justify-between"><span>Subtotal</span><PriceTag value={subtotal} /></div>
                    {discount > 0 && <div className="flex justify-between text-sage"><span>Discount</span><span className="font-mono text-sm">-₹{discount}</span></div>}
                    <div className="flex justify-between"><span>Delivery</span><span className="font-mono text-sm">{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span></div>
                    <div className="flex justify-between border-t border-ink/8 pt-2 text-base font-semibold text-ink dark:border-cream/10 dark:text-cream">
                      <span>Total</span><PriceTag value={total} />
                    </div>
                  </div>

                  <Button
                    className="w-full justify-center"
                    onClick={() => { setCartOpen(false); navigate('/order'); }}
                  >
                    Checkout
                  </Button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
