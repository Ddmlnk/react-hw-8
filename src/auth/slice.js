import { createSlice } from '@reduxjs/toolkit';
import { login, logOut, register } from './operations';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: {
      name: null,
      email: null,
    },
    token: null,
    isLoggedIn: false,
    isLoading: {
      registerLoad: false,
      loginLoad: false,
      logoutLoad: false,
    },
    isError: {
      registerError: false,
      loginError: false,
      logoutError: false,
    },
  },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(register.pending, (state) => {
        state.isLoading.registerLoad = true;
        state.isError.registerError = false;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoggedIn = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoading.registerLoad = false;
        state.isError.registerError = false;
      })
      .addCase(register.rejected, (state) => {
        state.isLoading.registerLoad = false;
        state.isError.registerError = true;
      })
      .addCase(login.pending, (state) => {
        state.isLoading.loginLoad = true;
        state.isError.loginError = false;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isLoading.loginLoad = false;
        state.isError.loginError = false;
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      .addCase(login.rejected, (state) => {
        state.isError.loginError = true;
        state.isLoading.loginLoad = false;
      })
      .addCase(logOut.pending, (state) => {
        state.isLoading.logoutLoad = true;
        state.isError.logoutError = false;
      })
      .addCase(logOut.fulfilled, (state) => {
        state.user = { name: null, email: null };
        state.token = null;
        state.isLoggedIn = false;
        state.isLoading.logoutLoad = false;
        state.isError.logoutError = false;
      })
      .addCase(logOut.rejected, (state) => {
        state.isError.logoutError = true;
        state.isLoading.logoutLoad = false;
      }),
});

export default authSlice.reducer;
