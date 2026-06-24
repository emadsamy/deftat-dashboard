import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
  loading: false,
  data: [],
  rowData: { loading: false, data: {} },
  add: { loading: false, success: false },
  delete: { loading: false, success: false },
  update: { loading: false, success: false },
};

// Fetch Data
export const fetchAttributes = createAsyncThunk(
  "attributes/fetchAttributes",
  async (action) => {
    const config = {
      url: `attributes`,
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

// Fetch Row Data
export const fetchAttribute = createAsyncThunk(
  "attributes/fetchAttribute",
  async (action) => {
    const config = {
      url: `attributes/${action.dataId}`,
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

// Add Data
export const addAttribute = createAsyncThunk(
  "attributes/addAttribute",
  async (action) => {
    const config = {
      url: `attributes`,
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      data: {
        key: action.key,
        value: action.value,
        status: action.isActive ? 1 : 0,
      },
    };
    return await axiosInstance(config)
      .then((response) => response.data)
      .catch((errors) => errors.response);
  }
);

// Update Data
export const updateAttribute = createAsyncThunk(
  "attributes/updateAttribute",
  async (action) => {
    const config = {
      url: `attributes/${action.rowId}`,
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      data: {
        id: action.rowId,
        value: action.value,
        status: action.isActive ? 1 : 0,
      },
    };
    return await axiosInstance(config)
      .then((response) => response.data)
      .catch((errors) => errors.response);
  }
);

// Delete Data
export const deleteAttribute = createAsyncThunk(
  "attributes/deleteAttribute",
  async (action) => {
    const config = {
      url: `attributes/${action.dataId}`,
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

// Switch Status Data
export const switchAttribute = createAsyncThunk(
  "attributes/switchAttribute",
  async (action) => {
    const config = {
      url: `attributes/status`,
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      data: {
        id: action.dataId,
        status: action.isActive ? 1 : 0,
      },
    };
    return await axiosInstance(config)
      .then((response) => response.data)
      .catch((errors) => errors.response);
  }
);

const attributesReducer = createSlice({
  name: "attributes",
  initialState,
  reducers: {
    closeModal: (state) => {
      state.add.success = false;
      state.update.success = false;
      state.delete.success = false;
    },
  },
  extraReducers: (builder) => {
    /********** Fetch Data **********/
    builder.addCase(fetchAttributes.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(fetchAttributes.fulfilled, (state, action) => {
      state.loading = false;
      state.add.success = false;
      state.update.success = false;
      if (action.payload && action.payload.success) {
        state.data = action.payload.data;
      }
      // if (action.payload.status && action.payload.status === 401) {
      //     localStorage.removeItem('token')
      // } else {
      //     if (action.payload && action.payload.success) {
      //         state.data = action.payload.data
      //     }
      // }
    });
    builder.addCase(fetchAttributes.rejected, (state, action) => {
      state.loading = false;
    });

    /********** Fetch Row Data **********/
    builder.addCase(fetchAttribute.pending, (state, action) => {
      state.rowData.loading = true;
    });
    builder.addCase(fetchAttribute.fulfilled, (state, action) => {
      state.rowData.loading = false;
      if (action.payload && action.payload.success) {
        state.rowData.data = action.payload.data;
      }
      // if (action.payload.status && action.payload.status === 401) {
      //     localStorage.removeItem('token')
      // } else {
      //     state.rowData.data = action.payload.data
      // }
    });
    builder.addCase(fetchAttribute.rejected, (state, action) => {
      state.rowData.loading = false;
    });

    /********** Add Data **********/
    builder.addCase(addAttribute.pending, (state, action) => {
      state.add.loading = true;
    });
    builder.addCase(addAttribute.fulfilled, (state, action) => {
      state.add.loading = false;
      // if (action.payload.status && action.payload.status === 401) {
      //     localStorage.removeItem('token')
      // }
      if (action.payload && action.payload.success) {
        state.add.success = true;
        toast.success(action.payload.message);
        // For Add
        // const row = action.payload.data
        // state.data = [{ ...row }, ...state.data]
      } else {
        state.add.success = false;
        toast.error(action.payload.message);
        const errorsObj = action.payload.data;
        if (errorsObj) {
          errorsObj.map((row) => {
            toast.error(`${row}`);
          });
        }
      }
    });
    builder.addCase(addAttribute.rejected, (state, action) => {
      state.add.loading = false;
    });

    /********** Update Data **********/
    builder.addCase(updateAttribute.pending, (state, action) => {
      state.update.loading = true;
    });
    builder.addCase(updateAttribute.fulfilled, (state, action) => {
      state.update.loading = false;
      // if (action.payload.status && action.payload.status === 401) {
      //     localStorage.removeItem('token')
      // }
      if (action.payload && action.payload.success) {
        state.update.success = true;
        toast.success(action.payload.message);

        // For Edit
        // const row = action.payload.data
        // const newArr = [...state.data]
        // const index = newArr.findIndex(obj => obj.id === row.id)
        // newArr[index].category_name = row.category_name
        // newArr[index].is_active = row.is_active
      } else {
        state.update.success = false;
        toast.error(action.payload.data.message);
        const errorsObj = action.payload.data.data;
        if (errorsObj) {
          errorsObj.map((row) => {
            toast.error(`${row}`);
          });
        }
      }
    });
    builder.addCase(updateAttribute.rejected, (state, action) => {
      state.update.loading = false;
    });

    /********** Delete Data **********/
    builder.addCase(deleteAttribute.pending, (state, action) => {
      state.delete.loading = true;
    });
    builder.addCase(deleteAttribute.fulfilled, (state, action) => {
      state.delete.loading = false;
      // if (action.payload.status && action.payload.status === 401) {
      //     localStorage.removeItem('token')
      // }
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
    builder.addCase(deleteAttribute.rejected, (state, action) => {
      state.delete.loading = false;
    });

    /********** Switch Status Data **********/
    builder.addCase(switchAttribute.pending, (state, action) => {
      state.update.loading = true;
    });
    builder.addCase(switchAttribute.fulfilled, (state, action) => {
      state.update.loading = false;
      // if (action.payload.status && action.payload.status === 401) {
      //     localStorage.removeItem('token')
      // }
      if (action.payload && action.payload.success) {
        toast.success(action.payload.message);
        // For Edit
        const row = action.payload.data;
        const newArr = [...state.data];
        const index = newArr.findIndex((obj) => obj.id === row.id);
        newArr[index].status = row.status;
      } else {
        toast.error(action.payload.data.message);
      }
    });
    builder.addCase(switchAttribute.rejected, (state, action) => {
      state.update.loading = false;
    });
  },
});

export const { closeModal } = attributesReducer.actions;

export default attributesReducer.reducer;
