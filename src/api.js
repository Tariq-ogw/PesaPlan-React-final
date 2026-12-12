import axios from "axios";

const api = axios.create({
  baseURL: "https://tariqogw.alwaysdata.net/pesaplan/api",
  withCredentials: true
});

export default api;
