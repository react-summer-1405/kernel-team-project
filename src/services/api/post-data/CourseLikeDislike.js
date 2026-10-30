import instance from "../../interceptor";

export const addCourseLike = (courseId) => {
    return instance.post("/Course/AddCourseLike", null, { params: { CourseId: courseId } })
}

export const addCourseDissLike = (courseId) => {
    return instance.post("/Course/AddCourseDissLike", null, { params: { CourseId: courseId } })
}