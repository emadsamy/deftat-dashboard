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
export const fetchPackages = createAsyncThunk('packages/fetchPackages', async (action) => {
    const config = {
        url:  `packages`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchPackage = createAsyncThunk('packages/fetchPackage', async (action) => {
    const config = {
        url:  `packages/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Data
export const addPackage = createAsyncThunk('packages/addPackage', async (action) => {
    const config = {
        url:  `packages`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            image: action.packageMainImg,
            package_name: action.packageName,
            slug: action.packageSlug,
            description: action.description,
            price: action.price,
            color: action.color,
            number_of_services: action.numberOfServices,
            number_of_images_per_service: action.numberOfImagesPerServices,
            search_package_priority: action.packageSearch ? 'High' : 'Normal',
            tasks_notification_criteria: action.tasksNotifications ? 1 : 0,
            has_price: action.price !== 0 ? 1 : 0,
            has_condition: action.condition ? 1 : 0,
            is_public: action.public ? 1 : 0,
            phone_status: action.phoneStatus ? 1 : 0,
            per_month: action.perMonth ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updatePackage = createAsyncThunk('packages/updatePackage', async (action) => {
    const config = {
        url:  `packages/${action.rowId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            // image: action.packageMainImg,
            id: action.rowId,
            package_name: action.packageName,
            slug: action.packageSlug,
            description: action.description,
            price: action.price,
            color: action.color,
            number_of_services: action.numberOfServices,
            number_of_images_per_service: action.numberOfImagesPerServices,
            search_package_priority: action.packageSearch ? 'High' : 'Normal',
            tasks_notification_criteria: action.tasksNotifications ? 1 : 0,
            has_price: action.price !== 0 ? 1 : 0,
            has_condition: action.condition ? 1 : 0,
            is_public: action.public ? 1 : 0,
            phone_status: action.phoneStatus ? 1 : 0,
            per_month: action.perMonth ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Delete Data
export const deletePackage = createAsyncThunk('packages/deletePackage', async (action) => {
    const config = {
        url:  `packages/${action.dataId}`,
        method: "DELETE",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Avatar
export const addAvatar = createAsyncThunk('packages/addAvatar', async (action) => {
    const config = {
        url:  `packages/uploadImage`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            package_id: action.rowId,
            image: action.avatar
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Switch Status Data
export const switchStatusPackage = createAsyncThunk('packages/switchStatusPackage', async (action) => {
    const config = {
        url:  `packages/isPublic`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.dataId,
            package_name: action.packageName,
            price: action.price,
            slug: action.slug,
            number_of_images_per_service: action.numberOfImages,
            number_of_services: action.numberOfServices
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const packagesReducer = createSlice({
    name: 'packages',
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
        builder.addCase(fetchPackages.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchPackages.fulfilled, (state, action) => {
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
        builder.addCase(fetchPackages.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchPackage.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchPackage.fulfilled, (state, action) => {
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
        builder.addCase(fetchPackage.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Add Data **********/
        builder.addCase(addPackage.pending, (state, action) => {
            state.add.loading = true
        })
        builder.addCase(addPackage.fulfilled, (state, action) => {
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
        builder.addCase(addPackage.rejected, (state, action) => {
            state.add.loading = false
        })

        /********** Update Data **********/
        builder.addCase(updatePackage.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(updatePackage.fulfilled, (state, action) => {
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
        builder.addCase(updatePackage.rejected, (state, action) => {
            state.update.loading = false
        })

        /********** Delete Data **********/
        builder.addCase(deletePackage.pending, (state, action) => {
            state.delete.loading = true
        })
        builder.addCase(deletePackage.fulfilled, (state, action) => {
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
        builder.addCase(deletePackage.rejected, (state, action) => {
            state.delete.loading = false
        })

        /********** Switch Status Data **********/
        builder.addCase(switchStatusPackage.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(switchStatusPackage.fulfilled, (state, action) => {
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
                newArr[index].is_public = row.is_public
            } else {
                toast.error(action.payload.data.message)
            }
        })
        builder.addCase(switchStatusPackage.rejected, (state, action) => {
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

export const { closeModal } = packagesReducer.actions

export default packagesReducer.reducer