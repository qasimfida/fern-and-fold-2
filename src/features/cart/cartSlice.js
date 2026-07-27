import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // { id, name, price, image, size, qty }
  },
  reducers: {
    addToCart: (state, action) => {
      const { id, size } = action.payload;
      const existing = state.items.find((i) => i.id === id && i.size === size);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
    },
    removeFromCart: (state, action) => {
      const { id, size } = action.payload;
      state.items = state.items.filter((i) => !(i.id === id && i.size === size));
    },
    changeQty: (state, action) => {
      const { id, size, delta } = action.payload;
      const item = state.items.find((i) => i.id === id && i.size === size);
      if (item) {
        item.qty = Math.max(1, item.qty + delta);
      }
    },
  },
});

export const { addToCart, removeFromCart, changeQty } = cartSlice.actions;
export default cartSlice.reducer;
