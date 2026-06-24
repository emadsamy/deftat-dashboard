// // Imports
import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const mainCategoriesData = ({open, handleAddModal}) => {
    const [mainCategories, setMainCategories] = useState([])
    const fetchCategories = useCallback(() => {
        const token = localStorage.getItem("token")
        const config = {
            url:  `${window.baseURL}/dashboard/categories`,
            method: "GET",
            headers: { 
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }
        axios(config)
        .then((res) => {
        const mainCats = []
        let value = ""
        let label = ""
        const data = res.data.data
        data.map((row) => {
            value = row.id
            label = row.category_name
            mainCats.push({value, label})
        })
        setMainCategories(mainCats)
        })
        .catch(() => {
            
        })
    })

    useEffect(() => {
        fetchCategories()
    }, [fetchCategories])
}

// const mainCategories = [
//     {label: "House Work", value: 1},
//     {label: "Caring", value: 2},
//     {label: "Cooking/ Baking", value: 3},
//     {label: "Arts / Design", value: 4}
// ]
  
export default mainCategoriesData
  