import { useState, useEffect } from 'react';
import Button from './Button';
import ProductViewer3D from './ProductViewer3D';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);

  // reset local selection whenever a different product is opened
  useEffect(() => {
    setSelectedSize(product.sizes[0]);
    setQty(1);
  }, [product]);

  useEffect(() => {
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const stockForSize = product.stock[selectedSize] ?? 0;

  return (
    <div
      className="fixed inset-0 bg-ink/55 flex items-center justify-center p-6 max-sm:p-3 z-50 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-bone w-full max-w-[920px] max-h-[92vh] overflow-y-auto grid grid-cols-2 max-md:grid-cols-1 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-4 bg-bone border border-line rounded-full w-9 h-9 text-xl leading-none text-ink z-10"
          onClick={onClose}
          aria-label="Close details"
        >
          ×
        </button>

        <div className="relative bg-linen-deep min-h-[380px]">
          <ProductViewer3D image={product.image} fabricColor="#E8E0D2" />
        </div>

        <div className="p-10 max-sm:p-6">
          <p className="m-0 mb-1.5 text-[11px] uppercase tracking-wide text-moss">{product.fabric}</p>
          <h2 className="font-display text-[28px] font-medium m-0 mb-2">{product.name}</h2>
          <p className="text-lg m-0 mb-4">${product.price.toFixed(2)}</p>
          <p className="text-sm leading-relaxed text-ink-soft m-0 mb-5">{product.description}</p>

          <div className="flex flex-col gap-1 text-xs text-ink-soft border-t border-b border-line py-3.5 mb-5">
            <span>Designed by {product.designer}</span>
            <span>{product.company}</span>
            <span>{product.city}</span>
          </div>

          <div className="mb-5">
            <p className="text-[11px] uppercase tracking-wide text-ink-soft m-0 mb-2">Size</p>
            <div className="flex gap-2 flex-wrap mb-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`border border-line bg-bone w-10 h-10 rounded-full text-[13px] text-ink ${
                    size === selectedSize ? 'bg-ink text-bone border-ink' : ''
                  }`}
                  onClick={() => {
                    setSelectedSize(size);
                    setQty(1);
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-soft m-0">
              {stockForSize > 0 ? `${stockForSize} in stock` : 'Out of stock in this size'}
            </p>
          </div>

          <div className="mb-6">
            <p className="text-[11px] uppercase tracking-wide text-ink-soft m-0 mb-2">Quantity</p>
            <div className="inline-flex items-center gap-4 border border-line rounded-full py-1.5 px-4">
              <button
                className="bg-transparent border-none text-base text-ink"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{qty}</span>
              <button
                className="bg-transparent border-none text-base text-ink"
                onClick={() => setQty((q) => Math.min(stockForSize || 1, q + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <Button
            fullWidth
            disabled={stockForSize === 0}
            onClick={() => onAddToCart(product, selectedSize, qty)}
          >
            {stockForSize === 0 ? 'Out of stock' : 'Add to cart'}
          </Button>
        </div>
      </div>
    </div>
  );
}
