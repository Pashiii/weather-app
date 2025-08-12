import React, { useState } from "react";

interface SearchBarProps {
  onSearch: (city: string) => void;
  error: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, error }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
      setCity("");
    }
  };
  return (
    <div className="flex justify-center items-center h-150">
      <form
        className="relative bg-white p-5 w-100 rounded-xl shadow-xl"
        onSubmit={handleSubmit}
      >
        <h1 className="text-blue-950 font-bold text-3xl mb-3 font-mono">
          Weather App
        </h1>
        <hr className="border-blue-900 border-1 absolute w-full left-0"></hr>
        <div className="flex flex-col justify-center items-center my-6">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="outline-none border-1 my-2 rounded-sm text-center border-gray-200 py-2 w-full"
          />
          <button className="w-full bg-blue-900 text-white py-3 rounded-sm cursor-pointer">
            Search
          </button>
        </div>
        {error && <p className="text-center text-red-600">{error}</p>}
      </form>
    </div>
  );
};

export default SearchBar;
