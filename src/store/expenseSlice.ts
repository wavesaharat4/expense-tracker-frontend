import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { type RootState } from './index';

export interface Expense {
  _id?: string;
  title: string;
  amount: number;
  category: string;
  date: string;
}

interface ExpenseState {
  items: Expense[];
  status: 'idle' | 'loading' | 'failed';
  error: string | null;
  filters: {
    startDate: string;
    endDate: string;
    category: string; 
  };
}

const initialState: ExpenseState = {
  items: [],
  status: 'idle',
  error: null,
  filters: { 
    startDate: '', 
    endDate: '',
    category: 'ทั้งหมด' 
  },
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/expenses';
export const fetchExpenses = createAsyncThunk('expenses/fetchExpenses', async () => {
    const response = await axios.get(API_URL);
    return response.data;
  });
  
  export const addExpense = createAsyncThunk('expenses/addExpense', async (newExpense: Expense) => {
    const response = await axios.post(API_URL, newExpense);
    return response.data;
  });
  
  export const deleteExpense = createAsyncThunk('expenses/deleteExpense', async (id: string) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  });
  
  export const updateExpense = createAsyncThunk('expenses/updateExpense', async (expense: Expense) => {
    const { _id, ...data } = expense;
    const response = await axios.put(`${API_URL}/${_id}`, data);
    return response.data;
  });

const expenseSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    setStartDate: (state, action: PayloadAction<string>) => {
      state.filters.startDate = action.payload;
    },
    setEndDate: (state, action: PayloadAction<string>) => {
      state.filters.endDate = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.filters.category = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExpenses.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.status = 'idle';
        state.items = action.payload;
      })
      .addCase(fetchExpenses.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Fetch failed';
      })
      .addCase(addExpense.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteExpense.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item._id !== action.payload);
      })
      .addCase(updateExpense.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export const { setStartDate, setEndDate, setCategory } = expenseSlice.actions; //  export setCategory
export default expenseSlice.reducer;

export const selectFilters = (state: RootState) => state.expenses.filters;
export const selectStatus = (state: RootState) => state.expenses.status;

export const selectFilteredExpenses = (state: RootState) => {
  const { items, filters } = state.expenses;
  const { startDate, endDate, category } = filters;

  return items.filter((item) => {
    // กรองวันที่
    if (!item.date) return true;
    const itemDate = new Date(item.date).getTime();
    const start = startDate ? new Date(startDate).getTime() : null;
    const end = endDate ? new Date(endDate).getTime() : null;

    if (start && itemDate < start) return false;
    if (end && itemDate > end) return false;

    if (category !== 'ทั้งหมด' && item.category !== category) return false;

    return true;
  });
};