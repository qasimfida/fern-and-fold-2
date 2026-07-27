import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import Loader from '../components/Loader';
import Pagination from '../components/Pagination';
import ProductModal from '../components/ProductModal';

const PAGE_SIZE = 6;

export default function Shop() {
  const dispatch = useDispatch();
  const { items: products, status, error } = useSelector((state) => state.products);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  // reset to page 1 whenever the search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.fabric.toLowerCase().includes(term) ||
        p.designer.toLowerCase().includes(term)
    );
  }, [products, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const pageItems = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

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

  const handleModalAdd = (product, size, qty) => {
    for (let i = 0; i < qty; i += 1) {
      dispatch(
        addToCart({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size,
        })
      );
    }
    setActiveProduct(null);
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 md:px-8 pt-12 pb-20 max-sm:px-4 max-sm:pt-8 max-sm:pb-14 w-full">
      <div className="mb-9 max-w-[560px]">
        <h2 className="font-display text-[40px] max-sm:text-[30px] font-medium italic m-0 mb-2.5">The Summer Collection</h2>
        <p className="m-0 text-ink-soft text-[15px] leading-relaxed">
          Each piece is generated from our studio's roster — sourced, sized, and stocked in real time.
        </p>
      </div>

      <div className="flex items-center justify-between gap-5 mb-7 flex-wrap">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <p className="text-[13px] text-ink-soft whitespace-nowrap m-0">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      {status === 'loading' && <Loader />}

      {status === 'failed' && (
        <p className="py-12 text-center text-ink-soft">Couldn't load the collection: {error}</p>
      )}

      {status === 'succeeded' && pageItems.length === 0 && (
        <p className="py-12 text-center text-ink-soft">Nothing matches "{searchTerm}". Try another search.</p>
      )}

      {status === 'succeeded' && pageItems.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-7">
          {pageItems.map((product) => (
            <UserCard
              key={product.id}
              product={product}
              onViewDetails={setActiveProduct}
              onQuickAdd={handleQuickAdd}
            />
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onAddToCart={handleModalAdd}
        />
      )}
    </main>
  );
}
