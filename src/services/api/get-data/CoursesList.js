import instance from "../../interceptor";

export const getCoursesList = async (params) => {
    const response = await instance.get("/Course/CourseList",{params});
    return response
}