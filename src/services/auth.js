import { httpPost } from "./http.js";


export const login = (user, pass) => {
    httpPost("/login", { user, pass }).then(response => {
        if (response.token) {
            localStorage.setItem("token", response.token);
            console.log("Login successful, token stored.");
        } else {
            console.error("No token in response");
        }
    }).catch(error => {
        console.error("Login error:", error);
    });
};

export const logout = () => {
    return httpPost("/logout").then((response) => {
        localStorage.removeItem("token");
        console.log("Logged out successfully");
        return response;
    });
};

