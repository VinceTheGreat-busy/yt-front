import axios from "axios";

const backendURL = import.meta.env.VITE_BACKEND_API || "http://127.0.0.1:8000"

export const api = axios.create({
    baseURL: backendURL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error:", error.message);
        return Promise.reject(error);
    }
);