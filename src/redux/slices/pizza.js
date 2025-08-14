import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchPizza = createAsyncThunk(
  'pizza/fethcPizzaStatus',
  async (param, thunkAPI) => {
    const { page, filterType, orderType, sortType, search } = param;
    try {
      const resp = await axios.get(
        `http://localhost:3004/pizzas?_page=${page}&_limit=8&${
          search ? 'title=' + search + '&' : ''
        }_sort=${sortType}${orderType ? '&_order=' + orderType : ''}${
          filterType ? '&category=' + filterType : ''
        }`
      );

      thunkAPI.dispatch(setTotalCount([resp.headers['x-total-count']]));
      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

const initialState = {
  items: [],
  status: 'loading', // 'loading' , 'done' , 'error
  totalCount: 0,
};

const PizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    setTotalCount: (state, action) => {
      state.totalCount =    Math.ceil(+action.payload[0] / 8);


    },
  },

  extraReducers: {
    [fetchPizza.pending]: (state) => {
      state.status = 'loading';
      state.items = [];
    },
    [fetchPizza.fulfilled]: (state, action) => {
      state.items = action.payload;
      state.status = 'done';
    },
    [fetchPizza.rejected]: (state) => {
      state.status = 'error';
      state.items = [];
    },
  },
});

export default PizzaSlice.reducer;

export const { setTotalCount } = PizzaSlice.actions;
