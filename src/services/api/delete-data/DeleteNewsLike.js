import instance from "../../interceptor"

export const deleteLikeNews = (likeId) => {
    return instance.delete("/News/DeleteLikeNews", { data: { deleteEntityId: likeId } })
}