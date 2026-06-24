import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    entity: {data: null, loading: false},
    visitors: {data: null, loading: false},
    countries: {data: null, loading: false}
}

// Fetch Entity
export const entity = createAsyncThunk('statistics/entity', async (action) => {
    const config = {
        url:  `statistics/entity`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response.data)
})

// Fetch Visitors
export const visitors = createAsyncThunk('statistics/visitors', async (action) => {
    const config = {
        url:  `statistics/visitors-per-months?year=${action.year}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response.data)
})

// Fetch Visitors Countries
export const visitorsCountries = createAsyncThunk('statistics/visitorsCountries', async (action) => {
    const config = {
        url:  `statistics/country`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response.data)
})

const statisticsReducer = createSlice({
    name: 'statistics',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        /********** Fetch Entity **********/
        builder.addCase(entity.pending, (state, action) => {
            state.entity.loading = true
        })
        builder.addCase(entity.fulfilled, (state, action) => {
            state.entity.loading = false
            if (action.payload && action.payload.success) {
                state.entity.data = action.payload.data
            }
        })
        builder.addCase(entity.rejected, (state, action) => {
            state.entity.loading = false
        })

        /********** Fetch Visitors **********/
        builder.addCase(visitors.pending, (state, action) => {
            state.visitors.loading = true
        })
        builder.addCase(visitors.fulfilled, (state, action) => {
            state.visitors.loading = false
            state.visitors.data = action.payload
        })
        builder.addCase(visitors.rejected, (state, action) => {
            state.visitors.loading = false
        })

        /********** Fetch Countries Visitors **********/
        builder.addCase(visitorsCountries.pending, (state, action) => {
            state.countries.loading = true
        })
        builder.addCase(visitorsCountries.fulfilled, (state, action) => {
            state.countries.loading = false
            state.countries.data = action.payload
        })
        builder.addCase(visitorsCountries.rejected, (state, action) => {
            state.countries.loading = false
        })
    }
})

export default statisticsReducer.reducer