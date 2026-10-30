import instance from "../../interceptor";

export const addLikeNews = (NewsId) => {
    return instance.post(`/News/NewsLike/${NewsId}`)
}

export const addDislikeNews = (NewsId) => {
    return instance.post(`/News/NewsDissLike/${NewsId}`)
}