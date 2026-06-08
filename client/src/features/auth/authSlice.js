import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from './authService';

const stored = localStorage.getItem('wms_user');
const user = stored ? JSON.parse(stored) : null;

const initialState = {
  user,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
};

export const register = createAsyncThunk('auth/register', async (userData, thunkAPI) => {
  try {
    return await authService.register(userData);
  } catch (err) {
    const msg = err.response?.data?.message || err.message || 'Registration failed';
    return thunkAPI.rejectWithValue(msg);
  }
});

export const login = createAsyncThunk('auth/login', async (userData, thunkAPI) => {
  try {
    return await authService.login(userData);
  } catch (err) {
    const msg = err.response?.data?.message || err.message || 'Login failed';
    return thunkAPI.rejectWithValue(msg);
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  authService.logout();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (s) => { s.isLoading = true; })
      .addCase(register.fulfilled, (s) => { s.isLoading = false; s.isSuccess = true; })
      .addCase(register.rejected, (s, a) => { s.isLoading = false; s.isError = true; s.message = a.payload; })
      .addCase(login.pending, (s) => { s.isLoading = true; })
      .addCase(login.fulfilled, (s, a) => { s.isLoading = false; s.isSuccess = true; s.user = a.payload; })
      .addCase(login.rejected, (s, a) => { s.isLoading = false; s.isError = true; s.message = a.payload; s.user = null; })
      .addCase(logout.fulfilled, (s) => { s.user = null; });
  },
});

export const { reset } = authSlice.actions;
export default authSlice.reducer;
