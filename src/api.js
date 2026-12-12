import axios from "axios";

let baseURL = "https://tariqogw.alwaysdata.net/pesaplan/api";

if (window.location.hostname === "localhost") {
     baseURL = "http://localhost:5000/api";
} else if (window.location.hostname === "127.0.0.1") {
   baseURL = "http://127.0.0.1:5000/api";
}

const api = axios.create({
  baseURL: baseURL,
  withCredentials: true
});

export default api;
