import { Minus, Plus } from 'lucide-react';

export function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  size = 'md',
}: {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  size?: 'sm' | 'md';
}) {
  const btnSize = size === 'sm' ? 'h-6 w-6' : 'h-8 w-8';
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-cream px-1.5 py-1 dark:border-cream/15 dark:bg-espresso-soft">
      <button
        onClick={onDecrease}
        aria-label="Decrease quantity"
        className={`grid ${btnSize} place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 dark:text-cream/70 dark:hover:bg-cream/10`}
      >
        <Minus size={13} />
      </button>
      <span className="w-4 text-center font-mono text-sm text-ink dark:text-cream">{quantity}</span>
      <button
        onClick={onIncrease}
        aria-label="Increase quantity"
        className={`grid ${btnSize} place-items-center rounded-full bg-clay text-white transition-colors hover:bg-clay-deep`}
      >
        <Plus size={13} />
      </button>
    </div>
  );
}
