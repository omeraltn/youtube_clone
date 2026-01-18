import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom"
import api from "../../utils/api";
import Error from "../../components/error";
import BasicLoader from "../../components/basic-loader";
import Card from "../../components/card";


const Results = () => {

  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [page,setPage] = useState(1);


  //urldeki arama parametresini eriş
 const [params] = useSearchParams();
 const query  =    params.get("search_query");

 //apidan aratılan kelimeye uygun videoları al
 useEffect(()=>{
  //api isteği atılmadan hemen önce yükleniyor stateini true çek
  setIsLoading(true);
   const params ={query, token: page > 1 ? token : undefined};
   // todo videolaerı state aktar ve ekrana bas (sayfalama yap)
    api.get("https://yt-api.p.rapidapi.com/search", {params}).then((res)=>{
      setData((prev)=> [...prev, ...res.data.data] );
      setToken(res.data.continuation);
    
    }).catch((err)=>setError(err.message)).finally(()=>setIsLoading(false))
    
 },[query, page]);

 // her yeni bir şey aratıldığında önceki sonuçları temizle
 useEffect(()=>{
  setData([]);
  setToken(null);
  setPage(1);

 },[query])
  return (
    <div className="p-4 sm:p-6 md:p-10 h-[93vh] overflow-y-auto">
      <h2 className="text-xl mb-5">
        <span className="font-bold me-2">{query}</span>
        <span>için sonuçlar</span>
      </h2>
      
      {error && <Error msg={error}/> }

      <div className="flex flex-col gap-5 justify-center wrapper">
        {data?.map((item, key)=>(
          <Card  key={key} item={item} isRow={true}/>
        ))}
      </div>
      {isLoading && <BasicLoader/> }
      <div className="flex justify-center my-10 ">
        { !isLoading && (<button onClick = {()=> setPage(page +1)}className="bg-zinc-600 py-2 px-5 rounded-md hover:bg-zinc-800 transition cursor-pointer">Daha Fazla</button>)}
     </div>
    </div>
  )
}

export default Results