import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk pour les ventes
export const fetchSales = createAsyncThunk(
  'sales/fetchSales',
  async () => {
    const response = await fetch('http://localhost:4000/sales');
    return response.json();
  }
);

const salesSlice = createSlice({
  name: 'sales',
  initialState: {
    items: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSales.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSales.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchSales.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export default salesSlice.reducer;
