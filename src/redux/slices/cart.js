import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  totalSum: 0,
  items: [],
};

const CartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItemToCart(state, action) {
      const foundItem = state.items.find((obj) => {return obj.id === action.payload.id});
      if (foundItem) {
        foundItem.count++;
      } else {
        state.items.push({
          ...action.payload,
          count: 1,
        });
      }

      state.totalSum = state.items.reduce((sum, a) => {
        return a.price * a.count + sum;
      }, 0);
    },

    increaseItemCount(state, action) {
      const foundItem = state.items.find((obj) => obj.id === action.payload);
      if (foundItem) {
        foundItem.count++;
      }
      state.totalSum = state.items.reduce((sum, a) => {
        return a.price * a.count + sum;
      }, 0);
    },
    decreaseItemCount(state, action) {
      const foundItem = state.items.find((obj) => obj.id === action.payload);

      if (foundItem) {
        foundItem.count--;
      }
      if (foundItem.count === 0) {
        state.items = state.items.filter((obj) => obj.id !== action.payload);
      }
      state.totalSum = state.items.reduce((sum, a) => {
        return a.price * a.count + sum;
      }, 0);
    },
    deleteItem(state, action) {
      state.items = state.items.filter((obj) => obj.id !== action.payload);
      state.totalSum = state.items.reduce((sum, a) => {
        return a.price * a.count + sum;
      }, 0);
    },
    clearCart(state) {
      state.items = [];
      state.totalSum = 0;
    },
  },
});
export const {
  addItemToCart,
  increaseItemCount,
  decreaseItemCount,
  clearCart,
  deleteItem,
} = CartSlice.actions;
export default CartSlice.reducer;
