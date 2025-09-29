import axios from "axios";

const token = localStorage.getItem("token");

const apiClient = axios.create({
    baseURL: "http://localhost:3001/api", // Base URL for your API
    headers: {
        "Content-Type": "application/json",
        "Authorization": token ? `Bearer ${token}` : "",
    },
});

export const httpGet = (url) => {

    return apiClient.get(url)
        .then(response => response.data)
        .catch(error => { throw error; });
};

export const httpPost = (url, data) => {
    return apiClient.post(url, data)
        .then(response => response.data)
        .catch(error => { throw error; });
};
