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
    updatePassword: {loading: false, success: false},
    status: {loading: false, success: false}
}

// Fetch Data
export const fetchAdmins = createAsyncThunk('admins/fetchAdmins', async (action) => {
    const config = {
        url:  `admins`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Data
export const fetchAdmin = createAsyncThunk('admins/fetchAdmin', async (action) => {
    const config = {
        url:  `admins/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Data
export const addAdmin = createAsyncThunk('admins/addAdmin', async (action) => {
    const config = {
        url:  `admins`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            name: action.name, 
            email: action.email,
            password: action.password,
            password_confirmation: action.confirmPassword
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updateAdmin = createAsyncThunk('admins/updateAdmin', async (action) => {
    const config = {
        url:  `admins/${action.rowId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.rowId,
            name: action.name,
            email: action.email,
            password: action.password,
            password_confirmation: action.confirmPassword
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updateAdminPassword = createAsyncThunk('admins/updateAdminPassword', async (action) => {
    const config = {
        url:  `admins/updatePassword`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.rowId,
            password: action.password,
            password_confirmation: action.confirmPassword
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Delete Data
export const deleteAdmin = createAsyncThunk('admins/deleteAdmin', async (action) => {
    const config = {
        url:  `admins/${action.dataId}`,
        method: "DELETE",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Switch Status Data
export const switchStatusAdmin = createAsyncThunk('admins/switchStatusAdmin', async (action) => {
    const config = {
        url:  `admins/status`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.dataId,
            status: action.isActive ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

const adminsReducer = createSlice({
    name: 'admins',
    initialState,
    reducers: {
        closeModal: (state) => {
            state.add.success = false
            state.update.success = false
            state.updatePassword.success = false
            state.delete.success = false
        }
    },
    extraReducers: (builder) => {
        /********** Fetch Data **********/
        builder.addCase(fetchAdmins.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchAdmins.fulfilled, (state, action) => {
            state.loading = false
            state.add.success = false
            state.update.success = false
            state.updatePassword.success = false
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
        builder.addCase(fetchAdmins.rejected, (state, action) => {
            state.loading = false
            state.add.success = false
            state.update.success = false
            state.updatePassword.success = false
        })

        /********** Fetch Single Data **********/
        builder.addCase(fetchAdmin.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchAdmin.fulfilled, (state, action) => {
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
        builder.addCase(fetchAdmin.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Add Data **********/
        builder.addCase(addAdmin.pending, (state, action) => {
            state.add.loading = true
        })
        builder.addCase(addAdmin.fulfilled, (state, action) => {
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
        builder.addCase(addAdmin.rejected, (state, action) => {
            state.add.loading = false
        })

        /********** Update Data **********/
        builder.addCase(updateAdmin.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(updateAdmin.fulfilled, (state, action) => {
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
                // const index = newArr.findIndex(obj => obj.id === row.id) // i can get index 
                // newArr[index].name = row.name
                // newArr[index].email = row.email
                // newArr[index].role = "admin"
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
        builder.addCase(updateAdmin.rejected, (state, action) => {
            state.update.loading = false
        })

        /********** Update Password Data **********/
        builder.addCase(updateAdminPassword.pending, (state, action) => {
            state.updatePassword.loading = true
        })
        builder.addCase(updateAdminPassword.fulfilled, (state, action) => {
            state.updatePassword.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.updatePassword.success = true
                toast.success(action.payload.message)

                // For Edit
                // const row = action.payload.data
                // const newArr = [...state.data]
                // const index = newArr.findIndex(obj => obj.id === row.id) // i can get index 
                // newArr[index].name = row.name
                // newArr[index].email = row.email
                // newArr[index].role = "admin"
            } else {
                state.updatePassword.success = false
                toast.error(action.payload.data.message)
                const errorsObj = action.payload.data.data
                if (errorsObj) {
                    errorsObj.map((row) => {
                        toast.error(`${row}`)
                    })
                  }
            }
        })
        builder.addCase(updateAdminPassword.rejected, (state, action) => {
            state.updatePassword.loading = false
        })

        /********** Delete Data **********/
        builder.addCase(deleteAdmin.pending, (state, action) => {
            state.delete.loading = true
        })
        builder.addCase(deleteAdmin.fulfilled, (state, action) => {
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
        builder.addCase(deleteAdmin.rejected, (state, action) => {
            state.delete.loading = false
        })

        /********** Switch Status Data **********/
        builder.addCase(switchStatusAdmin.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(switchStatusAdmin.fulfilled, (state, action) => {
            state.update.loading = false
            if (action.payload && action.payload.success) {
                toast.success(action.payload.message)
                // For Edit
                const row = action.payload.data
                const newArr = [...state.data]
                const index = newArr.findIndex(obj => obj.id === row.id)
                newArr[index].status = row.status
            } else {
                toast.error(action.payload.data.message)
            }
        })
        builder.addCase(switchStatusAdmin.rejected, (state, action) => {
            state.update.loading = false
        })
    }
})

export const { closeModal } = adminsReducer.actions

export default adminsReducer.reducer