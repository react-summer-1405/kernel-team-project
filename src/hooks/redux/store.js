import { configureStore } from "@reduxjs/toolkit";
import paginationSlice from "./PaginationSlice";
import courseSlice from "./CourseSlice";
import courseFilterSlice from "./CourseFilterSlice";
import courseSortSlice from "./CourseSortSlice";

export const store = configureStore({
    reducer:{
        pagination: paginationSlice,
        courses: courseSlice,
        courseFilter: courseFilterSlice,
        courseSort: courseSortSlice,
    }
})