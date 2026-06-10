import axios from "axios";

const getBaseUrl = () => {
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  if (typeof window !== "undefined" && window.location.hostname.includes("onrender.com")) {
    const backendHost = window.location.hostname.replace("dashboard", "backend");
    return `https://${backendHost}`;
  }
  return "http://localhost:3002";
};

const api = axios.create({
  baseURL: getBaseUrl(),
  timeout: 10000,
});

export default api;
