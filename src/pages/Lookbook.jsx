import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productsSlice';
import Loader from '../components/Loader';

export default function Lookbook() {
  const dispatch = useDispatch();
  const { items: products, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  return (
    <main className="flex-1">
      <section className="max-w-[700px] mx-auto py-[clamp(48px,8vw,80px)] px-4 md:px-8 pt-[clamp(48px,8vw,80px)] pb-2 text-center">
        <p className="m-0 mb-3.5 text-xs uppercase tracking-[0.12em] text-moss">Lookbook</p>
        <h2 className="font-display font-medium italic text-[clamp(28px,4.5vw,42px)] m-0 mb-3.5">
          Styled from the studio floor
        </h2>
        <p className="text-[15px] leading-relaxed text-ink-soft mx-auto max-w-[520px]">
          A closer look at how each piece is meant to be worn — every figure is drawn
          in-house from the current collection, not stock photography.
        </p>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-8 py-14 max-sm:py-10">
        {status === 'loading' && <Loader label="Sketching the looks…" />}

        {status === 'succeeded' && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] max-sm:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-5 max-sm:gap-3.5">
            {products.map((product) => (
              <Link
                to="/shop"
                key={product.id}
                className="block no-underline text-inherit bg-bone border border-line overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_-18px_rgba(33,31,28,0.35)]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover bg-linen-deep"
                />
                <div className="py-3 px-3.5 pb-4">
                  <p className="text-[13px] font-semibold m-0 mb-1">{product.name}</p>
                  <p className="text-xs text-ink-soft m-0">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
