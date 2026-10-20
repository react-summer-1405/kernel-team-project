import instance from "../../interceptor";

export const getNewsFilterPage = async (params) => {
    const response = await instance.get("/News",{params});
    return response
}

export const getNewsDetailPage = async (params) => {
    const response = await instance.get(`/News/${params.Id}`);
    return response
}