import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';
import Button from '../components/Button';
import UserCard from '../components/UserCard';
import Loader from '../components/Loader';

const VALUES = [
  {
    title: 'Small-batch cutting',
    body: 'Every run is cut in limited numbers so fabric never sits in a warehouse waiting to be worn.',
  },
  {
    title: 'Traceable fabric',
    body: 'We work with mills who tell us exactly where the fiber came from and how it was finished.',
  },
  {
    title: 'Built to be repaired',
    body: 'Reinforced seams and spare buttons ship with every order — mend it before you replace it.',
  },
];

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: products, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  const featured = products.slice(0, 3);

  const handleQuickAdd = (product) => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: product.sizes[0],
      })
    );
  };

  return (
    <main className="flex-1">
      <section className="border-b border-line bg-gradient-to-b from-linen-deep to-linen">
        <div className="max-w-[700px] mx-auto py-[clamp(56px,10vw,120px)] px-4 md:px-8 text-center">
          <p className="m-0 mb-3.5 text-xs uppercase tracking-[0.12em] text-moss">Autumn / Winter</p>
          <h2 className="font-display italic font-medium text-[clamp(32px,5.5vw,54px)] leading-[1.15] m-0 mb-[18px]">
            Clothes worth keeping, not replacing
          </h2>
          <p className="text-[15px] leading-relaxed text-ink-soft mx-auto mb-7 max-w-[520px]">
            Fern &amp; Fold is a small studio label — natural fabrics, considered cuts, and a
            catalog small enough that we know every piece by name.
          </p>
          <div className="flex items-center justify-center gap-[22px] flex-wrap">
            <Link to="/shop">
              <Button>Shop the collection</Button>
            </Link>
            <Link to="/about" className="text-[13px] text-ink no-underline border-b border-ink pb-0.5">
              Our story →
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-8 py-14 max-sm:py-10">
        <div className="flex items-baseline justify-between gap-4 mb-7 flex-wrap">
          <h3 className="font-display font-medium text-[clamp(22px,3vw,30px)] m-0">Featured pieces</h3>
          <Link to="/shop" className="text-[13px] text-ink no-underline border-b border-line whitespace-nowrap">
            View all →
          </Link>
        </div>

        {status === 'loading' && <Loader />}

        {status === 'succeeded' && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-7">
            {featured.map((product) => (
              <UserCard
                key={product.id}
                product={product}
                onViewDetails={() => navigate('/shop')}
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </div>
        )}
      </section>

      <section className="bg-linen-deep">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-14 max-sm:py-10">
          <div className="mb-7">
            <h3 className="font-display font-medium text-[clamp(22px,3vw,30px)] m-0">What we do differently</h3>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
            {VALUES.map((v) => (
              <div className="bg-bone border border-line p-6" key={v.title}>
                <h4 className="font-display font-medium text-[17px] m-0 mb-2.5">{v.title}</h4>
                <p className="text-[13.5px] leading-relaxed text-ink-soft m-0">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-8 pt-16 pb-24 max-sm:pt-11 max-sm:pb-16 text-center">
        <h3 className="font-display font-medium italic text-[clamp(22px,3.5vw,30px)] m-0 mb-[22px]">
          Ready to see the full collection?
        </h3>
        <Link to="/shop">
          <Button variant="ghost">Browse all pieces</Button>
        </Link>
      </section>
    </main>
  );
}
