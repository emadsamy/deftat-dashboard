import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    loading: false,
    data: [],
    rowData: {loading: false, data: {}, subCategories: ""},
    add: {loading: false, success: false},
    addAvatar: {loading: false, success: false},
    delete: {loading: false, success: false},
    update: {loading: false, success: false},
    verify: {loadingEmail: false, loadingPhone: false, success: false},
    password: {loading: false, success: false},
    status: {loading: false, success: false},
    package: {loading: false, success: false}
}

// Fetch Data
export const fetchUsers = createAsyncThunk('users/fetchUsers', async (action) => {
    const config = {
        url:  `users`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
            // Authorization: `Bearer ${token}`
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchUser = createAsyncThunk('users/fetchUser', async (action) => {
    const config = {
        url:  `users/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Data
export const addUser = createAsyncThunk('users/addUser', async (action) => {
    const formData = new FormData()
    formData.append("file", action.userAvatar)
    // let subCategories = action.subCategories.map(option => option.value)
    const config = {
        url:  `users`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            avatar: action.userAvatar,
            name: action.name,
            email: action.email,
            phone_number: action.phoneNumber, 
            phone_code: action.countryCode.value,
            password: action.password,
            password_confirmation: action.confirmPassword,
            is_provider: action.providerService ? 1 : 0,
            invitation_code: action.invitationCode,
            "sub_categories[]": action.subCategories.map(option => option.value)
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updateUser = createAsyncThunk('users/updateUser', async (action) => {
    const config = {
        url:  `users/${action.rowId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.rowId,
            avatar: action.userAvatar,
            fullname: action.name,
            email: action.email,
            phone: action.phoneNumber,
            phone_code: action.countryCode.value,
            password: action.password,
            password_confirmation: action.confirmPassword,
            is_provider: action.providerService ? 1 : 0,
            invitation_code: action.invitationCode,
            sub_categories: action.subCategories.map(option => option.value)
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Password
export const updatePassword = createAsyncThunk('users/updatePassword', async (action) => {
    const config = {
        url:  `users/updatePassword`,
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

// Verify Email
export const verifyUser = createAsyncThunk('users/verifyUser', async (action) => {
    const config = {
        url:  `users/verify`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.userId,
            type: action.userType
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Avatar
export const addAvatar = createAsyncThunk('users/addAvatar', async (action) => {
    const formData = new FormData()
    formData.append("file", action.userAvatar)
    const config = {
        url:  `users/uploadAvatar`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            id: action.rowId,
            avatar: action.userAvatar
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Delete Data
export const deleteUser = createAsyncThunk('users/deleteUser', async (action) => {
    const config = {
        url:  `users/${action.dataId}`,
        method: "DELETE",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Assign Package To User
export const assignPackage = createAsyncThunk('users/assignPackage', async (action) => {
    const config = {
        url:  `packages/assignPackageToUser`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            user_id: action.userId,
            package_id: action.packageId
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Switch Status Data
export const switchStatusUser = createAsyncThunk('users/switchStatusUser', async (action) => {
    const config = {
        url:  `users/status`,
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

const usersReducer = createSlice({
    name: 'users',
    initialState,
    reducers: {
        closeModal: (state) => {
            state.add.success = false
            state.update.success = false
            state.delete.success = false
            state.addAvatar.success = false
            state.verify.success = false
            state.password.success = false
            state.status.success = false
        }
    },
    extraReducers: (builder) => {
        /********** Fetch Data **********/
        builder.addCase(fetchUsers.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchUsers.fulfilled, (state, action) => {
            state.loading = false
            state.add.success = false
            state.update.success = false
            state.addAvatar.success = false
            state.verify.success = false
            state.password.success = false
            state.status.success = false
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
        builder.addCase(fetchUsers.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchUser.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchUser.fulfilled, (state, action) => {
            state.rowData.loading = false
            if (action.payload && action.payload.success) {
                state.rowData.data = action.payload.data.user
                state.rowData.subCategories = action.payload.data.user_sub_categories
            }
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // } else {
            //     state.rowData.data = action.payload.data.user
            //     state.rowData.subCategories = action.payload.data.user_sub_categories
            // }
        })
        builder.addCase(fetchUser.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Add Data **********/
        builder.addCase(addUser.pending, (state, action) => {
            state.add.loading = true
        })
        builder.addCase(addUser.fulfilled, (state, action) => {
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
        builder.addCase(addUser.rejected, (state, action) => {
            state.add.loading = false
        })

        /********** Add Data **********/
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

        /********** Update Data **********/
        builder.addCase(updateUser.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(updateUser.fulfilled, (state, action) => {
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
        builder.addCase(updateUser.rejected, (state, action) => {
            state.update.loading = false
        })

        /********** Update Password **********/
        builder.addCase(updatePassword.pending, (state, action) => {
            state.password.loading = true
        })
        builder.addCase(updatePassword.fulfilled, (state, action) => {
            state.password.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.password.success = true
                toast.success(action.payload.message)

            } else {
                state.password.success = false
                toast.error(action.payload.data.message)
                const errorsObj = action.payload.data
                errorsObj.errors.password.map((row) => {
                    return toast.error(`${row}`)
                })
            }
        })
        builder.addCase(updatePassword.rejected, (state, action) => {
            state.password.loading = false
        })

        /********** Verify User Email **********/
        builder.addCase(verifyUser.pending, (state, action) => {
            if (action.meta.arg.userType === "email") {
                state.verify.loadingEmail = true
            }

            if (action.meta.arg.userType === "phone") {
                state.verify.loadingPhone = true
            }
        })
        builder.addCase(verifyUser.fulfilled, (state, action) => {
            if (action.meta.arg.userType === "email") {
                state.verify.loadingEmail = false
            }

            if (action.meta.arg.userType === "phone") {
                state.verify.loadingPhone = false
            }
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.verify.success = true
                toast.success(action.payload.message)

                if (action.meta.arg.route && action.meta.arg.route === 'edit') {
                    state.rowData.data = action.payload.data
                    const rowEdit = action.payload.data
                    if (action.meta.arg.userType === 'email') {
                        state.rowData.data.email_verified_at = rowEdit.email_verified_at
                    }

                    if (action.meta.arg.userType === 'phone') {
                        state.rowData.data.phone_verify_at = rowEdit.phone_verify_at
                    }
                } else {
                    // For Edit
                    const row = action.payload.data
                    const newArr = [...state.data]
                    const index = newArr.findIndex(obj => obj.id === row.id)
                    if (action.meta.arg.userType === 'email') {
                        newArr[index]["email_verified_at"] = row.email_verified_at
                    }

                    if (action.meta.arg.userType === 'phone') {
                        newArr[index]["phone_verify_at"] = row.phone_verify_at
                    }
                }

            } else {
                state.verify.success = false
                toast.error(action.payload.message)
                // const errorsObj = action.payload.data
                // errorsObj.map((row) => {
                //     return toast.error(`${row}`)
                // })
            }
        })
        builder.addCase(verifyUser.rejected, (state, action) => {
            if (action.meta.arg.userType === "email") {
                state.verify.loadingEmail = false
            }

            if (action.meta.arg.userType === "phone") {
                state.verify.loadingPhone = false
            }
        })

        /********** Delete Data **********/
        builder.addCase(deleteUser.pending, (state, action) => {
            state.delete.loading = true
        })
        builder.addCase(deleteUser.fulfilled, (state, action) => {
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
        builder.addCase(deleteUser.rejected, (state, action) => {
            state.delete.loading = false
        })

        /********** Switch Status Data **********/
        // builder.addCase(statusUser.pending, (state, action) => {
        //     state.status.loading = true
        // })
        // builder.addCase(statusUser.fulfilled, (state, action) => {
        //     state.status.loading = false
        //     if (action.payload.status && action.payload.status === 401) {
        //         localStorage.removeItem('token')
        //     }
        //     if (action.payload && action.payload.success) {
        //         toast.success(action.payload.message)

        //         // For Edit
        //         const row = action.payload.data
        //         const newArr = [...state.data]
        //         const index = newArr.findIndex(obj => obj.id === row.id)
        //         newArr[index].status = row.status
                
        //     } else {
        //         toast.error(action.payload.data.message)
        //     }
        // })
        // builder.addCase(statusUser.rejected, (state, action) => {
        //     state.status.loading = false
        // })

        /********** Assign PackageTo User **********/
        builder.addCase(assignPackage.pending, (state, action) => {
            state.package.loading = true
        })
        builder.addCase(assignPackage.fulfilled, (state, action) => {
            state.package.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                toast.success(action.payload.message)
            } else {
                toast.error(action.payload.data.message)
            }
        })
        builder.addCase(assignPackage.rejected, (state, action) => {
            state.package.loading = false
        })

        /********** Switch Status Data **********/
        builder.addCase(switchStatusUser.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(switchStatusUser.fulfilled, (state, action) => {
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
                newArr[index].status = row.status
            } else {
                toast.error(action.payload.data.message)
            }
        })
        builder.addCase(switchStatusUser.rejected, (state, action) => {
            state.update.loading = false
        })
    }
})

export const { closeModal } = usersReducer.actions

export default usersReducer.reducer