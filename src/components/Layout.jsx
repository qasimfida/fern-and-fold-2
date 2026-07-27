import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

export default function Layout() {
  const cartItems = useSelector((state) => state.cart.items);
  const [cartOpen, setCartOpen] = useState(false);
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      <Outlet />

      <Footer />

      {cartOpen && <CartDrawer items={cartItems} onClose={() => setCartOpen(false)} />}
    </div>
  );
}
