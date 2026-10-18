import instance from "../../interceptor";

export const getCoursesList = async (params) => {
    const response = await instance.get("/Home/GetCoursesWithPagination",{params});
    return response
}