import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
  loading: false,
  success: null,
  error: null,
};

export const login = createAsyncThunk("auth/login", async (action) => {
  const config = {
    url: `auth/login`,
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    data: {
      email: action.email,
      password: action.password,
    },
  };
  return await axiosInstance(config)
    .then((response) => response.data)
    .catch((errors) => errors.response.data);
});

const authReducer = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload && action.payload.success) {
        const token = action.payload.data.token;
        if (token !== null) {
          localStorage.setItem("token", token);
        }
        toast.success(action.payload.message);
        state.success = action.payload.message;
        state.error = null;
      } else {
        toast.error(action.payload.message);
        state.success = null;
        state.error = action.payload.message;
      }
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.success = null;
      if (action.payload && !action.payload.success) {
        state.error = action.payload.message;
      }
    });
  },
});

export default authReducer.reducer;
