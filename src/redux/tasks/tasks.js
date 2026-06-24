import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'
import toast from "react-hot-toast"
import axiosInstance from "../interceptor/axiosInstance";

const initialState = {
    loading: false,
    data: [],
    rowData: {loading: false, data: {}},
    add: {loading: false, success: false},
    addImages: {data: [], loading: false, success: false},
    delete: {loading: false, success: false},
    deleteImage: {loading: false, success: false},
    update: {loading: false, success: false}
}

// Fetch Data
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async (action) => {
    const config = {
        url:  `tasks`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Fetch Row Data
export const fetchTask = createAsyncThunk('tasks/fetchTask', async (action) => {
    const config = {
        url:  `tasks/${action.dataId}`,
        method: "GET",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Data
export const addTask = createAsyncThunk('tasks/addTask', async (action) => {
    const config = {
        url:  `tasks`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            "images[]": action.tasksImages,
            user_id: action.userId.value,
            category_id: action.category.value,
            task_name: action.taskName,
            task_description: action.description,
            starting_price: action.priceFrom,
            ending_price: action.priceTo,
            location_lng: action.lng,
            location_lat: action.lat 
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Add Images
export const addTaskImages = createAsyncThunk('tasks/addTaskImages', async (action) => {
    const config = {
        url:  `tasks/addTaskImages`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            'Content-Type':'multipart/form-data'
        },
        data: {
            task_id: action.rowId,
            "images[]": action.taskImages
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Update Data
export const updateTask = createAsyncThunk('tasks/updateTask', async (action) => {
    const config = {
        url:  `tasks/${action.rowId}`,
        method: "PUT",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.rowId,
            user_id: action.userId.value,
            category_id: action.category.value,
            task_name: action.taskName,
            task_description: action.description,
            starting_price: String(action.priceFrom),
            ending_price: String(action.priceTo),
            location_lng: String(action.lng),
            location_lat: String(action.lat) 
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Delete Data
export const deleteTask = createAsyncThunk('tasks/deleteTask', async (action) => {
    const config = {
        url:  `tasks/${action.dataId}`,
        method: "DELETE",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Delete Image
export const deleteTaskImage = createAsyncThunk('tasks/deleteTaskImage', async (action) => {
    const config = {
        url:  `tasks/deleteImage/${action.rowId}`,
        method: "DELETE",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})

// Switch Status Data
export const switchStatusTask = createAsyncThunk('tasks/switchStatusTask', async (action) => {
    const config = {
        url:  `tasks/status`,
        method: "POST",
        headers: { 
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            id: action.dataId,
            is_active: action.isActive ? 1 : 0
        }
    }
    return await axiosInstance(config).then((response) => response.data).catch((errors) => errors.response)
})


const tasksReducer = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        closeModal: (state) => {
            state.add.success = false
            state.update.success = false
            state.delete.success = false
            state.deleteImage.success = false
            state.addImages.success = false
        }
    },
    extraReducers: (builder) => {
        /********** Fetch Data **********/
        builder.addCase(fetchTasks.pending, (state, action) => {
            state.loading = true
        })
        builder.addCase(fetchTasks.fulfilled, (state, action) => {
            state.loading = false
            state.add.success = false
            state.update.success = false
            state.deleteImage.success = false
            state.addImages.success = false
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
        builder.addCase(fetchTasks.rejected, (state, action) => {
            state.loading = false
        })

        /********** Fetch Row Data **********/
        builder.addCase(fetchTask.pending, (state, action) => {
            state.rowData.loading = true
        })
        builder.addCase(fetchTask.fulfilled, (state, action) => {
            state.rowData.loading = false
            if (action.payload && action.payload.success) {
                state.rowData.data = action.payload.data.task
                state.addImages.data = action.payload.data.task.images
            }
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // } else {
            //     state.rowData.data = action.payload.data.task
            //     state.addImages.data = action.payload.data.task.images
            // }
        })
        builder.addCase(fetchTask.rejected, (state, action) => {
            state.rowData.loading = false
        })

        /********** Add Data **********/
        builder.addCase(addTask.pending, (state, action) => {
            state.add.loading = true
        })
        builder.addCase(addTask.fulfilled, (state, action) => {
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
        builder.addCase(addTask.rejected, (state, action) => {
            state.add.loading = false
        })

        /********** Add Images **********/
        builder.addCase(addTaskImages.pending, (state, action) => {
            state.addImages.loading = true
        })
        builder.addCase(addTaskImages.fulfilled, (state, action) => {
            state.addImages.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.addImages.data = action.payload.data.images
                state.addImages.success = true
                toast.success(action.payload.message)
            } else {
                state.addImages.success = false
                toast.error(action.payload.data.message)
                const errorsObj = action.payload.data.data
                if (errorsObj) {
                    errorsObj.map((row) => {
                        toast.error(`${row}`)
                    })
                  }
            }
        })
        builder.addCase(addTaskImages.rejected, (state, action) => {
            state.addImages.loading = false
        })

        /********** Update Data **********/
        builder.addCase(updateTask.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(updateTask.fulfilled, (state, action) => {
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
        builder.addCase(updateTask.rejected, (state, action) => {
            state.update.loading = false
        })

        /********** Delete Data **********/
        builder.addCase(deleteTask.pending, (state, action) => {
            state.delete.loading = true
        })
        builder.addCase(deleteTask.fulfilled, (state, action) => {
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
        builder.addCase(deleteTask.rejected, (state, action) => {
            state.delete.loading = false
        })

        /********** Delete Image **********/
        builder.addCase(deleteTaskImage.pending, (state, action) => {
            state.deleteImage.loading = true
        })
        builder.addCase(deleteTaskImage.fulfilled, (state, action) => {
            state.deleteImage.loading = false
            // if (action.payload.status && action.payload.status === 401) {
            //     localStorage.removeItem('token')
            // }
            if (action.payload && action.payload.success) {
                state.deleteImage.success = true
                toast.success(action.payload.message)
                // For Delete
                const newArr = state.addImages.data.filter((idx) => idx.id !== action.meta.arg.rowId)
                state.addImages.data = newArr
            } else {
                state.deleteImage.success = false
                toast.error(action.payload.data.message)
            }
        })
        builder.addCase(deleteTaskImage.rejected, (state, action) => {
            state.deleteImage.loading = false
        })

        /********** Switch Status Data **********/
        builder.addCase(switchStatusTask.pending, (state, action) => {
            state.update.loading = true
        })
        builder.addCase(switchStatusTask.fulfilled, (state, action) => {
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
        builder.addCase(switchStatusTask.rejected, (state, action) => {
            state.update.loading = false
        })
    }
})

export const { closeModal } = tasksReducer.actions

export default tasksReducer.reducer