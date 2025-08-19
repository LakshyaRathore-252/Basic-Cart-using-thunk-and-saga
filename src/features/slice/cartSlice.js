import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCartRequest: (state) => {
      state.loading = true;
    },
    addCartSuccess: (state, action) => {
      state.loading = false;
      state.items.push(action.payload);
    },
    addCartFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    removeCartRequest: (state) => {
      state.loading = true;
    },
    removeCartSuccess: (state, action) => {
      state.loading = false;
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    removeCartFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  addCartRequest,
  addCartSuccess,
  addCartFailure,
  removeCartRequest,
  removeCartSuccess,
  removeCartFailure,
} = cartSlice.actions;

export default cartSlice.reducer;
