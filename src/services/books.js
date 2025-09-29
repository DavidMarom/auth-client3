import { httpGet } from "./http.js";

export const fetchBooks = () => {
    return httpGet("/books");
};

