import React, { createContext } from 'react'

import CoursesPage from '../pages/CoursesPage'
import { assets } from '../assets/asset'
import { categories } from '../assets/asset'

export let CourseContext  = createContext(null)
      
export let CourseContextProvider = ({children})=>{

    return(
        <CourseContext.Provider value={{assets,categories}}>
            {children}
        </CourseContext.Provider>
    )
}