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
export const fetchSubCategories = createAsyncThunk('subCategories/fetchSubCategories', async (action) => {
    const config = {
        url:  `subCategories`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchSubCategory = createAsyncThunk('subCategories/fetchSubCategory', async (action) => {
    const config = {
        url:  `subCategories/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Data
export const addSubCategory = createAsyncThunk('subCategories/addSubCategory', async (action) => {
    const config = {
        url:  `subCategories`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            sub_category_name: action.name,
            category_id: action.mainCategory.value,
            is_active: action.isActive ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updateSubCategory = createAsyncThunk('subCategories/updateSubCategory', async (action) => {
    const config = {
        url:  `subCategories/${action.rowId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.rowId,
            category_id: action.mainCategory.value,
            sub_category_name: action.name,
            is_active: action.isActive ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Delete Data
export const deleteSubCategory = createAsyncThunk('subCategories/deleteSubCategory', async (action) => {
    const config = {
        url:  `subCategories/${action.dataId}`,
        method: "DELETE",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Switch Status Data
export const switchStatusSCategory = createAsyncThunk('subCategories/switchStatusSCategory', async (action) => {
    const config = {
        url:  `subCategories/${action.dataId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.dataId,
            category_id: action.mainCategoryId,
            sub_category_name: action.categoryName,
            is_active: action.isActive ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Avatar
export const addAvatar = createAsyncThunk('subCategories/addAvatar', async (action) => {
    const config = {
        url:  `subCategories/uploadImage`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            sub_category_id: action.rowId,
            sub_category_image: action.avatar
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})


const subCategoriesReducer = createSlice({
    name: 'subCategories',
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
        builder.addCase(fetchSubCategories.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchSubCategories.fulfilled, (state, action) => {
            state.loading = false
            state.add.success = false
            state.addAvatar.success = false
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
        builder.addCase(fetchSubCategories.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchSubCategory.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchSubCategory.fulfilled, (state, action) => {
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
        builder.addCase(fetchSubCategory.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Add Data **********/
        builder.addCase(addSubCategory.pending, (state, action) => {
            state.add.loading = true
        })
        builder.addCase(addSubCategory.fulfilled, (state, action) => {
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
                toast.error(action.payload.data.message)
                const errorsObj = action.payload.data.data
                if (errorsObj) {
                    errorsObj.map((row) => {
                        toast.error(`${row}`)
                    })
                  }
            }
        })
        builder.addCase(addSubCategory.rejected, (state, action) => {
            state.add.loading = false
        })

        /********** Update Data **********/
        builder.addCase(updateSubCategory.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(updateSubCategory.fulfilled, (state, action) => {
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
                // newArr[index].sub_category_name = row.sub_category_name
                // newArr[index].category_id = row.category_id
                // newArr[index].category_name = row.category_name
                // newArr[index].is_active = row.is_active

            } else {
                state.update.success = false
                toast.error(action.payload.data.message)
                const errorsObj = action.payload.data.data
                if (errorsObj) {
                    errorsObj.map((row) => {
                        toast.error(`${row}`)
                    })
                  }
            }
        })
        builder.addCase(updateSubCategory.rejected, (state, action) => {
            state.update.loading = false
        })

        /********** Delete Data **********/
        builder.addCase(deleteSubCategory.pending, (state, action) => {
            state.delete.loading = true
        })
        builder.addCase(deleteSubCategory.fulfilled, (state, action) => {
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
        builder.addCase(deleteSubCategory.rejected, (state, action) => {
            state.delete.loading = false
        })

        /********** Switch Status Data **********/
        builder.addCase(switchStatusSCategory.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(switchStatusSCategory.fulfilled, (state, action) => {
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
        builder.addCase(switchStatusSCategory.rejected, (state, action) => {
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

export const { closeModal } = subCategoriesReducer.actions

export default subCategoriesReducer.reducer