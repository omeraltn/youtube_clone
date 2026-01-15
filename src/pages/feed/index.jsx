import React, { useEffect, useState } from "react";
import Sidebar from "./sidebar";
import api from "../../utils/api";
import { useSearchParams } from "react-router-dom";

const Feed = () => {
  const [videos, setViteos] = useState(null);
  const [error, setError] = useState(null);

  const [params] = useSearchParams();
  const selected = params.get("category");

  useEffect(() => {
    setViteos(null);
 const url = !selected ? "/trending" : selected==="trending"  ? "/trending" : `/search?query=${selected}`;
   
  console.log(url);

    api.get(`https://yt-api.p.rapidapi.com${url}`)
      .then((response) => setViteos(response.data.data))
      .catch((err) => setError(err.message));
  }, [selected]);
  return (
    <div className="flex gap-10">
      <Sidebar />
      <div>
        {error ? (
          <h1>Hata bilgisi</h1>
        ) : !videos ? (
          <h1>YÜKLENİYOR</h1>
        ) : (
          videos.map((i,key) => <div key={key}> Video </div>)
        )}
      </div>
    </div>
  );
};

export default Feed;
