import React from "react";

const CountrySkeleton = () => {
  return (
    <div className="border w-full p-5 h-[300px] flex flex-col gap-2 items-center justify-center animate-pulse">
      {/* Name placeholder */}
      <div className="bg-blue-400 h-8 w-3/4 rounded-md"></div>

      {/* Flag placeholder */}
      <div className="bg-gray-300 h-[150px] w-full rounded-md mt-2"></div>

      {/* Capital placeholder */}
      <div className="bg-blue-400 h-6 w-1/2 rounded-md mt-2"></div>
    </div>
  );
};

export default CountrySkeleton;
