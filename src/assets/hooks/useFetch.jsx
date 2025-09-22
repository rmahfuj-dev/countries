import React, { useEffect, useState } from "react";

const useFetch = (url) => {
  const [datas, setDatas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetch(url);
        if (!data.ok) {
          throw new Error("Can't fetch data from the server");
        }
        const res = await data.json();
        setDatas(res);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, [url]);
  return { datas, loading, error };
};

export default useFetch;
