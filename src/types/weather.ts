export interface WeatherResponse {
  hourly: {
    time: string[];
    temperature_2m: number[];
  };
}