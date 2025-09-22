import React, { useState, useEffect } from "react";

const Country = ({ country, handleVisited,handleLikedCountry }) => {
  const name = country.name?.official ?? "N/A";
  const flag = country.flags?.flags.png ?? "N/A";
  const capital = country.capital?.capital ?? "N/A";
  // Load initial state from localStorage
  const [visit, setVisit] = useState(() => {
    return JSON.parse(localStorage.getItem(name)) || false;
  });

  // Save to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(name, JSON.stringify(visit));
  }, [name, visit]);
  return (
    <div className="group border border-blue-300 w-full p-5 h-[300px] flex flex-col gap-4 items-center justify-center rounded-2xl bg-amber-50 text-center hover:bg-amber-200 active:bg-amber-200">
      <div className="name text-blue-400 text-2xl font-bold">
        <p>{name}</p>
      </div>
      <div className="flag h-[150px] w-full overflow-hidden">
        <img
          src={flag}
          alt=""
          className="h-full w-auto mx-auto transform transition-transform duration-300 group-hover:scale-95 group-active:scale-95"
        />
      </div>
      <div className="capital">
        <p className="text-blue-400 text-xl font-semibold">
          Capital: {capital}
        </p>
      </div>
      <button
        className={`rounded-xl px-3 py-2 ${visit ? "bg-white" : "bg-red-400"}`}
        onClick={() => {
          setVisit(!visit);
          handleVisited(name);
        }}
      >
        {visit ? <p>Visited</p> : <p>Not visited</p>}
      </button>
      <button className="rounded-xl px-3 py-2 bg-red-200" onClick={()=>{
        handleLikedCountry(name)
      }} >
        Like this country
      </button>
    </div>
  );
};

export default Country;
