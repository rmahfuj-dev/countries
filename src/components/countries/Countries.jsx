import React, { useState, useEffect } from "react";
import useFetch from "../../assets/hooks/useFetch";
import Country from "./Country";
import CountrySkeleton from "./skeleton/CountrySkeleton";

const Countries = () => {
  const { datas, loading, error } = useFetch(
    "https://openapi.programming-hero.com/api/all"
  );

  const [currentPage, setCurrentPage] = useState(1);
  const countriesPerPage = 20;
  const [visited, setVisited] = useState([]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);
  const handleVisited = (name) => {
    console.log("Visited Country is : ", name);
    const newVisitedCountry = [...visited, name];
    setVisited(newVisitedCountry);
  };
  const [likedCountries, setLikedCountries] = useState([]);
  const handleLikedCountry = (country) => {
    const newLikedCountry = [...likedCountries, country];
    setLikedCountries(newLikedCountry);
  };
  if (loading)
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
        {Array(8)
          .fill(0)
          .map((_, index) => (
            <CountrySkeleton key={index} />
          ))}
      </div>
    );

  if (error) return <h1>Error: {error}</h1>;

  // pagination logic
  const totalCountries = datas.countries?.length || 0;
  const totalPages = Math.ceil(totalCountries / countriesPerPage);

  const startIndex = (currentPage - 1) * countriesPerPage;
  const endIndex = startIndex + countriesPerPage;
  const currentCountries = datas.countries?.slice(startIndex, endIndex);

  return (
    <div>
      {/* countries grid */}
      <h1>Total country Visited : {visited.length}</h1>
      <h1>Total liked Country : {likedCountries.length}</h1>
      <ol className="border list-decimal list-inside">
        {visited.map((country, index) => {
          return (
            <li className="" key={index}>
              {country}
            </li>
          );
        })}
      </ol>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
        {currentCountries?.map((country, index) => (
          <Country
            key={index}
            country={country}
            handleVisited={handleVisited}
            handleLikedCountry={handleLikedCountry}
          />
        ))}
      </div>

      {/* pagination buttons */}
      <div className="flex justify-center mt-8 gap-2 flex-wrap">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === i + 1
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Countries;
