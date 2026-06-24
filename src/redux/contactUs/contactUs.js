import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
  loading: false,
  data: [],
  rowData: { loading: false, data: {} },
  delete: { loading: false, success: false },
};

// Fetch Data
export const fetchContactUs = createAsyncThunk(
  "contactUs/fetchContactUs",
  async (action) => {
    const config = {
      url: `contactUs`,
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    };
    return await axiosInstance(config)
      .then((response) => response.data)
      .catch((errors) => errors.response);
  }
);

// Fetch Data
export const fetchContactUsRow = createAsyncThunk(
  "contactUs/fetchContactUsRow",
  async (action) => {
    const config = {
      url: `contactUs/${action.dataId}`,
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    };
    return await axiosInstance(config)
      .then((response) => response.data)
      .catch((errors) => errors.response);
  }
);

// Delete Data
export const deleteContactUs = createAsyncThunk(
  "contactUs/deleteContactUs",
  async (action) => {
    const config = {
      url: `contactUs/${action.dataId}`,
      method: "DELETE",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    };
    return await axiosInstance(config)
      .then((response) => response.data)
      .catch((errors) => errors.response);
  }
);

const contactUsReducer = createSlice({
  name: "contactUs",
  initialState,
  reducers: {
    closeModal: (state) => {
      state.delete.success = false;
    },
  },
  extraReducers: (builder) => {
    /********** Fetch Data **********/
    builder.addCase(fetchContactUs.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(fetchContactUs.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload && action.payload.success) {
        state.data = action.payload.data;
      }
    });
    builder.addCase(fetchContactUs.rejected, (state, action) => {
      state.loading = false;
    });

    /********** Fetch Single Data **********/
    builder.addCase(fetchContactUsRow.pending, (state, action) => {
      state.rowData.loading = true;
    });
    builder.addCase(fetchContactUsRow.fulfilled, (state, action) => {
      state.rowData.loading = false;
      if (action.payload && action.payload.success) {
        state.rowData.data = action.payload.data;
      }
    });
    builder.addCase(fetchContactUsRow.rejected, (state, action) => {
      state.rowData.loading = false;
    });

    /********** Delete Data **********/
    builder.addCase(deleteContactUs.pending, (state, action) => {
      state.delete.loading = true;
    });
    builder.addCase(deleteContactUs.fulfilled, (state, action) => {
      state.delete.loading = false;
      if (action.payload && action.payload.success) {
        state.delete.success = true;
        toast.success(action.payload.message);

        // For Delete
        const newArr = state.data.filter(
          (idx) => idx.id !== action.meta.arg.dataId
        );
        state.data = newArr;
      } else {
        state.delete.success = false;
        toast.error(action.payload.data.message);
      }
    });
    builder.addCase(deleteContactUs.rejected, (state, action) => {
      state.delete.loading = false;
    });
  },
});

export const { closeModal } = contactUsReducer.actions;

export default contactUsReducer.reducer;
