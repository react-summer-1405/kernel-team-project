export const getErrorMessage = (error, fallback = "مشکلی پیش آمده، دوباره تلاش کنید") => {
    if (!error?.response) {
        return "ارتباط با سرور برقرار نشد. اینترنت خود را بررسی کنید"
    }

    const data = error.response.data

    if (typeof data === "string" && data.trim()) return data

    return data?.message || data?.title || fallback
}