
import { api } from "../Client/api";

export const startDownload = async (url, format) => {
    const response = await api.post("/download", {
        url,
        format,
    });

    return response.data;
};

export const getDownloadProgress = async (taskId) => {
    const response = await api.get(`/download/${taskId}`);
    return response.data;
};

export const getDownloadFileUrl = (taskId) => {
    return `${api.defaults.baseURL}/download/${taskId}/file`;
};