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
export const fetchProviderContacts = createAsyncThunk('providerContacts/fetchProviderContacts', async (action) => {
    const config = {
        url:  `providerContacts`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchProviderContact = createAsyncThunk('providerContacts/fetchProviderContact', async (action) => {
    const config = {
        url:  `providerContacts/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const providerContactsReducer = createSlice({
    name: 'providerContacts',
    initialState,
    reducers: {
        closeModal: (state) => {}
    },
    extraReducers: (builder) => {
        /********** Fetch Data **********/
        builder.addCase(fetchProviderContacts.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchProviderContacts.fulfilled, (state, action) => {
            state.loading = false
            if (action.payload && action.payload.success) {
                state.data = action.payload.data
            }
        })
        builder.addCase(fetchProviderContacts.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchProviderContact.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchProviderContact.fulfilled, (state, action) => {
            state.rowData.loading = false
            if (action.payload && action.payload.success) {
                state.rowData.data = action.payload.data
            }
        })
        builder.addCase(fetchProviderContact.rejected, (state, action) => {
            state.rowData.loading = false
        })
    }
})

export const { closeModal } = providerContactsReducer.actions

export default providerContactsReducer.reducer