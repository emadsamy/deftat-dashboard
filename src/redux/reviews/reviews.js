import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    data: [],
    loading: false,
    success: false,
    rowData: {loading: false, data: {}},
    status: {loading: false}
}

// Fetch Reviews
export const fetchReviews = createAsyncThunk('reviews/fetchReviews', async (action) => {
    const config = {
        url:  `reviews/all`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response.data)
})

// Fetch Row Data
export const fetchReview = createAsyncThunk('reviews/fetchReview', async (action) => {
    const config = {
        url:  `reviews/all/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Status Approval
export const statusApproval = createAsyncThunk('reviews/statusApproval', async (action) => {
    const config = {
        url:  `reviews/approval`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.id,
            approvel: action.approval
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const reviewsReducer = createSlice({
    name: 'reviews',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        /********** Fetch reviews **********/
        builder.addCase(fetchReviews.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchReviews.fulfilled, (state, action) => {
            state.loading = false
            if (action.payload && action.payload.success) {
                state.data = action.payload.data
            }
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // } else {
            //     state.data = action.payload.data
            // }
        })
        builder.addCase(fetchReviews.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchReview.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchReview.fulfilled, (state, action) => {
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
        builder.addCase(fetchReview.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Reviews Approval **********/
        builder.addCase(statusApproval.pending, (state, action) => {
            state.status.loading = true
        })
        builder.addCase(statusApproval.fulfilled, (state, action) => {
            state.status.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                toast.success(action.payload.message)
                // For Edit
                const row = action.payload.data
                const newArr = [...state.data]
                const index = newArr.findIndex(obj => obj.id === row.id)
                newArr[index].approvel = row.approvel
            } else {
                toast.error(action.payload.data.message)
            }
        })
        builder.addCase(statusApproval.rejected, (state, action) => {
            state.status.loading = false
        })
    }
})

export default reviewsReducer.reducer