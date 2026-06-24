import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    loading: false,
    data: [],
    rowData: {loading: false, data: {}},
    update: {loading: false, success: false}
}

// Fetch Data
export const fetchPackageDurations = createAsyncThunk('packageDurations/fetchPackageDurations', async (action) => {
    const config = {
        url:  `packageDurations`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchPackageDuration = createAsyncThunk('packageDurations/fetchPackageDuration', async (action) => {
    const config = {
        url:  `packageDurations/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updatePackageDuration = createAsyncThunk('packageDurations/updatePackageDuration', async (action) => {
    const config = {
        url:  `packageDurations/${action.rowId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.rowId
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const packageDurationsReducer = createSlice({
    name: 'packageDurations',
    initialState,
    reducers: {
        closeModal: (state) => {
            state.update.success = false
        }
    },
    extraReducers: (builder) => {
        /********** Fetch Data **********/
        builder.addCase(fetchPackageDurations.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchPackageDurations.fulfilled, (state, action) => {
            state.loading = false
            state.update.success = false
            if (action.payload && action.payload.success) {
                state.data = action.payload.data
            }
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // } else {
            //     if (action.payload && action.payload.success) {
            //         state.data = action.payload.data
            //     }
            // }
        })
        builder.addCase(fetchPackageDurations.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchPackageDuration.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchPackageDuration.fulfilled, (state, action) => {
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
        builder.addCase(fetchPackageDuration.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Update Data **********/
        builder.addCase(updatePackageDuration.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(updatePackageDuration.fulfilled, (state, action) => {
            state.update.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.update.success = true
                toast.success(action.payload.message)

                // For Edit
                // const row = action.payload.data
                // const newArr = [...state.data]
                // const index = newArr.findIndex(obj => obj.id === row.id)
                // newArr[index].category_name = row.category_name
                // newArr[index].is_active = row.is_active

            } else {
                state.update.success = false
                toast.error(action.payload.message)
                const errorsObj = action.payload.data
                errorsObj.map((row) => {
                    return toast.error(`${row}`)
                })
                // if (errorsObj) {
                //     errorsObj.map((row) => {
                //         toast.error(`${row}`)
                //     })
                //   }
            }
        })
        builder.addCase(updatePackageDuration.rejected, (state, action) => {
            state.update.loading = false
        })
    }
})

export const { closeModal } = packageDurationsReducer.actions

export default packageDurationsReducer.reducer