import axios from "axios";

const KEY = import.meta.env.VITE_OPENWEATHER_KEY;
const baseURL = import.meta.env.VITE_OPENWEATHER_BASE_URL;

const API = axios.create({
  baseURL: baseURL,
  timeout: 10_000,
});

// Request interceptor: attach key + units + lang
API.interceptors.request.use((config) => {
  config.params = {
    ...(config.params || {}),
    appid: KEY,
    units: "metric",
    lang: "en",
  };
  return config;
});

// Response interceptor: global error handling
API.interceptors.response.use(
  (res) => res,
  (err) => {
    // if(unauthorized) === true
    if (err.response?.status === 401) {
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default API;
