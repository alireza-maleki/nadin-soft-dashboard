import API from "../api-manager";

export const getWeather = (city: string) =>
  API.get(`/weather?q=${city}`).then((res) => res.data);

export const getForecast = (lat: number, lon: number) =>
  API.get(`/forecast?lat=${lat}&lon=${lon}`).then((res) => res.data);
