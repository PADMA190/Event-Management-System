import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:4000/manage-events",
    headers: { "Content-Type": "application/json" }
});

export default api;