import { useDispatch } from 'react-redux';
import { removeFromCart, changeQty } from '../features/cart/cartSlice';
import Button from './Button';

export default function CartDrawer({ items, onClose }) {
  const dispatch = useDispatch();
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="fixed inset-0 bg-ink/45 z-50 flex justify-end animate-fade-in" onClick={onClose}>
      <aside
        className="bg-bone w-full max-w-[400px] max-sm:max-w-full h-full p-7 max-sm:p-5 flex flex-col overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display font-medium text-[22px] m-0">Your bag</h2>
          <button className="bg-transparent border-none text-xl text-ink" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-ink-soft text-sm">Your bag is empty. Add something you'll wear often.</p>
        ) : (
          <>
            <ul className="list-none m-0 p-0 flex flex-col gap-[18px] flex-1">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`} className="grid grid-cols-[56px_1fr_auto] gap-3">
                  <img src={item.image} alt={item.name} className="w-14 h-[70px] object-cover" />
                  <div>
                    <p className="text-[13px] font-semibold m-0 mb-1">{item.name}</p>
                    <p className="text-xs text-ink-soft m-0 mb-2">Size {item.size}</p>
                    <div className="inline-flex items-center gap-2.5 border border-line rounded-full py-0.5 px-2.5">
                      <button
                        className="bg-transparent border-none text-sm"
                        onClick={() => dispatch(changeQty({ id: item.id, size: item.size, delta: -1 }))}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        className="bg-transparent border-none text-sm"
                        onClick={() => dispatch(changeQty({ id: item.id, size: item.size, delta: 1 }))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right text-[13px]">
                    <p className="m-0">${(item.price * item.qty).toFixed(2)}</p>
                    <button
                      className="bg-transparent border-none text-clay text-[11px] mt-1.5 underline"
                      onClick={() => dispatch(removeFromCart({ id: item.id, size: item.size }))}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line pt-[18px] mt-[18px]">
              <div className="flex justify-between text-[15px] mb-3.5">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Button fullWidth onClick={() => alert('This is a demo — checkout is not implemented.')}>
                Checkout
              </Button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
