import instance from "../../interceptor";

export const getCoursesList = async () => {
    const response = await instance.get("/CourseUser/GetCourseUserList");
    return response.data
}