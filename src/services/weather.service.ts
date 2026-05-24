import axiosInstance from "../libs/axios";
import type { WeatherResponse } from "../types/weather";

export const getWeather = async (): Promise<WeatherResponse> => {
  const response = await axiosInstance.get(
    "https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m"
  );

  return response.data;
};