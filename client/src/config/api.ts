import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000", // ❗ NO /api here
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
