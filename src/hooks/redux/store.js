import { configureStore } from "@reduxjs/toolkit";
import paginationSlice from "./PaginationSlice";
import courseSlice from "./CourseSlice";

export const store = configureStore({
    reducer:{
        pagination: paginationSlice,
        courses: courseSlice,
    }
})