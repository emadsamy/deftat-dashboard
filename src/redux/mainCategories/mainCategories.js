import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    loading: false,
    data: [],
    rowData: {loading: false, data: {}},
    add: {loading: false, success: false},
    delete: {loading: false, success: false},
    update: {loading: false, success: false},
    addAvatar: {loading: false, success: false}
}

// Fetch Data
export const fetchMainCategories = createAsyncThunk('categories/fetchMainCategories', async (action) => {
    const config = {
        url:  `categories`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchMainCategory = createAsyncThunk('categories/fetchMainCategory', async (action) => {
    const config = {
        url:  `categories/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Data
export const addMainCategory = createAsyncThunk('categories/addMainCategory', async (action) => {
    const config = {
        url:  `categories`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            category_name: action.name, 
            is_active: action.isActive ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updateMainCategory = createAsyncThunk('categories/updateMainCategory', async (action) => {
    const config = {
        url:  `categories/${action.rowId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.rowId,
            category_name: action.name,
            is_active: action.isActive ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Delete Data
export const deleteMainCategory = createAsyncThunk('categories/deleteMainCategory', async (action) => {
    const config = {
        url:  `categories/${action.dataId}`,
        method: "DELETE",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Switch Status Data
export const switchStatusMCategory = createAsyncThunk('categories/switchStatusMCategory', async (action) => {
    const config = {
        url:  `categories/${action.dataId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.dataId,
            category_name: action.categoryName,
            is_active: action.isActive ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Avatar
export const addAvatar = createAsyncThunk('categories/addAvatar', async (action) => {
    const config = {
        url:  `categories/uploadImage`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            category_id: action.rowId,
            category_image: action.avatar
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const mainCategoriesReducer = createSlice({
    name: 'mainCategories',
    initialState,
    reducers: {
        closeModal: (state) => {
            state.add.success = false
            state.update.success = false
            state.delete.success = false
            state.addAvatar.success = false
        }
    },
    extraReducers: (builder) => {
        /********** Fetch Data **********/
        builder.addCase(fetchMainCategories.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchMainCategories.fulfilled, (state, action) => {
            state.loading = false
            state.add.success = false
            state.update.success = false
            state.addAvatar.success = false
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
        builder.addCase(fetchMainCategories.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchMainCategory.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchMainCategory.fulfilled, (state, action) => {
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
        builder.addCase(fetchMainCategory.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Add Data **********/
        builder.addCase(addMainCategory.pending, (state, action) => {
            state.add.loading = true
        })
        builder.addCase(addMainCategory.fulfilled, (state, action) => {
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
        builder.addCase(addMainCategory.rejected, (state, action) => {
            state.add.loading = false
        })

        /********** Update Data **********/
        builder.addCase(updateMainCategory.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(updateMainCategory.fulfilled, (state, action) => {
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
                toast.error(action.payload.data.message)
                const errorsObj = action.payload.data.data
                console.log(action);
                if (errorsObj) {
                    errorsObj.map((row) => {
                        toast.error(`${row}`)
                    })
                  }
            }
        })
        builder.addCase(updateMainCategory.rejected, (state, action) => {
            state.update.loading = false
        })

        /********** Delete Data **********/
        builder.addCase(deleteMainCategory.pending, (state, action) => {
            state.delete.loading = true
        })
        builder.addCase(deleteMainCategory.fulfilled, (state, action) => {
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
        builder.addCase(deleteMainCategory.rejected, (state, action) => {
            state.delete.loading = false
        })

        /********** Switch Status Data **********/
        builder.addCase(switchStatusMCategory.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(switchStatusMCategory.fulfilled, (state, action) => {
            state.update.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                toast.success(action.payload.message)
                // For Edit
                const row = action.payload.data
                const newArr = [...state.data]
                const index = newArr.findIndex(obj => obj.id === row.id)
                newArr[index].is_active = row.is_active
            } else {
                toast.error(action.payload.data.message)
            }
        })
        builder.addCase(switchStatusMCategory.rejected, (state, action) => {
            state.update.loading = false
        })

        /********** Add Avatar **********/
        builder.addCase(addAvatar.pending, (state, action) => {
            state.addAvatar.loading = true
        })
        builder.addCase(addAvatar.fulfilled, (state, action) => {
            state.addAvatar.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.addAvatar.success = true
                toast.success(action.payload.message)
            } else {
                state.addAvatar.success = false
                toast.error(action.payload.data.message)
                const errorsObj = action.payload.data.data
                if (errorsObj) {
                    errorsObj.map((row) => {
                        toast.error(`${row}`)
                    })
                  }
            }
        })
        builder.addCase(addAvatar.rejected, (state, action) => {
            state.addAvatar.loading = false
        })
    }
})

export const { closeModal } = mainCategoriesReducer.actions

export default mainCategoriesReducer.reducer