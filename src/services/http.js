import axios from "axios";

const apiClient = axios.create({
    baseURL: "http://localhost:3001/api", // Base URL for your API
    headers: {
        "Content-Type": "application/json",
    },
});


export const httpGet = (url) => {
    const token = localStorage.getItem("token");

    return apiClient.get(url,
        {
            headers: { "Authorization": token ? `Bearer ${token}` : "" }
        }
    )
        .then(response => response.data)
        .catch(error => { throw error; });
};

export const httpPost = (url, data) => {
    const token = localStorage.getItem("token");

    return apiClient.post(url, data,
        {
            headers: { "Authorization": token ? `Bearer ${token}` : "" }
        }
    )
        .then(response => response.data)
        .catch(error => { throw error; });
};
