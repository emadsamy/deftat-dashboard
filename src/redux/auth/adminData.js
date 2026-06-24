import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';
import toast from "react-hot-toast";
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    loading: false,
    data: {}
}

export const adminData = createAsyncThunk('authentication/adminData', async (action) => {
    const token = localStorage.getItem("token")
    const config = {
        url:  `admins/getAdminByToken`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            token: token
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const adminDataReducer = createSlice({
    name: 'adminData',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(adminData.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(adminData.fulfilled, (state, action) => {
            state.loading = false
            if (action.payload && action.payload.success) {
                state.data = action.payload.data
            }
        })
        builder.addCase(adminData.rejected, (state, action) => {
            state.loading = false
        })
    }
})

export default adminDataReducer.reducer