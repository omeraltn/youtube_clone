import React, { useEffect, useState } from "react";
import Sidebar from "./sidebar";
import api from "../../utils/api";
import { useSearchParams } from "react-router-dom";
import Card from "../../components/card";
import Error from "../../components/error";
import Loader from "../../components/loader";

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
      <div className="videos">
        {error ? (
          <Error msg={error} />
        ) : !videos ? (
          <Loader />
        ) : (
          videos.map((i,key) => <Card key={key} item={i}/>  )
        )}
      </div>
    </div>
  );
};

export default Feed;
