import React from "react";
import type { WeatherData } from "../types/weather";
import { IoLocationOutline } from "react-icons/io5";

import { FaTemperatureLow, FaTint } from "react-icons/fa";
import { IoIosArrowDropleftCircle } from "react-icons/io";

interface Props {
  data: WeatherData;
  setShowWeather: React.Dispatch<React.SetStateAction<boolean>>;
}

const WeatherCard: React.FC<Props> = ({ data, setShowWeather }) => {
  return (
    <div className="flex items-center justify-center h-150">
      <div className="relative bg-white p-5 w-100 h-99 rounded-xl shadow-xl">
        <div className="flex items-center gap-2 mb-3">
          <IoIosArrowDropleftCircle
            className="text-2xl text-blue-900 cursor-pointer"
            onClick={(prev) => setShowWeather(!prev)}
          />
          <h1 className="text-blue-900 font-bold text-3xl font-mono">
            Weather App
          </h1>
        </div>

        <hr className="border-blue-900 border-1 absolute w-full left-0"></hr>
        <img
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
          alt={data.weather[0].description}
          className="mx-auto"
        />
        <p className="text-3xl text-center font-bold">{data.main.temp}°C</p>
        <p className="capitalize text-center">{data.weather[0].description}</p>
        <h2 className="flex items-center justify-center gap-1 text-xl mb-5">
          <IoLocationOutline />
          {data.name}
        </h2>
        <hr className="border-blue-900 border-1 absolute w-full left-0 "></hr>

        <div className="flex justify-between items-center">
          <div className="flex flex-row justify-center items-center  p-5">
            <FaTemperatureLow className="text-blue-500 text-xl mb-1" />
            <p className="p-5 flex flex-col justify-between ">
              {data.main.feels_like}°C
              <span className="text-sm text-gray-500">Feels like</span>
            </p>
          </div>
          <hr className="border-blue-900 border-1 border-l h-30 "></hr>
          <div className="flex flex-row justify-center items-center  p-5">
            <FaTint className="text-blue-500 text-xl mb-1" />
            <p className="p-5 flex flex-col justify-between">
              {data.main.humidity}%
              <span className="text-sm text-gray-500">Humidity</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
