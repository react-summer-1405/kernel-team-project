import instance from "../../interceptor";

export const getCoursesFilterPage = async (params) => {
    const response = await instance.get("/Home/GetCourseDetails",{params});
    return response
}