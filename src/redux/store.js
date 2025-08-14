import { configureStore } from '@reduxjs/toolkit';
import categoriesSlice from './slices/filter';
import PageSlice from './slices/page';
import CartSlice from './slices/cart';
import PizzaSlice from './slices/pizza';
import SortSlice from './slices/sort';

export const store = configureStore({
  reducer: {
    categories: categoriesSlice,
    page: PageSlice,
    cart: CartSlice,
    pizza: PizzaSlice,
    sort: SortSlice,
  },
  devTools: true,
});
