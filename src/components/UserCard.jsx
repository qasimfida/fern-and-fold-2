import Button from './Button';

export default function UserCard({ product, onViewDetails, onQuickAdd }) {
  const { name, fabric, price, sizes, totalStock, image } = product;
  const lowStock = totalStock > 0 && totalStock <= 4;
  const outOfStock = totalStock === 0;

  return (
    <article className="bg-bone border border-line flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_-18px_rgba(33,31,28,0.35)]">
      <div className="relative aspect-[3/4] overflow-hidden bg-linen-deep">
        <img src={image} alt={name} loading="lazy" className="w-full h-full object-cover" />

        {/* signature element: folded swatch corner showing size availability */}
        <div
          className="absolute bottom-0 right-0 bg-linen text-ink text-[11px] tracking-wide py-1.5 px-2.5 [clip-path:polygon(18px_0,100%_0,100%_100%,0_100%)] shadow-[-2px_-2px_6px_rgba(0,0,0,0.06)]"
          title={`Available sizes: ${sizes.join(', ')}`}
        >
          <span className='p-[12px]'>{sizes.join(' · ')}</span>
        </div>

        {outOfStock && (
          <span className="absolute top-3 left-3 text-[11px] py-1 px-2.5 rounded-full text-bone tracking-wide bg-ink-soft">
            Sold out
          </span>
        )}
        {!outOfStock && lowStock && (
          <span className="absolute top-3 left-3 text-[11px] py-1 px-2.5 rounded-full text-bone tracking-wide bg-clay">
            Low stock
          </span>
        )}
      </div>

      <div className="px-[18px] pt-4 pb-1.5 flex-1">
        <p className="m-0 mb-1 text-[11px] uppercase tracking-wide text-moss">{fabric}</p>
        <h3 className="font-display text-lg font-medium m-0 mb-2 leading-tight">{name}</h3>
        <p className="m-0 text-[15px] text-ink">${price.toFixed(2)}</p>
      </div>

      <div className="flex items-center gap-2.5 px-[18px] pt-3.5 pb-[18px]">
        <Button variant="ghost" onClick={() => onViewDetails(product)}>
          View details
        </Button>
        <button
          type="button"
          className="border border-line bg-transparent rounded-full w-10 h-10 flex items-center justify-center text-ink shrink-0 transition-colors hover:enabled:bg-ink hover:enabled:text-bone disabled:opacity-35 disabled:cursor-not-allowed"
          onClick={() => onQuickAdd(product)}
          disabled={outOfStock}
          aria-label={`Add ${name} to cart`}
          title="Add to cart"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L21 8H6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="10" cy="21" r="1.4" fill="currentColor" />
            <circle cx="18" cy="21" r="1.4" fill="currentColor" />
          </svg>
        </button>
      </div>
    </article>
  );
}
