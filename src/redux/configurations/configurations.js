import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    loading: false,
    data: [],
    add: {loading: false, success: false},
    rowData: {loading: false, data: {}},
    delete: {loading: false, success: false},
    update: {loading: false, success: false}
}

// Fetch Data
export const fetchConfigs = createAsyncThunk('configs/fetchConfigs', async (action) => {
    const config = {
        url:  `configurations`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchConfig = createAsyncThunk('configs/fetchConfig', async (action) => {
    const config = {
        url:  `configurations/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Data
export const addConfig = createAsyncThunk('configs/addConfig', async (action) => {
    const config = {
        url:  `configurations`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            key: action.configKey,
            value: action.configValue
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updateConfig = createAsyncThunk('configs/updateConfig', async (action) => {
    const config = {
        url:  `configurations/${action.rowId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.rowId,
            key: action.configKey,
            value: action.configValue
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Delete Data
export const deleteConfig = createAsyncThunk('configs/deleteConfig', async (action) => {
    const config = {
        url:  `configurations/${action.dataId}`,
        method: "DELETE",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const configsReducer = createSlice({
    name: 'configs',
    initialState,
    reducers: {
        closeModal: (state) => {
            state.add.success = false
            state.update.success = false
            state.delete.success = false
        }
    },
    extraReducers: (builder) => {
        /********** Fetch Data **********/
        builder.addCase(fetchConfigs.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchConfigs.fulfilled, (state, action) => {
            state.loading = false
            state.add.success = false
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
        builder.addCase(fetchConfigs.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchConfig.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchConfig.fulfilled, (state, action) => {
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
        builder.addCase(fetchConfig.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Add Data **********/
        builder.addCase(addConfig.pending, (state, action) => {
            state.add.loading = true
        })
        builder.addCase(addConfig.fulfilled, (state, action) => {
            state.add.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.add.success = true
                toast.success(action.payload.message)
                // For Add
                // const row = action.payload.data
                // state.data = [{ ...row }, ...state.data]
            } else {
                state.add.success = false
                toast.error(action.payload.message)
                const errorsObj = action.payload.data
                if (errorsObj) {
                    errorsObj.map((row) => {
                        toast.error(`${row}`)
                    })
                  }
            }
        })
        builder.addCase(addConfig.rejected, (state, action) => {
            state.add.loading = false
        })

        /********** Update Data **********/
        builder.addCase(updateConfig.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(updateConfig.fulfilled, (state, action) => {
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
        builder.addCase(updateConfig.rejected, (state, action) => {
            state.update.loading = false
        })

        /********** Delete Data **********/
        builder.addCase(deleteConfig.pending, (state, action) => {
            state.delete.loading = true
        })
        builder.addCase(deleteConfig.fulfilled, (state, action) => {
            state.delete.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.delete.success = true
                toast.success(action.payload.message)
                // For Delete
                const newArr = state.data.filter((idx) => idx.id !== action.meta.arg.dataId)
                state.data = newArr
            } else {
                state.delete.success = false
                toast.error(action.payload.data.message)
            }
        })
        builder.addCase(deleteConfig.rejected, (state, action) => {
            state.delete.loading = false
        })

    }
})

export const { closeModal } = configsReducer.actions

export default configsReducer.reducer