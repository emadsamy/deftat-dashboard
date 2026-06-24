import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    mainCategories: {data: [], success: false, loading: false},
    subCategories: {data: [], success: false, loading: false},
    users: {data: [], success: false, loading: false},
    packages: {data: [], success: false, loading: false}
}

// Fetch Main Categories
export const helperMainCategories = createAsyncThunk('helperCategories/helperMainCategories', async (action) => {
    const config = {
        url:  `categories`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response.data)
})

// Fetch Sub Categories
export const helperSubCategories = createAsyncThunk('helperCategories/helperSubCategories', async (action) => {
    const config = {
        url:  `subCategories`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response.data)
})

// Fetch Users
export const helperUsers = createAsyncThunk('users/helperUsers', async (action) => {
    const config = {
        url:  `users`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response.data)
})

// Fetch Packages
export const helperPackages = createAsyncThunk('packages/helperPackages', async (action) => {
    const config = {
        url:  `packages`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response.data)
})

const helpersReducer = createSlice({
    name: 'helpers',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        /********** Fetch Main Categories **********/
        builder.addCase(helperMainCategories.pending, (state, action) => {
            state.mainCategories.loading = true
        })
        builder.addCase(helperMainCategories.fulfilled, (state, action) => {
            state.mainCategories.loading = false
            if (action.payload && action.payload.success) {
                const mainCats = []
                let value = ""
                let label = ""
                const data = action.payload.data
                if (data) {
                    data.map((row) => {
                        value = row.id
                        label = row.category_name
                        mainCats.push({value, label})
                    })
                }
                state.mainCategories.data = mainCats
                state.mainCategories.success = true
            } else {
                state.mainCategories.success = false
            }
        })
        builder.addCase(helperMainCategories.rejected, (state, action) => {
            state.mainCategories.loading = false
        })

        /********** Fetch Sub Categories **********/
        builder.addCase(helperSubCategories.pending, (state, action) => {
            state.subCategories.loading = true
        })
        builder.addCase(helperSubCategories.fulfilled, (state, action) => {
            state.subCategories.loading = false
            if (action.payload && action.payload.success) {
                const subCats = []
                let value = ""
                let label = ""
                const data = action.payload.data
                if (data) {
                    data.map((row) => {
                        value = row.id
                        label = row.sub_category_name
                        subCats.push({value, label})
                    })
                }
                state.subCategories.data = subCats
                state.subCategories.success = true
            } else {
                state.subCategories.success = false
            }
        })
        builder.addCase(helperSubCategories.rejected, (state, action) => {
            state.subCategories.loading = false
        })

        /********** Fetch Users **********/
        builder.addCase(helperUsers.pending, (state, action) => {
            state.users.loading = true
        })
        builder.addCase(helperUsers.fulfilled, (state, action) => {
            state.users.loading = false
            if (action.payload && action.payload.success) {
                const usersData = []
                let value = ""
                let label = ""
                const data = action.payload.data
                if (data) {
                    data.map((row) => {
                        value = row.id
                        // label = <><img className="img-fluid st-img-select" src={row.avatar} /> {row.email}</>
                        label = row.email
                        usersData.push({value, label})
                    })
                }
                state.users.data = usersData
                state.users.success = true
            } else {
                state.users.success = false
            }
        })
        builder.addCase(helperUsers.rejected, (state, action) => {
            state.users.loading = false
        })

        /********** Fetch Packages **********/
        builder.addCase(helperPackages.pending, (state, action) => {
            state.packages.loading = true
        })
        builder.addCase(helperPackages.fulfilled, (state, action) => {
            state.packages.loading = false
            if (action.payload && action.payload.success) {
                const packageData = []
                let value = ""
                let label = ""
                const data = action.payload.data
                if (data) {
                    data.map((row) => {
                        // name = row.package_name
                        value = row.id
                        label = <><img className="img-fluid st-img-select" src={row.image} /> {row.package_name}</>
                        // label = row.email
                        packageData.push({value, label})
                    })
                }
                state.packages.data = packageData
                state.packages.success = true
            } else {
                state.packages.success = false
            }
        })
        builder.addCase(helperPackages.rejected, (state, action) => {
            state.packages.loading = false
        })
    }
})

export default helpersReducer.reducer