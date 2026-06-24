import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    loading: false,
    data: [],
    rowData: {loading: false, data: {}}
}

// Fetch Data
export const fetchTransactions = createAsyncThunk('payments/fetchTransactions', async (action) => {
    const config = {
        url:  `transactions`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchTransaction = createAsyncThunk('payments/fetchTransaction', async (action) => {
    const config = {
        url:  `transactions/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const paymentsReducer = createSlice({
    name: 'payments',
    initialState,
    reducers: {
        closeModal: (state) => {
            
        }
    },
    extraReducers: (builder) => {
        /********** Fetch Data **********/
        builder.addCase(fetchTransactions.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchTransactions.fulfilled, (state, action) => {
            state.loading = false
            if (action.payload && action.payload.success) {
                state.data = action.payload.data
            }
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // } else {
            //     if (action.payload.success) {
            //         state.data = action.payload.data
            //     }
            // }
        })
        builder.addCase(fetchTransactions.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchTransaction.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchTransaction.fulfilled, (state, action) => {
            state.rowData.loading = false
            if (action.payload && action.payload.success) {
                state.rowData.data = action.payload.data
            }
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // } else {
            //     state.rowData.data = action.payload.data
            // }
        })
        builder.addCase(fetchTransaction.rejected, (state, action) => {
            state.rowData.loading = false
        })
    }
})

export const { closeModal } = paymentsReducer.actions

export default paymentsReducer.reducer